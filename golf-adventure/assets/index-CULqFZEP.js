(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,P=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,De=36494,Oe=36495,ke=36283,Ae=36284,je=36285,Me=36286,Ne=2300,Pe=2301,F=2302,Fe=2303,Ie=2400,Le=2401,I=2402,Re=3200,L=3201,ze=`srgb`,Be=`srgb-linear`,Ve=`linear`,He=`srgb`,Ue=7680,We=35044,Ge=2e3;function Ke(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Je(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ye(){let e=Je(`canvas`);return e.style.display=`block`,e}var Xe={};function Ze(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Qe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function $e(...e){let t=e.join(` `);t in Xe||(Xe[t]=!0,R(...e))}function et(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),it=Math.PI/180,at=180/Math.PI;function ot(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(rt[e&255]+rt[e>>8&255]+rt[e>>16&255]+rt[e>>24&255]+`-`+rt[t&255]+rt[t>>8&255]+`-`+rt[t>>16&15|64]+rt[t>>24&255]+`-`+rt[n&63|128]+rt[n>>8&255]+`-`+rt[n>>16&255]+rt[n>>24&255]+rt[r&255]+rt[r>>8&255]+rt[r>>16&255]+rt[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function st(e,t){return(e%t+t)%t}function ct(e,t,n){return(1-n)*e+n*t}function lt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ut(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dt(e,t){if(t.constructor===Float32Array)return e;let n=ut(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ft(e,t){if(t.constructor===Float32Array)return e;let n=ut(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ht.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ht.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mt.copy(this).projectOnVector(e),this.sub(mt)}reflect(e){return this.sub(mt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mt=new H,ht=new pt,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return $e(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(gt.makeScale(e,t)),this}rotate(e){return $e(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(gt.makeRotation(-e)),this}translate(e,t){return $e(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(gt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gt=new U,_t=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vt=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yt(){let e={enabled:!0,workingColorSpace:Be,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xt(e.r),e.g=xt(e.g),e.b=xt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=St(e.r),e.g=St(e.g),e.b=St(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ve:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Be]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:_t,fromXYZ:vt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:r,transfer:He,toXYZ:_t,fromXYZ:vt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),e}var bt=yt();function xt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function St(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ct,wt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ct===void 0&&(Ct=Je(`canvas`)),Ct.width=e.width,Ct.height=e.height;let t=Ct.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ct}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Je(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xt(t[e]/255)*255):t[e]=xt(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tt=0,Et=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tt++}),this.uuid=ot(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Dt(r[t].image)):e.push(Dt(r[t]))}else e=Dt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Dt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var Ot=0,kt=new H,At=class r extends nt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ot++}),this.uuid=ot(),this.name=``,this.source=new Et(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kt).x}get height(){return this.source.getSize(kt).y}get depth(){return this.source.getSize(kt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};At.DEFAULT_IMAGE=null,At.DEFAULT_MAPPING=300,At.DEFAULT_ANISOTROPY=1;var jt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mt=class extends nt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new At({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Et(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Nt=class extends Mt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Pt=class extends At{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ft=class extends At{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},W=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/It.setFromMatrixColumn(e,0).length(),i=1/It.setFromMatrixColumn(e,1).length(),a=1/It.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rt,e,zt)}lookAt(e,t,n){let r=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Bt.crossVectors(n,Ht),Bt.lengthSq()===0&&(Math.abs(n.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Bt.crossVectors(n,Ht)),Bt.normalize(),Vt.crossVectors(Ht,Bt),r[0]=Bt.x,r[4]=Vt.x,r[8]=Ht.x,r[1]=Bt.y,r[5]=Vt.y,r[9]=Ht.y,r[2]=Bt.z,r[6]=Vt.z,r[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=It.set(r[0],r[1],r[2]).length(),o=It.set(r[4],r[5],r[6]).length(),s=It.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Lt.copy(this);let c=1/a,l=1/o,u=1/s;return Lt.elements[0]*=c,Lt.elements[1]*=c,Lt.elements[2]*=c,Lt.elements[4]*=l,Lt.elements[5]*=l,Lt.elements[6]*=l,Lt.elements[8]*=u,Lt.elements[9]*=u,Lt.elements[10]*=u,t.setFromRotationMatrix(Lt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},It=new H,Lt=new W,Rt=new H(0,0,0),zt=new H(1,1,1),Bt=new H,Vt=new H,Ht=new H,Ut=new W,Wt=new pt,Gt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ut.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ut,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wt.setFromEuler(this),this.setFromQuaternion(Wt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gt.DEFAULT_ORDER=`XYZ`;var Kt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},qt=0,Jt=new H,Yt=new pt,Xt=new W,Zt=new H,Qt=new H,$t=new H,en=new pt,tn=new H(1,0,0),nn=new H(0,1,0),rn=new H(0,0,1),an={type:`added`},on={type:`removed`},sn={type:`childadded`,child:null},cn={type:`childremoved`,child:null},ln=class e extends nt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qt++}),this.uuid=ot(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new Gt,r=new pt,i=new H(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W},normalMatrix:{value:new U}}),this.matrix=new W,this.matrixWorld=new W,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yt.setFromAxisAngle(e,t),this.quaternion.multiply(Yt),this}rotateOnWorldAxis(e,t){return Yt.setFromAxisAngle(e,t),this.quaternion.premultiply(Yt),this}rotateX(e){return this.rotateOnAxis(tn,e)}rotateY(e){return this.rotateOnAxis(nn,e)}rotateZ(e){return this.rotateOnAxis(rn,e)}translateOnAxis(e,t){return Jt.copy(e).applyQuaternion(this.quaternion),this.position.add(Jt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tn,e)}translateY(e){return this.translateOnAxis(nn,e)}translateZ(e){return this.translateOnAxis(rn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zt.copy(e):Zt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Qt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xt.lookAt(Qt,Zt,this.up):Xt.lookAt(Zt,Qt,this.up),this.quaternion.setFromRotationMatrix(Xt),r&&(Xt.extractRotation(r.matrixWorld),Yt.setFromRotationMatrix(Xt),this.quaternion.premultiply(Yt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(an),sn.child=e,this.dispatchEvent(sn),sn.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(on),cn.child=e,this.dispatchEvent(cn),cn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(an),sn.child=e,this.dispatchEvent(sn),sn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qt,e,$t),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qt,en,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ln.DEFAULT_UP=new H(0,1,0),ln.DEFAULT_MATRIX_AUTO_UPDATE=!0,ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=class extends ln{constructor(){super(),this.isGroup=!0,this.type=`Group`}},dn={type:`move`},fn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},hn={h:0,s:0,l:0};function gn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bt.workingColorSpace){if(e=st(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=gn(i,r,e+1/3),this.g=gn(i,r,e),this.b=gn(i,r,e-1/3)}return bt.colorSpaceToWorking(this,r),this}setStyle(e,t=ze){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ze){let n=pn[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xt(e.r),this.g=xt(e.g),this.b=xt(e.b),this}copyLinearToSRGB(e){return this.r=St(e.r),this.g=St(e.g),this.b=St(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ze){return bt.workingToColorSpace(_n.copy(this),e),Math.round(B(_n.r*255,0,255))*65536+Math.round(B(_n.g*255,0,255))*256+Math.round(B(_n.b*255,0,255))}getHexString(e=ze){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(_n.copy(this),t);let n=_n.r,r=_n.g,i=_n.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=ze){bt.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,r=_n.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(mn),this.setHSL(mn.h+e,mn.s+t,mn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mn),e.getHSL(hn);let n=ct(mn.h,hn.h,t),r=ct(mn.s,hn.s,t),i=ct(mn.l,hn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new G;G.NAMES=pn;var vn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new G(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yn=class extends ln{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gt,this.environmentIntensity=1,this.environmentRotation=new Gt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bn=new H,xn=new H,Sn=new H,Cn=new H,wn=new H,Tn=new H,En=new H,Dn=new H,On=new H,kn=new H,An=new jt,jn=new jt,Mn=new jt,Nn=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bn.subVectors(e,t),r.cross(bn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){bn.subVectors(r,t),xn.subVectors(n,t),Sn.subVectors(e,t);let a=bn.dot(bn),o=bn.dot(xn),s=bn.dot(Sn),c=xn.dot(xn),l=xn.dot(Sn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Cn)!==null&&Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Cn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Cn.x),s.addScaledVector(a,Cn.y),s.addScaledVector(o,Cn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return An.setScalar(0),jn.setScalar(0),Mn.setScalar(0),An.fromBufferAttribute(e,t),jn.fromBufferAttribute(e,n),Mn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(An,i.x),a.addScaledVector(jn,i.y),a.addScaledVector(Mn,i.z),a}static isFrontFacing(e,t,n,r){return bn.subVectors(n,t),xn.subVectors(e,t),bn.cross(xn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),bn.cross(xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wn.subVectors(r,n),Tn.subVectors(i,n),Dn.subVectors(e,n);let s=wn.dot(Dn),c=Tn.dot(Dn);if(s<=0&&c<=0)return t.copy(n);On.subVectors(e,r);let l=wn.dot(On),u=Tn.dot(On);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(wn,a);kn.subVectors(e,i);let f=wn.dot(kn),p=Tn.dot(kn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Tn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return En.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(En,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wn,a).addScaledVector(Tn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,In):In.fromBufferAttribute(r,t),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ln.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ln.copy(e.boundingBox)),Ln.applyMatrix4(e.matrixWorld),this.union(Ln)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wn),Gn.subVectors(this.max,Wn),Rn.subVectors(e.a,Wn),zn.subVectors(e.b,Wn),Bn.subVectors(e.c,Wn),Vn.subVectors(zn,Rn),Hn.subVectors(Bn,zn),Un.subVectors(Rn,Bn);let t=[0,-Vn.z,Vn.y,0,-Hn.z,Hn.y,0,-Un.z,Un.y,Vn.z,0,-Vn.x,Hn.z,0,-Hn.x,Un.z,0,-Un.x,-Vn.y,Vn.x,0,-Hn.y,Hn.x,0,-Un.y,Un.x,0];return!Jn(t,Rn,zn,Bn,Gn)||(t=[1,0,0,0,1,0,0,0,1],!Jn(t,Rn,zn,Bn,Gn))?!1:(Kn.crossVectors(Vn,Hn),t=[Kn.x,Kn.y,Kn.z],Jn(t,Rn,zn,Bn,Gn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fn=[new H,new H,new H,new H,new H,new H,new H,new H],In=new H,Ln=new Pn,Rn=new H,zn=new H,Bn=new H,Vn=new H,Hn=new H,Un=new H,Wn=new H,Gn=new H,Kn=new H,qn=new H;function Jn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){qn.fromArray(e,a);let o=i.x*Math.abs(qn.x)+i.y*Math.abs(qn.y)+i.z*Math.abs(qn.z),s=t.dot(qn),c=n.dot(qn),l=r.dot(qn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Yn=new H,Xn=new V,Zn=0,Qn=class extends nt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=We,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:ut(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyMatrix3(e),this.setXY(t,Xn.x,Xn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix3(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?dt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ft(e,this.array):Math.round(e*t)}},$n=class extends Qn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},er=class extends Qn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends Qn{constructor(e,t,n){super(new Float32Array(e),t,n)}},tr=new Pn,nr=new H,rr=new H,ir=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?tr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);let t=nr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(nr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(rr)),this.expandByPoint(nr.copy(e.center).sub(rr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ar=0,or=new W,sr=new ln,cr=new H,lr=new Pn,ur=new Pn,dr=new H,fr=class e extends nt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ar++}),this.uuid=ot(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ke(e)?er:$n)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return or.makeRotationFromQuaternion(e),this.applyMatrix4(or),this}rotateX(e){return or.makeRotationX(e),this.applyMatrix4(or),this}rotateY(e){return or.makeRotationY(e),this.applyMatrix4(or),this}rotateZ(e){return or.makeRotationZ(e),this.applyMatrix4(or),this}translate(e,t,n){return or.makeTranslation(e,t,n),this.applyMatrix4(or),this}scale(e,t,n){return or.makeScale(e,t,n),this.applyMatrix4(or),this}lookAt(e){return sr.lookAt(e),sr.updateMatrix(),this.applyMatrix4(sr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lr.setFromBufferAttribute(n),this.morphTargetsRelative?(dr.addVectors(this.boundingBox.min,lr.min),this.boundingBox.expandByPoint(dr),dr.addVectors(this.boundingBox.max,lr.max),this.boundingBox.expandByPoint(dr)):(this.boundingBox.expandByPoint(lr.min),this.boundingBox.expandByPoint(lr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(lr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ur.setFromBufferAttribute(n),this.morphTargetsRelative?(dr.addVectors(lr.min,ur.min),lr.expandByPoint(dr),dr.addVectors(lr.max,ur.max),lr.expandByPoint(dr)):(lr.expandByPoint(ur.min),lr.expandByPoint(ur.max))}lr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)dr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(dr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)dr.fromBufferAttribute(a,t),o&&(cr.fromBufferAttribute(e,t),dr.add(cr)),r=Math.max(r,n.distanceToSquared(dr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Qn(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Qn(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dr.fromBufferAttribute(e,t),dr.normalize(),e.setXYZ(t,dr.x,dr.y,dr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Qn(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=We,this.updateRanges=[],this.version=0,this.uuid=ot()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function mr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ot()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var hr=new H,gr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ut(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix4(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyNormalMatrix(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.transformDirection(e),this.setXYZ(t,hr.x,hr.y,hr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ze(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Qn(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ze(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?dt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ft(e,this.data.array):Math.round(e*t)}},_r=new H,vr=new H,yr=new U,br=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_r.subVectors(n,t).cross(vr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_r),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yr.getNormalMatrix(e),r=this.coplanarPoint(_r).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xr=0,Sr=class extends nt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=ot(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ue,this.stencilZFail=Ue,this.stencilZPass=Ue,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new br().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Cr=class extends Sr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new G(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wr,Tr=new H,Er=new H,Dr=new H,Or=new V,kr=new V,Ar=new W,jr=new H,Mr=new H,Nr=new H,Pr=new V,Fr=new V,Ir=new V,Lr=class extends ln{constructor(e=new Cr){if(super(),this.isSprite=!0,this.type=`Sprite`,wr===void 0){wr=new fr;let e=new pr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);wr.setIndex([0,1,2,0,2,3]),wr.setAttribute(`position`,new gr(e,3,0,!1)),wr.setAttribute(`uv`,new gr(e,2,3,!1))}this.geometry=wr,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Er.setFromMatrixScale(this.matrixWorld),Ar.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Dr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Dr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Rr(jr.set(-.5,-.5,0),Dr,a,Er,r,i),Rr(Mr.set(.5,-.5,0),Dr,a,Er,r,i),Rr(Nr.set(.5,.5,0),Dr,a,Er,r,i),Pr.set(0,0),Fr.set(1,0),Ir.set(1,1);let o=e.ray.intersectTriangle(jr,Mr,Nr,!1,Tr);if(o===null&&(Rr(Mr.set(-.5,.5,0),Dr,a,Er,r,i),Fr.set(0,1),o=e.ray.intersectTriangle(jr,Nr,Mr,!1,Tr),o===null))return;let s=e.ray.origin.distanceTo(Tr);s<e.near||s>e.far||t.push({distance:s,point:Tr.clone(),uv:Nn.getInterpolation(Tr,jr,Mr,Nr,Pr,Fr,Ir,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Rr(e,t,n,r,i,a){Or.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?kr.copy(Or):(kr.x=a*Or.x-i*Or.y,kr.y=i*Or.x+a*Or.y),e.copy(t),e.x+=kr.x,e.y+=kr.y,e.applyMatrix4(Ar)}var zr=new H,Br=new H,Vr=class extends ln{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type=`LOD`,Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let e=0,n=t.length;e<n;e++){let n=t[e];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,i=0;for(;i<r.length&&!(t<r[i].distance);i++);return r.splice(i,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let e=t.splice(n,1);return this.remove(e[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){zr.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(zr);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){zr.setFromMatrixPosition(e.matrixWorld),Br.setFromMatrixPosition(this.matrixWorld);let n=zr.distanceTo(Br)/e.zoom;t[0].object.visible=!0;let r,i;for(r=1,i=t.length;r<i;r++){let e=t[r].distance;if(t[r].object.visible&&(e-=e*t[r].hysteresis),n>=e)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}for(this._currentLevel=r-1;r<i;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.levels=[];let n=this.levels;for(let e=0,r=n.length;e<r;e++){let r=n[e];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}},Hr=new H,Ur=new H,Wr=new H,Gr=new H,Kr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hr.copy(this.origin).addScaledVector(this.direction,t),Hr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ur.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),Gr.copy(this.origin).sub(Ur);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Wr),o=Gr.dot(this.direction),s=-Gr.dot(Wr),c=Gr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ur).addScaledVector(Wr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Hr.subVectors(e.center,this.origin);let n=Hr.dot(this.direction),r=Hr.dot(Hr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Hr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=N*(le*D+P*A+ue*te);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qr=class extends Sr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jr=new W,Yr=new Kr,Xr=new ir,Zr=new H,Qr=new H,$r=new H,ei=new H,ti=new H,ni=new H,ri=new H,ii=new H,q=class extends ln{constructor(e=new fr,t=new qr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ni.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ti.fromBufferAttribute(s,e),a?ni.addScaledVector(ti,r):ni.addScaledVector(ti.sub(t),r))}t.add(ni)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(i),Yr.copy(e.ray).recast(e.near),Xr.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(Xr,Zr)===null||Yr.origin.distanceToSquared(Zr)>(e.far-e.near)**2)||(Jr.copy(i).invert(),Yr.copy(e.ray).applyMatrix4(Jr),(n.boundingBox===null||Yr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Yr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=oi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=oi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=oi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=oi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ai(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ii.copy(s),ii.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ii);return l<n.near||l>n.far?null:{distance:l,point:ii.clone(),object:e}}function oi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Qr),e.getVertexPosition(c,$r),e.getVertexPosition(l,ei);let u=ai(e,t,n,r,Qr,$r,ei,ri);if(u){let e=new H;Nn.getBarycoord(ri,Qr,$r,ei,e),i&&(u.uv=Nn.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=Nn.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=Nn.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};Nn.getNormal(Qr,$r,ei,t.normal),u.face=t,u.barycoord=e}return u}var si=class extends At{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ci=class extends Qn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},li=new W,ui=new W,di=[],fi=new Pn,pi=new W,mi=new q,hi=new ir,gi=class extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,pi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,li),fi.copy(e.boundingBox).applyMatrix4(li),this.boundingBox.union(fi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ir),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,li),hi.copy(e.boundingSphere).applyMatrix4(li),this.boundingSphere.union(hi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(mi.geometry=this.geometry,mi.material=this.material,mi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hi.copy(this.boundingSphere),hi.applyMatrix4(n),e.ray.intersectsSphere(hi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,li),ui.multiplyMatrices(n,li),mi.matrixWorld=ui,mi.raycast(e,di);for(let e=0,n=di.length;e<n;e++){let n=di[e];n.instanceId=i,n.object=this,t.push(n)}di.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new si(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_i=new ir,vi=new V(.5,.5),yi=new H,bi=class{constructor(e=new br,t=new br,n=new br,r=new br,i=new br,a=new br){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ge,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){return _i.center.set(0,0,0),_i.radius=.7071067811865476+vi.distanceTo(e.center),_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(yi.x=r.normal.x>0?e.max.x:e.min.x,yi.y=r.normal.y>0?e.max.y:e.min.y,yi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xi=new W,Si=class e{constructor(){this.coordinateSystem=Ge,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];xi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new bi),n[e].setFromProjectionMatrix(xi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new bi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ci=class extends Sr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wi=new H,Ti=new H,Ei=new W,Di=new Kr,Oi=new ir,ki=new H,Ai=new H,ji=class extends ln{constructor(e=new fr,t=new Ci){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)wi.fromBufferAttribute(t,e-1),Ti.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=wi.distanceTo(Ti);e.setAttribute(`lineDistance`,new K(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oi.copy(n.boundingSphere),Oi.applyMatrix4(r),Oi.radius+=i,e.ray.intersectsSphere(Oi)===!1)return;Ei.copy(r).invert(),Di.copy(e.ray).applyMatrix4(Ei);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Mi(this,e,Di,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Mi(this,e,Di,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Mi(this,e,Di,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Mi(this,e,Di,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Mi(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(wi.fromBufferAttribute(s,i),Ti.fromBufferAttribute(s,a),n.distanceSqToSegment(wi,Ti,ki,Ai)>r)return;ki.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ki);if(!(c<t.near||c>t.far))return{distance:c,point:Ai.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Ni=new H,Pi=new H,Fi=class extends ji{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Ni.fromBufferAttribute(t,e),Pi.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Ni.distanceTo(Pi);e.setAttribute(`lineDistance`,new K(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Ii=class extends At{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Li=class extends At{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ri=class extends At{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Et(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},zi=class extends Ri{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Bi=class extends At{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vi=class e extends fr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Hi=class e extends fr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new H,g=new H;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new K(o,3)),this.setAttribute(`normal`,new K(s,3)),this.setAttribute(`uv`,new K(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ui=class e extends fr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`normal`,new K(o,3)),this.setAttribute(`uv`,new K(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Wi=class e extends fr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gi=class e extends Wi{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ki=class e extends fr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},qi=class e extends Ki{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ji=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new W;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(B(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(B(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Yi=class extends Ji{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xi=class extends Yi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Zi(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Qi=new H,$i=new H,ea=new Zi,ta=new Zi,na=new Zi,ra=class extends Ji{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:($i.subVectors(r[0],r[1]).add(r[0]),c=$i);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Qi.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Qi),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ea.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ta.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),na.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ea.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ta.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),na.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ea.calc(s),ta.calc(s),na.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ia(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function aa(e,t){let n=1-e;return n*n*t}function oa(e,t){return 2*(1-e)*e*t}function sa(e,t){return e*e*t}function ca(e,t,n,r){return aa(e,t)+oa(e,n)+sa(e,r)}function la(e,t){let n=1-e;return n*n*n*t}function ua(e,t){let n=1-e;return 3*n*n*e*t}function da(e,t){return 3*(1-e)*e*e*t}function fa(e,t){return e*e*e*t}function pa(e,t,n,r,i){return la(e,t)+ua(e,n)+da(e,r)+fa(e,i)}var ma=class extends Ji{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(pa(e,r.x,i.x,a.x,o.x),pa(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ha=class extends Ji{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(pa(e,r.x,i.x,a.x,o.x),pa(e,r.y,i.y,a.y,o.y),pa(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ga=class extends Ji{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Ji{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Ji{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ca(e,r.x,i.x,a.x),ca(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Ji{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ca(e,r.x,i.x,a.x),ca(e,r.y,i.y,a.y),ca(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends Ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ia(o,s.x,c.x,l.x,u.x),ia(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},xa=Object.freeze({__proto__:null,ArcCurve:Xi,CatmullRomCurve3:ra,CubicBezierCurve:ma,CubicBezierCurve3:ha,EllipseCurve:Yi,LineCurve:ga,LineCurve3:_a,QuadraticBezierCurve:va,QuadraticBezierCurve3:ya,SplineCurve:ba}),Sa=class extends Ji{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new xa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new xa[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Ca=class extends Sa{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ga(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new va(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ma(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ba([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Yi(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wa=class extends Ca{constructor(e){super(e),this.uuid=ot(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Ca().fromJSON(n))}return this}};function Ta(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Ea(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Na(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Oa(a,o,n,s,c,l,0),o}function Ea(e,t,n,r,i){let a;if(i===ro(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=eo(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=eo(i/r|0,e[i],e[i+1],a);return a&&Ka(a,a.next)&&(to(a),a=a.next),a}function Da(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ka(n,n.next)||Ga(n.prev,n,n.next)===0)){if(to(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Oa(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ra(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Aa(e,r,i,a):ka(e))t.push(c.i,e.i,l.i),to(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=ja(Da(e),t),Oa(e,t,n,r,i,a,2)):o===2&&Ma(e,t,n,r,i,a):Oa(Da(e),t,n,r,i,a,1);break}}}function ka(e){let t=e.prev,n=e,r=e.next;if(Ga(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ua(i,s,a,c,o,l,m.x,m.y)&&Ga(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Aa(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ga(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ba(p,m,t,n,r),v=Ba(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ua(s,u,c,d,l,f,y.x,y.y)&&Ga(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ua(s,u,c,d,l,f,b.x,b.y)&&Ga(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ua(s,u,c,d,l,f,y.x,y.y)&&Ga(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ua(s,u,c,d,l,f,b.x,b.y)&&Ga(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ja(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ka(r,i)&&qa(r,n,n.next,i)&&Za(r,i)&&Za(i,r)&&(t.push(r.i,n.i,i.i),to(n),to(n.next),n=e=i),n=n.next}while(n!==e);return Da(n)}function Ma(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Wa(o,e)){let s=$a(o,e);o=Da(o,o.next),s=Da(s,s.next),Oa(o,t,n,r,i,a,0),Oa(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Na(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Ea(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Va(o))}i.sort(Pa);for(let e=0;e<i.length;e++)n=Fa(i[e],n);return n}function Pa(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Fa(e,t){let n=Ia(e,t);if(!n)return t;let r=$a(n,e);return Da(r,r.next),Da(n,n.next)}function Ia(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ka(e,n))return n;do{if(Ka(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ha(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Za(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&La(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function La(e,t){return Ga(e.prev,e,t.prev)<0&&Ga(t.next,e,e.next)<0}function Ra(e,t,n,r){let i=e;do i.z===0&&(i.z=Ba(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,za(i)}function za(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ba(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Va(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ha(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ua(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Ha(e,t,n,r,i,a,o,s)}function Wa(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Xa(e,t)&&(Za(e,t)&&Za(t,e)&&Qa(e,t)&&(Ga(e.prev,e,t.prev)||Ga(e,t.prev,t))||Ka(e,t)&&Ga(e.prev,e,e.next)>0&&Ga(t.prev,t,t.next)>0)}function Ga(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ka(e,t){return e.x===t.x&&e.y===t.y}function qa(e,t,n,r){let i=Ya(Ga(e,t,n)),a=Ya(Ga(e,t,r)),o=Ya(Ga(n,r,e)),s=Ya(Ga(n,r,t));return!!(i!==a&&o!==s||i===0&&Ja(e,n,t)||a===0&&Ja(e,r,t)||o===0&&Ja(n,e,r)||s===0&&Ja(n,t,r))}function Ja(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ya(e){return e>0?1:e<0?-1:0}function Xa(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&qa(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Za(e,t){return Ga(e.prev,e,e.next)<0?Ga(e,t,e.next)>=0&&Ga(e,e.prev,t)>=0:Ga(e,t,e.prev)<0||Ga(e,e.next,t)<0}function Qa(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function $a(e,t){let n=no(e.i,e.x,e.y),r=no(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function eo(e,t,n,r){let i=no(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function to(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function no(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ro(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var io=class{static triangulate(e,t,n=2){return Ta(e,t,n)}},ao=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];oo(e),so(n,e);let a=e.length;t.forEach(oo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,so(n,t[e]);let o=io.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function oo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function so(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var co=class e extends Ki{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},lo=class e extends fr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},uo=class e extends fr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new K(s,3)),this.setAttribute(`normal`,new K(c,3)),this.setAttribute(`uv`,new K(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},fo=class e extends fr{constructor(e=new wa([new V(0,.5),new V(-.5,-.5),new V(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new K(r,3)),this.setAttribute(`normal`,new K(i,3)),this.setAttribute(`uv`,new K(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;ao.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];ao.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=ao.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return po(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function po(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var mo=class e extends fr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ho(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(_o(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(_o(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function go(e){let t={};for(let n=0;n<e.length;n++){let r=ho(e[n]);for(let e in r)t[e]=r[e]}return t}function _o(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function vo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function yo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bt.workingColorSpace}var bo={clone:ho,merge:go},xo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,So=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Co=class extends Sr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xo,this.fragmentShader=So,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ho(e.uniforms),this.uniformsGroups=vo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new jt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new W().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wo=class extends Co{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},To=class extends Sr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Eo=class extends Sr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new G(16777215),this.specular=new G(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Do=class extends Sr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new G(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oo=class extends Sr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Re,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ko=class extends Sr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ao=class extends Ci{constructor(e){super(),this.isLineDashedMaterial=!0,this.type=`LineDashedMaterial`,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function jo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Mo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var No=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Po=class extends No{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ie,endingEnd:Ie}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Le:i=e,o=2*t-n;break;case I:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Le:a=e,s=2*n-t;break;case I:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Fo=class extends No{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Io=class extends No{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Lo=class extends No{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Bo(n,t,g,y,r);i[p]=Ro(x,o,_,b,m)}return i}};function Ro(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function zo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Bo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ro(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=zo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Vo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=jo(t,this.TimeBufferType),this.values=jo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:jo(e.times,Array),values:jo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Mo(e.settings)&&(n.settings={inTangents:jo(e.settings.inTangents,Array),outTangents:jo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Lo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ne:t=this.InterpolantFactoryMethodDiscrete;break;case Pe:t=this.InterpolantFactoryMethodLinear;break;case F:t=this.InterpolantFactoryMethodSmooth;break;case Fe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ne;case this.InterpolantFactoryMethodLinear:return Pe;case this.InterpolantFactoryMethodSmooth:return F;case this.InterpolantFactoryMethodBezier:return Fe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Mo(this.settings)&&(Ho(this.settings.inTangents,e),Ho(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Mo(this.settings)&&(Uo(this.settings.inTangents,e),Uo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&qe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===F,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Mo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Ho(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Uo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Vo.prototype.ValueTypeName=``,Vo.prototype.TimeBufferType=Float32Array,Vo.prototype.ValueBufferType=Float32Array,Vo.prototype.DefaultInterpolation=Pe;var Wo=class extends Vo{constructor(e,t,n){super(e,t,n)}};Wo.prototype.ValueTypeName=`bool`,Wo.prototype.ValueBufferType=Array,Wo.prototype.DefaultInterpolation=Ne,Wo.prototype.InterpolantFactoryMethodLinear=void 0,Wo.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}};Go.prototype.ValueTypeName=`color`;var Ko=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}};Ko.prototype.ValueTypeName=`number`;var qo=class extends No{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Jo=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}};Jo.prototype.ValueTypeName=`quaternion`,Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Vo{constructor(e,t,n){super(e,t,n)}};Yo.prototype.ValueTypeName=`string`,Yo.prototype.ValueBufferType=Array,Yo.prototype.DefaultInterpolation=Ne,Yo.prototype.InterpolantFactoryMethodLinear=void 0,Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Vo{constructor(e,t,n,r){super(e,t,n,r)}};Xo.prototype.ValueTypeName=`vector`;var Zo={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Qo(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Qo(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Qo(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var $o=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},es=class{constructor(e){this.manager=e===void 0?$o:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};es.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var ts=new WeakMap,ns=class extends es{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Zo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=ts.get(a);e===void 0&&(e=[],ts.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Je(`img`);function s(){l(),t&&t(this);let n=ts.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}ts.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Zo.remove(`image:${e}`);let n=ts.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}ts.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Zo.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},rs=class extends es{constructor(e){super(e)}load(e,t,n,r){let i=new At,a=new ns(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},is=class extends ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},as=class extends is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},os=new W,ss=new H,cs=new H,ls=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new W,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ss.setFromMatrixPosition(e.matrixWorld),t.position.copy(ss),cs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cs),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){os.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(os,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(os)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},us=new H,ds=new pt,fs=new H,ps=class extends ln{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new W,this.projectionMatrix=new W,this.projectionMatrixInverse=new W,this.coordinateSystem=Ge,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(us,ds,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(us,ds,fs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(us,ds,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(us,ds,fs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ms=new H,hs=new V,gs=new V,_s=class extends ps{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=at*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(it*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return at*2*Math.atan(Math.tan(it*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,hs,gs),t.subVectors(gs,hs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(it*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vs=class extends ps{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ys=class extends ls{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bs=class extends is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new ys}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},xs=class extends is{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},Ss=-90,Cs=1,ws=class extends ln{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _s(Ss,Cs,e,t);r.layers=this.layers,this.add(r);let i=new _s(Ss,Cs,e,t);i.layers=this.layers,this.add(i);let a=new _s(Ss,Cs,e,t);a.layers=this.layers,this.add(a);let o=new _s(Ss,Cs,e,t);o.layers=this.layers,this.add(o);let s=new _s(Ss,Cs,e,t);s.layers=this.layers,this.add(s);let c=new _s(Ss,Cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ts=class extends _s{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Es=`\\[\\]\\.:\\/`,Ds=RegExp(`[\\[\\]\\.:\\/]`,`g`),Os=`[^\\[\\]\\.:\\/]`,ks=`[^`+Es.replace(`\\.`,``)+`]`,As=`((?:WC+[\\/:])*)`.replace(`WC`,Os),js=`(WCOD+)?`.replace(`WCOD`,ks),Ms=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Os),Ns=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Os),Ps=RegExp(`^`+As+js+Ms+Ns+`$`),Fs=[`material`,`materials`,`bones`,`map`],Is=class{constructor(e,t,n){let r=n||Ls.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ls=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ds,``)}static parseTrackName(e){let t=Ps.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Fs.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;z(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ls.Composite=Is,Ls.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ls.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ls.prototype.GetterByBindingType=[Ls.prototype._getValue_direct,Ls.prototype._getValue_array,Ls.prototype._getValue_arrayElement,Ls.prototype._getValue_toArray],Ls.prototype.SetterByBindingTypeAndVersioning=[[Ls.prototype._setValue_direct,Ls.prototype._setValue_direct_setNeedsUpdate,Ls.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ls.prototype._setValue_array,Ls.prototype._setValue_array_setNeedsUpdate,Ls.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ls.prototype._setValue_arrayElement,Ls.prototype._setValue_arrayElement_setNeedsUpdate,Ls.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ls.prototype._setValue_fromArray,Ls.prototype._setValue_fromArray_setNeedsUpdate,Ls.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rs=new W,zs=class{constructor(e,t,n=0,r=1/0){this.ray=new Kr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Kt,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Rs.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rs),this}intersectObject(e,t=!0,n=[]){return Vs(e,this,n,t),n.sort(Bs),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Vs(e[r],this,n,t);return n.sort(Bs),n}};function Bs(e,t){return e.distance-t.distance}function Vs(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Vs(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Hs(e,t,n,r){let i=Us(r);switch(n){case S:return e*t;case D:return e*t/i.components*i.byteLength;case O:return e*t/i.components*i.byteLength;case k:return e*t*2/i.components*i.byteLength;case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:return e*t*4/i.components*i.byteLength;case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*8;case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Us(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Ws(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Gs(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Y={common:{diffuse:{value:new G(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new G(16777215)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},Ks={basic:{uniforms:go([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:go([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:go([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:go([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:go([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new G(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:go([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:go([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:go([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:go([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:go([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:go([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:go([Y.common,Y.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:go([Y.lights,Y.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};Ks.physical={uniforms:go([Ks.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var qs={r:0,b:0,g:0},Js=new W,Ys=new U;Ys.set(-1,0,0,0,1,0,0,0,1);function Xs(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new q(new Vi(1,1,1),new Co({name:`BackgroundCubeMaterial`,uniforms:ho(Ks.backgroundCube.uniforms),vertexShader:Ks.backgroundCube.vertexShader,fragmentShader:Ks.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Js.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ys),l.material.toneMapped=bt.getTransfer(i.colorSpace)!==He,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new lo(2,2),new Co({name:`BackgroundMaterial`,uniforms:ho(Ks.background.uniforms),vertexShader:Ks.background.vertexShader,fragmentShader:Ks.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=bt.getTransfer(i.colorSpace)!==He,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(qs,yo(e)),n.buffers.color.setClear(qs.r,qs.g,qs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Zs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Qs(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function $s(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(R(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function ec(e){let t=this,n=null,r=0,i=!1,a=!1,o=new br,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var tc=class extends Nt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ii(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Vi(5,5,5),i=new Co({name:`CubemapFromEquirect`,uniforms:ho(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new ws(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},nc=256,rc=3,ic=20,ac=256,oc=16,sc=3,cc=new H,lc=new G,uc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ws(1,10,null),this._boxMesh=new q(new Vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=cc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(lc));let h=new ws(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nc,lt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?nc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=dc(e,!1,!1),n=Math.log2(e)-rc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=_c()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pc(),this._integrationMaterial=mc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/oc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-sc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ac*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function dc(e,t,n){return new tc(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:Be,depthBuffer:n})}function fc(e,t,n){return new Co({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function pc(){return fc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ac}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function mc(){return fc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:oc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function hc(){return fc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ic}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function gc(){return fc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _c(){return fc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new tc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new uc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new uc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function yc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&$e(`WebGLRenderer: `+e+` extension not supported.`),t}}}function bc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?er:$n)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function xc(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Sc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Cc(e,t,n){let r=new WeakMap,i=new jt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Pt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new V(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function wc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Tc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ec(e,t,n,r,i,a){let o=new Nt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new fr;u.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let d=new wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new q(u,d),p=new vs(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Nt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Nt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ri(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},bt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Tc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Dc=new At,Oc=new Ri(1,1),kc=new zi(1),Ac=new Pt,jc=new Ft,Mc=new Ii,Nc=[],Pc=[],Fc=new Float32Array(16),Ic=new Float32Array(9),Lc=new Float32Array(4);function Rc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Nc[i];if(a===void 0&&(a=new Float32Array(i),Nc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function zc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Bc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Vc(e,t){let n=Pc[t];n===void 0&&(n=new Int32Array(t),Pc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Hc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zc(n,t))return;e.uniform2fv(this.addr,t),Bc(n,t)}}function Wc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(zc(n,t))return;e.uniform3fv(this.addr,t),Bc(n,t)}}function Gc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zc(n,t))return;e.uniform4fv(this.addr,t),Bc(n,t)}}function Kc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Bc(n,t)}else{if(zc(n,r))return;Lc.set(r),e.uniformMatrix2fv(this.addr,!1,Lc),Bc(n,r)}}function qc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Bc(n,t)}else{if(zc(n,r))return;Ic.set(r),e.uniformMatrix3fv(this.addr,!1,Ic),Bc(n,r)}}function Jc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Bc(n,t)}else{if(zc(n,r))return;Fc.set(r),e.uniformMatrix4fv(this.addr,!1,Fc),Bc(n,r)}}function Yc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Xc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zc(n,t))return;e.uniform2iv(this.addr,t),Bc(n,t)}}function Zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(zc(n,t))return;e.uniform3iv(this.addr,t),Bc(n,t)}}function Qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zc(n,t))return;e.uniform4iv(this.addr,t),Bc(n,t)}}function $c(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function el(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zc(n,t))return;e.uniform2uiv(this.addr,t),Bc(n,t)}}function tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(zc(n,t))return;e.uniform3uiv(this.addr,t),Bc(n,t)}}function nl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zc(n,t))return;e.uniform4uiv(this.addr,t),Bc(n,t)}}function rl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function il(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?rl(Oc):Dc,n.setTexture2D(t||a,i)}function al(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||jc,i)}function ol(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?rl(kc):Mc,n.setTextureCube(t||a,i)}function sl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ac,i)}function cl(e){switch(e){case 5126:return Hc;case 35664:return Uc;case 35665:return Wc;case 35666:return Gc;case 35674:return Kc;case 35675:return qc;case 35676:return Jc;case 5124:case 35670:return Yc;case 35667:case 35671:return Xc;case 35668:case 35672:return Zc;case 35669:case 35673:return Qc;case 5125:return $c;case 36294:return el;case 36295:return tl;case 36296:return nl;case 35678:case 36198:case 36298:case 36306:case 35682:return il;case 35679:case 36299:case 36307:return al;case 35680:case 36300:case 36308:case 36293:return ol;case 36289:case 36303:case 36311:case 36292:return sl}}function ll(e,t){e.uniform1fv(this.addr,t)}function ul(e,t){let n=Rc(t,this.size,2);e.uniform2fv(this.addr,n)}function dl(e,t){let n=Rc(t,this.size,3);e.uniform3fv(this.addr,n)}function fl(e,t){let n=Rc(t,this.size,4);e.uniform4fv(this.addr,n)}function pl(e,t){let n=Rc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ml(e,t){let n=Rc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function hl(e,t){let n=Rc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function gl(e,t){e.uniform1iv(this.addr,t)}function _l(e,t){e.uniform2iv(this.addr,t)}function vl(e,t){e.uniform3iv(this.addr,t)}function yl(e,t){e.uniform4iv(this.addr,t)}function bl(e,t){e.uniform1uiv(this.addr,t)}function xl(e,t){e.uniform2uiv(this.addr,t)}function Sl(e,t){e.uniform3uiv(this.addr,t)}function Cl(e,t){e.uniform4uiv(this.addr,t)}function wl(e,t,n){let r=this.cache,i=t.length,a=Vc(n,i);zc(r,a)||(e.uniform1iv(this.addr,a),Bc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?rl(Oc):Dc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Tl(e,t,n){let r=this.cache,i=t.length,a=Vc(n,i);zc(r,a)||(e.uniform1iv(this.addr,a),Bc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||jc,a[e])}function El(e,t,n){let r=this.cache,i=t.length,a=Vc(n,i);zc(r,a)||(e.uniform1iv(this.addr,a),Bc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?rl(kc):Mc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Dl(e,t,n){let r=this.cache,i=t.length,a=Vc(n,i);zc(r,a)||(e.uniform1iv(this.addr,a),Bc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ac,a[e])}function Ol(e){switch(e){case 5126:return ll;case 35664:return ul;case 35665:return dl;case 35666:return fl;case 35674:return pl;case 35675:return ml;case 35676:return hl;case 5124:case 35670:return gl;case 35667:case 35671:return _l;case 35668:case 35672:return vl;case 35669:case 35673:return yl;case 5125:return bl;case 36294:return xl;case 36295:return Sl;case 36296:return Cl;case 35678:case 36198:case 36298:case 36306:case 35682:return wl;case 35679:case 36299:case 36307:return Tl;case 35680:case 36300:case 36308:case 36293:return El;case 36289:case 36303:case 36311:case 36292:return Dl}}var kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cl(t.type)}},Al=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ol(t.type)}},jl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ml=/(\w+)(\])?(\[|\.)?/g;function Nl(e,t){e.seq.push(t),e.map[t.id]=t}function Pl(e,t,n){let r=e.name,i=r.length;for(Ml.lastIndex=0;;){let a=Ml.exec(r),o=Ml.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Nl(n,l===void 0?new kl(s,e,t):new Al(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new jl(s),Nl(n,e)),n=e}}}var Fl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Pl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Il(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ll=37297,Rl=0;function zl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Bl=new U;function Vl(e){bt._getMatrix(Bl,bt.workingColorSpace,e);let t=`mat3( ${Bl.elements.map(e=>e.toFixed(4))} )`;switch(bt.getTransfer(e)){case Ve:return[t,`LinearTransferOETF`];case He:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Hl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+zl(e.getShaderSource(t),r)}return i}function Ul(e,t){let n=Vl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Wl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Gl(e,t){let n=Wl[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Kl=new H;function ql(){return bt.getLuminanceCoefficients(Kl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Kl.x.toFixed(4)}, ${Kl.y.toFixed(4)}, ${Kl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Jl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Zl).join(`
`)}function Yl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Xl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Zl(e){return e!==``}function Ql(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $l(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var eu=/^[ \t]*#include +<([\w\d./]+)>/gm;function tu(e){return e.replace(eu,nu)}function nu(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return tu(n)}var ru=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iu(e){return e.replace(ru,au)}function au(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ou(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var su={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function cu(e){return su[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var lu={302:`ENVMAP_MODE_REFRACTION`};function uu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:lu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var du={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function fu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:du[e.combine]||`ENVMAP_BLENDING_NONE`}function pu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=cu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=uu(n),d=fu(n),f=Jl(n),p=Yl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Zl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Zl).join(`
`),g.length>0&&(g+=`
`)):(h=[ou(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Zl).join(`
`),g=[ou(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:Gl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,Ul(`linearToOutputTexel`,n.outputColorSpace),ql(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Zl).join(`
`)),o=tu(o),o=Ql(o,n),o=$l(o,n),s=tu(s),s=Ql(s,n),s=$l(s,n),o=iu(o),s=iu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Il(i,i.VERTEX_SHADER,v),x=Il(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Hl(i,b,`vertex`),n=Hl(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Fl(i,m),w=Xl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Ll)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Rl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var mu=0,hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gu(e),t.set(e,n)),n}},gu=class{constructor(e){this.id=mu++,this.code=e,this.usedTimes=0}};function _u(e){return e===1030||e===37490||e===36285}function vu(e,t,n,r,i,a){let o=new Kt,s=new hu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Ks[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ve&&!!i.transmissionMap,Me=ve&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,F=i.alphaTest>0,Fe=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=e.toneMapping);let I=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?I.length-1:null,envMapSize:re?I[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&_u(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ve,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:F,alphaHash:Fe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&bt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&bt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ks[t];n=bo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new pu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function yu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function bu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Su(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||bu),r.length>1&&r.sort(t||xu),i.length>1&&i.sort(t||xu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Cu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Su,e.set(t,[i])):n>=r.length?(i=new Su,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function wu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new G};break;case`SpotLight`:n={position:new H,direction:new H,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function Tu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Eu=0;function Du(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ou(e){let t=new wu,n=Tu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new W,o=new W;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Du);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Eu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ku(e){let t=new Ou(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Au(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ku(e),t.set(n,[a])):r>=i.length?(a=new ku(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ju=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Nu=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Pu=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Fu=new W,Iu=new H,Lu=new H;function Ru(e,t,n){let i=new bi,a=new V,s=new V,c=new jt,l=new Oo,u=new ko,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Co({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:ju,fragmentShader:Mu}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new fr;y.setAttribute(`position`,new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new q(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Nt(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Ri(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new tc(a.x),p.map.depthTexture=new zi(a.x,m)):(p.map=new Nt(a.x,a.y),p.map.depthTexture=new Ri(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&4294967294?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Iu.setFromMatrixPosition(d.matrixWorld),e.position.copy(Iu),Lu.copy(e.position),Lu.add(Nu[t]),e.up.copy(Pu[t]),e.lookAt(Lu),e.updateMatrixWorld(),n.makeTranslation(-Iu.x,-Iu.y,-Iu.z),Fu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Fu,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Nt(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function zu(e,t){function n(){let t=!1,n=new jt,r=null,i=new jt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=M>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new jt().fromArray(ie),se=new jt().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),P(e.CULL_FACE),ge(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(te&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+j-1),N!==t&&(e.activeTexture(t),N=t)}function we(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+j-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function F(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function I(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function L(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:F,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:L,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:I,reset:ze}}function Bu(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new V,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Je(`canvas`)}function O(e,t,n){let r=1,i=ze(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Ve:bt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),P(e)}function se(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}function ce(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&le(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function le(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function P(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let ue=0;function de(){ue=0}function fe(){return ue}function pe(e){ue=e}function me(){let e=ue;return e>=p.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ue+=1,e}function he(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ge(e,t){let n=f.get(e);if(e.isVideoTexture&&Re(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{De(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function _e(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?De(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))}function ve(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?De(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)}function ye(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?Oe(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let be={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},xe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},Se={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function Ce(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,be[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,be[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,be[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,xe[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,xe[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,Se[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function we(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=he(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&le(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function Te(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Ee(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=Te(r.start,t.width,4),c=Te(n.start,t.width,4);r.start<=o+1&&s===c&&Te(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function De(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=we(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=bt.getPrimaries(bt.workingColorSpace),n=t.colorSpace===``?null:bt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=L(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);Ce(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&Ee(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Hs(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Hs(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=ze(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=ze(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Oe(e,t,n){if(t.image.length!==6)return;let r=we(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=bt.getPrimaries(bt.workingColorSpace),o=t.colorSpace===``?null:bt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=L(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);Ce(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=ze(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ke(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),I(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Le(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ae(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;I(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Le(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Le(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);I(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Le(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Le(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function je(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?ye(t.depthTexture,0):ge(t.depthTexture,0);let o=i.__webglTexture,s=Le(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)I(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)I(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Me(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)je(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?je(t.__webglFramebuffer[0],e,0):je(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Ae(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Ae(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ne(e,t,n){let r=f.get(e);t!==void 0&&ke(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Me(e)}function Pe(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ie),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&I(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Le(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Ae(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),Ce(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ke(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ke(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),Ce(o,r),ke(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),Ce(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)ke(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else ke(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Me(e)}function F(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}}let Fe=[];function Ie(e){if(e.samples>0){if(I(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Fe.length=0,Fe.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Fe.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Fe))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}}function Le(e){return Math.min(p.maxSamples,e.samples)}function I(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Re(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function L(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(bt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function ze(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=me,this.resetTextureUnits=de,this.getTextureUnits=fe,this.setTextureUnits=pe,this.setTexture2D=ge,this.setTexture2DArray=_e,this.setTexture3D=ve,this.setTextureCube=ye,this.rebindTextures=Ne,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=I,this.dispose=se}function Vu(e,t){function n(n,r=``){let i,a=bt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Hu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uu=`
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

}`,Wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Bi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Co({vertexShader:Hu,fragmentShader:Uu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new lo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gu=class extends nt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Wu,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new V,k=null,A=null,ee=new _s;ee.viewport=new jt;let j=new _s;j.viewport=new jt;let te=[ee,j],M=new Ts,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new fn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new fn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new fn,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Nt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Ri(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Nt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=at*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null;function le(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new _s,o.layers.enable(n),o.viewport=new jt,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Bi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let P=new Ws;P.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},Ku=new W,qu=new U;qu.set(-1,0,0,0,1,0,0,0,1);function Ju(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,yo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ku.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(qu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Yu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Xu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zu=null;function Qu(){return Zu===null&&(Zu=new si(Xu,16,16,k,g),Zu.name=`DFG_LUT`,Zu.minFilter=o,Zu.magFilter=o,Zu.wrapS=t,Zu.wrapT=t,Zu.generateMipmaps=!1,Zu.needsUpdate=!0),Zu}var $u=class{constructor(e={}){let{canvas:t=Ye(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=ze;let ce=0,le=0,P=null,ue=-1,de=null,fe=new jt,pe=new jt,me=null,he=new G(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new jt(0,0,_e,ve),Ce=new jt(0,0,_e,ve),we=!1,Te=new bi,Ee=new Si,De=!1,Oe=!1,ke=new W,Ae=new H,je=new jt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return P===null?ye:1}let F=n;function Fe(e,n){return t.getContext(e,n)}let Ie,Le,I,Re,L,Be,Ve,He,Ue,We,Ke,qe,Je,Xe,Qe,$e,tt,nt,rt,it,at,ot,B;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,lt,!1),t.addEventListener(`webglcontextrestored`,ut,!1),t.addEventListener(`webglcontextcreationerror`,dt,!1),F===null){let t=`webgl2`;if(F=Fe(t,e),F===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}st()}catch(e){throw t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),z(`WebGLRenderer: `+e.message),e}function st(){Ie=new yc(F),Ie.init(),at=new Vu(F,Ie),Le=new $s(F,Ie,e,at),I=new zu(F,Ie),Le.reversedDepthBuffer&&h&&I.buffers.depth.setReversed(!0),ae=F.createFramebuffer(),oe=F.createFramebuffer(),se=F.createFramebuffer(),Re=new Sc(F),L=new yu,Be=new Bu(F,Ie,I,L,Le,at,Re),Ve=new vc(N),He=new Gs(F),ot=new Zs(F,He),Ue=new bc(F,He,Re,ot),We=new wc(F,Ue,He,ot,Re),nt=new Cc(F,Le,Be),Qe=new ec(L),Ke=new vu(N,Ve,Ie,Le,ot,Qe),qe=new Ju(N,L),Je=new Cu,Xe=new Au(Ie),tt=new Xs(N,Ve,I,We,x,s),$e=new Ru(N,We,Le),B=new Yu(F,Re,Le,I),rt=new Qs(F,Ie,Re),it=new xc(F,Ie,Re),Re.programs=Ke.programs,N.capabilities=Le,N.extensions=Ie,N.properties=L,N.renderLists=Je,N.shadowMap=$e,N.state=I,N.info=Re}S!==1009&&(ne=new Ec(S,t.width,t.height,o,r,i));let ct=new Gu(N,F);this.xr=ct,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){ct.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=C.has(t)}if(e){let e=P.texture.type,t=w.has(e),n=tt.getClearColor(),r=tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),tt.dispose(),Je.dispose(),Xe.dispose(),Be.dispose(),L.dispose(),Ve.dispose(),We.dispose(),Ue.dispose(),ot.dispose(),B.dispose(),Ke.dispose(),ct.dispose(),ct.removeEventListener(`sessionstart`,gt),ct.removeEventListener(`sessionend`,_t),vt.stop()};function lt(e){e.preventDefault(),Ze(`WebGLRenderer: Context Lost.`),re=!0}function ut(){Ze(`WebGLRenderer: Context Restored.`),re=!1;let e=Re.autoReset,t=$e.enabled,n=$e.autoUpdate,r=$e.needsUpdate,i=$e.type;st(),Re.autoReset=e,$e.enabled=t,$e.autoUpdate=n,$e.needsUpdate=r,$e.type=i}function dt(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ft(e){let t=e.target;t.removeEventListener(`dispose`,ft),V(t)}function V(e){pt(e),L.remove(e)}function pt(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Ke.releaseProgram(e)}),e.isShaderMaterial&&Ke.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=At(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ue.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ot.setup(i,r,s,n,c);let h,g=rt;if(c!==null&&(h=He.get(c),g=it,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?He.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mt(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),De===!0&&Qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Et(e,t,r),e.side=0,e.needsUpdate=!0,Et(e,t,r),e.side=2):Et(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),j=Xe.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ie!==null&&ie.updateLights(j.state.lightsArray),Oe=this.localClippingEnabled,De=Qe.init(this.clippingPlanes,Oe),De===!0&&Qe.setGlobalState(this.clippingPlanes,t),ie!==null&&$e.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mt(o,n,t,e),r.add(o)}else mt(i,n,t,e),r.add(i)}}),j=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ht=null;function U(e){ht&&ht(e)}function gt(){vt.stop()}function _t(){vt.start()}let vt=new Ws;vt.setAnimationLoop(U),typeof self<`u`&&vt.setContext(self),this.setAnimationLoop=function(e){ht=e,ct.setAnimationLoop(e),e===null?vt.stop():vt.start()},ct.addEventListener(`sessionstart`,gt),ct.addEventListener(`sessionend`,_t),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=ct.enabled===!0&&ct.isPresenting===!0,r=ne!==null&&(P===null||n)&&ne.begin(N,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(t),t=ct.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,P),j=Xe.get(e,M.length),j.init(t),j.state.textureUnits=Be.getTextureUnits(),M.push(j),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,Ge,t.reversedDepth),Oe=this.localClippingEnabled,De=Qe.init(this.clippingPlanes,Oe),k=Je.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&yt(e,t,-1/0,N.sortObjects)}yt(e,t,0,N.sortObjects),k.finish(),ie!==null&&ie.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(be,xe),Ne=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Ne&&tt.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&Qe.beginShadows();let i=j.state.shadowsArray;if($e.render(i,e,t),De===!0&&Qe.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];St(n,r,e,a)}Ne&&tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xt(k,e,n,n.viewport)}}else r.length>0&&St(n,r,e,t),Ne&&tt.render(e),xt(k,e,t)}P!==null&&le===0&&(Be.updateMultisampleRenderTarget(P),Be.updateRenderTargetMipmap(P)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),ot.resetDefaultState(),ue=-1,de=null,M.pop(),M.length>0?(j=M[M.length-1],Be.setTextureUnits(j.state.textureUnits),De===!0&&Qe.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()};function yt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=We.update(e),a=e.material;a.visible&&k.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=We.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,je.z,s,t)}}else a.visible&&k.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yt(i[e],t,n,r)}function xt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),De===!0&&Qe.setGlobalState(N.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&Ct(i,t,n),a.length>0&&Ct(a,t,n),o.length>0&&Ct(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function St(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new Nt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Le.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(he),ge=N.getClearAlpha(),ge<1&&N.setClearColor(16777215,.5),N.clear(),Ne&&tt.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),De===!0&&Qe.setGlobalState(N.clippingPlanes,r),Ct(e,n,r),Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(he,ge),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Ct(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wt(o,t,n,s,l,c)}}function wt(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Tt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Et(e,t,n){t.isScene!==!0&&(t=Me);let r=L.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Ke.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Ke.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ft),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return kt(e,s),d}else s.uniforms=Ke.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=Ke.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Qe.uniform),kt(e,s),r.needsLights=Pt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tt(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Dt(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Et(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Ot(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Fl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function kt(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function At(e,t,n,r,i){t.isScene!==!0&&(t=Me),Be.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?N.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:bt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=j.state.lights;if(De===!0&&(Oe===!0||e!==de)){let t=e===de&&r.id===ue;Qe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Qe.numPlanes||v.numIntersection!==Qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Tt(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Dt(r,t,i,s,h):Et(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(I.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(F,`projectionMatrix`,e.projectionMatrix),E.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(F,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&E.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(F,`sunShadowMap`,y.state.sunShadowMap,Be),y.state.directionalShadowMap.length>0&&E.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,Be),y.state.spotShadowMap.length>0&&E.setValue(F,`spotShadowMap`,y.state.spotShadowMap,Be),y.state.pointShadowMap.length>0&&E.setValue(F,`pointShadowMap`,y.state.pointShadowMap,Be)),i.isSkinnedMesh){E.setOptional(F,i,`bindMatrix`),E.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(F,`boneTexture`,e.boneTexture,Be))}i.isBatchedMesh&&(E.setOptional(F,i,`batchingTexture`),E.setValue(F,`batchingTexture`,i._matricesTexture,Be),E.setOptional(F,i,`batchingIdTexture`),E.setValue(F,`batchingIdTexture`,i._indirectTexture,Be),E.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(F,`batchingColorTexture`,i._colorsTexture,Be));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&nt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Qu()),w){if(E.setValue(F,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Mt(O,T),a&&r.fog===!0&&qe.refreshFogUniforms(O,a),qe.refreshMaterialUniforms(O,r,ye,ve,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Fl.upload(F,Ot(v),O,Be)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Fl.upload(F,Ot(v),O,Be),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(F,`center`,i.center),E.setValue(F,`modelViewMatrix`,i.modelViewMatrix),E.setValue(F,`normalMatrix`,i.normalMatrix),E.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];B.update(n,S),B.bind(n,S)}}return S}function Mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Pt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)Be.setupRenderTarget(e);else if(o.__hasExternalTextures)Be.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Be.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Be.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ae),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Ft(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Ft(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,at.convert(c),at.convert(l),a)}finally{let e=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=Ft(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,at.convert(l),at.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await et(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Be.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=at.convert(t.format),_=at.convert(t.type),v;t.isData3DTexture?(Be.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Be.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(Be.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,oe),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&Be.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Be.setTextureCube(e,0):e.isData3DTexture?Be.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Be.setTexture2DArray(e,0):Be.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,I.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ge}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};function ed(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var td=(e,t,n)=>e<t?t:e>n?n:e,nd=(e=0,t=0,n=0)=>({x:e,y:t,z:n}),rd=e=>Math.hypot(e.x,e.y,e.z),id=(e,t)=>({x:e.y*t.z-e.z*t.y,y:e.z*t.x-e.x*t.z,z:e.x*t.y-e.y*t.x});function ad(e){return{x:Math.sin(e),z:-Math.cos(e)}}function od(e,t){return Math.atan2(e,-t)}function sd(e){for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}var cd=40,ld=56,ud=27,dd=9,fd=3.6,pd=12,md=40,hd=30,gd=72,_d=22,vd=46,yd=.35,bd=3.2,xd={low:.6,normal:1,high:1.6},Sd={near:.75,normal:1,far:1.35},Cd=class{cam=new _s(cd,1,.3,6e3);mode=`aim`;zoom=1;heightMul=1;distMul=1;pan={x:0,z:0};target=new H;yaw=0;pitch=ud*Math.PI/180;dist=_d;aspectMul=1;wTarget=new H;wYaw=0;wPitch=this.pitch;wDist=this.dist;resize(e,t){let n=e/Math.max(1,t);this.cam.aspect=n,this.cam.fov=n<1?ld:cd,this.cam.updateProjectionMatrix(),this.aspectMul=n<1?td(1.25/n,1.2,2.2)*.75:1}addZoom(e){e!==0&&(this.zoom=td(this.zoom*.88**e,yd,bd))}addPan(e,t,n){if(e===0&&t===0)return;let r=2*this.dist*Math.tan(this.cam.fov/2*Math.PI/180)/Math.max(1,n),i=ad(this.yaw),a={x:-i.z,z:i.x};this.pan.x-=(a.x*e-i.x*t/Math.sin(this.pitch))*r,this.pan.z-=(a.z*e-i.z*t/Math.sin(this.pitch))*r;let o=Math.hypot(this.pan.x,this.pan.z);o>400&&(this.pan.x*=400/o,this.pan.z*=400/o)}resetPan(){this.pan.x=0,this.pan.z=0}aim(e,t,n,r,i=0){this.mode=`aim`;let a=ad(r),o=this.zoom*this.aspectMul,s=dd*o*this.distMul,c=fd*o*this.heightMul*Math.sqrt(this.distMul)+.6,l=e-a.x*s+this.pan.x,u=t+c,d=n-a.z*s+this.pan.z,f=this.cam.aspect<1?pd*.55:pd,p=Math.atan2(c,s)-f*Math.PI/180+Math.atan(i)*.6,m=md;this.wTarget.set(l+a.x*Math.cos(p)*m,u-Math.sin(p)*m,d+a.z*Math.cos(p)*m),this.wYaw=r,this.wPitch=p,this.wDist=m}follow(e,t,n,r,i){this.mode=`follow`;let a=Math.max(0,t-r);this.wTarget.set(e,r+a*.55,n),this.wYaw=i,this.wPitch=hd*Math.sqrt(this.heightMul)*Math.PI/180+Math.min(.18,a*.004),this.wDist=(vd+a*.6)*this.zoom*this.aspectMul*this.distMul}top(e,t,n,r,i,a,o){this.mode=`top`,this.wTarget.set((e+r)/2+this.pan.x,(t+i)/2,(n+a)/2+this.pan.z);let s=Math.hypot(r-e,a-n);this.wYaw=o,this.wPitch=gd*Math.PI/180,this.wDist=td(s*1.5+40,60,800)*this.zoom*this.aspectMul}free(e,t,n,r,i,a){this.mode=`free`,this.wTarget.set(e,t,n),this.wYaw=r,this.wPitch=i*Math.PI/180,this.wDist=a*this.aspectMul}snap(){this.target.copy(this.wTarget),this.yaw=this.wYaw,this.pitch=this.wPitch,this.dist=this.wDist,this.apply()}update(e){let t=this.mode===`follow`?4.5:(this.mode,6),n=1-Math.exp(-t*e);this.target.lerp(this.wTarget,n),this.yaw+=sd(this.wYaw-this.yaw)*(1-Math.exp(-(this.mode===`aim`?14:3)*e)),this.pitch+=(this.wPitch-this.pitch)*(1-Math.exp(-4*e)),this.dist+=(this.wDist-this.dist)*(1-Math.exp(-4*e)),this.apply()}get heading(){return this.yaw}pxPerMeter(e){return e/(2*this.dist*Math.tan(this.cam.fov/2*Math.PI/180))}apply(){let e=ad(this.yaw),t=Math.cos(this.pitch)*this.dist;this.cam.position.set(this.target.x-e.x*t,this.target.y+Math.sin(this.pitch)*this.dist,this.target.z-e.z*t),this.cam.lookAt(this.target)}},wd=`golfadventure.settings.v1`,Td={quality:`auto`,vibration:!0,showFps:!1,volume:.7,ambience:.6,music:.45,muted:!1,touchSize:1,leftHanded:!1,assist:`beginner`,stimp:10,flyover:!0,holeReview:!0,ownDistances:!0,gimmie:0,daytime:`afternoon`,weather:`sunny`,maxScore:`triple`,roundFormat:`stroke`,hcp:0,meterLevel:`easy`,camHeight:`normal`,camDist:`normal`,golferShirt:`blau`,golferPants:`beige`,golferCap:`weiss`,golferSkin:`mittel`};function Ed(){try{let e=localStorage.getItem(wd);if(e)return{...Td,...JSON.parse(e)}}catch{}return{...Td}}var X=Ed();function Dd(){try{localStorage.setItem(wd,JSON.stringify(X))}catch{}}var Od=typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches,kd={coarsePointer:Od,touchCapable:Od||typeof navigator<`u`&&navigator.maxTouchPoints>0,mobile:Od&&Math.min(screen.width,screen.height)<1e3};async function Ad(){let e=document.documentElement;try{!document.fullscreenElement&&e.requestFullscreen&&await e.requestFullscreen({navigationUI:`hide`})}catch{}try{await screen.orientation.lock?.(`landscape`)}catch{}}function jd(e){if(X.vibration&&typeof navigator.vibrate==`function`&&(!navigator.userActivation||navigator.userActivation.hasBeenActive))try{navigator.vibrate(e)}catch{}}var Md={ArrowUp:`clubPrev`,KeyW:`clubPrev`,ArrowDown:`clubNext`,KeyS:`clubNext`,KeyV:`view`,KeyM:`map`,Tab:`map`,Escape:`pause`,KeyP:`pause`,Backspace:`cancel`,KeyX:`cancel`,KeyB:`spin`,KeyQ:`shotType`,KeyR:`reset`,KeyT:`windCycle`,KeyZ:`replay`,Enter:`confirm`,KeyI:`spinUp`,KeyK:`spinDown`,KeyJ:`spinLeft`,KeyL:`spinRight`,KeyU:`undo`,KeyG:`greenRead`,KeyH:`contours`,KeyN:`mute`,KeyE:`range`,KeyC:`scorecard`,Digit1:`opt1`,Digit2:`opt2`,Digit3:`opt3`,Numpad1:`opt1`,Numpad2:`opt2`,Numpad3:`opt3`},Nd=new Set([`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`,`Tab`,`Backspace`]),Pd=[[1,`cancel`],[2,`shotType`],[3,`view`],[4,`clubPrev`],[5,`clubNext`],[8,`map`],[9,`pause`],[12,`spin`],[13,`range`]],Fd=.0035,Id=7,Ld=class{device=kd.coarsePointer?`touch`:`kbm`;deviceListeners=[];keys=new Set;edges=new Set;swings=[];swingActive=!1;dragAim=0;zoomSteps=0;panX=0;panY=0;lookX=0;lookY=0;mDown=null;mDragging=!1;mLast={x:0,y:0};touches=new Map;pinchDist=0;pinchMid={x:0,y:0};touch={fast:!1};pad={aimX:0,zoom:0,fast:!1,prev:[],aWas:!1,sticks:[0,0,0,0],lt:0,rt:0};get padSticks(){let[e=0,t=0,n=0,r=0]=this.pad.sticks;return{lx:e,ly:t,rx:n,ry:r,lt:this.pad.lt,rt:this.pad.rt}}rangeMode=!1;picks=[];pointer=null;touchStart=new Map;state={aim:0,aimFast:!1,aimDrag:0,zoom:0,pan:{x:0,y:0},fast:!1,look:{x:0,y:0}};constructor(e){window.addEventListener(`keydown`,e=>{if(Nd.has(e.code)&&e.preventDefault(),e.repeat)return;this.keys.add(e.code),this.setDevice(`kbm`),e.code===`Space`&&this.swings.push(e.timeStamp),(e.code===`Equal`||e.code===`NumpadAdd`||e.code===`BracketRight`)&&(this.zoomSteps+=1),(e.code===`Minus`||e.code===`NumpadSubtract`||e.code===`Slash`)&&--this.zoomSteps;let t=Md[e.code];t&&this.edges.add(t)}),window.addEventListener(`keyup`,e=>this.keys.delete(e.code)),window.addEventListener(`blur`,()=>this.releaseAll()),e.addEventListener(`pointerdown`,t=>{if(t.pointerType===`mouse`)this.setDevice(`kbm`),t.button===2&&this.swingActive&&this.edges.add(`cancel`),t.button===0&&this.swingActive&&this.swings.push(t.timeStamp),this.mDown={x:t.clientX,y:t.clientY,t:t.timeStamp,btn:t.button},this.mDragging=!1,this.mLast={x:t.clientX,y:t.clientY},e.setPointerCapture(t.pointerId);else{if(this.setDevice(`touch`),this.touches.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.touchStart.set(t.pointerId,{x:t.clientX,y:t.clientY,multi:this.touches.size>1}),this.touches.size>1)for(let e of this.touchStart.values())e.multi=!0;e.setPointerCapture(t.pointerId),this.touches.size===2&&this.startPinch()}}),e.addEventListener(`pointermove`,e=>{if(e.pointerType===`mouse`){this.pointer={x:e.clientX,y:e.clientY},this.device!==`kbm`&&Math.abs(e.movementX)+Math.abs(e.movementY)>3&&this.setDevice(`kbm`);let t=this.mDown;if(!t)return;if(!this.mDragging&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>Id&&(this.mDragging=!0),this.mDragging){let n=e.clientX-this.mLast.x,r=e.clientY-this.mLast.y;t.btn===0&&!this.swingActive?(this.dragAim+=n*Fd,this.lookX+=n,this.lookY+=r):(t.btn===1||t.btn===2)&&(this.panX+=n,this.panY+=r)}this.mLast={x:e.clientX,y:e.clientY};return}let t=this.touches.get(e.pointerId);t&&(this.touches.size===1&&(this.swingActive||(this.dragAim+=(e.clientX-t.x)*Fd*1.15),this.lookX+=e.clientX-t.x,this.lookY+=e.clientY-t.y),t.x=e.clientX,t.y=e.clientY,this.touches.size===2&&this.movePinch())});let t=e=>{if(e.pointerType===`mouse`){let t=this.mDown;t&&t.btn===0&&!this.mDragging&&!this.swingActive&&e.type===`pointerup`&&(this.rangeMode?this.picks.push({x:e.clientX,y:e.clientY}):this.swings.push(e.timeStamp)),this.mDown=null,this.mDragging=!1;return}let t=this.touchStart.get(e.pointerId);this.touchStart.delete(e.pointerId),t&&!t.multi&&this.rangeMode&&e.type===`pointerup`&&Math.hypot(e.clientX-t.x,e.clientY-t.y)<14&&this.picks.push({x:e.clientX,y:e.clientY}),this.touches.delete(e.pointerId),this.touches.size===2&&this.startPinch()};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerleave`,e=>{e.pointerType===`mouse`&&(this.pointer=null)}),e.addEventListener(`wheel`,e=>{e.preventDefault(),Math.abs(e.deltaY)>.5&&(this.zoomSteps+=e.deltaY<0?1:-1)},{passive:!1})}startPinch(){let[e,t]=[...this.touches.values()];e&&t&&(this.pinchDist=Math.hypot(e.x-t.x,e.y-t.y),this.pinchMid={x:(e.x+t.x)/2,y:(e.y+t.y)/2})}movePinch(){let[e,t]=[...this.touches.values()];if(!e||!t)return;let n=Math.hypot(e.x-t.x,e.y-t.y);this.pinchDist>10&&n>10&&(this.zoomSteps+=Math.log(n/this.pinchDist)*5);let r=(e.x+t.x)/2,i=(e.y+t.y)/2;this.panX+=r-this.pinchMid.x,this.panY+=i-this.pinchMid.y,this.pinchDist=n,this.pinchMid={x:r,y:i}}onDeviceChange(e){this.deviceListeners.push(e)}setDevice(e){if(this.device!==e){this.device=e;for(let t of this.deviceListeners)t(e)}}press(e){this.edges.add(e)}pressSwing(e){this.swings.push(e)}takeSwings(){let e=this.swings;return this.swings=[],e}takePicks(){let e=this.picks;return this.picks=[],e}held(e){return this.keys.has(e)}wasPressed(e){return this.edges.has(e)}consume(e){let t=this.edges.has(e);return this.edges.delete(e),t}update(){this.pollPad();let e=this.state,t=this.keys,n=(t.has(`ArrowRight`)||t.has(`KeyD`)?1:0)-(t.has(`ArrowLeft`)||t.has(`KeyA`)?1:0);e.aim=n===0?this.device===`gamepad`?this.pad.aimX:0:n,e.aimFast=t.has(`ShiftLeft`)||t.has(`ShiftRight`),e.aimDrag=this.dragAim,this.dragAim=0,e.zoom=this.zoomSteps+(this.device===`gamepad`?this.pad.zoom*.12:0),this.zoomSteps=0,e.pan.x=this.panX,e.pan.y=this.panY,this.panX=0,this.panY=0,e.look.x=this.lookX,e.look.y=this.lookY,this.lookX=0,this.lookY=0,e.fast=t.has(`KeyF`)||this.touch.fast||this.device===`gamepad`&&this.pad.fast}endTick(){this.edges.clear()}poll(){this.pollPad()}releaseAll(){this.keys.clear(),this.edges.clear(),this.swings=[],this.mDown=null,this.mDragging=!1,this.touches.clear(),this.touchStart.clear(),this.picks=[],this.touch.fast=!1,this.dragAim=0}pollPad(){let e=typeof navigator.getGamepads==`function`?navigator.getGamepads():null;if(!e)return;let t=null;for(let n of e)if(n&&n.connected){t=n;break}if(!t)return;let n=e=>e===void 0||Math.abs(e)<.18?0:e,r=e=>!!t.buttons[e]?.pressed,i=e=>t.buttons[e]?.value??0,a=n(t.axes[0]),o=n(t.axes[3]);this.pad.sticks=[a,n(t.axes[1]),n(t.axes[2]),o],this.pad.lt=i(6),this.pad.rt=i(7),this.pad.aimX=a===0?(r(15)?.35:0)-(r(14)?.35:0):a,this.pad.zoom=-o+(i(7),0),this.pad.fast=i(7)>.4;let s=a!==0||o!==0||this.pad.fast,c=r(0);c&&!this.pad.aWas&&(this.swings.push(t.timestamp>0?t.timestamp:performance.now()),s=!0),this.pad.aWas=c;for(let[e,t]of Pd){let n=r(e);n&&!this.pad.prev[e]&&(this.edges.add(t),s=!0),this.pad.prev[e]=n}s&&this.setDevice(`gamepad`)}},Rd={low:{name:`low`,pixelRatioMax:1,antialias:!1,shadows:!1,shadowMapSize:512,detail:.3,groundPx:3},medium:{name:`medium`,pixelRatioMax:1.5,antialias:!1,shadows:!0,shadowMapSize:1024,detail:.65,groundPx:4},high:{name:`high`,pixelRatioMax:2,antialias:!0,shadows:!0,shadowMapSize:4096,detail:1,groundPx:5}},zd=[{preset:Rd.high,label:`Hoch`},{preset:{...Rd.high,pixelRatioMax:1.25,shadowMapSize:2048},label:`Hoch (reduziert)`},{preset:Rd.medium,label:`Mittel`},{preset:{...Rd.medium,pixelRatioMax:1},label:`Mittel (reduziert)`},{preset:Rd.low,label:`Niedrig`}],Bd=()=>kd.mobile?2:0,Vd=`golfadventure.autoquality.v1`;function Hd(){try{let e=Number(localStorage.getItem(Vd));if(localStorage.getItem(Vd)!==null&&Number.isInteger(e))return Math.min(zd.length-1,Math.max(Bd(),e))}catch{}return Bd()}var Ud=Hd();function Wd(){return Ud}function Gd(e){Ud=e;try{localStorage.setItem(Vd,String(e))}catch{}}function Kd(e){return e===`auto`?zd[Ud].preset:Rd[e]}var qd={window:2,downFps:47,upFps:58,downWindows:3,upWindows:10,settle:3,hitch:.5,maxFails:2},Jd=class{level;best;worst;t=0;frames=0;below=0;above=0;settle;fails;lastFps=0;constructor(e,t,n){this.level=e,this.best=t,this.worst=n,this.fails=Array(n+1).fill(0),this.settle=qd.settle}sample(e,t){if(!t||!(e>0)||e>qd.hitch)return this.t=0,this.frames=0,e>qd.hitch&&(this.settle=Math.max(this.settle,1)),null;if(this.settle>0)return this.settle-=e,null;if(this.t+=e,this.frames++,this.t<qd.window)return null;let n=this.frames/this.t;if(this.t=0,this.frames=0,this.lastFps=n,n<qd.downFps){if(this.above=0,++this.below>=qd.downWindows&&this.level<this.worst)return this.fails[this.level]++,this.set(this.level+1)}else if(n>=qd.upFps){if(this.below=0,++this.above>=qd.upWindows&&this.level>this.best&&this.fails[this.level-1]<qd.maxFails)return this.set(this.level-1)}else this.below=0,this.above=0;return null}set(e){return this.level=e,this.below=0,this.above=0,this.settle=qd.settle,e}},Z=function(e){return e[e.Fairway=0]=`Fairway`,e[e.Rough=1]=`Rough`,e[e.SemiRough=2]=`SemiRough`,e[e.Fringe=3]=`Fringe`,e[e.Green=4]=`Green`,e[e.Bunker=5]=`Bunker`,e[e.Tee=6]=`Tee`,e[e.Path=7]=`Path`,e[e.Rock=8]=`Rock`,e[e.Water=9]=`Water`,e[e.OutOfBounds=10]=`OutOfBounds`,e[e.Forest=11]=`Forest`,e}({}),Yd={0:`Fairway`,1:`Rough`,2:`Semi-Rough`,3:`Vorgrün`,4:`Grün`,5:`Bunker`,6:`Abschlag`,7:`Weg`,8:`Fels`,9:`Wasser`,10:`Aus`,11:`Unterholz`},Xd=class{h0;sx;sz;surf;constructor(e=0,t=0,n=0,r=0){this.h0=e,this.sx=t,this.sz=n,this.surf=r}height(e,t){return this.h0+this.sx*e+this.sz*t}normal(e,t,n){let r=Math.hypot(this.sx,1,this.sz);return n.x=-this.sx/r,n.y=1/r,n.z=-this.sz/r,n}surface(e,t){return typeof this.surf==`function`?this.surf(e,t):this.surf}},Zd=new class{ctx=null;master=null;noise=null;get context(){return this.ctx}get output(){return this.master}unlock(){if(!this.ctx){let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t,this.master=t.createGain(),this.master.gain.value=X.volume,this.master.connect(t.destination);let n=Math.floor(t.sampleRate*1),r=t.createBuffer(1,n,t.sampleRate),i=r.getChannelData(0);for(let e=0;e<n;e++)i[e]=Math.random()*2-1;this.noise=r}this.ctx.state===`suspended`&&this.ctx.resume()}setVolume(e){this.master&&(this.master.gain.value=e)}suspend(){this.ctx?.state===`running`&&this.ctx.suspend()}resume(){this.ctx?.state===`suspended`&&this.ctx.resume()}out(e,t=0){let n=this.ctx;if(!n||!this.master||n.state!==`running`||e<.01)return null;let r=n.createGain();if(r.gain.value=e,t!==0&&typeof n.createStereoPanner==`function`){let e=n.createStereoPanner();e.pan.value=Math.max(-1,Math.min(1,t)),r.connect(e).connect(this.master)}else r.connect(this.master);return r}burst(e,t,n,r,i,a,o=`bandpass`,s=.003){let c=this.ctx,l=c.createBufferSource();l.buffer=this.noise,l.playbackRate.value=.85+Math.random()*.3;let u=c.createBiquadFilter();u.type=o,u.frequency.value=r,u.Q.value=i;let d=c.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.exponentialRampToValueAtTime(a,t+s),d.gain.exponentialRampToValueAtTime(1e-4,t+n),l.connect(u).connect(d).connect(e),l.start(t,Math.random()*.3),l.stop(t+n+.05)}tone(e,t,n,r,i,a,o=`sine`){let s=this.ctx,c=s.createOscillator();c.type=o,c.frequency.setValueAtTime(r,t),c.frequency.exponentialRampToValueAtTime(Math.max(20,i),t+n);let l=s.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(a,t+.004),l.gain.exponentialRampToValueAtTime(1e-4,t+n),c.connect(l).connect(e),c.start(t),c.stop(t+n+.05)}ui(){let e=this.out(.25);e&&this.tone(e,this.ctx.currentTime,.05,1400,1100,.3,`triangle`)}tick(){let e=this.out(.18);e&&this.tone(e,this.ctx.currentTime,.04,900,700,.3,`square`)}whoosh(e,t,n){let r=Math.max(0,Math.min(1,e)),i=this.out(.45+r*.5);if(!i)return;let a=this.ctx,o=a.currentTime,s=o+Math.max(.08,t),c=s+.16+r*.06,l=n?240:320,u=(n?1500:2e3)*(.75+.25*r),d=(e,t,n,r,l,u)=>{let d=a.createBufferSource();d.buffer=this.noise;let f=a.createBiquadFilter();f.type=e,f.Q.value=t,f.frequency.setValueAtTime(r,o),f.frequency.exponentialRampToValueAtTime(l,s),f.frequency.exponentialRampToValueAtTime(u,c);let p=a.createGain();p.gain.setValueAtTime(1e-4,o),p.gain.exponentialRampToValueAtTime(n*.08,o+(s-o)*.55),p.gain.exponentialRampToValueAtTime(n,s),p.gain.exponentialRampToValueAtTime(1e-4,c),d.connect(f).connect(p).connect(i),d.start(o,Math.random()*.4),d.stop(c+.05)};d(`bandpass`,1.3,.9,l,u,u*.55),d(`highpass`,.7,.22,2500,4200,3e3)}hit(e,t,n){let r=this.out(e===`putter`?.25+t*.3:.45+t*.4);if(!r)return;let i=this.ctx.currentTime;e===`putter`?(this.tone(r,i,.09,1250,900,.5,`sine`),this.burst(r,i,.03,3e3,2,.25)):(e===`wood`?(this.burst(r,i,.05,2600,1.2,.9,`bandpass`,.001),this.tone(r,i,.18,1900,1500,.35,`triangle`),this.tone(r,i,.12,820,600,.3,`sine`)):e===`iron`?(this.burst(r,i,.035,4200,1.5,.9,`bandpass`,.001),this.tone(r,i,.07,2600,2100,.25,`square`)):(this.burst(r,i,.05,2800,1,.7,`bandpass`,.001),this.burst(r,i+.01,.12,900,.6,.3,`lowpass`)),n||this.tone(r,i,.2,180,120,.25,`sawtooth`))}land(e,t){let n=this.out(.15+t*.5);if(!n)return;let r=this.ctx.currentTime;switch(e){case Z.Bunker:this.burst(n,r,.22,1800,.5,.6,`highpass`,.01);break;case Z.Water:this.burst(n,r,.45,900,.7,.8,`lowpass`,.01),this.tone(n,r+.02,.25,500,1400,.25,`sine`);break;case Z.Path:case Z.Rock:this.tone(n,r,.06,2200,1700,.5,`triangle`),this.burst(n,r,.04,3500,2,.5);break;case Z.Green:case Z.Fringe:this.tone(n,r,.08,160,90,.6,`sine`);break;default:this.tone(n,r,.1,130,70,.6,`sine`),this.burst(n,r,.08,500,.6,.3,`lowpass`)}}leaves(e){let t=this.out(.25+e*.35);if(!t)return;let n=this.ctx.currentTime;this.burst(t,n,.35,3800,.6,.5,`highpass`,.02),this.burst(t,n+.08,.25,2600,.8,.3,`bandpass`,.02)}trunk(e){let t=this.out(.3+e*.4);if(!t)return;let n=this.ctx.currentTime;this.tone(t,n,.12,420,260,.6,`triangle`),this.burst(t,n,.05,1200,1.2,.4)}cup(){let e=this.out(.6);if(!e)return;let t=this.ctx.currentTime;[0,.07,.12,.155].forEach((n,r)=>this.tone(e,t+n,.07,1500-r*120,1100-r*100,.5/(r+1),`triangle`)),this.tone(e,t+.2,.15,260,180,.4,`sine`)}fanfare(){let e=this.out(.35);if(!e)return;let t=this.ctx.currentTime;[523,659,784,1047].forEach((n,r)=>this.tone(e,t+r*.09,.4,n,n,.35,`triangle`))}perfect(){let e=this.out(.3);if(!e)return;let t=this.ctx.currentTime;this.tone(e,t,.25,1568,1568,.25,`sine`),this.tone(e,t+.06,.3,2093,2093,.2,`sine`)}};function Qd(e,t,n){let r=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n|0,1442695041);return r=Math.imul(r^r>>>13,1274126177),r^=r>>>16,(r>>>0)/4294967296}var $d=e=>e*e*(3-2*e);function ef(e,t,n=0){let r=Math.floor(e),i=Math.floor(t),a=$d(e-r),o=$d(t-i),s=Qd(r,i,n),c=Qd(r+1,i,n),l=Qd(r,i+1,n),u=Qd(r+1,i+1,n);return s+(c-s)*a+(l-s)*o+(s-c-l+u)*a*o}function tf(e,t,n,r=4,i=0){let a=0,o=.5,s=1/n,c=0;for(let n=0;n<r;n++)a+=(ef(e*s,t*s,i+n*101)*2-1)*o,c+=o,o*=.5,s*=2.03;return a/c}function nf(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}var rf=class{x0;z0;width;depth;cell;scell;outside;h;surf;nx;nz;snx;snz;constructor(e,t,n,r,i,a,o=Z.OutOfBounds){this.x0=e,this.z0=t,this.width=n,this.depth=r,this.cell=i,this.scell=a,this.outside=o,this.nx=Math.ceil(n/i),this.nz=Math.ceil(r/i),this.h=new Float32Array((this.nx+1)*(this.nz+1)),this.snx=Math.ceil(n/a),this.snz=Math.ceil(r/a),this.surf=new Uint8Array(this.snx*this.snz).fill(Z.Rough)}fillHeight(e){for(let t=0;t<=this.nz;t++)for(let n=0;n<=this.nx;n++)this.h[t*(this.nx+1)+n]=e(this.x0+n*this.cell,this.z0+t*this.cell)}fillSurface(e){for(let t=0;t<this.snz;t++)for(let n=0;n<this.snx;n++)this.surf[t*this.snx+n]=e(this.x0+(n+.5)*this.scell,this.z0+(t+.5)*this.scell)}inside(e,t){return e>=this.x0&&t>=this.z0&&e<=this.x0+this.width&&t<=this.z0+this.depth}at(e,t){return e=e<0?0:e>this.nx?this.nx:e,t=t<0?0:t>this.nz?this.nz:t,this.h[t*(this.nx+1)+e]}height(e,t){let n=(e-this.x0)/this.cell,r=(t-this.z0)/this.cell,i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=this.at(i,a),l=this.at(i+1,a),u=this.at(i,a+1),d=this.at(i+1,a+1);return c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s}slope(e,t){let n=(e-this.x0)/this.cell,r=(t-this.z0)/this.cell,i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=this.at(i,a),l=this.at(i+1,a),u=this.at(i,a+1),d=this.at(i+1,a+1),f=c-l-u+d;return{gx:(l-c+f*s)/this.cell,gz:(u-c+f*o)/this.cell}}normal(e,t,n){let{gx:r,gz:i}=this.slope(e,t),a=Math.hypot(r,1,i);return n.x=-r/a,n.y=1/a,n.z=-i/a,n}surface(e,t){let n=Math.floor((e-this.x0)/this.scell),r=Math.floor((t-this.z0)/this.scell);return n<0||r<0||n>=this.snx||r>=this.snz?this.outside:this.surf[r*this.snx+n]}},af=-.9,of={x:-45,z:-80,r:12},sf=70,cf=e=>-105+6*Math.sin(e/18),lf=e=>-62-Math.sin(e/30)*3,uf=(e,t)=>Math.abs(t-cf(e))/Math.hypot(1,6/18*Math.cos(e/18)),df=2.1,ff=(e,t)=>Math.abs(e-lf(t))<1.6&&uf(e,t)<4.6,pf=[{x:0,z:-140,r:15},{x:12,z:-245,r:16}],mf=[{x:-15,z:-128,rx:7,rz:4},{x:16,z:-152,rx:5,rz:6},{x:-6,z:-225,rx:8,rz:3.5}];function hf(){let e=new rf(-80,-310,160,340,1,.5),t=e=>14+8*nf(-20,-120,e)-4*nf(-200,-260,e),n=e=>3*Math.sin(e/55);e.fillHeight((e,t)=>{let n=0;n+=9*nf(-160,-230,t),n+=Math.max(0,e-26)*.12+Math.max(0,e-50)*.13;let r=Math.hypot(e-of.x,t-of.z);n-=1.6*Math.exp(-(r*r)/300)+.9*nf(of.r+2,of.r-3,r),ff(e,t)||(n-=1.5*nf(4.300000000000001,1.5,uf(e,t)));let i=1;for(let n of pf)i=Math.min(i,nf(n.r*.6,n.r*1.6,Math.hypot(e-n.x,t-n.z)));n+=tf(e,t,28,3,7)*.45*i;let a=pf[0],o=Math.hypot(e-a.x,t-a.z);if(o<a.r*1.4){let e=nf(a.r*1.4,a.r,o);n+=e*((a.z-t)*.02+.25*nf(-1,1,-(t-a.z)-2))}let s=pf[1],c=Math.hypot(e-s.x,t-s.z);n+=.5*Math.exp(-(c*c)/60)+(c<s.r*1.3?(e-s.x)*-.015*nf(s.r*1.3,s.r,c):0);let l=nf(9,5,Math.max(Math.abs(e)-0,Math.abs(t-1)*1.4));return n=n*(1-l)+.5*l,n});let r=(e,r)=>{if(Math.abs(e)<5&&r>-3&&r<5)return Z.Tee;if(Math.abs(e)>sf)return Z.OutOfBounds;if(ff(e,r)&&Math.abs(e-lf(r))<1.3)return Z.Path;if(Math.hypot(e-of.x,r-of.z)+tf(e,r,6,2,8)*1.2<of.r||uf(e,r)<df)return Z.Water;for(let t of mf)if(((e-t.x)/t.rx)**2+((r-t.z)/t.rz)**2+tf(e,r,4,2,3)*.15<1)return Z.Bunker;for(let t of pf){let n=Math.hypot(e-t.x,r-t.z)+tf(e,r,9,2,5)*1.5;if(n<t.r)return Z.Green;if(n<t.r+1.6)return Z.Fringe}let i=Math.abs(e-n(r)),a=t(r)+tf(e,r,14,2,11)*2;return r<-12&&r>-275&&i<a?Z.Fairway:r<-6&&r>-285&&i<a+3?Z.SemiRough:Math.abs(e-lf(r))<1.3?Z.Path:Z.Rough};e.fillSurface(r);let i=[],a=12345,o=()=>(a=Math.imul(a,1103515245)+12345>>>0,a/4294967296);for(let e=0;e<140;e++){let e=o()<.5?-1:1,t=e*(48+o()*30),n=-300+o()*300;e<0&&Math.abs(t-lf(n))<4||uf(t,n)<4.1||Math.hypot(t-of.x,n-of.z)<of.r+6||i.push([t,n,9+o()*9])}i.push([24,-80,13],[29,-86,15],[22,-91,12],[27,-96,14],[31,-78,11],[-6,-205,15]);let s=[];for(let e=-300;e<=15;e+=12)for(let t of[-1,1])s.push({x:t*70.5,z:e,color:`white`});for(let e=0;e<Math.PI*2;e+=Math.PI/6)s.push({x:of.x+Math.cos(e)*(of.r+2.5),z:of.z+Math.sin(e)*(of.r+2.5),color:`red`});for(let e=-66;e<=66;e+=11)for(let t of[-1,1])Math.abs(e-lf(cf(e)))<4||s.push({x:e,z:cf(e)+t*4.300000000000001,color:`yellow`});return{surfaceAt:r,id:`test`,name:`Testgelände`,mode:`test`,seed:7,pinColors:[15218990,15909424],terrain:e,tee:{x:0,z:1},teeHeading:0,pins:[{x:3,z:-143},{x:10,z:-248}],markers:[50,100,150,200,250],trees:i,waterLevel:af,hazardAt:(e,t)=>Math.hypot(e-of.x,t-of.z)<of.r+3?`red`:uf(e,t)<5.1?`yellow`:null,stakes:s,bridges:[{x:lf(cf(-62)),z:cf(-62),len:8.2,width:2.4,heading:0}]}}var gf=[{x:-12,z:-75,r:9,color:15218990},{x:14,z:-125,r:11,color:15909424},{x:-10,z:-175,r:12,color:3837672},{x:8,z:-225,r:13,color:16777215}];function _f(){let e=new rf(-90,-320,180,340,1,.5);e.fillHeight((e,t)=>{let n=-t*.012+Math.max(0,Math.abs(e)-60)*.08;n+=tf(e,t,40,3,17)*.25;for(let r of gf){let i=Math.hypot(e-r.x,t-r.z);n+=.35*nf(r.r*1.3,r.r*.4,i)}let r=nf(14,8,Math.max(Math.abs(e)*.5,Math.abs(t-2)*1.5));return n*(1-r)+.3*r});let t=(e,t)=>{if(Math.abs(e)<20&&t>-3&&t<6)return Z.Tee;for(let n of gf){let r=Math.hypot(e-n.x,t-n.z)+tf(e,t,6,2,3)*1.2;if(r<n.r)return Z.Green;if(r<n.r+1.5)return Z.Fringe}return((e-6)/5)**2+((t+112)/2.5)**2<1||((e+20)/6)**2+((t+168)/3)**2<1?Z.Bunker:Math.abs(e)<55&&t<-6?Z.Fairway:Math.abs(e)<62&&t<-3?Z.SemiRough:Z.Rough};e.fillSurface(t);let n=[],r=4242,i=()=>(r=Math.imul(r,1103515245)+12345>>>0,r/4294967296);for(let e=0;e<120;e++){let e=i()<.5?-1:1;n.push([e*(70+i()*18),-310+i()*300,10+i()*9])}for(let e=0;e<30;e++)n.push([-80+i()*160,-300-i()*15,10+i()*8]);return{surfaceAt:t,id:`range`,name:`Driving Range`,mode:`range`,terrain:e,tee:{x:0,z:1},teeHeading:0,pins:gf.map(e=>({x:e.x,z:e.z})),pinColors:gf.map(e=>e.color),markers:[50,100,150,200,250,300],markerSide:58,trees:n,seed:1}}var vf={rx:22,rz:15},yf=(e,t)=>Math.hypot(e/vf.rx,t/vf.rz)+tf(e,t,9,2,31)*.05,bf=[{x:-15,z:-3},{x:-9,z:7},{x:-6,z:-8},{x:4,z:3},{x:5,z:-7},{x:10,z:6},{x:15,z:-1},{x:-1,z:10},{x:10,z:1}];function xf(e,t){let n=-t*.015;return n+=.35*nf(3,-3,e+t*.4),n+=.22*Math.exp(-((e-9)**2+(t+7)**2)/40),n-=.18*Math.exp(-((e+10)**2+(t-6)**2)/50),n}function Sf(){let e=new rf(-50,-40,100,80,.5,.25);e.fillHeight((e,t)=>{let n=yf(e,t),r=xf(e,t),i=.25+Math.max(0,n-1.25)*.9+tf(e,t,14,3,5)*.3,a=nf(1,1.35,n);return r*(1-a)+(r+i)*a});let t=(e,t)=>{let n=yf(e,t);return n<1?Z.Green:n<1.09?Z.Fringe:n<1.35?Z.SemiRough:Z.Rough};e.fillSurface(t);let n=ed(911),r=[];for(let e=0;e<46;e++){let e=n()*Math.PI*2;if(Math.sin(e)>.55)continue;let t=34+n()*12;r.push([Math.cos(e)*t*1.05,Math.sin(e)*t*.85,7+n()*8])}return{surfaceAt:t,id:`putt`,name:`Putting-Grün`,mode:`putt`,terrain:e,tee:{x:0,z:12},teeHeading:0,pins:bf,pinColors:bf.map(()=>15909424),markers:[],trees:r,seed:3}}var Cf=[[1.5,4],[4,9],[9,16]];function wf(e,t,n,r){let i=e.terrain;for(let a=0;a<400;a++){let a=Math.floor(t()*e.pins.length);a===r&&(a=(a+1)%e.pins.length);let o=e.pins[a],s=n[0]+t()*(n[1]-n[0]),c=t()*Math.PI*2,l=o.x+Math.cos(c)*s,u=o.z+Math.sin(c)*s;if(!(yf(l,u)>.9||i.surface(l,u)!==Z.Green)&&!e.pins.some((e,t)=>t!==a&&Math.hypot(e.x-l,e.z-u)<1))return{cup:a,x:l,z:u,dist:s}}let a=e.pins[0];return{cup:0,x:a.x,z:a.z+3,dist:3}}function Tf(e){let t=ed(e*7919+13);return{kmh:Math.round(t()**1.4*30),heading:t()*Math.PI*2,gust:.08+t()*.17,phase:t()*6.28}}var Ef=[{id:`dr`,name:`Driver`,short:`1W`,loft:10.5,speed:63.91,launch:13,spin:2700,carry:220,zone:.112,tempo:.95,dev:5,curve:16,teeHeight:.04},{id:`3w`,name:`Holz 3`,short:`3W`,loft:15,speed:59.08,launch:11.5,spin:3600,carry:200,zone:.12,tempo:.98,dev:4.6,curve:15,teeHeight:.02},{id:`hy`,name:`Hybrid`,short:`HY`,loft:21,speed:53.78,launch:13,spin:4500,carry:180,zone:.136,tempo:1,dev:4.2,curve:13},{id:`4i`,name:`Eisen 4`,short:`4E`,loft:22,speed:51.45,launch:13.5,spin:4800,carry:170,zone:.136,tempo:1.02,dev:4,curve:12},{id:`5i`,name:`Eisen 5`,short:`5E`,loft:25,speed:48.91,launch:15,spin:5300,carry:160,zone:.144,tempo:1.04,dev:3.8,curve:11},{id:`6i`,name:`Eisen 6`,short:`6E`,loft:28,speed:46.52,launch:16.5,spin:6e3,carry:150,zone:.152,tempo:1.06,dev:3.6,curve:10},{id:`7i`,name:`Eisen 7`,short:`7E`,loft:32,speed:44.36,launch:18,spin:6800,carry:140,zone:.16,tempo:1.08,dev:3.4,curve:9},{id:`8i`,name:`Eisen 8`,short:`8E`,loft:36,speed:42.35,launch:20,spin:7600,carry:130,zone:.168,tempo:1.1,dev:3.2,curve:8},{id:`9i`,name:`Eisen 9`,short:`9E`,loft:40,speed:40.44,launch:22.5,spin:8300,carry:120,zone:.176,tempo:1.12,dev:3,curve:7},{id:`pw`,name:`Pitching Wedge`,short:`PW`,loft:45,speed:38.68,launch:25,spin:9e3,carry:110,zone:.184,tempo:1.14,dev:2.8,curve:6},{id:`gw`,name:`Gap Wedge`,short:`GW`,loft:50,speed:35.63,launch:28,spin:9500,carry:95,zone:.192,tempo:1.16,dev:2.7,curve:5},{id:`sw`,name:`Sand Wedge`,short:`SW`,loft:56,speed:32.42,launch:31,spin:1e4,carry:80,zone:.2,tempo:1.18,dev:2.6,curve:4.5,flop:!0},{id:`lw`,name:`Lob Wedge`,short:`LW`,loft:60,speed:27.42,launch:34,spin:1e4,carry:60,zone:.208,tempo:1.2,dev:2.5,curve:4,flop:!0},{id:`pt`,name:`Putter`,short:`PT`,loft:3,speed:0,launch:1,spin:0,carry:0,zone:.192,tempo:1.3,dev:1.6,curve:0,putter:!0}],Df=Math.PI*2/60,Of=.04593,Q=.02135,kf=Math.PI*Q*Q,Af=9.81,jf=1.2,Mf=1/240,Nf=.22,Pf=.16,Ff=12,If=22,Lf=.5,Rf=.4,zf=.48,Bf=24,Vf=10,Hf=.32,Uf=.35,Wf=1.45,Gf=20,Kf={x:0,z:0,gust:0,phase:0};function qf(e,t,n=.15,r=0){let i=e/3.6,a=ad(t);return{x:a.x*i,z:a.z*i,gust:n,phase:r}}function Jf(e){let t=ad(e.heading),n=Math.cos(e.angle),r=nd(t.x*n*e.speed,Math.sin(e.angle)*e.speed,t.z*n*e.speed),i=nd(-t.z,0,t.x),a=Math.cos(e.axisTilt),o=Math.sin(e.axisTilt),s=e.backspin*Df;return{p:{...e.pos},v:r,w:nd(i.x*a*s,-o*s,i.z*a*s),t:0}}function Yf(e,t){return e.gust<=0?1:1+e.gust*(.55*Math.sin(1.3*t+e.phase)+.45*Math.sin(.47*t+e.phase*2.3))}function Xf(e){let t=(Math.max(.5,e)/Vf)**+Hf;return t<Uf?Uf:t>Wf?Wf:t}var Zf=.5*jf*kf/Of;function Qf(e,t,n,r,i,a,o){let s=Xf(e.y-a)*Yf(i,r),c=t.x-i.x*s,l=t.y,u=t.z-i.z*s,d=Math.hypot(c,l,u);if(o.x=0,o.y=-9.81,o.z=0,d<1e-6)return o;let f=rd(n),p=Q*f/d,m=Zf*(Nf+.19999999999999998*(d<=Ff?1:d>=If?0:(If-d)/10)+Pf*p)*d;if(o.x-=m*c,o.y-=m*l,o.z-=m*u,f>1e-6){let e=Math.min(zf,Lf*p**+Rf),t=id(n,{x:c,y:l,z:u}),r=rd(t);if(r>1e-9){let n=Zf*e*d*d/r;o.x+=t.x*n,o.y+=t.y*n,o.z+=t.z*n}}return o}var $f=nd(),ep=nd();function tp(e,t,n,r){Qf(e.p,e.v,e.w,e.t,n,r,$f);let i={x:e.p.x+e.v.x*t*.5,y:e.p.y+e.v.y*t*.5,z:e.p.z+e.v.z*t*.5},a={x:e.v.x+$f.x*t*.5,y:e.v.y+$f.y*t*.5,z:e.v.z+$f.z*t*.5};Qf(i,a,e.w,e.t+t*.5,n,r,ep),e.p.x+=a.x*t,e.p.y+=a.y*t,e.p.z+=a.z*t,e.v.x+=ep.x*t,e.v.y+=ep.y*t,e.v.z+=ep.z*t;let o=Math.exp(-t/Bf);e.w.x*=o,e.w.y*=o,e.w.z*=o,e.t+=t}function np(e,t,n){let r=Jf(e),i=[r.p.x,r.p.y,r.p.z],a={...r.p},o=0,s=0,c={...r.p},l=r.p.y-Q-n.height(r.p.x,r.p.z),u=!1;for(;r.t<Gf;){c={...r.p},tp(r,Mf,t,n.height(r.p.x,r.p.z)),s++,o=Math.max(o,r.p.y-a.y);let e=r.p.y-Q-n.height(r.p.x,r.p.z);if(e<=0&&(r.t>.05||r.v.y<0)){let t=l>0?l/(l-e):1;r.p.x=c.x+(r.p.x-c.x)*t,r.p.y=c.y+(r.p.y-c.y)*t,r.p.z=c.z+(r.p.z-c.z)*t,u=!0;break}l=e,s%4==0&&i.push(r.p.x,r.p.y,r.p.z)}i.push(r.p.x,r.p.y,r.p.z);let d=r.p.x-a.x,f=r.p.z-a.z,p=ad(e.heading);return{path:i,landing:{...r.p},landV:{...r.v},landW:{...r.w},carry:Math.hypot(d,f),apex:o,time:u?r.t:Gf,side:d*-p.z+f*p.x}}var rp=.35,ip=.6;function ap(e,t,n){let r=1/0,i=1/0,a=-1/0,o=-1/0;for(let t=0;t<e.length;t+=2)r=Math.min(r,e[t]),a=Math.max(a,e[t]),i=Math.min(i,e[t+1]),o=Math.max(o,e[t+1]);return{pts:e,y:t,h:n,x0:r,z0:i,x1:a,z1:o}}function op(e,t,n){let r=!1,i=e.length/2;for(let a=0,o=i-1;a<i;o=a++){let i=e[a*2],s=e[a*2+1],c=e[o*2],l=e[o*2+1];s>n!=l>n&&t<(c-i)*(n-s)/(l-s)+i&&(r=!r)}return r}function sp(e,t,n,r){for(let i of e){if(n.x<i.x0-.02135||n.x>i.x1+.02135||n.z<i.z0-.02135||n.z>i.z1+.02135)continue;let e=n.y-i.y;if(e>i.h||e<-1||!op(i.pts,n.x,n.z))continue;if(t.y-i.y>i.h-.05&&op(i.pts,t.x,t.z)){n.y=i.y+i.h+Q,r.y<0&&(r.y=-r.y*rp);let e=n.x-(i.x0+i.x1)/2,t=n.z-(i.z0+i.z1)/2,a=Math.hypot(e,t)||1,o=Math.max(3,Math.hypot(r.x,r.z)*ip);return r.x=e/a*o,r.z=t/a*o,r.y=Math.max(r.y,1.5),!0}let a=1/0,o=1,s=0,c=n.x,l=n.z,u=i.pts.length/2;for(let e=0,t=u-1;e<u;t=e++){let r=i.pts[t*2],u=i.pts[t*2+1],d=i.pts[e*2]-r,f=i.pts[e*2+1]-u,p=d*d+f*f;if(p<1e-9)continue;let m=Math.max(0,Math.min(1,((n.x-r)*d+(n.z-u)*f)/p)),h=r+d*m,g=u+f*m,_=(n.x-h)**2+(n.z-g)**2;if(_<a){a=_,c=h,l=g;let e=Math.sqrt(p);o=f/e,s=-d/e}}(n.x-c)*o+(n.z-l)*s>0&&(o=-o,s=-s),n.x=c+o*(Q+.01),n.z=l+s*(Q+.01);let d=r.x*o+r.z*s;return d<0&&(r.x=(r.x-d*o)*ip-d*o*rp,r.z=(r.z-d*s)*ip-d*s*rp),!0}return!1}function cp(e,t){let n=Math.sin(e.heading),r=-Math.cos(e.heading),i=t(e.x+n*e.len*.5,e.z+r*e.len*.5),a=t(e.x-n*e.len*.5,e.z-r*e.len*.5);return Math.max(i,a,t(e.x,e.z))+.04}function lp(e,t){if(!t.length)return e;let n={height:e.height.bind(e),surface:e.surface.bind(e),normal:e.normal.bind(e)},r=t.map(e=>({b:e,y:cp(e,n.height),fx:Math.sin(e.heading),fz:-Math.cos(e.heading)})),i=(e,t)=>{for(let n of r){let r=e-n.b.x,i=t-n.b.z,a=r*n.fx+i*n.fz,o=r*-n.fz+i*n.fx;if(Math.abs(a)<=n.b.len/2&&Math.abs(o)<=n.b.width/2)return n.y}return null},a=Object.create(e);return a.baseHeight=n.height,a.height=(e,t)=>{let r=i(e,t),a=n.height(e,t);return r===null?a:Math.max(a,r)},a.surface=(e,t)=>i(e,t)===null?n.surface(e,t):Z.Path,a.normal=(e,t,r)=>i(e,t)===null?n.normal(e,t,r):(r.x=0,r.y=1,r.z=0,r),a}var up={grass:2.4,grassFar:11,green:1.1,rough:3.2,sand:2.2,dirt:2.8},dp=.55,fp=[`fairway`,`green`,`bunker`,`path`,`fringe`,`semi`,`forest`,`water`],pp={[Z.Fairway]:`fairway`,[Z.Tee]:`fairway`,[Z.Green]:`green`,[Z.Bunker]:`bunker`,[Z.Path]:`path`,[Z.Rock]:`path`,[Z.Fringe]:`fringe`,[Z.SemiRough]:`semi`,[Z.Forest]:`forest`,[Z.Water]:`water`},mp=null;function hp(t){if(mp)return mp;let n=new rs,r=t.capabilities.getMaxAnisotropy(),i=(t,i)=>{let a=n.load(`./textures/ground/${t}.jpg`);return a.wrapS=a.wrapT=e,a.colorSpace=i?ze:``,a.anisotropy=r,a.minFilter=c,a};mp={};for(let e of[`grass`,`rough`,`sand`,`dirt`])mp[`${e}C`]=i(`${e}_color`,!0),mp[`${e}N`]=i(`${e}_normal`,!1);return mp}function gp(e,t,n,r,i){let a=Math.max(2,Math.round(t.w*n)),s=Math.max(2,Math.round(t.d*n)),c=[new Uint8Array(a*s*4),new Uint8Array(a*s*4)];if(r){let e=document.createElement(`canvas`);e.width=a,e.height=s;let i=e.getContext(`2d`,{willReadFrequently:!0});fp.forEach((e,o)=>{i.setTransform(1,0,0,1,0,0),i.fillStyle=`#000`,i.fillRect(0,0,a,s),i.setTransform(n,0,0,n,-t.x0*n,-t.z0*n),i.fillStyle=`#fff`,i.strokeStyle=`#fff`,r(i,e);let l=i.getImageData(0,0,a,s).data,u=c[o>>2],d=o&3;for(let e=0;e<a*s;e++)u[e*4+d]=l[e*4]})}else{let r=i??((t,n)=>e.surface(t,n));for(let e=0;e<s;e++)for(let i=0;i<a;i++){let o=new Uint16Array(8);for(let[a,s]of[[.25,.25],[.75,.25],[.25,.75],[.75,.75]]){let c=pp[r(t.x0+(i+a)/n,t.z0+(e+s)/n)];c&&(o[fp.indexOf(c)]+=64)}let s=(e*a+i)*4;for(let e=0;e<8;e++)c[e>>2][s+(e&3)]=Math.min(255,o[e])}}return c.map(e=>{let t=new si(e,a,s,w);return t.magFilter=o,t.minFilter=o,t.colorSpace=``,t.needsUpdate=!0,t})}function _p(e,t,n,r,i){let a=hp(e),o=new Do({color:16777215}),s={uMask1:{value:t[0]},uMask2:{value:t[1]},uRegion:{value:[n.x0,n.z0,n.w,n.d]},uStripeDir:{value:[Math.sin(r),-Math.cos(r)]},uDetail2:{value:i},tGrassC:{value:a.grassC},tGrassN:{value:a.grassN},tRoughC:{value:a.roughC},tRoughN:{value:a.roughN},tSandC:{value:a.sandC},tSandN:{value:a.sandN},tDirtC:{value:a.dirtC},tDirtN:{value:a.dirtN}};o.userData.uniforms=s,o.customProgramCacheKey=()=>`ground-splat`;let c=e=>e.toFixed(3);return o.userData.splat=e=>{Object.assign(e.uniforms,s),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uMask1; uniform sampler2D uMask2; uniform vec4 uRegion; uniform vec2 uStripeDir; uniform sampler2D uDetail2;
uniform sampler2D tGrassC; uniform sampler2D tGrassN; uniform sampler2D tRoughC; uniform sampler2D tRoughN;
uniform sampler2D tSandC; uniform sampler2D tSandN; uniform sampler2D tDirtC; uniform sampler2D tDirtN;
vec3 gSplatNormal;
float stripeF(vec2 p, float w, float amp) {
  float f = fract(dot(p, uStripeDir) / (2.0 * w));
  float s = smoothstep(0.0, 0.04, f) - smoothstep(0.5, 0.54, f);
  return 1.0 + amp * (s * 2.0 - 1.0);
}`).replace(`#include <map_fragment>`,`{
  vec2 p = vWorldXZ;
  vec2 muv = (p - uRegion.xy) / uRegion.zw;
  vec4 m1 = texture2D(uMask1, muv);
  vec4 m2 = texture2D(uMask2, muv);
  float e = (texture2D(uDetail2, p / 3.1).r - 0.5) * 0.22 + (texture2D(uDetail2, p / 0.9).r - 0.5) * 0.08;
  #define K(w) smoothstep(0.42, 0.58, (w) + e)
  vec3 grass = mix(texture2D(tGrassC, p / ${c(up.grass)}).rgb, texture2D(tGrassC, p / ${c(up.grassFar)} + 0.31).rgb, 0.35);
  vec3 rough = texture2D(tRoughC, p / ${c(up.rough)}).rgb;
  vec3 green = texture2D(tGrassC, p / ${c(up.green)} + 0.17).rgb;
  vec3 sand = texture2D(tSandC, p / ${c(up.sand)}).rgb;
  vec3 dirt = texture2D(tDirtC, p / ${c(up.dirt)}).rgb;
  float macro = 0.9 + 0.2 * texture2D(uDetail2, p / 47.0).r;
  vec3 cRough = rough * vec3(0.7, 0.92, 0.58) * macro;
  vec3 cSemi = mix(rough, grass, 0.55) * vec3(0.82, 1.08, 0.7);
  vec3 cForest = rough * vec3(0.5, 0.62, 0.45);
  vec3 cFair = grass * vec3(0.92, 1.3, 0.78) * stripeF(p, 7.0, 0.075);
  vec3 cFringe = grass * vec3(0.95, 1.36, 0.82);
  vec3 cGreen = green * vec3(0.9, 1.5, 0.82) * stripeF(p, 3.8, 0.045);
  vec3 cSand = sand * vec3(1.55, 1.45, 1.25);
  vec3 cDirt = dirt * vec3(1.05, 1.0, 0.92);
  vec3 cWater = dirt * 0.45;
  float kS = K(m2.g), kF = K(m2.b), kFw = K(m1.r), kW = K(m2.a), kFr = K(m2.r), kG = K(m1.g), kB = K(m1.b), kP = K(m1.a);
  vec3 col = cRough;
  col = mix(col, cSemi, kS);
  col = mix(col, cForest, kF);
  col = mix(col, cFair, kFw);
  col = mix(col, cWater, kW);
  col = mix(col, cFringe, kFr);
  col = mix(col, cGreen, kG);
  col = mix(col, cSand * (0.92 + 0.08 * smoothstep(0.58, 0.9, m1.b + e)), kB);
  col = mix(col, cDirt, kP);
  diffuseColor.rgb *= col;
  // Normal Maps nach denselben Gewichten mischen (Tangentenraum: x = Ost, y = Nord)
  vec3 nGrass = texture2D(tGrassN, p / ${c(up.grass)}).xyz * 2.0 - 1.0;
  vec3 nRough = texture2D(tRoughN, p / ${c(up.rough)}).xyz * 2.0 - 1.0;
  vec3 nGreen = texture2D(tGrassN, p / ${c(up.green)} + 0.17).xyz * 2.0 - 1.0;
  vec3 nSand = texture2D(tSandN, p / ${c(up.sand)}).xyz * 2.0 - 1.0;
  vec3 nDirt = texture2D(tDirtN, p / ${c(up.dirt)}).xyz * 2.0 - 1.0;
  vec3 nn = nRough;
  nn = mix(nn, mix(nRough, nGrass, 0.5), kS);
  nn = mix(nn, nGrass, max(kFw, kFr));
  nn = mix(nn, nGreen * vec3(0.5, 0.5, 1.0), kG);
  nn = mix(nn, nSand, kB);
  nn = mix(nn, nDirt, kP);
  gSplatNormal = nn;
}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
{
  vec3 tV = (viewMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xyz;
  vec3 bV = (viewMatrix * vec4(0.0, 0.0, -1.0, 0.0)).xyz;
  normal = normalize(normal + (tV * gSplatNormal.x + bV * gSplatNormal.y) * ${c(dp)});
}`)},o}var vp={[Z.Fairway]:[96,156,58],[Z.Rough]:[62,112,40],[Z.SemiRough]:[78,134,48],[Z.Fringe]:[104,166,64],[Z.Green]:[112,178,72],[Z.Bunker]:[222,206,156],[Z.Tee]:[104,164,62],[Z.Path]:[168,152,118],[Z.Rock]:[128,126,118],[Z.Water]:[46,98,120],[Z.OutOfBounds]:[58,100,38],[Z.Forest]:[46,80,32]},yp=7,bp=.075,xp=(e,t)=>{let n=t.region??{x0:e.x0,z0:e.z0,w:e.width,d:e.depth},r=Math.max(e.x0,Math.floor((n.x0-e.x0)/e.cell)*e.cell+e.x0),i=Math.max(e.z0,Math.floor((n.z0-e.z0)/e.cell)*e.cell+e.z0),a=Math.min(e.x0+e.width,n.x0+n.w),o=Math.min(e.z0+e.depth,n.z0+n.d);return{x0:r,z0:i,w:Math.max(e.cell,Math.floor((a-r)/e.cell)*e.cell),d:Math.max(e.cell,Math.floor((o-i)/e.cell)*e.cell)}};function Sp(e,t){let n=xp(e,t),r=Math.round(n.w*t.px),i=Math.round(n.d*t.px),a=document.createElement(`canvas`);a.width=r,a.height=i;let o=a.getContext(`2d`),s=o.createImageData(r,i),c=s.data,l=Math.sin(t.stripeHeading),u=-Math.cos(t.stripeHeading),d=new Uint8Array(r*i),f=t.surfaceAt??((t,n)=>e.surface(t,n));if(t.vector){o.setTransform(t.px,0,0,t.px,-n.x0*t.px,-n.z0*t.px),t.vector.base(o);let a=document.createElement(`canvas`);a.width=r,a.height=i;let s=a.getContext(`2d`);s.fillStyle=`#000`,s.fillRect(0,0,r,i),s.setTransform(t.px,0,0,t.px,-n.x0*t.px,-n.z0*t.px),t.vector.stripes(s),o.setTransform(1,0,0,1,0,0);let c=o.getImageData(0,0,r,i),f=s.getImageData(0,0,r,i).data,p=c.data;for(let a=0;a<i;a++){let i=n.z0+(a+.5)/t.px;for(let o=0;o<r;o++){let s=n.x0+(o+.5)/t.px,c=a*r+o;d[c]=e.surface(s,i);let m=s*l+i*u,h=c*4,g=f[h]/255,_=f[h+1]/255,v=1;v+=(Math.floor(m/yp)%2==0?1:-1)*bp*g,v+=(Math.floor(m/(yp*.55))%2==0?1:-1)*bp*.6*_,v+=tf(s,i,40,2,21)*(.05+.07*(1-Math.max(g,_))),p[h]=p[h]*v,p[h+1]=p[h+1]*v,p[h+2]=p[h+2]*v}}o.putImageData(c,0,0)}else for(let e=0;e<i;e++){let i=n.z0+(e+.5)/t.px;for(let a=0;a<r;a++){let o=n.x0+(a+.5)/t.px,s=f(o,i);d[e*r+a]=s;let p=vp[s],m=1;if(s===Z.Fairway||s===Z.Tee||s===Z.Green||s===Z.Fringe){let e=o*l+i*u,t=s===Z.Green?yp*.55:yp;m+=(Math.floor(e/t)%2==0?1:-1)*(s===Z.Green?bp*.6:bp)}m+=tf(o,i,40,2,21)*(s===Z.Rough||s===Z.OutOfBounds?.12:.05);let h=(e*r+a)*4;c[h]=p[0]*m,c[h+1]=p[1]*m,c[h+2]=p[2]*m,c[h+3]=255}}if(t.vector||o.putImageData(s,0,0),t.simple)return a;let p=document.createElement(`canvas`);p.width=r,p.height=i;let m=p.getContext(`2d`);m.filter=t.vector?`none`:`blur(${Math.max(.6,t.px*.14)}px)`,m.drawImage(a,0,0),m.filter=`none`;let h=m.getImageData(0,0,r,i),g=h.data;for(let e=0;e<i;e++)for(let i=0;i<r;i++){let a=e*r+i,o=d[a],s=a*4,c=n.x0+i/t.px,l=n.z0+e/t.px,u=ef(i*.9,e*.9,3)-.5,f=.07;switch(o){case Z.Rough:case Z.OutOfBounds:case Z.Forest:f=.2,u+=(ef(c*1.7,l*1.7,9)-.5)*.8;break;case Z.SemiRough:f=.14;break;case Z.Bunker:f=.1,u+=(ef(c*3,l*3,4)-.5)*.5;break;case Z.Green:f=.035;break;case Z.Path:case Z.Rock:f=.16}let p=1+u*f;g[s]=Math.min(255,g[s]*p),g[s+1]=Math.min(255,g[s+1]*p),g[s+2]=Math.min(255,g[s+2]*p)}return m.putImageData(h,0,0),p}function Cp(e,t=1,n,r=0){let i=n??{x0:e.x0,z0:e.z0,w:e.width,d:e.depth},a=Math.round((i.x0-e.x0)/e.cell),o=Math.round((i.z0-e.z0)/e.cell),s=Math.floor(i.w/e.cell/t),c=Math.floor(i.d/e.cell/t),l=new Float32Array((s+1)*(c+1)*3),u=new Float32Array((s+1)*(c+1)*2),d=0,f=0;for(let n=0;n<=c;n++)for(let c=0;c<=s;c++){let s=i.x0+c*t*e.cell,p=i.z0+n*t*e.cell;l[d++]=s,l[d++]=e.at(a+c*t,o+n*t)-r,l[d++]=p,u[f++]=(s-i.x0)/i.w,u[f++]=1-(p-i.z0)/i.d}let p=[];for(let e=0;e<c;e++)for(let t=0;t<s;t++){let n=e*(s+1)+t,r=n+1,i=n+s+1,a=i+1;p.push(n,i,r,r,i,a)}let m=new fr;return m.setAttribute(`position`,new K(l,3)),m.setAttribute(`uv`,new K(u,2)),m.setIndex(p),m.computeVertexNormals(),m}function wp(e,t,n){if(!n.painted){let r=xp(e,n);Pp().anisotropy=t.capabilities.getMaxAnisotropy();let i=Fp(_p(t,gp(e,r,n.px<1?n.px:2,n.vector?.mask,n.surfaceAt),r,n.stripeHeading,Pp())),a=new q(Cp(e,n.step??1,r,n.drop??0),i);return a.receiveShadow=!0,a}let r=new Li(Sp(e,n));r.colorSpace=ze,r.anisotropy=t.capabilities.getMaxAnisotropy(),r.minFilter=c;let i=xp(e,n);Pp().anisotropy=t.capabilities.getMaxAnisotropy();let a=new q(Cp(e,n.step??1,i,n.drop??0),Fp(new Do({map:r})));return a.receiveShadow=!0,a}var Tp={value:0};function Ep(e){Tp.value=+!!e}var Dp=.7,Op=7,kp=.35,Ap=1.15,jp=.55,Mp=.6,Np=null;function Pp(){if(Np)return Np;let t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`);n.fillStyle=`rgb(128,128,128)`,n.fillRect(0,0,512,512);let r=n.getImageData(0,0,512,512);for(let e=0;e<262144;e++){let t=128+(ef(e%512*.5,Math.floor(e/512)*.5,77)-.5)*50+(Math.random()-.5)*18;r.data[e*4]=r.data[e*4+1]=r.data[e*4+2]=t}n.putImageData(r,0,0),n.lineCap=`round`;for(let e=0;e<5200;e++){let e=Math.random()*512,t=Math.random()*512,r=Math.random()*Math.PI*2,i=5+Math.random()*14;n.strokeStyle=Math.random()<.5?`rgba(245,245,245,${.35+Math.random()*.35})`:`rgba(10,10,10,${.3+Math.random()*.3})`,n.lineWidth=.8+Math.random()*1.2;for(let a of[-512,0,512])for(let o of[-512,0,512])e+a<-20||e+a>532||t+o<-20||t+o>532||(n.beginPath(),n.moveTo(e+a,t+o),n.lineTo(e+a+Math.cos(r)*i,t+o+Math.sin(r)*i),n.stroke())}let i=new Li(t);return i.wrapS=i.wrapT=e,i.colorSpace=``,i.minFilter=c,Np=i,i}function Fp(e){return e.onBeforeCompile=t=>{e.userData.splat?.(t),t.uniforms.uContours=Tp,t.uniforms.uDetail={value:Pp()},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying float vWorldY;
varying vec2 vWorldXZ;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec4 wp_ = modelMatrix * vec4(position, 1.0);
vWorldY = wp_.y;
vWorldXZ = wp_.xz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vWorldY;
varying vec2 vWorldXZ;
uniform float uContours;
uniform sampler2D uDetail;`).replace(`#include <map_fragment>`,`#include <map_fragment>
        {
          vec3 base = diffuseColor.rgb;
          float green = clamp((base.g - max(base.r, base.b)) * 7.0, 0.0, 1.0);
          float sand = clamp((base.r - base.b) * 5.0, 0.0, 1.0) * (1.0 - green);
          float d1 = texture2D(uDetail, vWorldXZ / ${Dp.toFixed(2)}).r;
          float d2 = texture2D(uDetail, vWorldXZ / ${Op.toFixed(2)} + 0.37).r;
          float d3 = texture2D(uDetail, vWorldXZ / ${kp.toFixed(2)} + 0.71).r;
          float k = 1.0 + ((d1 - 0.5) * ${Ap.toFixed(2)} + (d2 - 0.5) * ${jp.toFixed(2)}) * green + (d3 - 0.5) * ${Mp.toFixed(2)} * sand;
          diffuseColor.rgb *= k;
        }`).replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
        if (uContours > 0.5) {
          float f = abs(fract(vWorldY / 0.5 + 0.5) - 0.5) / fwidth(vWorldY / 0.5);
          float g = abs(fract(vWorldY / 2.5 + 0.5) - 0.5) / fwidth(vWorldY / 2.5);
          float line = (1.0 - min(f, 1.0)) * 0.35 + (1.0 - min(g, 1.0)) * 0.55;
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0, 0.95, 0.75), line);
        }`)},e}var Ip=[{id:`weiss`,name:`Weiß (hinten)`,css:`#f4f4f0`,lenIdx:4},{id:`gelb`,name:`Gelb (Herren)`,css:`#f2c230`,lenIdx:3},{id:`blau`,name:`Blau`,css:`#3a76e8`,lenIdx:2},{id:`rot`,name:`Rot (Damen)`,css:`#e33b2e`,lenIdx:1}];function Lp(e,t,n,r,i,a){let o=1/0,s=-1/0;for(let e of i)o=Math.min(o,e[1]),s=Math.max(s,e[1]);let c=Math.max(0,Math.floor(o/r)),l=Math.min(n-1,Math.ceil(s/r)),u=[];for(let n=c;n<=l;n++){let o=(n+.5)*r;u.length=0;for(let e=0,t=i.length-1;e<i.length;t=e++){let[n,r]=i[e],[a,s]=i[t];r>o!=s>o&&u.push(n+(o-r)*(a-n)/(s-r))}u.sort((e,t)=>e-t);for(let i=0;i+1<u.length;i+=2){let o=Math.max(0,Math.ceil(u[i]/r-.5)),s=Math.min(t-1,Math.floor(u[i+1]/r-.5));for(let r=o;r<=s;r++)e[n*t+r]=a}}}function Rp(e,t,n,r,i,a,o){let s=a/2;for(let a=0;a<i.length-1;a++){let[c,l]=i[a],[u,d]=i[a+1],f=Math.max(0,Math.floor((Math.min(c,u)-s)/r)),p=Math.min(t-1,Math.ceil((Math.max(c,u)+s)/r)),m=Math.max(0,Math.floor((Math.min(l,d)-s)/r)),h=Math.min(n-1,Math.ceil((Math.max(l,d)+s)/r)),g=u-c,_=d-l,v=g*g+_*_||1;for(let n=m;n<=h;n++)for(let i=f;i<=p;i++){let a=(i+.5)*r,u=(n+.5)*r,d=Math.max(0,Math.min(1,((a-c)*g+(u-l)*_)/v));Math.hypot(a-c-g*d,u-l-_*d)<=s&&(e[n*t+i]=o)}}}function zp(e,t,n,r){let i=new Uint8Array(e.length);for(let a=0;a<n;a++){let n=-1e9;for(let o=0;o<t;o++)e[a*t+o]&&(n=o),o-n<=r&&(i[a*t+o]=1);n=1e9;for(let o=t-1;o>=0;o--)e[a*t+o]&&(n=o),n-o<=r&&(i[a*t+o]=1)}let a=new Uint8Array(e.length);for(let e=0;e<t;e++){let o=-1e9;for(let s=0;s<n;s++)i[s*t+e]&&(o=s),s-o<=r&&(a[s*t+e]=1);o=1e9;for(let s=n-1;s>=0;s--)i[s*t+e]&&(o=s),o-s<=r&&(a[s*t+e]=1)}return a}function Bp(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}function Vp(e,t,n){let r=1/0;for(let i=0;i<e.length-1;i++){let[a,o]=e[i],[s,c]=e[i+1],l=s-a,u=c-o,d=l*l+u*u||1,f=Math.max(0,Math.min(1,((t-a)*l+(n-o)*u)/d));r=Math.min(r,Math.hypot(t-a-l*f,n-o-u*f))}return r}function Hp(e){let t=e.waters.map(t=>Up(e,t)).filter(e=>!!e);return e.fairways.filter(e=>{let n=e.reduce((t,n)=>[t[0]+n[0]/e.length,t[1]+n[1]/e.length],[0,0]);return t.some(e=>Bp(e,n[0],n[1]))})}function Up(e,t){return t.islandPts?t.islandPts:t.island!==null&&e.greens[t.island]?Wp(e.greens[t.island],5.5):null}function Wp(e,t){let n=e.reduce((t,n)=>[t[0]+n[0]/e.length,t[1]+n[1]/e.length],[0,0]);return e.map(([e,r])=>{let i=e-n[0],a=r-n[1],o=Math.hypot(i,a)||1;return[e+i/o*t,r+a/o*t]})}var Gp=70,Kp=900,qp=40;function Jp(e,t,n){let r=e;n&&r.length>1&&r[0][0]===r[r.length-1][0]&&r[0][1]===r[r.length-1][1]&&(r=r.slice(0,-1));for(let e=0;e<t;e++){let e=[],t=r.length;n||e.push(r[0]);for(let i=0;i<(n?t:t-1);i++){let n=r[i],a=r[(i+1)%t];e.push([n[0]*.75+a[0]*.25,n[1]*.75+a[1]*.25],[n[0]*.25+a[0]*.75,n[1]*.25+a[1]*.75])}n||e.push(r[t-1]),r=e}return n&&(r=[...r,r[0]]),r}var Yp=(e,t)=>Math.abs(e[0]-t[0])<1e-6&&Math.abs(e[1]-t[1])<1e-6;function Xp(e){for(let t=0;t<e.length;t++)for(let n=t+3;n<e.length;n++){if(!Yp(e[t],e[n])||t===0&&n===e.length-1)continue;let r=[...e.slice(0,t+1),...e.slice(n+1)],i=e.slice(t+1,n);if(i.length>1&&Yp(i[0],i[i.length-1])&&(i=i.slice(0,-1)),!(i.length<3))return{outer:r,inner:i}}return null}function Zp(e,t=3){let n=Xp(e);if(!n)return Jp(e,t,!0);let r=Jp(n.outer,t,!0).slice(0,-1),i=Jp(n.inner,t,!0).slice(0,-1),a=0,o=0,s=1/0;r.forEach((e,t)=>i.forEach((n,r)=>{let i=(e[0]-n[0])**2+(e[1]-n[1])**2;i<s&&(s=i,a=t,o=r)}));let c=[...i.slice(o),...i.slice(0,o+1)],l=[...r.slice(0,a+1),...c,r[a],...r.slice(a+1)];return[...l,l[0]]}function Qp(e){let t=e=>e.map(e=>Jp(e,3,!0));e.fairways=e.fairways.map(e=>Zp(e)),e.greens=t(e.greens),e.tees=t(e.tees),e.bunkers=t(e.bunkers),e.forest=t(e.forest),e.scrub=t(e.scrub);for(let t of e.waters)t.pts=Jp(t.pts,3,!0);for(let t of e.creeks){let e=t.pts,n=t.levels;t.pts=Jp(e,2,!1),t.levels=t.pts.map(([t,r])=>{let i=0,a=1/0;return e.forEach((e,n)=>{let o=Math.hypot(e[0]-t,e[1]-r);o<a&&(a=o,i=n)}),n[i]})}for(let t of e.paths)t.pts=Jp(t.pts,2,!1)}function $p(e){let t=(e,t=1)=>{let n=vp[e];return`rgb(${Math.round(n[0]*t)},${Math.round(n[1]*t)},${Math.round(n[2]*t)})`},n=(e,t,n)=>{e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),n&&e.closePath()},r=(e,t,r)=>{e.fillStyle=r;for(let r of t)n(e,r,!0),e.fill()},i=(e,t,r,i,a)=>{e.strokeStyle=r,e.lineWidth=i,e.lineJoin=`round`,e.lineCap=`round`;for(let r of t)n(e,r,a),e.stroke()};return{base(n){n.fillStyle=t(Z.Rough),n.fillRect(-10,-10,e.w+20,e.h+20),r(n,[...e.forest,...e.scrub],t(Z.Forest)),i(n,e.fairways,t(Z.SemiRough),5,!0),r(n,e.fairways,t(Z.Fairway)),r(n,e.waters.map(e=>e.pts),t(Z.Water));for(let i of e.waters){let a=Up(e,i);a&&r(n,[a],t(Z.Rough))}r(n,Hp(e),t(Z.Fairway)),r(n,e.tees,t(Z.Tee)),i(n,e.greens,t(Z.Fringe),3,!0),r(n,e.greens,t(Z.Green)),i(n,e.bunkers,t(Z.Bunker,.8),.6,!0),r(n,e.bunkers,t(Z.Bunker));for(let r of e.creeks)i(n,[r.pts],t(Z.Water),r.width,!1);for(let r of e.paths)i(n,[r.pts],t(Z.Path),r.width,!1)},mask(t,a){let o=e=>r(t,e,`#fff`),s=(e,n,r)=>i(t,e,`#fff`,n,r);switch(a){case`fairway`:o(e.fairways),o(e.tees);break;case`green`:o(e.greens);break;case`bunker`:o(e.bunkers);break;case`path`:for(let t of e.paths)s([t.pts],t.width,!1);break;case`fringe`:s(e.greens,3,!0),o(e.greens);break;case`semi`:s(e.fairways,5,!0);for(let t of e.creeks)s([t.pts],t.width+5,!1);break;case`forest`:o([...e.forest,...e.scrub]);break;case`water`:o(e.waters.map(e=>e.pts));for(let t of e.creeks)s([t.pts],t.width+.8,!1);t.fillStyle=`#000`;for(let r of e.waters){let i=Up(e,r);i&&(n(t,i,!0),t.fill())}i(t,e.waters.map(e=>e.pts),`#000`,3,!0);for(let n of e.waters){let r=Up(e,n);r&&i(t,[r],`#000`,3,!0)}}},stripes(t){r(t,e.fairways,`rgb(255,0,0)`),r(t,e.tees,`rgb(255,0,0)`),i(t,e.greens,`rgb(255,0,0)`,3,!0),r(t,e.greens,`rgb(0,255,0)`),r(t,e.bunkers,`rgb(0,0,0)`)}}}function em(e,t,n=1){Qp(e);let r=e.w,i=e.h,a=new rf(0,0,r-1,i-1,1,.5,Z.OutOfBounds);for(let e=0;e<i;e++)for(let n=0;n<r;n++)a.h[e*r+n]=t[e*r+n]/100;let o=a.snx,s=a.snz,c=a.surf,l=a.scell,u=new Uint8Array(o*s);{let t=new Uint8Array(o*s);for(let n of[e.fairways,e.greens,e.tees,e.bunkers])for(let e of n)Lp(t,o,s,l,e,1);let n=zp(t,o,s,Math.round(qp/l));Lp(u,o,s,l,e.boundary,1);for(let e=0;e<u.length;e++)n[e]&&(u[e]=1)}for(let e=0;e<c.length;e++)c[e]=u[e]?Z.Rough:Z.OutOfBounds;for(let t of e.forest)Lp(c,o,s,l,t,Z.Forest);for(let t of e.scrub)Lp(c,o,s,l,t,Z.Forest);let d=new Uint8Array(o*s);for(let e=0;e<u.length;e++)u[e]||(d[e]=1);let f=new Uint8Array(o*s);for(let t of e.fairways)Lp(f,o,s,l,t,1);let p=zp(f,o,s,5);for(let e=0;e<c.length;e++)p[e]&&c[e]===Z.Rough&&(c[e]=Z.SemiRough);for(let t of e.fairways)Lp(c,o,s,l,t,Z.Fairway);for(let t of e.waters){Lp(c,o,s,l,t.pts,Z.Water);let n=Up(e,t);n&&Lp(c,o,s,l,n,Z.Rough)}for(let t of Hp(e))Lp(c,o,s,l,t,Z.Fairway);for(let t of e.tees)Lp(c,o,s,l,t,Z.Tee);let m=new Uint8Array(o*s);for(let t of e.greens)Lp(m,o,s,l,t,1);let h=zp(m,o,s,3);for(let e=0;e<c.length;e++)h[e]&&c[e]!==Z.Water&&(c[e]=Z.Fringe);for(let t of e.greens)Lp(c,o,s,l,t,Z.Green);for(let t of e.bunkers)Lp(c,o,s,l,t,Z.Bunker);for(let t of e.creeks)Rp(c,o,s,l,t.pts,t.width,Z.Water);for(let t of e.paths)Rp(c,o,s,l,t.pts,t.width,Z.Path);{let t=new Uint8Array(o*s);for(let n of e.roads??[])Rp(t,o,s,l,n.pts,n.width,1);for(let n of e.parking??[])Lp(t,o,s,l,n,1);for(let e=0;e<c.length;e++)t[e]&&c[e]!==Z.OutOfBounds&&(c[e]=Z.Path)}for(let e=0;e<c.length;e++)d[e]&&c[e]!==Z.Path&&c[e]!==Z.Water&&(c[e]=Z.OutOfBounds);let g=ed(4711),_=e.trees.length>500,v=e.holes.map(t=>{let n=t.tees.gelb??t.tees.weiss??t.tees.rot,r=e.greens[t.green];return[n,r.reduce((e,t)=>[e[0]+t[0]/r.length,e[1]+t[1]/r.length],[0,0])]}),y=e.trees.filter(([e,t])=>!_||n>=.9||v.some(n=>Vp(n,e,t)<75)||g()<n).map(([e,t,n,r])=>r===1?[e,t,4.5+(n??3)*2.1+g()*1.5,1]:[e,t,_?5+(n??3)*2.7+g()*2:13+g()*6,0]),b=(e,t,n)=>{let r=a.surface(e,t);if(r!==Z.Rough&&r!==Z.Forest&&r!==Z.OutOfBounds)return!1;for(let r of v)if(Vp(r,e,t)<n)return!1;return!0};for(let t of _?[]:[...e.forest,...e.scrub]){let e=1/0,r=1/0,i=-1/0,a=-1/0;for(let[n,o]of t)e=Math.min(e,n),r=Math.min(r,o),i=Math.max(i,n),a=Math.max(a,o);let o=Math.min(4e3,Math.round((i-e)*(a-r)/Gp*n));for(let n=0;n<o;n++){let n=e+g()*(i-e),o=r+g()*(a-r);Bp(t,n,o)&&b(n,o,18)&&y.push([n,o,12+g()*10])}}let x=_?0:Math.round(r*i/Kp*n);for(let t=0;t<x;t++){let t=g()*r,n=g()*i;if(a.surface(t,n)!==Z.Rough||!b(t,n,30))continue;let o=!1;for(let r of e.fairways)Bp(Wp(r,9),t,n)&&(o=!0);if(o)continue;let s=1+Math.floor(g()*3);for(let e=0;e<s;e++){let e=t+(g()-.5)*10,r=n+(g()-.5)*10;b(e,r,30)&&y.push([e,r,10+g()*9])}}let S=(t,n)=>{for(let r of e.waters)if(Bp(Wp(r.pts,3),t,n))return r.kind;for(let r of e.creeks)if(Vp(r.pts,t,n)<r.width/2+3)return r.kind;return null},C=[],w=new Set;for(let e=3;e<i-3;e+=3)for(let t=3;t<r-3;t+=3){if(a.surface(t,e)===Z.OutOfBounds||![a.surface(t+3,e),a.surface(t-3,e),a.surface(t,e+3),a.surface(t,e-3)].some(e=>e===Z.OutOfBounds))continue;let n=`${Math.round(t/15)},${Math.round(e/15)}`;w.has(n)||(w.add(n),C.push({x:t,z:e,color:`white`}))}return{data:e,terrain:lp(a,e.bridges??[]),trees:y,hazardAt:S,stakes:C,buildings:om(e.buildings??[],a)}}async function tm(e,t=1){let[n,r]=await Promise.all([fetch(`${e}/course.json`).then(e=>e.json()),fetch(`${e}/height.bin`).then(e=>e.arrayBuffer())]);return em(n,new Uint16Array(r),t)}function nm(e,t){let n=e.greens[t];return n.reduce((e,t)=>[e[0]+t[0]/n.length,e[1]+t[1]/n.length],[0,0])}function rm(e,t,n,r){let i=e.data.holes[t],a=i.tees[n]??i.tees.gelb??i.tees.weiss,o=i.pins[r%i.pins.length],s=Math.atan2(o[0]-a[0],-(o[1]-a[1])),c=e.stakes;return{id:`laengsee`,name:e.data.name,mode:`hole`,terrain:e.terrain,tee:{x:a[0],z:a[1]},teeHeading:s,pins:[{x:o[0],z:o[1]}],pinColors:[15218990],markers:[],trees:e.trees,seed:100+i.n,hazardAt:e.hazardAt,stakes:c,bridges:e.data.bridges??[]}}function im(e){let t=am(e.pts);return e.kind===`hut`?Math.min(1.2,t*.25):Math.min(5,t*.32)}function am(e){let t=0,n=1,r=0;for(let i=0;i<e.length;i++){let a=e[i],o=e[(i+1)%e.length],s=Math.hypot(o[0]-a[0],o[1]-a[1]);s>t&&(t=s,n=(o[0]-a[0])/s,r=(o[1]-a[1])/s)}let i=1/0,a=-1/0;for(let t of e){let e=-r*t[0]+n*t[1];i=Math.min(i,e),a=Math.max(a,e)}return a-i}function om(e,t){let n=[];for(let r of e){if(!r.pts.some(([e,n])=>t.inside(e,n)))continue;let e=1/0,i=-1/0;for(let[n,a]of r.pts){let r=t.height(n,a);e=Math.min(e,r),i=Math.max(i,r)}n.push(ap(r.pts.flat(),e,i-e+r.wall+im(r)*.5))}return n}function sm(e,t,n,r=Date.now()%1e5,i=`stroke`,a=0){let o=e===`front`?[0,1,2,3,4,5,6,7,8]:e===`back`?[9,10,11,12,13,14,15,16,17]:Array.from({length:18},(e,t)=>t),s=r,c=()=>(s=Math.imul(s,1103515245)+12345>>>0,s/4294967296);return{version:1,kind:e,tee:t,holes:o,cur:0,pins:n.map(e=>Math.floor(c()*Math.max(1,e))),scores:o.map(()=>null),longestDrive:0,startedAt:Date.now(),live:null,seed:r,format:i,hcp:Math.max(0,Math.min(54,Math.round(a)))}}function cm(e,t){switch(t){case`double`:return e+2;case`triple`:return e+3;case`x2`:return e*2;default:return null}}function lm(e,t){let n=e-t;return e===1?`Hole in One!`:n<=-3?`Albatross`:n===-2?`Eagle`:n===-1?`Birdie`:n===0?`Par`:n===1?`Bogey`:n===2?`Doppel-Bogey`:n===3?`Triple-Bogey`:`+${n}`}function um(e,t){let n={strokes:0,par:0,toPar:0,putts:0,played:0,fairways:0,fairwayChances:0,gir:0,penalties:0};return e.holes.forEach((r,i)=>{let a=e.scores[i];a&&(n.played++,n.strokes+=a.strokes,n.par+=t[r],n.putts+=a.putts,n.penalties+=a.penalties,a.fairway!==null&&(n.fairwayChances++,a.fairway&&n.fairways++),a.gir&&n.gir++)}),n.toPar=n.strokes-n.par,n}function dm(e,t){let n=e.hcp??0,r=e.holes.length,i=r>=18?n:Math.round(n*r/18),a=[...e.holes].sort((e,n)=>t[e].hcp-t[n].hcp);return e.holes.map(e=>Math.floor(i/r)+ +(a.indexOf(e)<i%r))}function fm(e,t,n,r=!1){return r?0:Math.max(0,2+t+n-e)}function pm(e,t,n,r=!1){if(r)return-1;let i=e-n;return i<t?1:i>t?-1:0}function mm(e){return e===0?`All Square`:e>0?`${e} auf`:`${-e} ab`}function hm(e,t){let n=dm(e,t),r={points:0,match:0,won:0,halved:0,lost:0};return e.holes.forEach((i,a)=>{let o=e.scores[a];if(!o)return;let s=t[i].par;r.points+=fm(o.strokes,s,n[a],o.pickedUp);let c=pm(o.strokes,s,n[a],o.pickedUp);r.match+=c,c>0?r.won++:c<0?r.lost++:r.halved++}),r}function gm(e,t){let n=e.format??`stroke`;return n===`stableford`?`${hm(e,t).points} Pkt`:n===`match`?mm(hm(e,t).match):vm(um(e,t.map(e=>e.par)).toPar)}var _m={stroke:`Zählspiel`,stableford:`Stableford`,match:`Lochspiel gegen Par`},vm=e=>e===0?`E`:e>0?`+${e}`:String(e),ym=`golfadventure.round.v1`,bm=`golfadventure.stats.v1`;function xm(e){try{localStorage.setItem(ym,JSON.stringify(e))}catch{}}function Sm(){try{let e=localStorage.getItem(ym);if(!e)return null;let t=JSON.parse(e);return t.version===1?t:null}catch{return null}}function Cm(){try{localStorage.removeItem(ym)}catch{}}function wm(){return{rounds:0,best:{},fairways:0,fairwayChances:0,gir:0,holesPlayed:0,putts:0,longestDrive:0,holeBest:Array(18).fill(null),history:[]}}function Tm(){try{let e=localStorage.getItem(bm);if(e)return{...wm(),...JSON.parse(e)}}catch{}return wm()}function Em(e,t,n=Tm()){let r=um(e,t.map(e=>e.par)),i=hm(e,t);n.rounds++,n.fairways+=r.fairways,n.fairwayChances+=r.fairwayChances,n.gir+=r.gir,n.holesPlayed+=r.played,n.putts+=r.putts,n.longestDrive=Math.max(n.longestDrive,e.longestDrive),e.nearestPin&&(!n.nearestPin||e.nearestPin.d<n.nearestPin.d)&&(n.nearestPin={...e.nearestPin,date:Date.now()});let a=n.best[e.kind];r.played===e.holes.length&&(!a||r.toPar<a.toPar)&&(n.best[e.kind]={strokes:r.strokes,toPar:r.toPar,date:Date.now()}),e.holes.forEach((t,r)=>{let i=e.scores[r];if(!i)return;let a=n.holeBest[t];(a==null||i.strokes<a)&&(n.holeBest[t]=i.strokes)});let o=e.format??`stroke`;n.history=[{date:Date.now(),kind:e.kind,strokes:r.strokes,toPar:r.toPar,...o===`stroke`?{}:{format:o,hcp:e.hcp??0,...o===`stableford`?{points:i.points}:{match:i.match}}},...n.history].slice(0,20);try{localStorage.setItem(bm,JSON.stringify(n))}catch{}return n}var Dm=[[3,1,-2],[4,1,-1],[5,1,0],[6,2,-1],[7,2,0],[9,3,0],[12,4,0],[15,5,0],[17,6,0],[19,7,0],[20,8,0]];function Om(e){let t=e.slice(0,20).map(e=>e.kind===`18`?e.toPar:e.toPar*2),n=t.length;if(n<3)return null;let r=Dm[0];for(let e of Dm)n>=e[0]&&(r=e);let i=[...t].sort((e,t)=>e-t).slice(0,r[1]),a=i.reduce((e,t)=>e+t,0)/i.length+r[2];return Math.max(0,Math.min(54,Math.round(a*10)/10))}function km(e,t,n){return e.nearestPin&&e.nearestPin.d<=n?!1:(e.nearestPin={hole:t,d:Math.round(n*10)/10},!0)}function Am(e,t,n){let r={weiss:4,gelb:3,blau:2,rot:1,orange:0}[n],i=e.map(e=>e.par),a=t.format??`stroke`,o=dm(t,e),s=e=>o[t.holes.indexOf(e)]??0,c=(n,i,o)=>{let c=t.holes.filter(e=>e>=n&&e<i);if(!c.length)return``;let l=n=>{let r=t.holes.indexOf(n),i=t.scores[r];if(!i)return`<td class="${r===t.cur?`cur`:``}">–</td>`;let a=i.strokes-e[n].par;return`<td class="${a<0?`under`:a>0?`over`:`par`}${i.pickedUp?` pick`:``}"${i.pickedUp?` title="Ball aufgenommen (Höchstwert)"`:``}>${i.strokes}${i.pickedUp?`°`:``}</td>`},u=e=>c.reduce((t,n)=>t+e(n),0),d=c.filter(e=>t.scores[t.holes.indexOf(e)]);return`<tr class="hd"><th>${o}</th>${c.map(e=>`<th>${e+1}</th>`).join(``)}<th>Σ</th></tr>
      <tr><td>Meter</td>${c.map(t=>`<td>${e[t].len[r]}</td>`).join(``)}<td>${u(t=>e[t].len[r])}</td></tr>
      <tr><td>Par</td>${c.map(t=>`<td>${e[t].par}</td>`).join(``)}<td>${u(t=>e[t].par)}</td></tr>
      <tr><td>Schläge</td>${c.map(l).join(``)}<td>${d.length?d.reduce((e,n)=>e+t.scores[t.holes.indexOf(n)].strokes,0):`–`}</td></tr>
      ${(t.hcp??0)>0?`<tr><td>Vorgabe</td>${c.map(e=>`<td class="recv">${`•`.repeat(s(e))||`–`}</td>`).join(``)}<td>${u(s)}</td></tr>`:``}
      ${a===`stableford`?`<tr><td>Punkte</td>${c.map(n=>{let r=t.scores[t.holes.indexOf(n)];return`<td>${r?fm(r.strokes,e[n].par,s(n),r.pickedUp):`–`}</td>`}).join(``)}<td><b>${d.length?d.reduce((n,r)=>{let i=t.scores[t.holes.indexOf(r)];return n+fm(i.strokes,e[r].par,s(r),i.pickedUp)},0):`–`}</b></td></tr>`:``}
      ${a===`match`?`<tr><td>gegen Par</td>${c.map(n=>{let r=t.scores[t.holes.indexOf(n)];if(!r)return`<td>–</td>`;let i=pm(r.strokes,e[n].par,s(n),r.pickedUp);return`<td class="${i>0?`under`:i<0?`over`:`par`}">${i>0?`+`:i<0?`−`:`=`}</td>`}).join(``)}<td>${d.length?d.reduce((n,r)=>{let i=t.scores[t.holes.indexOf(r)];return n+pm(i.strokes,e[r].par,s(r),i.pickedUp)},0):`–`}</td></tr>`:``}
      <tr><td>Putts</td>${c.map(e=>`<td>${t.scores[t.holes.indexOf(e)]?.putts??`–`}</td>`).join(``)}<td>${d.length?d.reduce((e,n)=>e+t.scores[t.holes.indexOf(n)].putts,0):`–`}</td></tr>`},l=um(t,i),u=hm(t,e),d=a===`stableford`?`${_m[a]}: <b>${u.points} Punkte</b> · `:a===`match`?`${_m[a]}: <b>${mm(u.match)}</b> (${u.won} gewonnen, ${u.halved} geteilt, ${u.lost} verloren) · `:``,f=(t.hcp??0)>0?` · Spielvorgabe ${t.hcp} (• = Vorgabeschlag)`:``;return`<div class="scorecard"><table>${c(0,9,`Loch`)}${c(9,18,`Loch`)}</table>
    <p class="sc-total">${d}Gesamt: <b>${l.strokes||`–`}</b> Schläge · ${l.played?vm(l.toPar):`–`} · Putts ${l.putts} · Fairways ${l.fairways}/${l.fairwayChances} · Grüns in Regulation ${l.gir}/${l.played}${t.longestDrive?` · längster Drive ${t.longestDrive} m`:``}${t.nearestPin?` · nächster zur Fahne ${t.nearestPin.d.toFixed(1).replace(`.`,`,`)} m (Loch ${t.nearestPin.hole})`:``}${f}${t.scores.some(e=>e?.pickedUp)?`<br><small>° = Ball aufgenommen (Höchstwert)</small>`:``}</p></div>`}var jm={keep:20,minSamples:5,minRatio:.5,maxRatio:1.2,minPower:.9},Mm=`golfadventure.clubdist.v1`;function Nm(){try{let e=localStorage.getItem(Mm);if(e)return JSON.parse(e)}catch{}return{}}function Pm(e){try{localStorage.setItem(Mm,JSON.stringify(e))}catch{}}function Fm(){try{localStorage.removeItem(Mm)}catch{}}function Im(e,t,n,r){if(!(r>5))return!1;let i=n/r;if(!(i>=jm.minRatio&&i<=jm.maxRatio))return!1;let a=e[t]??=[];return a.push(Math.round(i*1e3)/1e3),a.length>jm.keep&&a.splice(0,a.length-jm.keep),!0}function Lm(e){let t=[...e].sort((e,t)=>e-t),n=t.length>>1;return t.length%2?t[n]:(t[n-1]+t[n])/2}function Rm(e,t){let n=e[t];return!n||n.length<jm.minSamples?null:Lm(n)}function zm(e,t){let n=Rm(e,t.id);return n===null?null:Math.round(t.carry*n)}function Bm(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new fr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Vm(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Vm(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Vm(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Qn(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Hm={uWTime:{value:0},uWind:{value:new H(1,0,0)}};function Um(e,t,n){Hm.uWTime.value+=e,Hm.uWind.value.set(Math.sin(t),n,-Math.cos(t))}var Wm={tree:{lean:.03,swing:.018,flutter:.04,speed:.9},reed:{lean:.22,swing:.1,flutter:0,speed:1.8}};function Gm(e){let t=Wm[e];return`
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
  {
    vec3 iBase = instanceMatrix[3].xyz;
    float iH = length(instanceMatrix[1].xyz);
    float rel = clamp(transformed.y, 0.0, 1.2);
    float k = rel * rel;
    float st = uWind.y;
    float ph = uWTime * (${t.speed.toFixed(3)} + st * ${(t.speed*1.3).toFixed(3)}) + iBase.x * 0.071 + iBase.z * 0.053;
    float swing = sin(ph) * 0.65 + sin(ph * 2.13 + 1.3) * 0.35;
    float bend = (st * st * ${t.lean.toFixed(4)} + (0.15 + st) * ${t.swing.toFixed(4)} * swing) * iH * k;
    vec2 wd = vec2(uWind.x, uWind.z);
    mvPosition.xz += wd * bend;
    // quer zum Wind leicht mitschwingen, Krone zittert (Blätter)
    mvPosition.xz += vec2(-wd.y, wd.x) * sin(ph * 1.7 + 0.4) * ${t.swing.toFixed(4)} * 0.35 * st * iH * k;
    ${t.flutter>0?`mvPosition.xyz += vec3(sin(uWTime * 7.0 + position.x * 31.0 + iBase.z), sin(uWTime * 6.1 + position.z * 27.0), cos(uWTime * 7.7 + position.y * 23.0 + iBase.x)) * ${t.flutter.toFixed(4)} * st * k;`:``}
    mvPosition.y -= bend * bend / max(iH, 0.5) * 0.5;
  }
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;
`}function Km(e,t){if(e.userData.sway)return e;e.userData.sway=t;let n=e.onBeforeCompile;e.onBeforeCompile=(r,i)=>{n?.call(e,r,i),r.uniforms.uWTime=Hm.uWTime,r.uniforms.uWind=Hm.uWind,r.vertexShader=r.vertexShader.replace(`void main() {`,`uniform float uWTime;
uniform vec3 uWind;
void main() {`).replace(`#include <project_vertex>`,Gm(t))};let r=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>r()+`|sway-`+t,e}function qm(e,t){Km(e.material,t),e.customDepthMaterial=Km(new Oo({depthPacking:L}),t)}var Jm=[7178798,9083445,11901498,11036970,8018474,6257962];function Ym(){let e=new fr;return e.setAttribute(`position`,new K([0,0,.5,-.28,.06,0,0,0,-.5,0,0,.5,0,0,-.5,.28,.06,0],3)),e.computeVertexNormals(),e}var Xm=class{max;radius;mesh;leaves=[];rnd=ed(4711);m4=new W;q=new pt;v=new H;s=new H;terrain=null;t=0;constructor(e,t=28){this.max=e,this.radius=t;let n=new Do({side:2});this.mesh=new gi(Ym(),n,e),this.mesh.frustumCulled=!1,this.mesh.count=0;let r=new G;for(let t=0;t<e;t++)this.mesh.setColorAt(t,r.setHex(Jm[t%Jm.length])),this.leaves.push(this.spawn(0,0,0,0,!0))}setTerrain(e){this.terrain=e}ground(e,t){let n=this.terrain;return n?n.height(e,t):0}spawn(e,t,n,r,i,a){let o=this.rnd,s=this.radius,c,l;if(i||n===0&&r===0){let n=o()*Math.PI*2,r=Math.sqrt(o())*s;c=e+Math.cos(n)*r,l=t+Math.sin(n)*r}else{let i=Math.hypot(n,r),a=n/i,u=r/i,d=(o()*2-1)*s;c=e-a*s*(.75+o()*.25)-u*d,l=t-u*s*(.75+o()*.25)+a*d}let u=a??{ax:new H};return u.x=c,u.z=l,u.y=this.ground(c,l)+.5+o()*7,u.fall=.35+o()*.5,u.ph=o()*10,u.ax.set(o()-.5,o()-.5,o()-.5).normalize(),u.spin=3+o()*7,u.ang=o()*6.28,u.size=.14+o()*.1,u.rest=0,u}update(e,t,n,r,i){this.t+=e;let a=Math.round(this.max*Math.min(1,Math.max(0,(i-8)/22)));if(this.mesh.count=a,a===0)return;let o=i/3.6,s=Math.sin(r)*o,c=-Math.cos(r)*o,l=this.radius;for(let r=0;r<a;r++){let a=this.leaves[r],u=a.x-t,d=a.z-n;u*u+d*d>l*l*1.3&&this.spawn(t,n,s,c,!1,a);let f=this.ground(a.x,a.z);if(a.rest>0)a.rest-=e,a.rest<=0&&(a.y=f+.3);else{let t=a.y-f,n=Math.min(1,.35+t/8),r=Math.sin(this.t*3.1+a.ph);a.x+=(s*.55*n+r*.6*-c/(o||1))*e,a.z+=(c*.55*n+r*.6*s/(o||1))*e,a.y+=(-a.fall+Math.sin(this.t*2.3+a.ph*1.7)*.7+(i>18?.25:0))*e,a.ang+=a.spin*e*(.4+n),a.y<=f+.02&&(a.y=f+.02,a.rest=1+this.rnd()*5)}a.rest>0?this.q.setFromAxisAngle(this.v.set(0,1,0),a.ph):this.q.setFromAxisAngle(a.ax,a.ang),this.s.setScalar(a.size),this.m4.compose(this.v.set(a.x,a.y,a.z),this.q,this.s),this.mesh.setMatrixAt(r,this.m4)}this.mesh.instanceMatrix.needsUpdate=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}},Zm=4,Qm=34,$m=8,eh=2400;function th(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(0,0,0,0.75)`),n.addColorStop(.55,`rgba(0,0,0,0.45)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new Li(e)}var nh=class{px;mesh;geo=new fr;pos;alpha;pts;n=0;constructor(e,t,n,r){this.px=r,this.pts=new Float32Array(e*3),this.pos=new Float32Array(e*2*3),this.alpha=new Float32Array(e*2);let i=[];for(let t=1;t<e;t++){let e=t*2;i.push(e-2,e-1,e,e-1,e+1,e)}this.geo.setAttribute(`position`,new Qn(this.pos,3)),this.geo.setAttribute(`alpha`,new Qn(this.alpha,1)),this.geo.setIndex(i),this.geo.setDrawRange(0,0);let a=new qr({color:t,transparent:!0,opacity:n,depthWrite:!1,side:2,fog:!1});a.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`void main() {`,`attribute float alpha;
varying float vA;
void main() {
  vA = alpha;`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying float vA;
void main() {`).replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
  gl_FragColor.a *= vA;`)},this.mesh=new q(this.geo,a),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3}update(e,t){let n=this.n;if(n<2){this.geo.setDrawRange(0,0);return}let r=this.pts,i=e.position;for(let e=0;e<n;e++){let a=Math.max(0,e-1)*3,o=Math.min(n-1,e+1)*3,s=r[o]-r[a],c=r[o+1]-r[a+1],l=r[o+2]-r[a+2],u=r[e*3],d=r[e*3+1],f=r[e*3+2],p=i.x-u,m=i.y-d,h=i.z-f,g=Math.hypot(p,m,h)||1,_=c*h-l*m,v=l*p-s*h,y=s*m-c*p,b=Math.hypot(_,v,y)||1,x=Math.max(.03,this.px*g/t)/2;_=_/b*x,v=v/b*x,y=y/b*x;let S=e*6;this.pos[S]=u-_,this.pos[S+1]=d-v,this.pos[S+2]=f-y,this.pos[S+3]=u+_,this.pos[S+4]=d+v,this.pos[S+5]=f+y;let C=Math.min(1,(e+1)/6)*Math.min(1,(n-e)/3+.4);this.alpha[e*2]=this.alpha[e*2+1]=C}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.alpha.needsUpdate=!0,this.geo.setDrawRange(0,(n-1)*6)}},rh=class{group=new un;ball;shadow;trace=new nh(eh,16774064,.9,3.2);ghost=new nh(eh,16777215,.4,2);landRing;constructor(){this.ball=new q(new mo(1,16,12),new To({color:16777215,roughness:.35,metalness:0})),this.ball.castShadow=!1;let e=new q(new lo(1,1),new qr({map:th(),transparent:!0,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.renderOrder=2,this.shadow=e,this.ghost.mesh.visible=!1,this.landRing=new q(new uo(.7,1,32),new qr({color:16774064,transparent:!0,opacity:.8,depthWrite:!1,side:2})),this.landRing.rotation.x=-Math.PI/2,this.landRing.visible=!1,this.group.add(this.ball,this.shadow,this.trace.mesh,this.ghost.mesh,this.landRing)}place(e,t,n,r,i,a,o){let s=a/(2*i.position.distanceTo(new H(e,t,n))*Math.tan(o/2*Math.PI/180)),c=r.height(e,n),l=t-Q-c,u=Math.min(1,Math.max(0,(-l-.012)/.02)),d=Math.max(Q,Zm/s)*(1-u)+Q*u;this.ball.scale.setScalar(d),this.ball.position.set(e,u>0?t:Math.max(t,c+d*.92),n);let f=d*2.4+Math.min(1.5,Math.max(0,l)*.03);this.shadow.scale.set(f,f,1),this.shadow.position.set(e,c+.03,n),this.shadow.material.opacity=Math.max(.25,1-Math.max(0,l)/60)*(1-u);let p=a/(2*Math.tan(o/2*Math.PI/180));this.trace.update(i,p),this.ghost.mesh.visible&&this.ghost.update(i,p)}clearTrace(){this.trace.n=0}addTrace(e,t,n){if(this.trace.n>=eh||!Number.isFinite(e+t+n))return;let r=this.trace.n*3;this.trace.pts[r]=e,this.trace.pts[r+1]=t,this.trace.pts[r+2]=n,this.trace.n++}setTraceAlpha(e,t){this.trace.mesh.material.opacity=e,this.ghost.mesh.material.opacity=t}keepGhost(){this.trace.n<2||(this.ghost.pts.set(this.trace.pts.subarray(0,this.trace.n*3)),this.ghost.n=this.trace.n,this.ghost.mesh.visible=!0,this.clearTrace())}showLanding(e,t,n,r){this.landRing.visible=r,this.landRing.position.set(e,t+.05,n)}update(e){if(this.landRing.visible){let t=1.2+.25*Math.sin(e*5);this.landRing.scale.set(t,t,t)}}},ih=class{group=new un;flag;flagGeo;base;t=0;swing=Math.random()*6;constructor(e=15218990,t=!0){let n=new q(new Ui(.054,24),new qr({color:1381391}));n.rotation.x=-Math.PI/2,n.position.y=.012;let r=new q(new uo(.054,.066,24),new qr({color:15921898}));r.rotation.x=-Math.PI/2,r.position.y=.011;let i=new q(new Wi(.012,.012,2.13,6).translate(0,1.065,0),new Do({color:16052712}));i.castShadow=!0,this.pole=i,this.flagGeo=new lo(.62,.42,8,1).translate(.31,0,0),this.base=this.flagGeo.attributes.position.array.slice(),this.flag=new q(this.flagGeo,new Do({color:e,side:2})),this.flag.position.y=1.9,this.flag.castShadow=!0,t&&this.group.add(n,r),this.group.add(i,this.flag)}pole;setFlagShown(e){this.pole.visible=e,this.flag.visible=e}place(e,t,n){this.group.position.set(e,t,n)}fitToCamera(e,t,n){let r=t/(2*e.position.distanceTo(this.group.position)*Math.tan(n/2*Math.PI/180)),i=Math.min($m,Math.max(1,Qm/(r*2.13)));this.flag.scale.setScalar(i),this.flag.position.y=1.9*i;let a=Math.max(i,1.5/(r*.024));this.pole.scale.set(a,i,a)}update(e,t,n){let r=Math.max(0,n);this.t+=e*(1.6+r*11),this.swing+=e*.7;let i=(1-Math.min(1,r))*.5*Math.sin(this.swing)+.08*Math.sin(this.swing*3.7);this.flag.rotation.y=-(t-Math.PI/2)+i;let a=this.flagGeo.attributes.position.array,o=.025+Math.min(1,r)*.05,s=8+r*9,c=Math.max(0,1-r*1.4);for(let e=0;e<a.length;e+=3){let t=this.base[e],n=t/.62;a[e+2]=(Math.sin(this.t-t*s)*o+Math.sin(this.t*1.9-t*s*1.6)*o*.35*r)*n,a[e]=t*(1-c*.25*n),a[e+1]=this.base[e+1]-c*t*.75*n}this.flagGeo.attributes.position.needsUpdate=!0,this.flagGeo.computeVertexNormals()}},ah=class{mesh;constructor(){let e=new uo(.8,1,32);this.mesh=new q(e,new qr({color:16777215,transparent:!0,opacity:.85,depthWrite:!1,side:2})),this.mesh.rotation.x=-Math.PI/2,this.mesh.renderOrder=3}place(e,t,n,r){this.mesh.position.set(e,t+.08,n),this.mesh.scale.setScalar(r)}};function oh(e,t){let n=e.getAttribute(`position`).count,r=new G(t),i=new Float32Array(n*3);for(let e=0;e<n;e++)i[e*3]=r.r,i[e*3+1]=r.g,i[e*3+2]=r.b;return e.setAttribute(`color`,new K(i,3)),e.index?e.toNonIndexed():e}function sh(){let e=[oh(new Wi(.018,.03,.25,5).translate(0,.125,0),4863012)];for(let t=0;t<5;t++){let n=.14+t*.16,r=.2*(1-t/5.6);e.push(oh(new Gi(r,.3,7).translate(0,n+.15,0),t%2?2903852:2639912))}return Bm(e)}function ch(){let e=[oh(new Wi(.02,.035,.4,5).translate(0,.2,0),5914152)];return e.push(oh(new Gi(.22,.75,7).translate(0,.55,0),7049018)),e.push(oh(new co(.12,0).translate(.05,.6,.04),8035397)),Bm(e)}function lh(){let e=[oh(new Wi(.025,.045,.45,5).translate(0,.22,0),4863012)];return e.push(oh(new co(.2,0).scale(1,1.25,1).translate(0,.62,0),3099690)),e.push(oh(new co(.15,0).translate(.12,.5,.05),3495216)),e.push(oh(new co(.14,0).translate(-.1,.78,-.06),2770214)),Bm(e)}function uh(e,t=!0){let n=+!!t,r=e?6261302:4945200,i=e?7248446:5603124,a=e?5537073:4352554,o=[oh(new Wi(.035,.06,.45,6).translate(0,.22,0),5915440)];return o.push(oh(new co(.3,n).scale(1.1,.85,1.1).translate(0,.62,0),r)),o.push(oh(new co(.2,n).translate(.2,.5,.08),i)),o.push(oh(new co(.19,n).translate(-.18,.55,-.12),a)),o.push(oh(new co(.17,n).translate(.04,.84,-.05),i)),Bm(o)}var dh={treeFar:320,reedHide:260};function fh(e,t,n,r,i,a,o){let s=new un,c=new Map;for(let t of e){let e=Math.floor(t.x/200)+`,`+Math.floor(t.z/200),n=c.get(e);n||c.set(e,n=[]),n.push(t)}let l=(e,t,n,r)=>{let s=new gi(e,i,t.length),c=new W().makeTranslation(-n,0,-r),l=new W;return t.forEach((e,t)=>s.setMatrixAt(t,l.multiplyMatrices(c,e.m))),s.castShadow=!0,s.receiveShadow=o,qm(s,a),s.computeBoundingSphere(),s.boundingSphere&&(s.boundingSphere.radius+=2),s};for(let e of c.values()){let i=0,a=0;for(let t of e)i+=t.x,a+=t.z;i/=e.length,a/=e.length;let o=new Vr;o.position.set(i,0,a),o.addLevel(l(t,e,i,a),0),o.addLevel(n?l(n,e,i,a):new ln,r),s.add(o)}return s}function ph(){return Bm([oh(new Wi(.02,.03,.2,4).translate(0,.1,0),4863012),oh(new Gi(.19,.86,6).translate(0,.14+.43,0),2771754)])}function mh(){return Bm([oh(new Wi(.025,.045,.45,4).translate(0,.22,0),4863012),oh(new co(.24,0).scale(1,1.3,1).translate(0,.64,0),3099690)])}function hh(e){return Bm([oh(new Wi(.035,.06,.45,4).translate(0,.22,0),5915440),oh(new co(.36,0).scale(1.1,.95,1.1).translate(0,.64,0),e?6261302:4945200)])}function gh(e,t,n=1,r=!0){let i=new un,a=[sh(),ch(),lh(),uh(!1,r),uh(!0,r)],o=[ph(),ph(),mh(),hh(!1),hh(!0)],s=new Do({vertexColors:!0}),c=ed(n),l=[[],[],[],[],[]];for(let[t=0,n=0,r=10,i=0]of e)l[i===1?c()<.5?3:4:c()<.55?0:c()<.6?1:2].push([t,n,r]);let u=new pt,d=new H(0,1,0),f=r?dh.treeFar:dh.treeFar*.6;return l.forEach((e,n)=>{if(!e.length)return;let r=e.map(([e,n,r])=>{u.setFromAxisAngle(d,c()*Math.PI*2);let i=r*(.85+c()*.3);return{x:e,z:n,m:new W().compose(new H(e,t.height(e,n)-.2,n),u,new H(i,r,i))}});i.add(fh(r,a[n],o[n],f,s,`tree`,!0))}),i}function _h(e,t=`#ffffff`,n=`rgba(20,40,20,0.75)`,r=2.2){let i=document.createElement(`canvas`);i.width=128,i.height=64;let a=i.getContext(`2d`);a.fillStyle=n,a.beginPath(),a.roundRect(4,4,120,56,10),a.fill(),a.fillStyle=t,a.font=`bold 36px system-ui, sans-serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(e,64,34);let o=new Lr(new Cr({map:new Li(i),depthWrite:!1}));return o.scale.set(r*2,r,1),o}function vh(e,t,n,r,i){let a=new q(new lo(n,r),Th(3108742,.9));return a.rotation.x=-Math.PI/2,a.position.set(e+n/2,i,t+r/2),a.receiveShadow=!0,a}var yh={white:16053486,red:14168618,yellow:15778350};function bh(e,t){let n=new un,r=new Wi(.05,.06,.9,6).translate(0,.45,0);for(let i of Object.keys(yh)){let a=e.filter(e=>e.color===i);if(!a.length)continue;let o=new gi(r,new Do({color:yh[i]}),a.length),s=new W;a.forEach((e,n)=>{s.makeTranslation(e.x,t.height(e.x,e.z)-.05,e.z),o.setMatrixAt(n,s)}),o.castShadow=!0,n.add(o)}return n}function xh(e,t){let n=new un,r=new Do({color:9069632}),i=new Do({color:6177064}),a=[];for(let t=-e.len/2;t<e.len/2;t+=.32)a.push(new Vi(e.width,.07,.28).translate(0,0,t+.14));n.add(new q(Bm(a),r));for(let t of[-1,1]){let a=new q(new Vi(.14,.25,e.len+.4).translate(t*(e.width/2-.1),-.16,0),i),o=new q(new Vi(.08,.08,e.len).translate(t*(e.width/2),.85,0),r);n.add(a,o);for(let r=-e.len/2;r<=e.len/2+.01;r+=e.len/3)n.add(new q(new Vi(.1,.9,.1).translate(t*(e.width/2),.42,r),i))}return n.traverse(e=>{e instanceof q&&(e.castShadow=!0,e.receiveShadow=!0)}),n.position.set(e.x,t,e.z),n.rotation.y=-e.heading,n}var Sh={value:0},Ch={uSkyTop:{value:new G(3109572)},uSkyHorizon:{value:new G(14083570)},uRain:{value:0}},wh={reflect:.85,treeBand:.14,rippleCell:.55},Th=(e=2907494,t=.93)=>{let n=new Eo({color:e,emissive:530716,specular:14216447,shininess:140,transparent:!0,opacity:t});return n.onBeforeCompile=e=>{e.uniforms.uWaterTime=Sh,e.uniforms.uSkyTop=Ch.uSkyTop,e.uniforms.uSkyHorizon=Ch.uSkyHorizon,e.uniforms.uRain=Ch.uRain,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWaterW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWaterW = (modelMatrix * vec4(position, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWaterW;
uniform float uWaterTime;
uniform vec3 uSkyTop;
uniform vec3 uSkyHorizon;
uniform float uRain;
vec3 waterN = vec3(0.0, 1.0, 0.0);
float wHash(vec2 c) { return fract(sin(dot(c, vec2(127.1, 311.7))) * 43758.5453); }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
  {
    // Wellen: drei Richtungen, Neigung in Weltkoordinaten → in Kameraraum
    vec2 p = vWaterW.xz;
    float t = uWaterTime;
    vec2 g = vec2(0.0);
    g += vec2(0.8, 0.6) * cos(dot(p, vec2(0.8, 0.6)) * 1.9 + t * 1.6) * 0.05;
    g += vec2(-0.5, 0.85) * cos(dot(p, vec2(-0.5, 0.85)) * 3.1 - t * 2.1) * 0.035;
    g += vec2(0.95, -0.3) * cos(dot(p, vec2(0.95, -0.3)) * 5.3 + t * 2.7) * 0.02;
    // Regen: in jeder Zelle ein Tropfen, dessen Ring sich ausbreitet und verblasst
    if (uRain > 0.0) {
      float C = ${wh.rippleCell.toFixed(2)};
      for (int k = 0; k < 2; k++) {
        vec2 q = p / C + float(k) * 0.5;
        vec2 cell = floor(q);
        vec2 f = fract(q) - 0.5;
        float h = wHash(cell + float(k) * 7.0);
        vec2 off = vec2(wHash(cell + 3.1), wHash(cell + 5.7)) - 0.5;
        vec2 dv = f - off * 0.6;
        float d = length(dv) * C;
        float ph = fract(t * 1.3 + h);
        float rr = ph * 0.22;
        float ring = exp(-pow((d - rr) * 40.0, 2.0)) * (1.0 - ph) * uRain;
        g += normalize(dv + 1e-4) * ring * 0.9;
      }
    }
    vec3 wn = normalize(vec3(-g.x, 1.0, -g.y));
    waterN = wn;
    normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);
  }`).replace(`#include <opaque_fragment>`,`{
    // Spiegelung: Himmel (oben blau, am Horizont hell) mit dunklem Waldsaum knapp über dem Horizont; Fresnel
    vec3 V = normalize(cameraPosition - vWaterW);
    vec3 R = reflect(-V, waterN);
    float up = clamp(R.y, 0.0, 1.0);
    vec3 sky = mix(uSkyHorizon, uSkyTop, smoothstep(0.0, 0.55, up));
    float band = 1.0 - smoothstep(0.0, ${wh.treeBand.toFixed(2)}, up);
    vec3 refl = mix(sky, vec3(0.09, 0.15, 0.09), band * 0.85);
    float cosT = clamp(dot(V, waterN), 0.0, 1.0);
    float fres = 0.04 + 0.96 * pow(1.0 - cosT, 5.0);
    outgoingLight = mix(outgoingLight, refl, clamp(fres * ${wh.reflect.toFixed(2)}, 0.0, 0.9));
  }
  #include <opaque_fragment>`)},n.customProgramCacheKey=()=>`water-v2`,n};function Eh(e,t,n=!0){let r=1.6,i=0;for(let t=0;t<e.length;t++){let n=e[t],r=e[(t+1)%e.length];i+=n[0]*r[1]-r[0]*n[1]}let a=(i>0?1:-1)*(n?1:-1),o=[],s=[],c=[],l=0,u=e.length;for(let n=0;n<=u;n++){let i=e[n%u],d=e[(n-1+u)%u],f=e[(n+1)%u],p=f[0]-d[0],m=f[1]-d[1],h=Math.hypot(p,m)||1;p/=h,m/=h;let g=-m*a,_=p*a;if(n>0&&(l+=Math.hypot(i[0]-e[(n-1)%u][0],i[1]-e[(n-1)%u][1])),o.push(i[0],t+.02,i[1],i[0]+g*r,t+.02,i[1]+_*r),s.push(l,0,l,1),n>0){let e=n*2;c.push(e-2,e-1,e,e-1,e+1,e)}}let d=new fr;d.setAttribute(`position`,new K(o,3)),d.setAttribute(`uv`,new K(s,2)),d.setIndex(c);let f=new qr({color:15135470,transparent:!0,depthWrite:!1,side:2});f.onBeforeCompile=e=>{e.uniforms.uWaterTime=Sh,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vFoamUv;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vFoamUv = uv;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vFoamUv;
uniform float uWaterTime;`).replace(`#include <opaque_fragment>`,`{
    // Wellen laufen zum Ufer (u = 0) und brechen dort: helle Linien, zum Wasser hin dünner
    float u = vFoamUv.y;
    float wave = sin(u * 9.0 + uWaterTime * 2.2 + sin(vFoamUv.x * 0.35) * 2.0);
    float line = smoothstep(0.55, 0.95, wave) * (1.0 - u);
    float edge = (1.0 - smoothstep(0.0, 0.18, u)) * (0.55 + 0.45 * sin(vFoamUv.x * 1.7 + uWaterTime * 1.3));
    diffuseColor.a = clamp(line * 0.26 + edge * 0.24, 0.0, 0.45);
  }
  #include <opaque_fragment>`)},f.customProgramCacheKey=()=>`shore-foam`;let p=new q(d,f);return p.renderOrder=2,p}function Dh(e,t){let n=new wa;e.forEach(([e,t],r)=>r?n.lineTo(e,-t):n.moveTo(e,-t));let r=new q(new fo(n),Th());return r.rotation.x=-Math.PI/2,r.position.y=t,r.renderOrder=1,r}function Oh(){let e=[],t=ed(77);for(let n=0;n<7;n++){let n=.7+t()*.3,r=oh(new Gi(.035,n,3).translate(0,n/2,0),t()<.5?7309882:8361541);r.rotateZ((t()-.5)*.35).rotateX((t()-.5)*.35).translate((t()-.5)*.25,0,(t()-.5)*.25),e.push(r),t()<.4&&e.push(oh(new Wi(.03,.03,.12,4).translate(0,n-.04,0),6965804))}return Bm(e.map(e=>e.toNonIndexed()))}function kh(e,t,n=9){let r=ed(n),i=[];for(let{pts:t,off:n,chance:a,closed:o}of e){let e=o?t.length:t.length-1;for(let o=0;o<e;o++){let e=t[o],s=t[(o+1)%t.length],c=Math.hypot(s[0]-e[0],s[1]-e[1]);if(c<.001)continue;let l=-(s[1]-e[1])/c,u=(s[0]-e[0])/c;for(let t=0;t<c;t+=1.6)for(let o of n>0?[-1,1]:[1]){if(r()>a)continue;let d=t/c,f=o*(Math.abs(n)+r()*1.1);i.push([e[0]+(s[0]-e[0])*d+l*f,e[1]+(s[1]-e[1])*d+u*f,1.1+r()*.9])}}}return jh(i,t,r)}function Ah(e,t,n=21){let r=ed(n),i=[],a=(e,t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++)e[i][1]>n!=e[a][1]>n&&t<(e[a][0]-e[i][0])*(n-e[i][1])/(e[a][1]-e[i][1])+e[i][0]&&(r=!r);return r},o=(e,t,n)=>{let r=1/0;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[a],c=e[i][0]-o,l=e[i][1]-s,u=c*c+l*l||1,d=Math.max(0,Math.min(1,((t-o)*c+(n-s)*l)/u));r=Math.min(r,Math.hypot(t-o-c*d,n-s-l*d))}return r};for(let t of e){let e=t.pts.map(e=>e[0]),n=t.pts.map(e=>e[1]),s=.8;for(let c=Math.min(...n);c<=Math.max(...n);c+=s)for(let n=Math.min(...e);n<=Math.max(...e);n+=s){let e=n+(r()-.5)*s,l=c+(r()-.5)*s;if(!a(t.pts,e,l)||t.island&&a(t.island,e,l))continue;let u=Math.min(o(t.pts,e,l),t.island?o(t.island,e,l):1/0),d=u<2.8?t.dens*(1-u/3.2):0,f=Math.sin(e*.21+Math.sin(l*.17)*2.1)*Math.sin(l*.19+Math.cos(e*.13)*1.7),p=u>2&&f>.55?t.patches:0;r()<Math.max(d,p)&&i.push([e,l,1.3+r()*1.2,1.7+r()*.8])}}return jh(i,t,r)}function jh(e,t,n){let r=new Do({vertexColors:!0}),i=new pt,a=new H(0,1,0);return fh(e.map(([e,r,o,s=1])=>(i.setFromAxisAngle(a,n()*Math.PI*2),{x:e,z:r,m:new W().compose(new H(e,t.height(e,r)-.05,r),i,new H(o*s,o,o*s))})),Oh(),null,dh.reedHide,r,`reed`,!1)}function Mh(e,t,n){let r=[],i=[],a=t/2+.6;for(let t=0;t<e.length;t++){let[o,s]=e[t],c=e[Math.max(0,t-1)],l=e[Math.min(e.length-1,t+1)],u=l[0]-c[0],d=l[1]-c[1],f=Math.hypot(u,d)||1;u/=f,d/=f;let p=n[t]+.05;if(r.push(o-d*a,p,s+u*a,o+d*a,p,s-u*a),t>0){let e=t*2;i.push(e-2,e-1,e,e-1,e+1,e)}}let o=new fr;o.setAttribute(`position`,new K(r,3)),o.setIndex(i),o.computeVertexNormals();let s=new q(o,Th());return s.material.side=2,s.renderOrder=1,s}var Nh=28,Ph=1.6,Fh=class{group=new un;drops;rings=[];state=[];t=Ph;level=0;m4=new W;s=new H;constructor(e=15267064,t=!0){this.drops=new gi(new mo(1,6,4),new Do({color:e,transparent:!0,opacity:.85}),Nh),this.drops.frustumCulled=!1,this.drops.visible=!1;for(let e=0;e<Nh;e++)this.state.push({p:new H,v:new H});this.group.add(this.drops);for(let e=0;e<(t?2:0);e++){let e=new q(new uo(.85,1,40).rotateX(-Math.PI/2),new qr({color:15398648,transparent:!0,depthWrite:!1,side:2}));e.visible=!1,e.renderOrder=3,this.rings.push(e),this.group.add(e)}}trigger(e,t,n,r=1,i=null){this.t=0,this.level=t;let a=.6+.4*Math.min(1,r);for(let r of this.state){let o=Math.random()*Math.PI*2,s=(.6+Math.random()*1.6)*a;if(r.p.set(e,t,n),r.v.set(Math.cos(o)*s,(2.6+Math.random()*2.4)*a,Math.sin(o)*s),i!==null){let e=(1.5+Math.random()*2.5)*a;r.v.x=r.v.x*.6+Math.sin(i)*e,r.v.z=r.v.z*.6-Math.cos(i)*e,r.v.y*=.8}}this.drops.visible=!0;for(let r of this.rings)r.position.set(e,t+.03,n),r.visible=!0}update(e){if(this.t>=Ph)return;this.t+=e;let t=this.t>=Ph,n=0;for(let t of this.state){t.v.y-=9.81*e,t.p.addScaledVector(t.v,e);let r=t.p.y<this.level?0:.035*(1-this.t/Ph)+.012;this.m4.compose(t.p,this.drops.quaternion,this.s.setScalar(r)),this.drops.setMatrixAt(n++,this.m4)}if(this.drops.instanceMatrix.needsUpdate=!0,this.rings.forEach((e,t)=>{let n=Math.max(0,this.t-t*.25)/1.35;e.scale.setScalar(.15+n*2.2),e.material.opacity=n>0?.55*(1-n):0}),t){this.drops.visible=!1;for(let e of this.rings)e.visible=!1}}},Ih=80,Lh=new H(0,1,0),Rh=class{lift;mesh;next=0;m4=new W;q=new pt;q2=new pt;n=new H;nv=nd();constructor(e,t,n){this.lift=n;let r=new Do({color:t,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.mesh=new gi(e.rotateX(-Math.PI/2),r,Ih),this.mesh.count=0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1}add(e,t,n,r,i,a,o){e.normal(t,n,this.nv),this.n.set(this.nv.x,this.nv.y,this.nv.z),this.q2.setFromAxisAngle(Lh,-r),this.q.setFromUnitVectors(Lh,this.n).multiply(this.q2),this.m4.compose(new H(t,e.height(t,n)+this.lift,n),this.q,new H(a,1,i));let s=this.next;this.mesh.setMatrixAt(s,this.m4),o&&this.mesh.setColorAt(s,o),this.next=(s+1)%Ih,this.mesh.count=Math.min(Ih,this.mesh.count+1),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}clear(){this.mesh.count=0,this.next=0}},zh=class{divots=new Rh(new Ui(.5,14),16777215,.012);turf=new Rh(new Ui(.5,10),9411157,.015);pitch=new Rh(new Ui(.5,12),6127158,.006);pitchRim=new Rh(new uo(.42,.5,14),10273386,.007);earth=new G;meshes=[this.divots.mesh,this.turf.mesh,this.pitch.mesh,this.pitchRim.mesh];divot(e,t,n,r,i){let a=Math.sin(r),o=-Math.cos(r),s=.12+.08*i,c=.05+.025*i;this.earth.setHSL(.08+Math.random()*.02,.4,.12+Math.random()*.04),this.divots.add(e,t+s*.45*a,n+s*.45*o,r,s,c,this.earth);let l=.6+Math.random()*.9,u=(Math.random()-.5)*.4;this.turf.add(e,t+a*l-o*u,n+o*l+a*u,r+(Math.random()-.5)*1.2,s*.8,c*1.1)}sandMark(e,t,n,r){let i=Math.sin(r),a=-Math.cos(r);this.earth.setHSL(.11,.3,.5+Math.random()*.05),this.divots.add(e,t+i*.1,n+a*.1,r,.42,.2,this.earth)}pitchMark(e,t,n,r,i){let a=.022+.014*i;this.pitch.add(e,t,n,r,a*1.7,a),this.pitchRim.add(e,t,n,r,a*2.1,a*1.3)}clear(){this.divots.clear(),this.turf.clear(),this.pitch.clear(),this.pitchRim.clear()}},Bh={[Z.Fairway]:{bounce:.4,friction:.42,roll:.8,spinKeep:.85,crater:1.15,rollV:.25},[Z.Tee]:{bounce:.4,friction:.42,roll:.8,spinKeep:.85,crater:1.15,rollV:.25},[Z.SemiRough]:{bounce:.32,friction:.5,roll:2,spinKeep:.6,crater:1.9,rollV:.6},[Z.Rough]:{bounce:.24,friction:.6,roll:3.6,spinKeep:.4,crater:2.3,rollV:1.2},[Z.OutOfBounds]:{bounce:.24,friction:.6,roll:3.6,spinKeep:.4,crater:2.3,rollV:1.2},[Z.Forest]:{bounce:.15,friction:.7,roll:6,spinKeep:.3,crater:2.5,rollV:1.5},[Z.Fringe]:{bounce:.36,friction:.45,roll:.95,spinKeep:.9,crater:1.6,rollV:.2},[Z.Green]:{bounce:.32,friction:.48,roll:.55,spinKeep:.7,crater:1.7,rollV:0},[Z.Bunker]:{bounce:.06,friction:1,roll:8,spinKeep:.2,crater:5,rollV:1,plow:.65},[Z.Path]:{bounce:.62,friction:.3,roll:.5,spinKeep:.7,crater:.5,rollV:.05},[Z.Rock]:{bounce:.7,friction:.28,roll:.6,spinKeep:.7,crater:.3,rollV:.05},[Z.Water]:{bounce:0,friction:1,roll:50,spinKeep:0,crater:0,rollV:0}};function Vh(e){return 1.83*1.83/(2*e*.3048)}var Hh=.054,Uh=.35,Wh=2.5;function Gh(e,t,n,r){let i=e.x*n.x+e.y*n.y+e.z*n.z;if(i>=0)return i;let a={...n},o=e.x-i*n.x,s=e.y-i*n.y,c=e.z-i*n.z,l=Math.hypot(o,s,c),u=Math.min(28,r.crater*-i)*Math.PI/180;if(l>1e-6&&u>0){let e=Math.cos(u),t=Math.sin(u);a.x=n.x*e-o/l*t,a.y=n.y*e-s/l*t,a.z=n.z*e-c/l*t}let d=e.x*a.x+e.y*a.y+e.z*a.z,f=-d,p=r.bounce/(1+f/18);t.x*=r.spinKeep,t.y*=r.spinKeep,t.z*=r.spinKeep;let m=e.x-d*a.x,h=e.y-d*a.y,g=e.z-d*a.z,_=m+Q*(a.y*t.z-a.z*t.y),v=h+Q*(a.z*t.x-a.x*t.z),y=g+Q*(a.x*t.y-a.y*t.x),b=Math.hypot(_,v,y),x=0,S=0,C=0,w=0;b>1e-6&&(S=_/b,C=v/b,w=y/b,x=Math.min(r.friction*(1+p)*f,b/3.5));let T=1-(r.plow??0);e.x=(m-S*x)*T-p*d*a.x,e.y=(h-C*x)*T-p*d*a.y,e.z=(g-w*x)*T-p*d*a.z;let E=Wh*x/Q;return t.x+=E*(a.y*w-a.z*C),t.y+=E*(a.z*S-a.x*w),t.z+=E*(a.x*C-a.y*S),Math.max(0,e.x*n.x+e.y*n.y+e.z*n.z)}function Kh(e,t,n,r,i,a,o){let s=t.x*r.x+t.y*r.y+t.z*r.z;t.x-=s*r.x,t.y-=s*r.y,t.z-=s*r.z;let c=Af*r.y*r.x,l=-Af+Af*r.y*r.y,u=Af*r.y*r.z,d=Math.hypot(c,l,u),f=t.x+Q*(r.y*n.z-r.z*n.y),p=t.y+Q*(r.z*n.x-r.x*n.z),m=t.z+Q*(r.x*n.y-r.y*n.x),h=Math.hypot(f,p,m),g=i.friction*Af*r.y;if(h>.02){let e=Math.min(g*o,h/3.5),i=f/h,a=p/h,s=m/h;t.x+=c*o-i*e,t.y+=l*o-a*e,t.z+=u*o-s*e;let d=Wh*e/Q;n.x+=d*(r.y*s-r.z*a),n.y+=d*(r.z*i-r.x*s),n.z+=d*(r.x*a-r.y*i)}else{t.x+=c*o*(5/7),t.y+=l*o*(5/7),t.z+=u*o*(5/7);let e=Math.hypot(t.x,t.y,t.z),s=(a+i.rollV*Math.max(0,e-2))*r.y*o;if(e<=s)t.x=t.y=t.z=0;else{let n=(e-s)/e;t.x*=n,t.y*=n,t.z*=n}n.x=(r.y*t.z-r.z*t.y)/Q,n.y=(r.z*t.x-r.x*t.z)/Q,n.z=(r.x*t.y-r.y*t.x)/Q}return e.x+=t.x*o,e.y+=t.y*o,e.z+=t.z*o,Math.hypot(t.x,t.y,t.z)<.03&&5/7*d<a*r.y*1}var qh=e=>3.2-Math.min(e,21)/21*2.3-(e>21?(e-21)/10*.3:0),Jh=[[-7.5,18.6,0],[7.5,18.6,0],[5.2,23.1,0],[0,31.3,0]],Yh=10.5,Xh=[[-.95,10.05,0],[0,10.6,0],[.95,10.05,0]],Zh={hv:.03,mv:.02},Qh=.12;function $h(e,t){let n=[],r=[];for(let i of e){let e=i.pts.length,a=[];for(let r=0;r<e;r++){let[o=0,s=0]=i.pts[r],[c=0,l=0]=i.pts[Math.max(0,r-1)],[u=0,d=0]=i.pts[Math.min(e-1,r+1)],f=Math.atan2(u-c,d-l),p=t(o,s)-.3;n.push({x:o,z:s,y:p,kind:i.kind,yaw:f});let m=Math.cos(f),h=Math.sin(f);a.push((i.kind===`hv`?Jh:Xh).map(([e,t,n])=>({x:o+e*m+n*h,y:p+t,z:s-e*h+n*m})))}for(let t=0;t<e-1;t++)for(let e=0;e<a[t].length;e++){let n=a[t][e],o=a[t+1][e],s=Math.hypot(o.x-n.x,o.z-n.z)*Zh[i.kind];r.push({a:n,b:o,sag:s,x0:Math.min(n.x,o.x)-1,x1:Math.max(n.x,o.x)+1,z0:Math.min(n.z,o.z)-1,z1:Math.max(n.z,o.z)+1,y0:Math.min(n.y,o.y)-s-1,y1:Math.max(n.y,o.y)+1})}}return{towers:n,wires:r}}function eg(e,t){return{x:e.a.x+(e.b.x-e.a.x)*t,y:e.a.y+(e.b.y-e.a.y)*t-e.sag*4*t*(1-t),z:e.a.z+(e.b.z-e.a.z)*t}}function tg(e,t,n,r){for(let t of e.towers){let e=n.x-t.x,i=n.z-t.z;if(Math.abs(e)>4||Math.abs(i)>4)continue;let a=n.y-t.y,o=t.kind===`hv`?31:Yh;if(a<0||a>o)continue;if(t.kind===`mv`){if(Math.hypot(e,i)>.14+.02135)continue}else{let n=Math.cos(t.yaw),r=Math.sin(t.yaw),o=e*n-i*r,s=e*r+i*n,c=qh(a);if(Math.abs(o)>c||Math.abs(s)>c)continue}let s=Math.hypot(e,i)||1,c=Math.hypot(r.x,r.z);return r.x=e/s*c*.25,r.z=i/s*c*.25,r.y*=.3,!0}for(let i of e.wires){if(n.y<i.y0||n.y>i.y1||n.x<i.x0||n.x>i.x1||n.z<i.z0||n.z>i.z1)continue;let e=Math.max(4,Math.ceil(Math.hypot(i.b.x-i.a.x,i.b.z-i.a.z)/6)),a=eg(i,0);for(let o=1;o<=e;o++){let s=eg(i,o/e);if(ng(t,n,a,s)<Qh+.02135)return r.x*=-.15,r.z*=-.15,r.y=Math.min(r.y,0)*.3,!0;a=s}}return!1}function ng(e,t,n,r){let i={x:t.x-e.x,y:t.y-e.y,z:t.z-e.z},a={x:r.x-n.x,y:r.y-n.y,z:r.z-n.z},o={x:e.x-n.x,y:e.y-n.y,z:e.z-n.z},s=i.x*i.x+i.y*i.y+i.z*i.z,c=a.x*a.x+a.y*a.y+a.z*a.z,l=a.x*o.x+a.y*o.y+a.z*o.z,u=0,d=0;if(s<1e-12&&c<1e-12)return Math.hypot(o.x,o.y,o.z);if(s<1e-12)d=Math.min(1,Math.max(0,l/c));else{let e=i.x*o.x+i.y*o.y+i.z*o.z;if(c<1e-12)u=Math.min(1,Math.max(0,-e/s));else{let t=i.x*a.x+i.y*a.y+i.z*a.z,n=s*c-t*t;u=n>1e-12?Math.min(1,Math.max(0,(t*l-e*c)/n)):0,d=(t*u+l)/c,d<0?(d=0,u=Math.min(1,Math.max(0,-e/s))):d>1&&(d=1,u=Math.min(1,Math.max(0,(t-e)/s)))}}return Math.hypot(e.x+i.x*u-n.x-a.x*d,e.y+i.y*u-n.y-a.y*d,e.z+i.z*u-n.z-a.z*d)}var rg=.028,ig=.2,ag=.16,og=2.2,sg=.45,cg=.7;function lg(e,t){return e.map(([e=0,n=0,r=10])=>({x:e,z:n,y:t.height(e,n),h:r,trunkR:Math.max(.18,r*rg),crownR:r*ig,crownBase:r*ag}))}function ug(e,t,n){let r=Math.imul(Math.floor(e*7)|0,73856093)^Math.imul(Math.floor(t*7)|0,19349663)^Math.imul(Math.floor(n*7)|0,83492791);return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/2147483648-1}function dg(e,t,n,r,i,a){let o=null;for(let s=0;s<e.length;s++){let c=e[s],l=t.x-c.x,u=t.z-c.z;if(Math.abs(l)>c.crownR+.3||Math.abs(u)>c.crownR+.3){a.delete(s);continue}let d=t.y-c.y;if(d<-.5||d>c.h){a.delete(s);continue}let f=Math.hypot(l,u);if(d<c.h*.7&&f<c.trunkR+.02135){let e=f>1e-6?l/f:1,i=f>1e-6?u/f:0,a=n.x*e+n.z*i;if(a<0){let s=n.x-a*e,l=n.z-a*i;n.x=s*cg-a*sg*e,n.z=l*cg-a*sg*i,n.y*=cg,r.x*=.5,r.y*=.5,r.z*=.5,t.x=c.x+e*(c.trunkR+Q+.005),t.z=c.z+i*(c.trunkR+Q+.005),o=`trunk`}}else if(d>c.crownBase&&f<c.crownR*(1-(d-c.crownBase)/(c.h-c.crownBase))){a.has(s)||(a.add(s),o??=`crown`);let e=Math.exp(-5.5*i),c=og*Math.hypot(n.x,n.y,n.z)*i;n.x=n.x*e+ug(t.x,t.y,t.z)*c,n.y=n.y*e+ug(t.z,t.x,t.y)*c*.5,n.z=n.z*e+ug(t.y,t.z,t.x)*c,r.x*=e,r.y*=e,r.z*=e}else a.delete(s)}return o}var fg=45,pg={bounce:.3,roll:.6,crater:.35,stimp:2};function mg(e,t){return t<=0?e:{...e,bounce:e.bounce*(1-pg.bounce*t),roll:e.roll*(1+pg.roll*t),crater:e.crater*(1+pg.crater*t)}}function hg(e,t,n=!1){let r=t.terrain,i=Jf(e),a=i.p,o=i.v,s=i.w,c={...a},l=[a.x,a.y,a.z],u=[],d=nd(),f=Vh(t.stimp??10),p=t.hole,m=n,h=n?{...a}:null,g=n?0:-1,_=0,v=`timeout`,y=0,b=!1,x=!1,S=new Set,C=t.trees??[],w=t.buildings??[],T=!1,E=(e,t,n)=>{u.push({type:e,t:i.t,x:a.x,y:a.y,z:a.z,surface:t,speed:n})},D=()=>{if(!p)return;let e=a.x,t=a.z,n=r.height(p.x,p.z),o=Math.min(a.y,n+Q);for(let n=1;n<=10;n++){let r=n/10,a=Math.min(1,r*1.8);l.push(e+(p.x-e)*a,o-r*r*(Q+.045),t+(p.z-t)*a),i.t+=1/60}a.x=p.x,a.z=p.z,a.y=o-(Q+.045)},O=Math.max(0,Math.min(1,t.wet??0)),k=e=>mg(Bh[e],O),A=e=>e===Z.Green?f:k(e).roll;if(n){a.y=r.height(a.x,a.z)+Q,r.normal(a.x,a.z,d);let e=o.x*d.x+o.y*d.y+o.z*d.z;o.x-=e*d.x,o.y-=e*d.y,o.z-=e*d.z,s.x=(d.y*o.z-d.z*o.y)/Q,s.y=(d.z*o.x-d.x*o.z)/Q,s.z=(d.x*o.y-d.y*o.x)/Q}for(;i.t<fg;){if(m){let e=a.x,t=a.z,n=r.surface(a.x,a.z);if(n===Z.Water){E(`water`,n,Math.hypot(o.x,o.y,o.z)),v=`water`;break}r.normal(a.x,a.z,d);let c=Kh(a,o,s,d,k(n),A(n),Mf);i.t+=Mf,C.length&&dg(C,a,o,s,.004166666666666667,S)===`trunk`&&(E(`trunk`,n,Math.hypot(o.x,o.y,o.z)),c=!1),w.length&&sp(w,{x:e,y:a.y,z:t},a,o)&&(E(`wall`,n,Math.hypot(o.x,o.y,o.z)),c=!1);let l=r.height(a.x,a.z)+Q;if(a.y>l+.01&&o.y>.3?m=!1:a.y=l,p){let r=Math.hypot(o.x,o.z),i=a.x-e,s=a.z-t,c=i*i+s*s,l=c>0?((p.x-e)*i+(p.z-t)*s)/c:0;l=Math.max(0,Math.min(1,l));let u=Math.hypot(e+i*l-p.x,t+s*l-p.z);if(u<.054){let a=u/Hh;if(r<1.3*Math.sqrt(Math.max(0,1-a*a))+.12){E(`hole`,n,r),v=`hole`,D();break}if(!x){x=!0;let c=(e-p.x)*s-(t-p.z)*i,l=(a>.45?(1-a)*1.6+.3:.05)*(c>=0?1:-1)*(r<2.5?1:.4),u=Math.cos(l),d=Math.sin(l),f=o.x*u-o.z*d,m=o.x*d+o.z*u,h=a>.45?.75:.85;o.x=f*h,o.z=m*h,E(a>.45?`lipout`:`bounce`,n,r)}}else u>.162&&(x=!1)}if(c){v=`rest`;break}}else{let e={...a},n=r.height(a.x,a.z),l=a.y-Q-n;if(tp(i,Mf,t.wind,n),_=Math.max(_,a.y-c.y),C.length){let e=dg(C,a,o,s,Mf,S);e&&E(e===`trunk`?`trunk`:`tree`,r.surface(a.x,a.z),Math.hypot(o.x,o.y,o.z))}if(w.length&&sp(w,e,a,o)&&(E(`wall`,r.surface(a.x,a.z),Math.hypot(o.x,o.y,o.z)),l=a.y-Q-r.height(a.x,a.z)),t.power&&!T&&tg(t.power,e,a,o)&&(T=!0,E(`power`,r.surface(a.x,a.z),Math.hypot(o.x,o.y,o.z))),p&&!b){let e=a.x-p.x,t=a.z-p.z,n=Math.hypot(e,t),i=a.y-r.height(p.x,p.z);if(n<.0125+.02135&&i<2.13&&i>0){b=!0;let i=n>1e-6?e/n:1,s=n>1e-6?t/n:0,c=o.x*i+o.z*s;c<0&&(o.x-=2*c*i,o.z-=2*c*s),o.x*=Uh,o.z*=Uh,E(`flag`,r.surface(a.x,a.z),Math.hypot(o.x,o.z))}}let u=a.y-Q-r.height(a.x,a.z);if(u<=0&&(i.t>.03||o.y<0)){l<0&&(l=0);let t=l>0?l/(l-u):1;a.x=e.x+(a.x-e.x)*t,a.z=e.z+(a.z-e.z)*t,a.y=r.height(a.x,a.z)+Q;let n=r.surface(a.x,a.z),c=Math.hypot(o.x,o.y,o.z),f=h===null;if(f&&(h={...a},g=i.t),E(f?`land`:`bounce`,n,c),n===Z.Water){E(`water`,n,c),v=`water`;break}if(p&&Math.hypot(a.x-p.x,a.z-p.z)<.054&&Math.hypot(o.x,o.z)<5){E(`hole`,n,c),v=`hole`,D();break}r.normal(a.x,a.z,d);let _=k(n),y=Math.asin(Math.min(1,Math.max(0,-(o.x*d.x+o.y*d.y+o.z*d.z)/Math.max(1e-6,c))))*180/Math.PI;if(n===Z.Bunker&&f&&y>45&&c>13){E(`plugged`,n,c),v=`plugged`,a.y-=Q*.6;break}if(Gh(o,s,d,_)<.45){m=!0;let e=o.x*d.x+o.y*d.y+o.z*d.z;o.x-=e*d.x,o.y-=e*d.y,o.z-=e*d.z}else a.y+=.002}}y++,y%4==0&&l.push(a.x,a.y,a.z)}l.push(a.x,a.y,a.z);let ee=h??{...a},j=ad(e.heading),te=a.x-c.x,M=a.z-c.z;return{path:l,events:u,end:v,final:{...a},landing:ee,carry:Math.hypot(ee.x-c.x,ee.z-c.z),total:Math.hypot(te,M),apex:_,flightTime:g<0?i.t:g,time:i.t,side:te*-j.z+M*j.x}}function gg(e,t){return Math.sqrt(2*Vh(t)*Math.max(.05,e))}var _g=1.1,vg=1.35,yg=-.22,bg=3,xg=.18,Sg=.6,Cg=4,wg=5,Tg=.6,Eg=1.6,Dg=.05,Og=[2,4,7,10,15,20,30],kg={full:{name:`Voll`,speed:1,launch:0,launchMul:1,spin:1,zone:1},pitch:{name:`Halb (Pitch)`,speed:.62,launch:3,launchMul:1,spin:.85,zone:1.35},punch:{name:`Punch`,speed:.9,launch:0,launchMul:.58,spin:.6,zone:1.15},flop:{name:`Flop`,speed:.8,launch:22,launchMul:1,spin:1.1,zone:.7},chip:{name:`Chip`,speed:.45,launch:0,launchMul:.42,spin:.45,zone:1.45},explode:{name:`Explosion`,speed:1,launch:0,launchMul:1,spin:1,zone:1.2}},Ag=[6,10,15,20,30,40],jg=4e3,Mg=[[3,.9],[4,1.9],[6,4.8],[8,8.6],[10,13.4],[12,18.5],[14,23.7],[16,29],[18,34.4],[20,40.1],[22,46.3],[24,52.8],[26,59.5]];function Ng(e){let t=Mg;if(e<=t[0][1])return t[0][0]*Math.max(0,e/t[0][1]);for(let n=1;n<t.length;n++){let[r,i]=t[n],[a,o]=t[n-1];if(e<=i)return a+(e-o)/(i-o)*(r-a)}let[n,r]=t[t.length-1],[i,a]=t[t.length-2];return n+(e-r)/(r-a)*(n-i)}var Pg={[Z.SemiRough]:{speed:.97,spin:.75,zone:.9,tempo:1},[Z.Rough]:{speed:.9,spin:.45,zone:.75,tempo:.95,woods:.82},[Z.OutOfBounds]:{speed:.9,spin:.45,zone:.75,tempo:.95,woods:.82},[Z.Bunker]:{speed:.82,spin:.55,zone:.7,tempo:.92,woods:.6},[Z.Forest]:{speed:.6,spin:.4,zone:.6,tempo:.9,woods:.5},[Z.Path]:{speed:.96,spin:.85,zone:.9,tempo:1},[Z.Rock]:{speed:.9,spin:.7,zone:.75,tempo:.95}},Fg={easy:{name:`Leicht (langsam, breite Zone)`,tempo:1.4,zone:1.3},normal:{name:`Normal`,tempo:1,zone:1},hard:{name:`Schwer (schnell, schmale Zone)`,tempo:.85,zone:.85}};function Ig(e,t=`normal`){let n=e.club,r=Fg[t];if(n.putter)return{tempo:n.tempo*r.tempo,zone:n.zone*r.zone,max:1};let i=Pg[e.lie.surface],a=n.zone*kg[e.type].zone*(i?.zone??1),o=Math.hypot(e.lie.up,e.lie.side);return a*=1-Math.min(.4,o*2),e.lie.plugged&&(a*=.6),{tempo:n.tempo*(i?.tempo??1)*r.tempo,zone:a*r.zone,max:e.type===`explode`?1:_g}}function Lg(e,t){return{p:e,t0:t,t1:null,power:null,hit:null}}function Rg(e,t){if(e.hit!==null)return e.hit;if(e.t1===null){let n=Math.max(0,(t-e.t0)/(e.p.tempo*1e3))%(2*e.p.max);return n<=e.p.max?n:2*e.p.max-n}return e.power-(t-e.t1)/(e.p.tempo*1e3)*vg}function zg(e,t){return e.hit===null?e.t1===null?(e.power=Math.max(.02,Rg(e,t)),e.t1=t,!1):(e.hit=Math.max(yg,Rg(e,t)),!0):!0}function Bg(e,t){return e.hit!==null||e.t1!==null&&Rg(e,t)<=-.22&&(e.hit=yg,!0)}var Vg=Math.PI/180,Hg=34,Ug=13,Wg=(e,t)=>t*Math.tanh(e/t);function Gg(e,t,n,r,i,a){let o=e.club,s=Math.max(0,n-1),c=t.zone*(1-Math.min(.6,s*Cg))/2,l=-r/c;r<=-.22&&(l=bg),l*=1+s*wg;let u=Math.abs(l),d=u<=1,f=(d?u:1+(u-1)*Eg)*Math.sign(l),p=u<=xg,m=e.leftHanded?-1:1,h=-m;if(o.putter){let t=Math.min(1,n),r=gg(Math.max(.05,t*e.puttLength),e.stimp),s=p?0:f*o.dev*.5*h;return{launch:{pos:{...i},speed:r,heading:a+s*Vg,angle:0,backspin:0,axisTilt:0},power:t,error:l,perfect:p,inZone:d,label:p?`Perfekt!`:u<1?``:l>0?`Gezogen`:`Geschoben`}}if(e.type===`explode`){let t=Math.min(1,n),r=Math.abs(f),s=Math.max(0,r-1),c=Ng(Math.max(.5,t*(e.explodeLength??15))),u=38+(o.id===`lw`?3:0)+e.spinBack*1.5+Math.atan(e.lie.up)/Vg*.6,m=jg*(1+e.spinBack*.25);l<0?c*=Math.max(.3,1-.08*r-.16*s):(c*=1+.06*r+.2*s,u-=3*r+8*s,m*=Math.max(.25,1-.1*r-.25*s)),e.lie.plugged&&(m*=.3,u-=6);let g=p?0:Wg(f*o.dev*.6*h,Ug);return{launch:{pos:{...i},speed:c,heading:a+g*Vg,angle:Math.max(8,u)*Vg,backspin:Math.max(300,m),axisTilt:0},power:t,error:l,perfect:p,inZone:d,label:p?`Perfekt!`:d?``:l<0?`Zu viel Sand`:`Zu dünn`}}let g=kg[e.type],_=Pg[e.lie.surface],v=o.id===`dr`||o.id===`3w`||o.id===`hy`,y=o.speed*Math.min(1,n)**+Tg*(1+s*Sg)*g.speed;y*=v&&_?.woods?_.woods:_?.speed??1,e.lie.plugged&&(y*=.65),d||(y*=Math.max(.55,1-(u-1)*Dg)),o.id===`dr`&&e.lie.surface!==Z.Tee&&(y*=.9);let b=o.launch*g.launchMul+g.launch;b+=e.spinBack*1.2,b+=Math.atan(e.lie.up)/Vg*.6,b=Math.max(2,b);let x=o.spin*g.spin*(_?.spin??1)*(1+e.spinBack*(e.spinBack>0?.3:.35));e.lie.surface===Z.Rough&&!v&&(y*=1.04),x=Math.max(300,x);let S=p?0:f*o.dev*h,C=(p?0:f*o.curve*h)+e.spinSide*7*m,w=(e.lie.up*m+e.lie.side)*25;C-=w*.5,C=Wg(C,Hg);let T=Wg(S-w*.25,Ug),E=``;if(p)E=`Perfekt!`;else if(!d){let e=(l>0?1:-1)*m>0;E=u>2.2?e?`Hook!`:`Slice!`:e?`Pull`:`Push`}return{launch:{pos:{...i},speed:y,heading:a+T*Vg,angle:b*Vg,backspin:x,axisTilt:C*Vg},power:n,error:l,perfect:p,inZone:d,label:E}}var Kg=new Xd(0,0,0,Z.Fairway),qg=12;function Jg(e){let t=Ig(e),n={p:[0],carry:[0],total:[0]};for(let r=1;r<=qg;r++){let i=r/qg*t.max,a=hg(Gg(e,t,i,0,{x:0,y:Q,z:0},0).launch,{wind:Kf,terrain:Kg,stimp:e.stimp??10},!!e.club.putter);n.p.push(i),n.carry.push(a.carry),n.total.push(a.total)}return n}function Yg(e,t){let n=e.p.length;if(t>=e.p[n-1])return{carry:e.carry[n-1],total:e.total[n-1]};let r=1;for(;r<n-1&&e.p[r]<t;)r++;let i=e.p[r-1],a=(t-i)/(e.p[r]-i||1);return{carry:e.carry[r-1]+(e.carry[r]-e.carry[r-1])*a,total:e.total[r-1]+(e.total[r]-e.total[r-1])*a}}var Xg=`golfadventure.ntp.v1`;function Zg(e){return e.length?{best:Math.min(...e),avg:e.reduce((e,t)=>e+t,0)/e.length}:null}function Qg(){try{let e=JSON.parse(localStorage.getItem(Xg)??`{}`);return e&&typeof e==`object`?e:{}}catch{return{}}}function $g(e,t){let n=Qg(),r=n[e]??null;if(r===null||t<r){n[e]=Math.round(t*100)/100;try{localStorage.setItem(Xg,JSON.stringify(n))}catch{}}return r}var e_=e=>`${e.toFixed(1).replace(`.`,`,`)} m`,t_=14857107,n_=3108784,r_=13812642,i_=2763306,a_=16053492,o_=3815994,s_=16185078,c_=16514043,l_=1973790,u_=12106948,d_=8225416,f_=2763824,p_=.62,m_=.31,h_=.3,g_=.46,__=.45,v_=new H(0,.96,-.16),y_=.55,b_=.7,x_=new H(0,v_.y+Math.cos(b_)*y_,v_.z+Math.sin(b_)*y_),S_=new H(0,-1,.2).normalize(),C_=Math.PI*.78,w_=Math.PI*.92,T_=new H(0,1,0),E_=new H,D_=new pt,O_={shirt:{blau:[`Blau`,3108784],weiss:[`Weiß`,15790316],rot:[`Rot`,12728882],gruen:[`Grün`,3115594],schwarz:[`Schwarz`,2763310],gelb:[`Gelb`,15254074],rosa:[`Rosa`,14977968],hellblau:[`Hellblau`,9225452]},pants:{beige:[`Beige`,13812642],grau:[`Grau`,9211796],navy:[`Marine`,2898520],schwarz:[`Schwarz`,2500395],weiss:[`Weiß`,15658730],oliv:[`Oliv`,6252104]},cap:{weiss:[`Weiß`,16185078],schwarz:[`Schwarz`,2763310],navy:[`Marine`,2898520],rot:[`Rot`,12728882],beige:[`Beige`,14207398],gruen:[`Grün`,3115594]},skin:{hell:[`Hell`,15845800],mittel:[`Mittel`,14857107],gebraeunt:[`Gebräunt`,13011554],dunkel:[`Dunkel`,9263675],sehrdunkel:[`Sehr dunkel`,6175270]}},k_={shirt:[`torso`,`armL`,`armR`,`shL`,`shR`],pants:[`thighL`,`thighR`,`shinL`,`shinR`,`pelvis`],cap:[`cap`],skin:[`head`,`neck`,`foreL`,`foreR`,`handR`]};function A_(e,t,n,r,i){let a=new H().subVectors(t,e),o=Math.min(n+r-.001,Math.max(.001,a.length()));a.normalize();let s=(n*n-r*r+o*o)/(2*o),c=Math.sqrt(Math.max(0,n*n-s*s)),l=i.clone().addScaledVector(a,-i.dot(a));return l.lengthSq()<1e-8&&l.set(0,-1,0),l.normalize(),e.clone().addScaledVector(a,s).addScaledVector(l,c)}var j_=class e{group=new un;body=new un;parts={};nominal={};shaft=1;reach=1;putter=!1;pose=0;bend=0;static PICK_REACH=.42;headKind=`iron`;ball=new H;heads;constructor(){let e=e=>new Do({color:e}),t=(t,n,r)=>{let i=new q(n,e(r));return i.castShadow=!0,this.parts[t]=i,this.body.add(i),i},n=(e,n,r,i)=>{t(e,new Hi(n,r,4,10),i),this.nominal[e]=r};n(`thighL`,.068,g_,r_),n(`thighR`,.068,g_,r_),n(`shinL`,.05,__,r_),n(`shinR`,.05,__,r_),n(`pelvis`,.1,.16,r_),n(`torso`,.15,.3,n_),n(`neck`,.05,.04,t_),n(`armL`,.054,.25,n_),n(`armR`,.054,.25,n_),n(`foreL`,.041,.25,t_),n(`foreR`,.041,.25,t_),n(`grip`,.014,.24,l_),n(`shaft`,.0065,1,u_),t(`belt`,new Wi(1,1,1,16,1,!0),i_),t(`shL`,new mo(.058,12,8),n_),t(`shR`,new mo(.058,12,8),n_),t(`head`,new mo(.098,16,12),t_),t(`handL`,new mo(.048,10,8),c_),t(`handR`,new mo(.046,10,8),t_);let r=t(`cap`,new mo(.105,16,8,0,Math.PI*2,0,Math.PI/2),s_);this.body.remove(r),this.parts.head.add(r),r.position.set(0,.008,-.004);let i=new q(new Vi(.15,.012,.1),e(s_));i.position.set(0,.004,.1),i.castShadow=!0,r.add(i);for(let n of[`shoeL`,`shoeR`]){let r=t(n,new Hi(.045,.18,4,8),a_),i=new q(new Vi(.09,.26,.018),e(o_));i.position.set(0,0,.04),r.add(i)}this.heads={iron:t(`headIron`,new Vi(.085,.05,.018),d_),wood:t(`headWood`,new mo(.06,14,10),f_),putter:t(`headPutter`,new Vi(.11,.028,.035),d_)},this.heads.wood.scale.set(1.25,.7,1),this.group.add(this.body),this.setPose(0)}setLook(e){for(let t of Object.keys(k_)){let n=e[t],r=n?O_[t][n]:void 0;if(r)for(let e of k_[t]){let n=this.parts[e];if(n){n.material.color.setHex(r[1]);for(let e of n.children)t===`cap`&&e.material&&e.material.color.setHex(r[1])}}}}setClub(e,t,n=t?`putter`:`iron`){this.shaft=e,this.putter=t,this.headKind=n;for(let[e,t]of Object.entries(this.heads))t.visible=e===n;let r=this.addressHands(),i=r.y-.03;this.reach=r.z+Math.sqrt(Math.max(.01,e*e-i*i)),this.ball.set(0,.03,this.reach),this.setPose(this.pose)}addressHands(){let e=this.putter?new H(0,-1,.08).normalize():S_;return x_.clone().addScaledVector(e,p_*(this.putter?.9:.98))}get stance(){return this.reach}place(e,t,n,r,i,a=0,o=this.reach){let s=Math.cos(r),c=Math.sin(r),l=i?1:-1,u=o+a;this.group.position.set(e+s*u*l,t,n+c*u*l),this.group.rotation.set(0,i?-Math.PI/2-r:Math.PI/2-r,0),this.group.scale.set(i?-1:1,1,1)}bone(e,t,n){let r=this.parts[e];E_.subVectors(n,t);let i=E_.length();r.position.addVectors(t,n).multiplyScalar(.5),r.quaternion.setFromUnitVectors(T_,E_.divideScalar(i||1));let a=this.nominal[e]??1;r.scale.set(1,Math.max(.3,i/a),1)}setPose(t){this.pose=t;let n=this.putter,r=this.parts,i=new H().subVectors(this.ball,x_).normalize(),a=new H(1,0,0),o=n?t*.45:t<0?t*C_:t*w_,s=e=>i.clone().multiplyScalar(Math.cos(e)).addScaledVector(a,Math.sin(e)),c=n?0:o*.5,l=n?0:o*.22,u=x_.clone(),d=v_.clone();if(!n&&t>0&&(u.add(new H(.12*t,.1*t*t,-.12*t*t)),d.add(new H(.08*t,0,.02*t))),!n&&t<0){let e=Math.min(1,-t);d.x-=.05*e,u.x-=.03*e}let f=this.bend;if(f>0){d.y-=.2*f,d.z-=.04*f;let e=new H().subVectors(u,v_).applyAxisAngle(new H(1,0,0),.5*f);u.copy(d).add(e)}let p=new H().subVectors(u,d).normalize(),m=Math.cos(Math.max(-Math.PI/2,Math.min(Math.PI/2,o))),h=m*m,g=this.addressHands().add(new H().subVectors(u,x_)),_=u.clone().addScaledVector(s(o),p_*(n?1.02:1)).lerp(g.clone().addScaledVector(a,Math.sin(o)*p_),h),v=n?0:t<0?Math.min(1,-t)**1.3*Math.PI*.7:Math.min(1,t*1.3)*Math.PI*.5,y=new H().subVectors(this.ball,this.addressHands()).normalize(),b=s(o+(t<0?-v:v)).addScaledVector(new H().subVectors(y,i),h).normalize(),x=_.clone().addScaledVector(b,this.shaft),S=!n&&t>.5?t-.5:0,C=e=>new H(Math.cos(l)*.1*e,-.02,-Math.sin(l)*.1*e).add(d),w=new H(.2,.09,-.02),T=new H(-.2+S*.12,.09+S*.1,-.02+S*.06),E=A_(C(1),w,g_,__,new H(.1,0,1)),D=A_(C(-1),T,g_,__,new H(-.1+S*.8,0,1));this.bone(`thighL`,C(1),E),this.bone(`shinL`,E,w),this.bone(`thighR`,C(-1),D),this.bone(`shinR`,D,T),r.shoeL.position.set(.2,.045,.04),r.shoeL.rotation.set(Math.PI/2,0,0),r.shoeR.position.set(-.2+S*.1,.045+S*.08,.04-S*.04),r.shoeR.rotation.set(Math.PI/2-S*1.1,S*.6,0),r.pelvis.position.copy(d),r.pelvis.quaternion.setFromUnitVectors(T_,new H(Math.cos(l),0,-Math.sin(l))),r.pelvis.scale.set(1,1,.72);let O=d.clone().addScaledVector(p,.12);r.belt.position.copy(O),r.belt.quaternion.setFromUnitVectors(T_,p),r.belt.scale.set(.155,.045,.125);let k=d.clone().addScaledVector(p,.2),A=u.clone().addScaledVector(p,-.08);this.bone(`torso`,k,A),r.torso.scale.x=1.22,r.torso.scale.z=.82,D_.setFromAxisAngle(p,c),r.torso.quaternion.premultiply(D_),r.belt.quaternion.premultiply(new pt().setFromAxisAngle(p,(c+l)/2));let ee=u.clone().addScaledVector(p,.06);this.bone(`neck`,u.clone().addScaledVector(p,0),ee);let j=ee.clone().addScaledVector(p,.085).add(new H(0,-.01,.04));r.head.position.copy(j),r.head.scale.set(.92,1.08,1);let te=!n&&t>.2?Math.min(1,(t-.2)/.5):0,M=Math.atan2(p.z,p.y);r.head.rotation.set((M+.2)*(1-te)-te*.15,te*1.2,0);let ne=e=>new H(.19*e,-.02,0).applyQuaternion(D_.setFromAxisAngle(p,c)).add(u),N=ne(1),re=ne(-1);r.shL.position.copy(N),r.shR.position.copy(re);let ie=_.clone(),ae=_.clone().addScaledVector(b,.085);f>0&&(ae.lerp(new H(-.04,.05,e.PICK_REACH),f),ie.lerp(E.clone().add(new H(-.02,.07,.06)),f));let oe=f<.05;r.grip.visible=oe,r.shaft.visible=oe;for(let[e,t]of Object.entries(this.heads))t.visible=oe&&e===this.headKind;let se=A_(N,ie,m_,h_,new H(.4,-1,.2)),ce=A_(re,ae,m_,h_,new H(-.4,-1,.3));this.bone(`armL`,N,se),this.bone(`foreL`,se,ie),this.bone(`armR`,re,ce),this.bone(`foreR`,ce,ae),r.handL.position.copy(ie),r.handR.position.copy(ae);let le=_.clone().addScaledVector(b,-.04);this.bone(`grip`,le,_.clone().addScaledVector(b,.24)),this.bone(`shaft`,_.clone().addScaledVector(b,.2),x);for(let e of Object.values(this.heads))e.position.copy(x).addScaledVector(b,e===this.heads.wood?.03:.012),e.quaternion.copy(r.shaft.quaternion);this.heads.wood.position.addScaledVector(a,.03)}};function M_(e,t,n,r){let i=od(n.x-t.x,n.z-t.z),a=Jf(Gg(e,Ig(e),1,0,t,i).launch);for(let e=0;e<4800&&(tp(a,Mf,r,Math.min(t.y-Q,n.y)),!(a.v.y<0&&a.p.y<=n.y+.02135));e++);return Math.hypot(a.p.x-t.x,a.p.z-t.z)}function N_(e,t,n,r){let i=Math.hypot(n.x-t.x,n.z-t.z),a=e.club;if(a.putter||a.carry<=0)return i;let o=M_(e,t,{x:n.x,y:t.y-.02,z:n.z},Kf),s=M_(e,t,n,r);return s<5?i:o/s*i}function P_(e,t,n,r,i,a=.04,o=()=>1){let s=Math.hypot(r.x-n.x,r.z-n.z),c=0;for(let l=e.length-1;l>=0;l--){let u=e[l];if(!u.putter&&(u.id!==`dr`||t.lie.surface===Z.Tee)){if(M_({...t,club:u,type:`full`},n,r,i)*o(u)>=s*(1-a))return l;c=l}}return c}var F_=.05;function I_(e,t,n,r,i){let a=Ig(e),o=a.zone/2,s=Gg(e,a,1,o,t,n);return{left:np(Gg(e,a,1,-o,t,n).launch,r,i).landing,right:np(s.launch,r,i).landing}}var L_=.35;function R_(e,t,n,r=14){let i=n.x-t.x,a=n.z-t.z,o=Math.max(.2,Math.hypot(i,a)),s=i/o,c=a/o,l=-c,u=s,d=od(i,a),f=o+L_,p=null;for(let i=0;i<r;i++){let r=e(d,f),i=r.path,a=0,m=1/0;for(let e=0;e<i.length;e+=3){let t=(i[e]-n.x)**2+(i[e+2]-n.z)**2;t<m&&(m=t,a=e)}let h=(i[a]-n.x)*l+(i[a+2]-n.z)*u,g=(r.final.x-t.x)*s+(r.final.z-t.z)*c,_=r.end===`hole`,v=_?0:Math.hypot(h,Math.max(0,o+L_*.5-g));if((!p||v<p.err)&&(p={heading:d,length:f,res:r,err:v}),_)break;d-=Math.atan2(h,o)*.9,g>.1&&Math.abs(h)<.6&&(f=Math.max(.3,Math.min(40,f*Math.sqrt((o+L_)/g))))}let m=p,h=Math.sin(m.heading),g=-Math.cos(m.heading),_={x:t.x+h*o,z:t.z+g*o},v=(_.x-n.x)*l+(_.z-n.z)*u,y=null,b=m.res.path;for(let e=0;e<b.length;e+=3){let n=b[e]-t.x,r=b[e+2]-t.z,i=n*s+r*c;if(i<0||i>o)continue;let a=n*l+r*u;(!y||Math.abs(a)>Math.abs(y.off))&&(y={x:b[e],z:b[e+2],off:a})}return y&&Math.abs(y.off)<.05&&(y=null),{heading:m.heading,length:m.length,path:b,holed:m.res.end===`hole`,aim:_,breakSide:v,apex:y}}var z_=2,B_=14,V_=400;function H_(e){let t=new fr;return t.setAttribute(`position`,new K(new Float32Array(e*3),3)),t.setDrawRange(0,0),t}var U_=class{group=new un;curve;roll;putt;read;aimPin;apexDot;ellipse;arrows;arrowKey=``;constructor(){this.curve=new ji(H_(1200),new Ci({color:16777215,transparent:!0,opacity:.55})),this.roll=new ji(H_(1200),new Ao({color:16774064,dashSize:.8,gapSize:.6,transparent:!0,opacity:.9})),this.putt=new ji(H_(600),new Ci({color:10479359,transparent:!0,opacity:.95})),this.read=new ji(H_(900),new Ao({color:16773754,dashSize:.25,gapSize:.15,transparent:!0,opacity:.9})),this.aimPin=new q(new Wi(.012,.012,.5,6).translate(0,.25,0),new qr({color:16773754}));let e=new q(new mo(.045,10,8),new qr({color:16773754}));e.position.y=.5,this.aimPin.add(e),this.aimPin.visible=!1,this.apexDot=new q(new uo(.06,.1,20).rotateX(-Math.PI/2),new qr({color:16773754,transparent:!0,opacity:.9,depthWrite:!1,side:2})),this.apexDot.visible=!1,this.apexDot.renderOrder=3;for(let e of[this.curve,this.roll,this.putt,this.read])e.frustumCulled=!1,e.visible=!1;this.ellipse=new q(new uo(.88,1,48),new qr({color:16769658,transparent:!0,opacity:.75,side:2,depthWrite:!1})),this.ellipse.rotation.order=`YXZ`,this.ellipse.visible=!1,this.ellipse.renderOrder=3;let t=new fr;t.setAttribute(`position`,new K([-.07,0,-.35,.07,0,-.35,.07,0,.05,-.07,0,-.35,.07,0,.05,-.07,0,.05,-.2,0,.05,.2,0,.05,0,0,.38],3)),t.computeVertexNormals(),this.arrows=new gi(t,new qr({color:16777215,transparent:!0,opacity:.6,side:2,depthWrite:!1}),V_),this.arrows.count=0,this.arrows.frustumCulled=!1,this.arrows.renderOrder=2,this.group.add(this.curve,this.roll,this.putt,this.read,this.aimPin,this.apexDot,this.ellipse,this.arrows)}setLine(e,t,n=0,r=t.length/3,i=0){let a=e.geometry.attributes.position.array,o=Math.min(a.length/3,Math.max(0,r-n));for(let e=0;e<o;e++)a[e*3]=t[(n+e)*3],a[e*3+1]=t[(n+e)*3+1]+i,a[e*3+2]=t[(n+e)*3+2];e.geometry.setDrawRange(0,o),e.geometry.attributes.position.needsUpdate=!0,e.geometry.computeBoundingSphere(),e.material instanceof Ao&&e.computeLineDistances(),e.visible=o>1}hideAll(){this.curve.visible=this.roll.visible=this.putt.visible=this.ellipse.visible=!1,this.hideRead(),this.arrows.count=0,this.arrowKey=``}showShot(e,t,n,r){n?this.setLine(this.curve,e,0,t+1):this.curve.visible=!1,r?this.setLine(this.roll,e,t,e.length/3,.06):this.roll.visible=!1}showEllipse(e,t,n,r,i,a){this.ellipse.visible=!0,this.ellipse.position.set(e,t+.1,n),this.ellipse.rotation.set(-Math.PI/2,-r,0),this.ellipse.scale.set(Math.max(1,i/2),Math.max(1,a/2),1)}hideEllipse(){this.ellipse.visible=!1}showPutt(e,t){let n=0,r=1;for(;r<e.length/3&&(n+=Math.hypot(e[r*3]-e[r*3-3],e[r*3+2]-e[r*3-1]),!(n>t));r++);this.setLine(this.putt,e,0,r+1,.03)}hidePutt(){this.putt.visible=!1,this.hideRead()}showRead(e,t,n,r){e?this.setLine(this.read,e,0,e.length/3,.035):this.read.visible=!1,this.aimPin.visible=!0,this.aimPin.position.set(t.x,t.y,t.z),this.aimPin.scale.setScalar(r),this.apexDot.visible=!!n,n&&(this.apexDot.position.set(n.x,n.y+.02,n.z),this.apexDot.scale.setScalar(r))}hideRead(){this.read.visible=this.aimPin.visible=this.apexDot.visible=!1}showArrows(e,t,n){let r=`${t.toFixed(1)},${n.toFixed(1)}`;if(r===this.arrowKey)return;this.arrowKey=r;let i=new W,a=new pt,o=new H(0,1,0),s=new G,c=0,l=Math.round(t/z_)*z_,u=Math.round(n/z_)*z_;for(let t=-14;t<=B_&&c<V_;t+=z_)for(let n=-14;n<=B_&&c<V_;n+=z_){if(n*n+t*t>196)continue;let r=l+n,d=u+t,f=e.surface(r,d);if(f!==Z.Green&&f!==Z.Fringe)continue;let p=e.slope(r,d),m=Math.hypot(p.gx,p.gz);if(m<.004)continue;let h=Math.atan2(-p.gx,-p.gz);a.setFromAxisAngle(o,h);let g=.45+Math.min(1,m*25);i.compose(new H(r,e.height(r,d)+.04,d),a,new H(g,1,g)),this.arrows.setMatrixAt(c,i),s.setHSL(Math.max(0,.16-m*4),.9,.65),this.arrows.setColorAt(c,s),c++}this.arrows.count=c,this.arrows.instanceMatrix.needsUpdate=!0,this.arrows.instanceColor&&(this.arrows.instanceColor.needsUpdate=!0)}hideArrows(){this.arrows.count=0,this.arrowKey=``}},W_=2.2,G_=.12,K_=(e,t,n)=>{let r=e.surface(t,n);return r!==Z.Water&&r!==Z.OutOfBounds};function q_(e,t,n,r=W_){for(let i of[r/3,2*r/3,r])for(let r=0;r<Math.PI*2;r+=Math.PI/8)if(!K_(e,t+Math.cos(r)*i,n+Math.sin(r)*i))return!1;return!0}function J_(e,t,n){let r={x:0,y:1,z:0};return e.normal(t,n,r),Math.hypot(r.x,r.z)/r.y<G_}function Y_(e,t){let n=e.length/3;for(let r=n-1;r>=0;r--){let i=e[r*3],a=e[r*3+2];if(K_(t,i,a)){if(r<n-1){let n=e[r*3+3],o=e[r*3+5],s=0,c=1;for(let e=0;e<12;e++){let e=(s+c)/2;K_(t,i+(n-i)*e,a+(o-a)*e)?s=e:c=e}return{x:i+(n-i)*s,z:a+(o-a)*s}}return{x:i,z:a}}}return{x:e[0],z:e[2]}}function X_(e,t,n){let r=e.x-t.x,i=e.z-t.z,a=Math.hypot(r,i)||1;r/=a,i/=a;let o=!0,s=0;for(let t=0;t<250;t+=.5){let a=e.x+r*t,c=e.z+i*t;if(!K_(n,a,c))o=!0,s=0;else if(o&&(o=!1,s=0),s+=.5,s>=2&&J_(n,a,c)&&q_(n,a,c))return{x:a,z:c}}return null}function Z_(e,t,n){let r=Math.hypot(e.x-t.x,e.z-t.z),i=null,a=1/0;for(let o=1;o<=6;o+=.5){for(let s=0;s<Math.PI*2;s+=Math.PI/16){let c=e.x+Math.cos(s)*o,l=e.z+Math.sin(s)*o;K_(n,c,l)&&J_(n,c,l)&&q_(n,c,l)&&(Math.hypot(c-t.x,l-t.z)<r-.01||o<a&&(a=o,i={x:c,z:l}))}if(i)return i}return i}var Q_=60,$_={[Z.Fairway]:0,[Z.Tee]:0,[Z.Fringe]:1,[Z.SemiRough]:2,[Z.Path]:3,[Z.Rough]:4,[Z.Bunker]:5,[Z.Rock]:7,[Z.Forest]:9};function ev(e,t,n,r,i){let a=e.surface(t,n);return a===Z.Water||a===Z.OutOfBounds||a===Z.Green||r!==(a===Z.Bunker)||!J_(e,t,n)||!q_(e,t,n,1.2)?!1:!i?.(t,n)}function tv(e,t,n,r){let i=n.surface(e.x,e.z)===Z.Bunker,a=Math.hypot(e.x-t.x,e.z-t.z),o=null,s=1/0;for(let c=.25;c<=2.2000010000000003;c+=.25)for(let l=0;l<Math.PI*2;l+=Math.PI/24){let u=e.x+Math.cos(l)*c,d=e.z+Math.sin(l)*c;if(Math.hypot(u-t.x,d-t.z)<a-.01||!ev(n,u,d,i,r))continue;let f=($_[n.surface(u,d)]??6)*10+c;f<s&&(s=f,o={x:u,z:d})}return o}function nv(e,t,n,r){let i=n.surface(e.x,e.z)===Z.Bunker,a=e.x-t.x,o=e.z-t.z,s=Math.hypot(a,o)||1;a/=s,o/=s;for(let t=1;t<=Q_;t+=.5){let s=e.x+a*t,c=e.z+o*t;if(ev(n,s,c,i,r)&&(i||n.surface(s,c)!==Z.Forest))return{x:s,z:c}}return null}var rv=.55;function iv(e,t,n,r){let i=Math.hypot(e.x-t.x,e.z-t.z),a=(e,t)=>{for(let r=0;r<Math.PI*2;r+=Math.PI/6)if(n.surface(e+Math.cos(r)*rv,t+Math.sin(r)*rv)===Z.Path)return!1;return n.surface(e,t)!==Z.Path};for(let o=.2;o<=20;o+=.1){let s=null,c=1/0;for(let l=0;l<Math.PI*2;l+=Math.PI/36){let u=e.x+Math.cos(l)*o,d=e.z+Math.sin(l)*o,f=Math.hypot(u-t.x,d-t.z);if(f<i-.01)continue;let p=n.surface(u,d);p!==Z.Green&&p!==Z.Bunker&&p!==Z.Water&&p!==Z.OutOfBounds&&a(u,d)&&J_(n,u,d)&&!r?.(u,d)&&f<c&&(c=f,s={x:u,z:d})}if(s)return s}return null}var av=class{root;input;el={};cache=new Map;toastTimer=0;windArrow;result;resultTimer=0;picker;onOpenPicker;onPickClub;onSpin;onShotType;setupEl;spinBall;spinDot;typeBtn;spinDrag=null;setSetup(e,t){let n=e?`${e.type}|${e.back}|${e.side}|${t}`:`none`;this.cache.get(`setup`)!==n&&(this.cache.set(`setup`,n),this.setupEl.classList.toggle(`show`,e!==null),this.setupEl.classList.toggle(`locked`,!t),e&&(this.typeBtn.textContent=e.type,this.spinDot.style.transform=`translate(${e.side*14}px, ${e.back*14}px)`,this.spinBall.classList.toggle(`on`,e.back!==0||e.side!==0)))}spinFromPointer(e){let t=this.spinBall.getBoundingClientRect(),n=e=>Math.max(-1,Math.min(1,Math.round(e*4)/4)),r=n((e.clientX-(t.left+t.width/2))/(t.width/2)*1.25),i=n((e.clientY-(t.top+t.height/2))/(t.height/2)*1.25);this.onSpin?.(i,r)}choiceCb=null;showChoice(e,t,n,r){let i=this.root.querySelector(`.h-choice`);i.innerHTML=`<h3>${e}</h3><p>${t}</p>${n.map((e,t)=>`<button data-choice="${t}"><kbd>${t+1}</kbd><span><b>${e.label}</b><small>${e.sub}</small></span></button>`).join(``)}`,i.classList.add(`show`),this.choiceCb=r}bannerT=0;onMute;setMuted(e){let t=this.root.querySelector(`.h-mute`);t&&(t.textContent=e?`🔇`:`🔊`,t.classList.toggle(`off`,e))}banner(e,t,n,r=5){let i=this.root.querySelector(`.h-banner`);i.querySelector(`small`).textContent=e,i.querySelector(`b`).textContent=t,i.querySelector(`p`).textContent=n,i.classList.add(`show`),this.bannerT=r}closeChoice(){this.choiceCb=null,this.root.querySelector(`.h-choice`)?.classList.remove(`show`)}get choiceOpen(){return this.choiceCb!==null}choose(e){let t=this.choiceCb,n=this.root.querySelector(`.h-choice`);t&&n.querySelector(`[data-choice="${e}"]`)&&(this.choiceCb=null,n.classList.remove(`show`),n.innerHTML=``,t(e))}get pickerOpen(){return this.picker.classList.contains(`show`)}openPicker(e,t){this.picker.innerHTML=e.map((e,n)=>`<button data-club="${n}" class="${n===t?`on`:``}"><b>${e.short}</b><span>${e.name}</span><small>${e.putter?`Grün`:`${e.carry} m${e.own?` <i title="deine gemessene Weite">●</i>`:``}`}</small></button>`).join(``),this.picker.classList.add(`show`)}closePicker(){this.picker.classList.remove(`show`)}constructor(e,t){this.root=e,this.input=t,e.innerHTML=`
      <div class="h-info">
        <div class="h-title"></div>
        <div class="h-sub"></div>
        <div class="h-pin"><b class="h-pindist"></b><span class="h-pindy"></span></div>
        <div class="h-plays"></div>
      </div>
      <div class="h-wind"><div class="h-windarrow">➤</div><div class="h-windkmh"></div></div>
      <div class="h-club" data-hud="club">
        <div class="h-clubshort"></div>
        <div class="h-clubtxt"><b class="h-clubname"></b><small class="h-clubcarry"></small></div>
      </div>
      <div class="h-picker"></div>
      <div class="h-setup">
        <div class="h-spin" title="Treffpunkt am Ball (Spin) – ziehen oder antippen"><i class="h-spindot"></i></div>
        <button class="h-type" title="Schlagart wechseln (Q)"></button>
      </div>
      <div class="h-lie"><span class="h-lietxt"></span><small class="h-slope"></small></div>
      <div class="h-result"></div>
      <div class="h-choice"></div>
      <button class="h-mute" aria-label="Ton aus/an" title="Ton aus/an (N)">🔊</button>
      <div class="h-banner"><small></small><b></b><p></p></div>
      <div class="hint"></div>
      <div class="toast"></div>
      <div class="fps"></div>
      <div class="h-range"></div>
      <div class="h-score"></div>
      <div class="h-review"></div>`;for(let t of[`title`,`sub`,`pindist`,`pindy`,`plays`,`windkmh`,`clubshort`,`clubname`,`clubcarry`,`lietxt`,`slope`,`fps`,`hint`,`toast`]){let n=e.querySelector(t===`hint`||t===`toast`||t===`fps`?`.${t}`:`.h-${t}`);n&&(this.el[t]=n)}this.windArrow=e.querySelector(`.h-windarrow`),this.result=e.querySelector(`.h-result`),this.picker=e.querySelector(`.h-picker`),e.querySelector(`.h-club`).addEventListener(`pointerdown`,e=>{e.stopPropagation(),this.pickerOpen?this.closePicker():this.onOpenPicker?.()}),e.querySelector(`.h-info`).addEventListener(`pointerdown`,e=>{this.onInfoTap&&(e.stopPropagation(),this.onInfoTap())}),e.querySelector(`.h-review`).addEventListener(`pointerdown`,e=>{e.stopPropagation(),this.onReviewNext?.()}),e.querySelector(`.h-score`).addEventListener(`pointerdown`,e=>{e.stopPropagation(),this.showScorecard(null)}),e.querySelector(`.h-mute`).addEventListener(`pointerdown`,e=>{e.stopPropagation(),this.onMute?.()}),e.querySelector(`.h-choice`).addEventListener(`pointerdown`,e=>{e.stopPropagation();let t=e.target.closest(`[data-choice]`);t&&this.choose(Number(t.dataset.choice))}),this.setupEl=e.querySelector(`.h-setup`),this.spinBall=e.querySelector(`.h-spin`),this.spinDot=e.querySelector(`.h-spindot`),this.typeBtn=e.querySelector(`.h-type`),this.typeBtn.addEventListener(`pointerdown`,e=>{e.stopPropagation(),this.onShotType?.()}),this.spinBall.addEventListener(`pointerdown`,e=>{e.stopPropagation(),this.spinDrag=e.pointerId,this.spinBall.setPointerCapture(e.pointerId),this.spinFromPointer(e)}),this.spinBall.addEventListener(`pointermove`,e=>{this.spinDrag===e.pointerId&&this.spinFromPointer(e)});let n=()=>{this.spinDrag=null};this.spinBall.addEventListener(`pointerup`,n),this.spinBall.addEventListener(`pointercancel`,n),this.picker.addEventListener(`pointerdown`,e=>{e.stopPropagation();let t=e.target.closest(`[data-club]`);t&&(this.onPickClub?.(Number(t.dataset.club)),this.closePicker())})}set(e,t){if(this.cache.get(e)===t)return;this.cache.set(e,t);let n=this.el[e];n&&(n.textContent=t)}update(e,t){this.set(`title`,e.title),this.set(`sub`,e.subtitle),this.set(`pindist`,`${Math.round(e.pinDist)} m`),this.set(`pindy`,Math.abs(e.pinDy)>=.5?` ${e.pinDy>0?`▲`:`▼`} ${Math.abs(e.pinDy).toFixed(1).replace(`.`,`,`)} m`:``),this.set(`plays`,e.puttInfo?e.puttInfo:e.playsLike!==null&&Math.abs(e.playsLike-e.pinDist)>=1?`spielt sich wie ${Math.round(e.playsLike)} m`:``),this.set(`clubshort`,e.clubShort),this.set(`clubname`,e.clubName),this.set(`clubcarry`,e.clubCarry>0?`≈ ${Math.round(e.clubCarry)} m Carry${e.clubOwn?` · deine`:``}`:``),this.set(`lietxt`,e.lie),this.set(`slope`,e.slope>=1?`Hang ${Math.round(e.slope)} %`:`eben`),this.set(`windkmh`,e.windKmh<.5?`windstill`:`${Math.round(e.windKmh)} km/h`);let n=`rotate(${(e.windRel-Math.PI/2)*180/Math.PI}deg)`;this.cache.get(`windrot`)!==n&&(this.cache.set(`windrot`,n),this.windArrow.style.transform=n,this.windArrow.style.opacity=e.windKmh<.5?`0.25`:`1`),this.set(`fps`,e.showFps?`${Math.round(e.fps)} FPS`:``),this.set(`hint`,e.hint),this.el.hint?.classList.toggle(`show`,e.hint!==``),this.toastTimer>0&&(this.toastTimer-=t,this.toastTimer<=0&&this.el.toast?.classList.remove(`show`)),this.bannerT>0&&(this.bannerT-=t,this.bannerT<=0&&this.root.querySelector(`.h-banner`)?.classList.remove(`show`)),this.resultTimer>0&&(this.resultTimer-=t,this.resultTimer<=0&&this.result.classList.remove(`show`))}onReviewNext=null;showReview(e){let t=this.root.querySelector(`.h-review`);t&&(t.innerHTML=e??``,t.classList.toggle(`on`,e!==null))}scorecardOpen=!1;onInfoTap=null;showScorecard(e){let t=this.root.querySelector(`.h-score`);t&&(this.scorecardOpen=e!==null,t.innerHTML=e?`<h3>Scorekarte <small>C oder antippen schließt</small></h3>${e}`:``,t.classList.toggle(`on`,this.scorecardOpen))}rangeHtml=null;setRange(e){if(e===this.rangeHtml)return;this.rangeHtml=e;let t=this.root.querySelector(`.h-range`);t&&(t.innerHTML=e??``,t.classList.toggle(`on`,e!==null))}toast(e,t=2.2){let n=this.el.toast;n&&(n.innerHTML=e,n.classList.add(`show`),this.toastTimer=t)}showResult(e,t=6){let n=Math.abs(e.side)<.5?`gerade`:`${Math.abs(e.side).toFixed(1).replace(`.`,`,`)} m ${e.side>0?`rechts`:`links`}`;this.result.innerHTML=`
      <table>
        <tr><td>Carry</td><td><b>${e.carry.toFixed(1).replace(`.`,`,`)} m</b></td></tr>
        <tr><td>Gesamt</td><td>${e.total.toFixed(1).replace(`.`,`,`)} m</td></tr>
        <tr><td>Abweichung</td><td>${n}</td></tr>
        <tr><td>Apex</td><td>${e.apex.toFixed(1).replace(`.`,`,`)} m</td></tr>
        <tr><td>Ballgeschw.</td><td>${Math.round(e.speed*3.6)} km/h</td></tr>
        <tr><td>Spin</td><td>${Math.round(e.spin)} U/min</td></tr>
        <tr><td>Flugzeit</td><td>${e.time.toFixed(1).replace(`.`,`,`)} s</td></tr>
      </table>`,this.result.classList.add(`show`),this.resultTimer=t}hideResult(){this.result.classList.remove(`show`),this.resultTimer=0}};function ov(e,t,n){let r=document.createElement(e);return r.className=t,n?.appendChild(r),r}var sv=class{root;input;swing;constructor(e,t){this.root=e,this.input=t,e.innerHTML=``,this.swing=ov(`button`,`t-swing`,e),this.swing.innerHTML=`<span>Schlag</span>`,this.swing.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),this.input.setDevice(`touch`),this.input.pressSwing(e.timeStamp),this.swing.classList.add(`down`),jd(12)});let n=()=>this.swing.classList.remove(`down`);this.swing.addEventListener(`pointerup`,n),this.swing.addEventListener(`pointercancel`,n);let r=ov(`div`,`t-col`,e);this.addButton(r,`clubPrev`,`▲`,`Schläger`),this.addButton(r,`clubNext`,`▼`,`Schläger`);let i=ov(`div`,`t-top`,e);this.addButton(i,`view`,`◉`,`Ansicht`),this.addButton(i,`cancel`,`✕`,`Abbrechen`).classList.add(`t-cancel`),this.addButton(i,`replay`,`▶`,`Replay`).classList.add(`t-aimonly`),this.addButton(i,`range`,`📏`,`Messen`).classList.add(`t-aimonly`),this.addButton(i,`undo`,`↺`,`Mulligan`).classList.add(`t-aimonly`,`t-practice`),this.addButton(i,`undo`,`⛔`,`Unspielbar`).classList.add(`t-aimonly`,`t-roundonly`),this.addButton(i,`pause`,`❚❚`,``).setAttribute(`aria-label`,`Pause`);let a=this.addButton(e,null,`⏩`,`Schneller`);a.classList.add(`t-fast`),a.addEventListener(`pointerdown`,()=>this.input.touch.fast=!0);let o=()=>{this.input.touch.fast=!1};a.addEventListener(`pointerup`,o),a.addEventListener(`pointercancel`,o),a.addEventListener(`pointerleave`,o),e.addEventListener(`contextmenu`,e=>e.preventDefault()),this.applySize()}addButton(e,t,n,r){let i=ov(`button`,`t-btn`,e);return i.innerHTML=`<span class="ico">${n}</span>${r?`<small>${r}</small>`:``}`,i.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),this.input.setDevice(`touch`),t&&this.input.press(t),jd(8)}),i}applySize(){this.root.style.setProperty(`--tsize`,String(X.touchSize))}setMode(e,t){this.root.classList.toggle(`swinging`,e),this.root.classList.toggle(`flying`,t)}setRound(e){this.root.classList.toggle(`round`,e)}releaseAll(){this.input.touch.fast=!1,this.swing.classList.remove(`down`)}},cv=`http://www.w3.org/2000/svg`,lv=280,uv=222,dv=lv/2,fv=140,pv=112,mv=e=>e*Math.PI,hv=(e,t=pv)=>[dv+Math.cos(mv(e))*t,fv-Math.sin(mv(e))*t];function gv(e,t,n=pv){let[r,i]=hv(e,n),[a,o]=hv(t,n),s=+(Math.abs(t-e)>1);return`M ${r.toFixed(2)} ${i.toFixed(2)} A ${n} ${n} 0 ${s} 0 ${a.toFixed(2)} ${o.toFixed(2)}`}function _v(e,t,n){let r=document.createElementNS(cv,e);for(let[e,n]of Object.entries(t))r.setAttribute(e,n);return n.appendChild(r),r}var vv=class{root;svg;track;over;zone;perfect;fill;needle;powerTick;label;sub;key=``;constructor(e){this.root=document.createElement(`div`),this.root.className=`swing-meter`,e.appendChild(this.root),this.svg=document.createElementNS(cv,`svg`),this.svg.setAttribute(`viewBox`,`0 0 ${lv} ${uv}`),this.root.appendChild(this.svg);let t=this.svg;this.track=_v(`path`,{class:`sm-track`,d:``},t),this.over=_v(`path`,{class:`sm-over`,d:``},t),this.fill=_v(`path`,{class:`sm-fill`,d:``},t),this.zone=_v(`path`,{class:`sm-zone`,d:``},t),this.perfect=_v(`path`,{class:`sm-perfect`,d:``},t);for(let e of[.25,.5,.75,1]){let[n,r]=hv(e,98),[i,a]=hv(e,126);_v(`line`,{class:e===1?`sm-tick big`:`sm-tick`,x1:String(n),y1:String(r),x2:String(i),y2:String(a)},t)}this.powerTick=_v(`line`,{class:`sm-power`,x1:`0`,y1:`0`,x2:`0`,y2:`0`},t),this.needle=_v(`line`,{class:`sm-needle`,x1:String(dv),y1:String(fv),x2:String(dv),y2:String(fv)},t),_v(`circle`,{class:`sm-hub`,cx:String(dv),cy:String(fv),r:`6`},t),this.label=document.createElement(`div`),this.label.className=`sm-label`,this.root.appendChild(this.label),this.sub=document.createElement(`div`),this.sub.className=`sm-sub`,this.root.appendChild(this.sub)}show(e){this.root.classList.toggle(`show`,e)}draw(e,t,n,r,i,a){let o=`${e.zone.toFixed(4)}|${e.max}|${a}|${t?.power?.toFixed(3)??`-`}`;if(o!==this.key){this.key=o;let n=e.max;this.track.setAttribute(`d`,gv(yg,Math.min(1,n))),this.over.setAttribute(`d`,n>1?gv(1,n):``);let r=Math.max(0,(t?.power??1)-1),i=e.zone*(1-Math.min(.6,r*4))/2;if(this.zone.setAttribute(`d`,gv(-i,i)),this.perfect.setAttribute(`d`,gv(-i*xg,i*xg)),this.fill.setAttribute(`d`,t?.power==null?``:gv(0,t.power)),t?.power!=null){let[e,n]=hv(t.power,94),[r,i]=hv(t.power,130);this.powerTick.setAttribute(`x1`,String(e)),this.powerTick.setAttribute(`y1`,String(n)),this.powerTick.setAttribute(`x2`,String(r)),this.powerTick.setAttribute(`y2`,String(i)),this.powerTick.style.display=``}else this.powerTick.style.display=`none`}let[s,c]=hv(t?Rg(t,n):0,122);this.needle.setAttribute(`x2`,s.toFixed(1)),this.needle.setAttribute(`y2`,c.toFixed(1)),this.label.textContent!==r&&(this.label.textContent=r),this.sub.textContent!==i&&(this.sub.textContent=i)}},yv={[Z.Fairway]:[92,158,56],[Z.Rough]:[52,96,36],[Z.SemiRough]:[68,120,44],[Z.Fringe]:[110,175,70],[Z.Green]:[140,210,90],[Z.Bunker]:[230,214,160],[Z.Tee]:[120,180,74],[Z.Path]:[170,156,120],[Z.Rock]:[130,128,120],[Z.Water]:[52,130,190],[Z.OutOfBounds]:[34,58,28],[Z.Forest]:[30,62,30]},bv=class{root;canvas;base=null;key=``;view={cx:0,cz:0,heading:0,span:400};big=!1;shots=null;onPick=null;onToggle=null;constructor(e){this.root=document.createElement(`div`),this.root.className=`minimap`,this.canvas=document.createElement(`canvas`),this.root.appendChild(this.canvas);let t=document.createElement(`div`);t.className=`mm-hint`,this.root.appendChild(t);let n=document.createElement(`button`);n.className=`mm-close`,n.textContent=`✕`,n.setAttribute(`aria-label`,`Karte schließen`),n.addEventListener(`pointerdown`,e=>{e.stopPropagation(),this.big&&this.toggle()}),this.root.appendChild(n),e.appendChild(this.root),this.root.addEventListener(`pointerdown`,e=>{if(e.stopPropagation(),!this.big){this.toggle();return}let t=this.canvas.getBoundingClientRect(),n=(e.clientX-t.left)/t.width,r=(e.clientY-t.top)/t.height;if(n<.07||n>.93||r<.07||r>.93){this.toggle();return}let i=this.toWorld(n,r);this.onPick?.(i.x,i.z)})}close(){return this.big?(this.toggle(),!0):!1}toggle(){this.big=!this.big,this.root.classList.toggle(`big`,this.big),this.onToggle?.()}show(e){this.root.style.display=e?``:`none`}setView(e,t){let n=`${t.cx.toFixed(0)},${t.cz.toFixed(0)},${t.heading.toFixed(3)},${t.span.toFixed(0)}`;if(this.view=t,n===this.key&&this.base)return;this.key=n;let r=this.base??document.createElement(`canvas`);r.width=r.height=256;let i=r.getContext(`2d`),a=i.createImageData(256,256);for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=this.toWorld((n+.5)/256,(t+.5)/256),i=yv[e.inside(r.x,r.z)?e.surface(r.x,r.z):Z.OutOfBounds]??[60,100,40],o=e.inside(r.x,r.z)?e.slope(r.x,r.z):{gx:0,gz:0},s=1+(o.gx+o.gz)*-1.4,c=(t*256+n)*4;a.data[c]=i[0]*s,a.data[c+1]=i[1]*s,a.data[c+2]=i[2]*s,a.data[c+3]=255}i.putImageData(a,0,0),this.base=r}toWorld(e,t){let{cx:n,cz:r,heading:i,span:a}=this.view,o=(e-.5)*a,s=(.5-t)*a,c=Math.sin(i),l=-Math.cos(i);return{x:n+c*s+-l*o,z:r+l*s+c*o}}toMap(e,t){let{cx:n,cz:r,heading:i,span:a}=this.view,o=e-n,s=t-r,c=Math.sin(i),l=-Math.cos(i),u=o*c+s*l;return{u:(o*-l+s*c)/a+.5,v:.5-u/a}}draw(e,t,n){if(!this.base)return;let r=this.canvas,i=this.root.getBoundingClientRect(),a=Math.min(2,window.devicePixelRatio||1),o=Math.max(1,Math.round(i.width*a)),s=Math.max(1,Math.round(i.height*a));(r.width!==o||r.height!==s)&&(r.width=o,r.height=s);let c=r.getContext(`2d`);c.imageSmoothingEnabled=!0,c.fillStyle=`#1e3318`,c.fillRect(0,0,o,s);let l=Math.min(o,s),u=(o-l)/2,d=(s-l)/2;c.drawImage(this.base,u,d,l,l);let f=(e,t)=>{let n=this.toMap(e,t);return[u+n.u*l,d+n.v*l]},[p,m]=f(e.x,e.z),[h,g]=f(n.x,n.z),_=Math.round(11*a*(this.big?1.3:1));c.font=`bold ${_}px system-ui, sans-serif`,c.lineWidth=1.5*a;let v=(e,t,n)=>{c.fillStyle=`rgba(0,0,0,0.6)`;let r=c.measureText(n).width+6*a;c.fillRect(e-r/2,t-_,r,_+4*a),c.fillStyle=`#fff`,c.textAlign=`center`,c.fillText(n,e,t)};if(t){let[r,i]=f(t.x,t.z);c.strokeStyle=`rgba(255,240,170,0.95)`,c.setLineDash([4*a,3*a]),c.beginPath(),c.moveTo(p,m),c.lineTo(r,i),c.lineTo(h,g),c.stroke(),c.setLineDash([]),c.beginPath(),c.arc(r,i,4*a,0,7),c.stroke();let o=Math.hypot(t.x-e.x,t.z-e.z),s=Math.hypot(n.x-t.x,n.z-t.z);v((p+r)/2,(m+i)/2,`${Math.round(o)} m`),s>3&&v((r+h)/2,(i+g)/2,`${Math.round(s)} m`)}if(this.shots){this.shots.forEach((e,t)=>{let[n,r]=f(e.x0,e.z0),[i,o]=f(e.x1,e.z1);c.strokeStyle=`rgba(0,0,0,0.55)`,c.lineWidth=(e.putt?2.5:4)*a,c.beginPath(),c.moveTo(n,r),c.lineTo(i,o),c.stroke(),c.strokeStyle=e.putt?`#ffffff`:`#ffd34d`,c.lineWidth=(e.putt?1.2:2.2)*a,c.beginPath(),c.moveTo(n,r),c.lineTo(i,o),c.stroke()});let e=7*a;c.font=`bold ${Math.round(9*a)}px system-ui, sans-serif`,c.textAlign=`center`,c.textBaseline=`middle`,this.shots.forEach((t,n)=>{let[r,i]=f(t.x0,t.z0);Math.hypot(f(t.x1,t.z1)[0]-r,f(t.x1,t.z1)[1]-i)<e*1.6&&n>0||(c.fillStyle=t.putt?`#ffffff`:`#ffd34d`,c.strokeStyle=`#000`,c.lineWidth=1*a,c.beginPath(),c.arc(r,i,e,0,7),c.fill(),c.stroke(),c.fillStyle=`#111`,c.fillText(String(n+1),r,i+.5*a))}),c.textBaseline=`alphabetic`,c.lineWidth=1.5*a}c.strokeStyle=`#fff`,c.beginPath(),c.moveTo(h,g),c.lineTo(h,g-12*a),c.stroke(),c.fillStyle=`#e8392e`,c.beginPath(),c.moveTo(h,g-12*a),c.lineTo(h+8*a,g-9*a),c.lineTo(h,g-6*a),c.fill(),c.fillStyle=`#fff`,c.strokeStyle=`#000`,c.beginPath(),c.arc(p,m,3.5*a,0,7),c.fill(),c.stroke()}},xv=[2.5,7],Sv=[9,22],Cv=[40,90],wv=[14,35],Tv=([e,t])=>e+Math.random()*(t-e),Ev=new class{ctx=null;out=null;wind=null;windFilter=null;leaves=null;water=null;crickets=null;rain=null;rainHiss=null;timers={chirp:2,blackbird:6,cuckoo:25,cowbell:8};t=0;setup(){if(this.ctx)return!0;let e=Zd.context,t=Zd.output;if(!e||!t||e.state!==`running`)return!1;this.ctx=e,this.out=e.createGain(),this.out.connect(t);let n=e.sampleRate*4,r=e.createBuffer(1,n,e.sampleRate),i=r.getChannelData(0),a=0;for(let e=0;e<n;e++)a=.97*a+(Math.random()*2-1)*.1,i[e]=a;let o=e.createBuffer(1,n,e.sampleRate),s=o.getChannelData(0);for(let e=0;e<n;e++)s[e]=Math.random()*2-1;let c=(t,n,r,i)=>{let a=e.createBufferSource();a.buffer=t,a.loop=!0,a.playbackRate.value=.7+Math.random()*.6;let o=e.createBiquadFilter();o.type=i,o.frequency.value=n,o.Q.value=r;let s=e.createGain();return s.gain.value=0,a.connect(o).connect(s).connect(this.out),a.start(),[s,o]};[this.wind,this.windFilter]=c(r,420,.6,`lowpass`),[this.leaves]=c(o,4200,.8,`bandpass`),[this.water]=c(r,1800,.9,`bandpass`),[this.rainHiss]=c(o,5200,.5,`bandpass`),[this.rain]=c(r,900,.4,`lowpass`);{let t=e.createOscillator();t.frequency.value=4700;let n=e.createGain();n.gain.value=0;let r=e.createOscillator();r.type=`square`,r.frequency.value=28;let i=e.createGain();i.gain.value=.5,r.connect(i).connect(n.gain),this.crickets=e.createGain(),this.crickets.gain.value=0,t.connect(n).connect(this.crickets).connect(this.out),t.start(),r.start()}return!0}update(e,t,n,r=!1){if(!this.setup())return;let i=this.ctx.currentTime;this.t+=e;let a=X.ambience;this.out.gain.setTargetAtTime(a*.9,i,.3);let o=Math.min(1,t/30),s=.75+.25*Math.sin(this.t*.6)*Math.sin(this.t*.23+1);if(this.wind.gain.setTargetAtTime((.035+o*.2)*s,i,.4),this.windFilter.frequency.setTargetAtTime(300+t*18*s,i,.5),this.leaves.gain.setTargetAtTime((.006+o*.03)*s*s,i,.3),this.water.gain.setTargetAtTime(n<50?(1-n/50)**2*.18:0,i,.6),this.rainHiss.gain.setTargetAtTime(r?.05:0,i,1.2),this.rain.gain.setTargetAtTime(r?.16:0,i,1.2),this.crickets.gain.setTargetAtTime(r?0:.004+.003*Math.sin(this.t*.17),i,1),a<.01||r)return;let c=this.timers;c.chirp-=e,c.blackbird-=e,c.cuckoo-=e,c.cowbell-=e,c.chirp<=0&&(c.chirp=Tv(xv),this.chirp()),c.blackbird<=0&&(c.blackbird=Tv(Sv),this.blackbird()),c.cuckoo<=0&&(c.cuckoo=Tv(Cv),this.cuckoo()),c.cowbell<=0&&(c.cowbell=Tv(wv),this.cowbells())}voice(e){let t=this.ctx,n=t.createGain();if(n.gain.value=e,typeof t.createStereoPanner==`function`){let e=t.createStereoPanner();e.pan.value=Math.random()*1.6-.8,n.connect(e).connect(this.out)}else n.connect(this.out);return n}note(e,t,n,r,i,a,o=0){let s=this.ctx,c=s.createOscillator();if(c.type=`sine`,c.frequency.setValueAtTime(n,t),c.frequency.exponentialRampToValueAtTime(r,t+i),o>0){let e=s.createOscillator();e.frequency.value=22;let n=s.createGain();n.gain.value=o,e.connect(n).connect(c.frequency),e.start(t),e.stop(t+i+.05)}let l=s.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(a,t+Math.min(.03,i*.3)),l.gain.exponentialRampToValueAtTime(1e-4,t+i),c.connect(l).connect(e),c.start(t),c.stop(t+i+.05)}chirp(){let e=this.voice(.6+Math.random()*.4),t=2600+Math.random()*1800,n=this.ctx.currentTime+.05,r=2+Math.floor(Math.random()*5);for(let i=0;i<r;i++){let r=t*(.9+Math.random()*.25);this.note(e,n,r,r*(Math.random()<.5?1.35:.75),.08,.05),n+=.09+Math.random()*.08}}blackbird(){let e=this.voice(.5),t=this.ctx.currentTime+.05,n=3+Math.floor(Math.random()*4),r=1400+Math.random()*600;for(let i=0;i<n;i++){let n=.12+Math.random()*.25,i=r*(.8+Math.random()*.5);this.note(e,t,r,i,n,.06,18),r=i,t+=n+.03+Math.random()*.08}}cuckoo(){let e=this.voice(.35),t=this.ctx.currentTime+.05;for(let n=0;n<2+Math.floor(Math.random()*2);n++){let r=t+n*.95;this.note(e,r,680,660,.28,.07),this.note(e,r+.33,560,545,.4,.06)}}cowbells(){let e=this.voice(.18),t=this.ctx.currentTime+.05,n=520+Math.random()*260,r=2+Math.floor(Math.random()*5);for(let i=0;i<r;i++){for(let[r,i]of[[1,.05],[2.4,.03],[3.9,.018],[5.3,.01]])this.note(e,t,n*r,n*r*.995,1.1,i*(.6+Math.random()*.4));t+=.35+Math.random()*.6}}},Dv=new H(-.62,.68,.4).normalize();function Ov(e,t,n,r){let i=n===`morning`?[.62,.42,.42]:n===`evening`?[-.86,.2,.22]:[-.62,.68,.4];Dv.set(i[0],i[1],i[2]).normalize(),e.uniforms.uSunDir.value.copy(Dv);let a=3109572,o=14083570,s=11123915,c=.38,l={sunColor:16769720,sun:2.9,hemiSky:12901631,hemiGround:5664826,hemi:.95,exposure:1.14};if(n===`morning`?(a=3966166,o=15003123,s=12043986,l={...l,sunColor:16772300,sun:2.5,hemiSky:13820927,exposure:1.12}):n===`evening`&&(a=4087703,o=15779740,s=14067583,c=.45,l={...l,sunColor:16756848,sun:2.5,hemiSky:14732221,hemiGround:5661498,hemi:1.05,exposure:1.14}),r===`rain`){let e=(e,t,n)=>new G(e).lerp(new G(t),n).getHex();a=e(a,6121071,.9),o=e(o,10199978,.85),s=e(s,9410462,.85),c=1,l={...l,sunColor:15265524,sun:l.sun*.12,hemiSky:12897492,hemiGround:4148532,hemi:1.35,exposure:l.exposure*.92}}else if(r===`cloudy`){let e=(e,t,n)=>new G(e).lerp(new G(t),n).getHex();a=e(a,9082530,.75),o=e(o,13225940,.7),s=e(s,11844545,.7),c=.9,l={...l,sunColor:e(l.sunColor,16777215,.6),sun:l.sun*.32,hemiSky:14673386,hemi:1.45,exposure:l.exposure*1.02}}return e.uniforms.uZenith.value.set(a),e.uniforms.uHorizon.value.set(o),e.uniforms.uHaze.value.set(s),e.uniforms.uClouds.value=c,t.color.set(o),t.near=r===`rain`?90:r===`cloudy`?200:260,t.far=r===`rain`?1200:r===`cloudy`?2200:3e3,l}var kv={zenith:3109572,horizon:14083570,haze:11123915,clouds:.38,ridges:[[2300,120,900,6452108,9215412,560],[1500,60,480,5662586,8031392,380],[700,10,170,4019776,5928023,0]],trees:900,fog:[260,3e3]},Av=3e3,jv=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Mv=`
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uHaze;
uniform vec3 uSunDir;
uniform float uTime;
uniform float uClouds;
varying vec3 vDir;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(uHorizon, uZenith, pow(clamp(h, 0.0, 1.0), 0.5));
  col = mix(col, uHaze, smoothstep(0.0, 0.12, -h));
  float s = max(dot(d, uSunDir), 0.0);
  // Wolken: Ebene über dem Betrachter, zum Horizont hin flacher und dünner
  if (h > 0.0 && uClouds > 0.0) {
    vec2 uv = d.xz / (h + 0.12) * 1.4 + vec2(uTime * 0.006, uTime * 0.0025);
    float n = fbm(uv);
    float cover = smoothstep(0.62 - uClouds * 0.3, 0.86 - uClouds * 0.2, n) * smoothstep(0.0, 0.22, h);
    float shade = fbm(uv * 1.7 + 4.0);
    vec3 cloudCol = mix(vec3(0.62, 0.65, 0.7), vec3(1.0, 0.99, 0.97), smoothstep(0.3, 0.75, shade));
    cloudCol += vec3(1.0, 0.92, 0.75) * pow(s, 6.0) * 0.35;
    col = mix(col, cloudCol, cover * 0.92);
  }
  // Sonne mit Hof
  col += vec3(1.0, 0.95, 0.82) * (pow(s, 900.0) * 6.0 + pow(s, 40.0) * 0.25 + pow(s, 6.0) * 0.08);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Nv(e,t,n,r,i,a,o,s){let c=ed(o),l=[];for(let e=0;e<7;e++)l.push([2+Math.floor(c()*(6+e*5)),c()*Math.PI*2,.4+c()]);let u=[],d=[],f=[],p=new G(r),m=new G(i),h=new G(15659766),g=new G,_=[];for(let e=0;e<=240;e++){let t=e/240*Math.PI*2,n=0;for(let[e,r,i]of l)n+=Math.sin(t*e+r)*i;_.push(n)}let v=Math.min(..._),y=Math.max(..._);for(let r=0;r<=240;r++){let i=r/240*Math.PI*2,o=((_[r%240]-v)/(y-v||1))**1.4,c=t+(n-t)*o;if(s!==null){let e=Math.abs((i-s+Math.PI*3)%(Math.PI*2)-Math.PI);e=Math.min(1,Math.max(0,(e-.6)/.6)),c=-4+(c+4)*e}let l=Math.cos(i)*e,b=Math.sin(i)*e,x=[[-30,0],[c*.55,.55],[c,1]];for(let[e,t]of x)u.push(l,e,b),g.copy(p).lerp(m,t),a>0&&e>a&&g.lerp(h,Math.min(1,(e-a)/18)),d.push(g.r,g.g,g.b);if(r<240){let e=r*3,t=(r+1)*3;for(let n=0;n<2;n++)f.push(e+n,t+n,e+n+1,t+n,t+n+1,e+n+1)}}let b=new fr;return b.setAttribute(`position`,new K(u,3)),b.setAttribute(`color`,new K(d,3)),b.setIndex(f),b}function Pv(e){let t=(e,t)=>{let n=e.getAttribute(`position`).count,r=new G(t),i=new Float32Array(n*3);for(let e=0;e<n;e++)i[e*3]=r.r,i[e*3+1]=r.g,i[e*3+2]=r.b;return e.setAttribute(`color`,new K(i,3)),e.toNonIndexed()},n=t(new Wi(.18,.28,2.4,5).translate(0,1.2,0),4863012);return Bm(e?[t(n,4863012),t(new Gi(2.1,4.6,7).translate(0,3.6,0),2902570),t(new Gi(1.5,3.6,7).translate(0,6,0),3364406)]:[t(n,4863012),t(new mo(2.2,7,5).translate(0,4.2,0),4021806),t(new mo(1.6,6,4).translate(1.1,5.2,.4),4614458),t(new mo(1.5,6,4).translate(-1,5,-.5),3626281)])}var Fv=class{group=new un;dome;uniforms={uZenith:{value:new G},uHorizon:{value:new G},uHaze:{value:new G},uSunDir:{value:Dv.clone()},uTime:{value:0},uClouds:{value:.5}};world=new un;treeGeo={conifer:Pv(!0),leafy:Pv(!1)};treeMat=new Do({vertexColors:!0});time=0;groundColor=new G(4748090);constructor(e){let t=new Co({uniforms:this.uniforms,vertexShader:jv,fragmentShader:Mv,side:1,depthWrite:!1,depthTest:!1,fog:!1});this.dome=new q(new mo(Av,32,20),t),this.dome.renderOrder=-100,this.dome.frustumCulled=!1,this.group.add(this.dome,this.world),e.add(this.group)}setArea(e,t,n,r,i=11,a){let o=kv;this.uniforms.uZenith.value.set(o.zenith),this.uniforms.uHorizon.value.set(o.horizon),this.uniforms.uHaze.value.set(o.haze),this.uniforms.uClouds.value=o.clouds,r.color.set(o.horizon),r.near=o.fog[0],r.far=o.fog[1];for(let e of[...this.world.children])this.world.remove(e),(e instanceof q||e instanceof gi)&&e.geometry!==this.treeGeo.conifer&&e.geometry!==this.treeGeo.leafy&&e.geometry.dispose();o.ridges.forEach(([r,a,o,s,c,l],u)=>{let d=new q(Nv(n+r,a,o,s,c,l,i+u*13,null),new qr({vertexColors:!0,fog:!1}));d.position.set(e,0,t),d.renderOrder=-90+u,d.frustumCulled=!1,this.world.add(d)});let s=ed(i),c=[];for(;c.length<o.trees;){let r=s()*Math.PI*2,i=n+20+s()**1.6*420;c.push([e+Math.cos(r)*i,t+Math.sin(r)*i,5+s()*4])}let l=new gi(this.treeGeo.conifer,this.treeMat,c.length),u=new W,d=new pt,f=new H(0,1,0);c.forEach(([e,t,n],r)=>{d.setFromAxisAngle(f,s()*Math.PI*2),u.compose(new H(e,this.groundAt(e,t)-.5,t),d,new H(n*.25,n*(.9+s()*.4)*.27,n*.25)),l.setMatrixAt(r,u)}),this.world.add(l);let p=n+3e3,m=new wa;if(m.moveTo(e-p,-(t-p)),m.lineTo(e+p,-(t-p)),m.lineTo(e+p,-(t+p)),m.lineTo(e-p,-(t+p)),m.closePath(),a){let e=.5,t=new Ca;t.moveTo(a.x0+e,-(a.z0+e)),t.lineTo(a.x0+e,-(a.z0+a.d-e)),t.lineTo(a.x0+a.w-e,-(a.z0+a.d-e)),t.lineTo(a.x0+a.w-e,-(a.z0+e)),t.closePath(),m.holes.push(t)}let h=new q(new fo(m),new Do({color:this.groundColor}));h.rotation.x=-Math.PI/2,h.position.set(0,this.outerY,0),h.receiveShadow=!1,this.world.add(h)}groundAt=()=>this.outerY;outerY=-.6;setVisible(e){this.group.visible=e}update(e,t){this.time+=e,this.uniforms.uTime.value=this.time,this.dome.position.copy(t)}};function Iv(e,t,n,r){let i=e.x0,a=e.z0,o=e.x0+e.width,s=e.z0+e.depth,c=Math.min(o,Math.max(i,n)),l=Math.min(s,Math.max(a,r)),u=Math.hypot(n-c,r-l),d=e.height(c,l),f=Math.min(1,u/450),p=f*f*(3-2*f),m=(ef(n*.012,r*.012,5)-.5)*6*Math.sin(Math.PI*f);return d+(t-d)*p+m}function Lv(e,t,n,r=16){let i=(e,t)=>{let n=[];for(let t=e-450;t<e;t+=r)n.push(t);for(let i=e;i<e+t;i+=r)n.push(i);n.push(e+t);for(let i=e+t+r;i<=e+t+450;i+=r)n.push(i);return n},a=i(e.x0,e.width),o=i(e.z0,e.depth),s=[],c=[],l=new G;for(let r of o)for(let i of a){let a=i>e.x0+.01&&i<e.x0+e.width-.01&&r>e.z0+.01&&r<e.z0+e.depth-.01,o=Math.hypot(i-Math.min(e.x0+e.width,Math.max(e.x0,i)),r-Math.min(e.z0+e.depth,Math.max(e.z0,r)));s.push(i,Iv(e,t,i,r)-(a?1.2:.4*Math.max(0,1-o/60)+(o>410?.25:0)),r);let u=ef(i*.02,r*.02,9);l.copy(n).multiplyScalar(.88+u*.24),c.push(l.r,l.g,l.b)}let u=[],d=a.length,f=.01;for(let t=0;t<o.length-1;t++)for(let n=0;n<d-1;n++){let i=r+f;if(a[n]>=e.x0+i-2*f&&a[n+1]<=e.x0+e.width-i+2*f&&o[t]>=e.z0+i-2*f&&o[t+1]<=e.z0+e.depth-i+2*f)continue;let s=t*d+n;u.push(s,s+d,s+1,s+1,s+d,s+d+1)}let p=new fr;p.setAttribute(`position`,new K(s,3)),p.setAttribute(`color`,new K(c,3)),p.setIndex(u),p.computeVertexNormals();let m=new q(p,new Do({vertexColors:!0}));return m.receiveShadow=!0,m}var Rv=[15854816,15327952,16052198,15129021,14669510,15721672],zv=[9059114,7221028,5920080,8011824,4737615,9652787],Bv=15260870,Vv=4869716,Hv=new G(2896960);function Uv(e,t){let n=[],r=[],i=(e,t,i,a)=>{n.push(...e,...t,...i);for(let e=0;e<3;e++)r.push(a.r,a.g,a.b)},a=(e,t,n,r,a)=>{i(e,t,n,a),i(e,n,r,a)},o=0;for(let n of e){let e=ed(++o*7919),r=n.pts,s=r.length;if(s<3)continue;let c=1/0,l=-1/0;for(let[e,n]of r){let r=t(e,n);c=Math.min(c,r),l=Math.max(l,r)}if(n.kind===`barn`){Wv(r,c,l,n.wall,!!n.solar,i,a);continue}let u=n.kind===`club`,d=new G(u?Bv:Rv[Math.floor(e()*Rv.length)]),f=new G(n.solar?2240586:u?Vv:zv[Math.floor(e()*zv.length)]),p=c-.6,m=l+n.wall,h=r.reduce((e,t)=>e+t[0],0)/s,g=r.reduce((e,t)=>e+t[1],0)/s,_=d.clone();for(let e=0;e<s;e++){let t=r[e],i=r[(e+1)%s];a([t[0],p,t[1]],[i[0],p,i[1]],[i[0],m,i[1]],[t[0],m,t[1]],_);let o=i[0]-t[0],c=i[1]-t[1],d=Math.hypot(o,c);if(d<3.2||n.kind===`hut`)continue;let f=o/d,v=c/d,y=-v*(t[0]-h)+f*(t[1]-g)>0?1:-1,b=-v*y*.04,x=f*y*.04,S=Math.max(1,Math.round(n.wall/2.9)),C=Math.floor((d-1.6)/3.2),w=d/(C+1);for(let e=0;e<S;e++){let n=l+.9+e*2.9,r=n+(u?1.6:1.2);if(r>m-.3)break;for(let e=1;e<=C;e++){let i=w*e,o=u?.9:.55,s=[t[0]+f*(i-o)+b,n,t[1]+v*(i-o)+x],c=[t[0]+f*(i+o)+b,n,t[1]+v*(i+o)+x];a(s,c,[c[0],r,c[2]],[s[0],r,s[2]],Hv)}}}let v=im(n),y=(e,t=.45)=>{let n=e[0]-h,r=e[1]-g,i=Math.hypot(n,r)||1;return[e[0]+n/i*t,m-.12,e[1]+r/i*t]},b=!0,x=0;for(let e=0;e<s;e++){let t=r[e],n=r[(e+1)%s],i=r[(e+2)%s],a=(n[0]-t[0])*(i[1]-n[1])-(n[1]-t[1])*(i[0]-n[0]);Math.abs(a)<1e-6||(x===0?x=Math.sign(a):Math.sign(a)!==x&&(b=!1))}if(s===4&&b){let e=Math.hypot(r[1][0]-r[0][0],r[1][1]-r[0][1])>=Math.hypot(r[2][0]-r[1][0],r[2][1]-r[1][1])?0:1,t=r[e],n=r[(e+1)%4],o=r[(e+2)%4],s=r[(e+3)%4],c=y(t),l=y(n),u=y(o),d=y(s),p=[(d[0]+c[0])/2,m+v,(d[2]+c[2])/2],h=[(l[0]+u[0])/2,m+v,(l[2]+u[2])/2];a(c,l,h,p,f),a(u,d,p,h,f.clone().multiplyScalar(.92)),i([s[0],m,s[1]],[t[0],m,t[1]],[(s[0]+t[0])/2,m+v,(s[1]+t[1])/2],_),i([n[0],m,n[1]],[o[0],m,o[1]],[(n[0]+o[0])/2,m+v,(n[1]+o[1])/2],_)}else if(b){let e=[h,m+v*.8,g];for(let t=0;t<s;t++)i(y(r[t]),y(r[(t+1)%s]),e,t%2?f:f.clone().multiplyScalar(.93))}else{let e=r.map(e=>new V(e[0],e[1])),t=ao.triangulateShape(e,[]),o=n.solar?f.clone():f.clone().lerp(new G(7828332),.5);for(let[e,n,a]of t){let t=r[e],s=r[n],c=r[a];i([t[0],m+.3,t[1]],[s[0],m+.3,s[1]],[c[0],m+.3,c[1]],o)}for(let e=0;e<s;e++){let t=r[e],n=r[(e+1)%s];a([t[0],m,t[1]],[n[0],m,n[1]],[n[0],m+.3,n[1]],[t[0],m+.3,t[1]],_)}}}let s=new fr;s.setAttribute(`position`,new K(n,3)),s.setAttribute(`color`,new K(r,3)),s.computeVertexNormals(),s.computeBoundingSphere();let c=new q(s,new Do({vertexColors:!0,side:2}));return c.castShadow=!0,c.receiveShadow=!0,c}function Wv(e,t,n,r,i,a,o){let s=null;for(let t=0;t<e.length;t++){let[n,r]=e[t],[i,a]=e[(t+1)%e.length],o=Math.hypot(i-n,a-r);if(o<.5)continue;let c=(i-n)/o,l=(a-r)/o,u=1/0,d=-1/0,f=1/0,p=-1/0;for(let[t,n]of e){let e=t*c+n*l,r=-t*l+n*c;u=Math.min(u,e),d=Math.max(d,e),f=Math.min(f,r),p=Math.max(p,r)}let m=(d-u)*(p-f);(!s||m<s.area)&&(s={area:m,ux:c,uz:l,u0:u,u1:d,v0:f,v1:p})}if(!s)return;let{ux:c,uz:l,u0:u,u1:d,v0:f,v1:p}=s;p-f>d-u&&([c,l]=[-l,c],[u,d,f,p]=[f,p,-d,-u]);let m=(e,t,n)=>[e*c-t*l,n,e*l+t*c],h=t-.6,g=n+r,_=(p-f)/2,v=(f+p)/2,y=_*.42,b=g+y,x=new G(8016438),S=new G(6176296),C=new G(9276036),w=new G(4861727),T=new G(2237995),E=(e,t,r,i,a)=>{let s=Math.hypot(r-e,i-t),c=Math.max(1,Math.round(s/.45));for(let s=0;s<c;s++){let l=s/c,u=(s+1)/c,d=e+(r-e)*l,f=t+(i-t)*l,p=e+(r-e)*u,g=t+(i-t)*u;o(m(d,f,h),m(p,g,h),m(p,g,n+.6),m(d,f,n+.6),C);let _=s%2?x:S;o(m(d,f,n+.6),m(p,g,n+.6),m(p,g,a(u)),m(d,f,a(l)),_)}},D=()=>g;E(u,f,d,f,D),E(d,p,u,p,D);let O=e=>g+y*(1-Math.abs(e*2-1));E(d,f,d,p,O),E(u,p,u,f,O);let k=.06;for(let[e,t]of[[u,-1],[d,1]]){let r=e+t*k;o(m(r,v-2.2,n),m(r,v+2.2,n),m(r,v+2.2,n+4.2),m(r,v-2.2,n+4.2),w)}for(let[e,t]of[[f,-1],[p,1]]){let r=e+t*k;for(let e=u+3;e<d-2;e+=4)o(m(e,r,n+2.2),m(e+1.2,r,n+2.2),m(e+1.2,r,n+3.1),m(e,r,n+3.1),T)}let A=.7,ee=new G(5591629),j=(e,t)=>{let n=e+Math.sign(e-v)*A,r=g-A/_*y;if(o(m(u-A,n,r),m(d+A,n,r),m(d+A,v,b),m(u-A,v,b),ee),!t)return;let i=.08,a=v-n,s=Math.floor((Math.abs(a)-.8)/1.75);for(let e=0;e<s;e++){let t=(.4+e*1.75)/Math.abs(a),s=(.4+e*1.75+1.65)/Math.abs(a),c=n+a*t,l=n+a*s,f=r+(b-r)*t+i,p=r+(b-r)*s+i;for(let t=u+.5;t+1<d;t+=1.05){let n=new G(1911624).multiplyScalar(.92+(e*7+Math.round(t))%5*.03);o(m(t,c,f),m(t+1,c,f),m(t+1,l,p),m(t,l,p),n)}}},te=c>0;j(f,i&&!te),j(p,i&&te),a(m(u-A,f-A,g-A/_*y),m(u-A,v,b),m(u-A,p+A,g-A/_*y),S),a(m(d+A,p+A,g-A/_*y),m(d+A,v,b),m(d+A,f-A,g-A/_*y),S)}var Gv=new H(0,1,0);function Kv(e,t,n){let r=new H().subVectors(t,e),i=r.length(),a=new Vi(n,i,n),o=new pt().setFromUnitVectors(Gv,r.divideScalar(i||1));return a.applyMatrix4(new W().compose(new H().addVectors(e,t).multiplyScalar(.5),o,new H(1,1,1))),a}function qv(){let e=[],t=[0,6,12,17,21,25,28,31],n=qh,r=(e,t,r)=>new H(n(e)*t,e,n(e)*r),i=[[1,1],[1,-1],[-1,-1],[-1,1]];for(let[n,a]of i)for(let i=0;i<t.length-1;i++)e.push(Kv(r(t[i],n,a),r(t[i+1],n,a),.22));for(let n=0;n<t.length-1;n++){let a=t[n],o=t[n+1];for(let t=0;t<4;t++){let[n,s]=i[t],[c,l]=i[(t+1)%4];e.push(Kv(r(o,n,s),r(o,c,l),.12)),e.push(Kv(r(a,n,s),r(o,c,l),.09)),e.push(Kv(r(a,c,l),r(o,n,s),.09))}}let a=[[21,7.5],[25.5,5.2]],o=[];for(let[t,r]of a)for(let i of[-1,1]){let a=new H(r*i,t,0);e.push(Kv(new H(n(t)*i,t,n(t)),a,.14)),e.push(Kv(new H(n(t)*i,t,-n(t)),a,.14)),e.push(Kv(new H(n(t-2.5)*i,t-2.5,0),a,.1))}for(let[e,t,n]of Jh)o.push(new H(e,t,n));return{geo:Bm(e),attach:o}}function Jv(){return{geo:Bm([new Vi(.28,Yh,.28).translate(0,Yh/2,0),new Vi(2.2,.14,.14).translate(0,9.9,0)]),attach:Xh.map(([e,t,n])=>new H(e,t,n))}}function Yv(e,t){let n=new un,r=qv(),i=Jv(),a=[],o=[],s=[];for(let n of e){let e=n.kind===`hv`?r:i,c=n.pts.length,l=[];for(let r=0;r<c;r++){let[i,s]=n.pts[r],[u,d]=n.pts[Math.max(0,r-1)],[f,p]=n.pts[Math.min(c-1,r+1)],m=Math.atan2(f-u,p-d),h=new W().compose(new H(i,t(i,s)-.3,s),new pt().setFromAxisAngle(Gv,m),new H(1,1,1));(n.kind===`hv`?a:o).push(e.geo.clone().applyMatrix4(h)),l.push(e.attach.map(e=>e.clone().applyMatrix4(h)))}for(let e=0;e<c-1;e++)for(let t=0;t<l[e].length;t++){let r=l[e][t],i=l[e+1][t],a=Math.hypot(i.x-r.x,i.z-r.z),o=a*Zh[n.kind],c=Math.max(6,Math.round(a/12)),u=r;for(let e=1;e<=c;e++){let t=e/c,n=new H().lerpVectors(r,i,t);n.y-=o*4*t*(1-t),s.push(u.x,u.y,u.z,n.x,n.y,n.z),u=n}}}if(a.length){let e=new q(Bm(a),new Do({color:9080982}));e.castShadow=!0,n.add(e)}if(o.length){let e=new q(Bm(o),new Do({color:5981746}));e.castShadow=!0,n.add(e)}let c=new fr;return c.setAttribute(`position`,new K(s,3)),n.add(new Fi(c,new Ci({color:3027512,transparent:!0,opacity:.85}))),n}var Xv=new G(5593179),Zv=new G(15263970),Qv=2,$v=.1;function ey(e,t,n,r=()=>!0){let i=[],a=[],o=new G,s=(e,t,r,s,c=!0)=>{i.push(e,n(e,t)+r,t),o.copy(s),c&&o.multiplyScalar(.9+ef(e*.15,t*.15,4)*.2),a.push(o.r,o.g,o.b)},c=(e,t,n,r,i,a,o=!0)=>{for(let c of[e,t,n,e,n,r])s(c[0],c[1],i,a,o)},l=(e,t,n,i,a=0,o=!0)=>{let s=[];for(let t=0;t<e.length-1;t++){let[n=0,r=0]=e[t],[i=0,a=0]=e[t+1],o=Math.max(1,Math.ceil(Math.hypot(i-n,a-r)/Qv));for(let e=0;e<o;e++)s.push([n+(i-n)*e/o,r+(a-r)*e/o])}let l=e[e.length-1];s.push([l[0]??0,l[1]??0]);let u=s.map((e,t)=>{let[n,r]=s[Math.max(0,t-1)],[i,a]=s[Math.min(s.length-1,t+1)],o=Math.hypot(i-n,a-r)||1;return[-(a-r)/o,(i-n)/o]}),d=0;for(let e=0;e<s.length-1;e++){let l=Math.hypot(s[e+1][0]-s[e][0],s[e+1][1]-s[e][1]);if(d+=l,a&&Math.floor(d/a)%2==1)continue;let f=t/2,[p,m]=s[e],[h,g]=s[e+1],[_,v]=u[e],[y,b]=u[e+1];(r(p,m)||r(h,g))&&c([p+_*f,m+v*f],[h+y*f,g+b*f],[h-y*f,g-b*f],[p-_*f,m-v*f],n,i,o)}};for(let t of e)l(t.pts,t.width,$v,Xv),t.main&&l(t.pts,.14,.12000000000000001,Zv,3,!1);for(let e of t){let t=e.map(e=>e[0]??0),n=e.map(e=>e[1]??0),i=(t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o=0,s=0]=e[i],[c=0,l=0]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r};for(let e=Math.floor(Math.min(...n));e<Math.max(...n);e+=1)for(let n=Math.floor(Math.min(...t));n<Math.max(...t);n+=1)i(n+1/2,e+1/2)&&r(n,e)&&c([n,e],[n+1,e],[n+1,e+1],[n,e+1],$v*.8,Xv)}let u=new fr;u.setAttribute(`position`,new K(i,3)),u.setAttribute(`color`,new K(a,3)),u.computeVertexNormals();let d=new q(u,new Do({vertexColors:!0,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));d.receiveShadow=!0;let f=new un;return f.add(d),f}var ty=(e,t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let o=e[i][0]??0,s=e[i][1]??0,c=e[a][0]??0,l=e[a][1]??0;s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r};function ny(e,t,n,r,i,a,o){let s=e.map(e=>e[0]??0),c=e.map(e=>e[1]??0),l=.7,u=new G;for(let d=Math.floor(Math.min(...c)/l)*l;d<Math.max(...c);d+=l)for(let c=Math.floor(Math.min(...s)/l)*l;c<Math.max(...s);c+=l){let s=c+l/2,f=d+l/2;if(!ty(e,s,f)||t&&ty(t,s,f))continue;let p=[[c,d],[c+l,d],[c+l,d+l],[c,d],[c+l,d+l],[c,d+l]];for(let[e,t]of p)a.push(e,r(e,t)+i,t),u.copy(n).multiplyScalar(.88+ef(e*.3,t*.3,7)*.24),o.push(u.r,u.g,u.b)}}function ry(e,t,n,r,i,a,o){let s=[],c=t?e.length:e.length-1;for(let t=0;t<c;t++){let c=e[t][0]??0,l=e[t][1]??0,u=e[(t+1)%e.length][0]??0,d=e[(t+1)%e.length][1]??0,f=Math.hypot(u-c,d-l);if(f<.05)continue;let p=Math.max(1,Math.round(f/a));for(let e=0;e<p;e++){let t=e/p,a=(e+1)/p,f=c+(u-c)*t,m=l+(d-l)*t,h=c+(u-c)*a,g=l+(d-l)*a,_=n(f,m),v=n(h,g);s.push(new Vi(o,r+.1,o).translate(f,_+r/2,m));for(let e=1;e<=i;e++){let t=e/(i+.4)*r,n=new H(f,_+t,m),a=new H(h,v+t,g),o=new H().subVectors(a,n),c=new Vi(.05,.08,o.length());c.applyMatrix4(new W().compose(n.clone().add(a).multiplyScalar(.5),new pt().setFromUnitVectors(new H(0,0,1),o.normalize()),new H(1,1,1))),s.push(c)}}}return s}function iy(e){let t=[],n=new Hi(.34,1,4,10).rotateX(Math.PI/2).translate(0,1.25,0);t.push(n);for(let[e,n]of[[-.2,.5],[.2,.5],[-.2,-.5],[.2,-.5]])t.push(new Hi(.075,.95,3,6).translate(e,.55,n));let r=new Hi(.17,.6,3,8).rotateX(-.75).translate(0,1.7,.85),i=new Hi(.13,.42,3,8).rotateX(-1.95).translate(0,1.95,1.2),a=new Gi(.09,.75,6).rotateX(.35).translate(0,1,-.95),o=[new Gi(.04,.14,4).translate(-.06,2.14,1.06),new Gi(.04,.14,4).translate(.06,2.14,1.06)];return t.push(r,i,a,...o),t.map(t=>{let n=t.index?t.toNonIndexed():t,r=new G(e),i=[];for(let e=0;e<n.attributes.position.count;e++)i.push(r.r,r.g,r.b);return n.setAttribute(`color`,new K(i,3)),n.deleteAttribute(`uv`),n})}function ay(e,t){let n=new un,r=[],i=[];ny(e.arena,null,new G(13481100),t,.12,r,i),ny(e.track,e.arena,new G(12167304),t,.11,r,i);let a=[];for(let t=0;t<24;t++)a.push([(e.pen.c[0]??0)+Math.cos(t/24*Math.PI*2)*e.pen.r,(e.pen.c[1]??0)+Math.sin(t/24*Math.PI*2)*e.pen.r]);ny(a,null,new G(12756863),t,.12,r,i),ny(e.paddock.pts,null,new G(10258020),t,.1,r,i),ny(e.yard,null,new G(11774876),t,.09,r,i);let o=new fr;o.setAttribute(`position`,new K(r,3)),o.setAttribute(`color`,new K(i,3)),o.computeVertexNormals();let s=new q(o,new Do({vertexColors:!0,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));s.receiveShadow=!0,n.add(s);let c=[...ry(e.track,!0,t,1.2,2,2.5,.1),...ry(e.meadow,!0,t,1.2,2,3,.1)],l=[...ry(e.paddock.pts,!0,t,1.3,3,2.5,.12),...ry(a,!0,t,1.6,4,1.5,.1)],[u,d,f,p]=e.paddock.pts;for(let n=1;n<e.paddock.divisions;n++){let r=n/e.paddock.divisions,i=[(u[0]??0)+((d[0]??0)-(u[0]??0))*r,(u[1]??0)+((d[1]??0)-(u[1]??0))*r],a=[(p[0]??0)+((f[0]??0)-(p[0]??0))*r,(p[1]??0)+((f[1]??0)-(p[1]??0))*r],o=e.pen.c[0]??0,s=e.pen.c[1]??0,c=(a[0]??0)-(i[0]??0),m=(a[1]??0)-(i[1]??0),h=Math.max(0,Math.min(1,((o-(i[0]??0))*c+(s-(i[1]??0))*m)/(c*c+m*m||1)));Math.hypot((i[0]??0)+c*h-o,(i[1]??0)+m*h-s)<e.pen.r+.8||l.push(...ry([i,a],!1,t,1.3,3,2.5,.12))}let m=new q(Bm(c),new Do({color:15921902})),h=new q(Bm(l),new Do({color:8018490}));m.castShadow=h.castShadow=!0,n.add(m,h);let g=ed(5),_=[7029030,3877406,9067059,14273461,4863268,8214070],v=[];for(let[n=0,r=0,i=0]of e.horses){let e=new W().compose(new H(n,t(n,r),r),new pt().setFromAxisAngle(new H(0,1,0),i),new H(1,1,1));for(let t of iy(_[Math.floor(g()*_.length)]))v.push(t.applyMatrix4(e))}if(v.length){let e=new q(Bm(v),new Do({vertexColors:!0}));e.castShadow=!0,n.add(e)}return n}var oy=new H(0,1,0);function sy(e,t,n){let r=(e.index?e.toNonIndexed():e).applyMatrix4(n);r.deleteAttribute(`uv`);let i=new G(t),a=new Float32Array(r.attributes.position.count*3);for(let e=0;e<a.length;e+=3)a[e]=i.r,a[e+1]=i.g,a[e+2]=i.b;return r.setAttribute(`color`,new K(a,3)),r}var cy=(e,t,n,r=0)=>new W().compose(new H(e,t,n),new pt().setFromAxisAngle(oy,r),new H(1,1,1)),ly=(e,t,n,r)=>e.clone().multiply(new W().makeTranslation(t,n,r)),uy=(e,t,n)=>{let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let o=e[i][0],s=e[i][1],c=e[a][0],l=e[a][1];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r};function dy(e,t,n){e.push(sy(new Vi(1.78,.62,4.3),n,ly(t,0,.55,0))),e.push(sy(new Vi(1.6,.55,2.2),n,ly(t,0,1.12,-.2))),e.push(sy(new Vi(1.62,.42,2),2502714,ly(t,0,1.12,-.2)));for(let[n,r]of[[-.82,1.35],[.82,1.35],[-.82,-1.35],[.82,-1.35]])e.push(sy(new Wi(.33,.33,.22,10).rotateZ(Math.PI/2),1710618,ly(t,n,.33,r)))}function fy(e,t){e.push(sy(new Vi(1.2,.5,2.3),15921902,ly(t,0,.55,0))),e.push(sy(new Vi(1.1,.5,.5),2830133,ly(t,0,.95,.1))),e.push(sy(new Vi(1.3,.07,1.9),15921902,ly(t,0,1.95,.1)));for(let[n,r]of[[-.55,.9],[.55,.9],[-.55,-.6],[.55,-.6]])e.push(sy(new Wi(.03,.03,1.1,5),8947848,ly(t,n,1.4,r)));e.push(sy(new Vi(.5,.9,.5),2373197,ly(t,0,1.1,-1)));for(let[n,r]of[[-.58,.75],[.58,.75],[-.58,-.75],[.58,-.75]])e.push(sy(new Wi(.22,.22,.16,8).rotateZ(Math.PI/2),1710618,ly(t,n,.22,r)))}var py=class{group=new un;flights=[];birds=[];t=0;hole=0;holeOf(e){return this.flights.find(t=>t.group===e)?.hole??0}constructor(e,t,n){let r=ed(42),i=[],a=[700,1e3];for(let n of(e.buildings??[]).filter(e=>e.kind===`club`)){let e=n.pts.map(e=>e[0]),o=n.pts.map(e=>e[1]),[s,c,l,u]=[Math.min(...e),Math.max(...e),Math.min(...o),Math.max(...o)],d=(s+c)/2,f=(l+u)/2,p=a[0]-d,m=a[1]-f,h=e=>{let t=[],r=n.pts;for(let n=0,i=r.length-1;n<r.length;i=n++){let[a,o]=r[i],[s,c]=r[n];e?(a-d)*(s-d)<=0&&a!==s&&t.push(o+(d-a)/(s-a)*(c-o)):(o-f)*(c-f)<=0&&o!==c&&t.push(a+(f-o)/(c-o)*(s-a))}return t},g=Math.abs(p)>Math.abs(m),_=h(!g),v=_.length?g?p<0?Math.min(..._):Math.max(..._):m<0?Math.min(..._):Math.max(..._):0,[y,b,x,S]=g?p<0?[v-7,v,l+3,u-3]:[v,v+7,l+3,u-3]:m<0?[s+3,c-3,v-7,v]:[s+3,c-3,v,v+7],C=Math.max(t(y,x),t(b,S),t((y+b)/2,(x+S)/2))+.15;i.push(sy(new Vi(b-y,.3,S-x),10120005,cy((y+b)/2,C-.15,(x+S)/2)));let w=[16052712,3046735,12071215];for(let e=y+2;e<b-1;e+=4)for(let t=x+2;t<S-1;t+=4.5){let n=cy(e,C,t);i.push(sy(new Wi(.45,.45,.05,12),15658730,ly(n,0,.75,0))),i.push(sy(new Wi(.05,.05,.75,6),7829367,ly(n,0,.37,0))),i.push(sy(new Wi(.03,.03,2.4,5),14540253,ly(n,0,1.2,0))),i.push(sy(new Gi(1.4,.5,8),w[Math.floor(r()*w.length)],ly(n,0,2.3,0)));for(let[e,t]of[[.75,0],[-.75,0],[0,.75],[0,-.75]])i.push(sy(new Vi(.42,.45,.42),4868680,ly(n,e,.22,t)))}}let o=[15921906,1907999,9344412,2969468,10166822,5925710,13682611,4146251];for(let n of e.parking??[]){let e=0,a=1,s=0;for(let t=0;t<n.length;t++){let r=n[t],i=n[(t+1)%n.length],o=Math.hypot(i[0]-r[0],i[1]-r[1]);o>e&&(e=o,a=(i[0]-r[0])/o,s=(i[1]-r[1])/o)}let c=n.map(e=>e[0]*a+e[1]*s),l=n.map(e=>-e[0]*s+e[1]*a),u=Math.atan2(-s,a);for(let e=Math.min(...l)+3;e<Math.max(...l)-2;e+=6)for(let l=Math.min(...c)+1.5;l<Math.max(...c)-1;l+=2.7){let c=l*a-e*s,d=l*s+e*a;!uy(n,c,d)||r()>.6||dy(i,cy(c,t(c,d)+.1,d,u+(r()<.5?0:Math.PI)),o[Math.floor(r()*o.length)])}}if(n){for(let n of[3,6,9,11,14,16]){let i=e.holes[n-1];if(!i)continue;let a=i.tees.gelb??i.tees.weiss,o=i.pins[0];if(!a||!o)continue;let s=.35+r()*.3,c=Math.atan2(o[0]-a[0],-(o[1]-a[1])),l=r()<.5?-1:1,u=a[0]+(o[0]-a[0])*s+Math.cos(c)*14*l,d=a[1]+(o[1]-a[1])*s+Math.sin(c)*14*l,f=new un,p=[];fy(p,cy(u+Math.cos(c)*4*l,t(u,d),d+Math.sin(c)*4*l,-c));let m=new q(Bm(p),new Do({vertexColors:!0}));m.castShadow=!0,f.add(m);let h=2+Math.floor(r()*2);for(let e=0;e<h;e++){let n=new j_;n.setClub(.95,!1);let i=(e-(h-1)/2)*2.6,a=u+Math.sin(c)*i,o=d-Math.cos(c)*i;n.place(a,t(a,o),o,c+(r()-.5)*1.2,!1),n.group.position.set(a,t(a,o),o),n.setPose(e===0?-.15:.95),f.add(n.group)}this.flights.push({hole:i.n,group:f}),this.group.add(f)}let n=new fr;n.setAttribute(`position`,new K([0,0,.25,-.5,.05,-.15,0,0,-.05,0,0,.25,0,0,-.05,.5,.05,-.15],3)),n.computeVertexNormals();let i=new Do({color:2763306,side:2});for(let[e,a]of[[800,900],[500,1500]])for(let o=0;o<9;o++){let o=new q(n,i);o.scale.setScalar(1.6),this.birds.push({mesh:o,cx:e+(r()-.5)*40,cz:a+(r()-.5)*40,r:60+r()*40,y:t(e,a)+35+r()*15,ph:r()*6.28,sp:.12+r()*.05}),this.group.add(o)}}if(i.length){let e=new q(Bm(i),new Do({vertexColors:!0}));e.castShadow=!0,e.receiveShadow=!0,this.group.add(e)}}lodItems(){return this.flights.map(e=>({obj:e.group,x:e.group.children[1]?.position.x??0,z:e.group.children[1]?.position.z??0}))}setHole(e){for(let t of this.flights)t.group.visible=t.hole!==e;this.hole=e}update(e){this.t+=e;for(let e of this.birds){let t=e.ph+this.t*e.sp,n=e.cx+Math.cos(t)*e.r,r=e.cz+Math.sin(t)*e.r;e.mesh.position.set(n,e.y+Math.sin(this.t*.7+e.ph)*2,r),e.mesh.rotation.set(0,-t,0),e.mesh.scale.set(1.6*(.7+.3*Math.abs(Math.sin(this.t*9+e.ph))),1.6,1.6)}}},my={100:14169386,150:16053488,200:2776023};function hy(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}var gy=e=>{let t=0,n=0;for(let r of e)t+=r[0],n+=r[1];return[t/e.length,n/e.length]};function _y(e){let t=[];for(let n of e.holes){if(n.par<4)continue;let r=e.greens[n.green],i=n.tees.gelb??n.tees.weiss,a=n.fairway;if(!r||!i)continue;let[o,s]=gy(r),c=a!==void 0&&a>=0?e.fairways[a]:void 0,l=Math.hypot(i[0]-o,i[1]-s);for(let e of[100,150,200]){if(e>l-40)continue;let r=(c?yy(c,o,s,i,e):null)??vy(o,s,i,e);t.push({hole:n.n,d:e,x:r[0],z:r[1]})}}return t}function vy(e,t,n,r){let i=(n[0]-e)/Math.hypot(n[0]-e,n[1]-t),a=(n[1]-t)/Math.hypot(n[0]-e,n[1]-t),o=18/r,s=Math.cos(o),c=Math.sin(o);return[e+(i*s+a*c)*r,t+(a*s-i*c)*r]}function yy(e,t,n,r,i){let a=[];for(let r=0;r<720;r++){let o=r/720*Math.PI*2;a.push(hy(e,t+Math.cos(o)*i,n+Math.sin(o)*i))}if(!a.some(Boolean)||a.every(Boolean))return null;let o=a.findIndex((e,t)=>!e&&a[(t+1)%720]),s=[];for(let e=1;e<=720;e++){let t=(o+e)%720;a[t]&&!a[(t-1+720)%720]&&s.push([t,t]),a[t]&&(s[s.length-1][1]=t)}let c=e=>e/720*Math.PI*2,l=(e,r=i)=>[t+Math.cos(e)*r,n+Math.sin(e)*r],u=e=>{let t=(e[1]-e[0]+720)%720;return c(e[0]+t/2)},d=null,f=1/0;for(let e of s){let[t,n]=l(u(e)),i=Math.hypot(t-r[0],n-r[1]);i<f&&(f=i,d=e)}if(!d)return null;let[p,m]=l(u(d)),h=t-p,g=n-m,_=[c(d[0])-.5/720*Math.PI*2,c(d[1])+.5/720*Math.PI*2],v=_[0];for(let e of _){let[t,n]=l(e);h*(n-m)-g*(t-p)>0&&(v=e)}let y=v===_[0]?-1.5/i:1.5/i;return l(v+y)}var by=new H(0,1,0),xy={weiss:16053488,gelb:15909400,blau:2776023,rot:14169386,orange:15764004};function Sy(e,t,n){let r=(e.index?e.toNonIndexed():e).applyMatrix4(n);r.deleteAttribute(`uv`);let i=new G(t),a=new Float32Array(r.attributes.position.count*3);for(let e=0;e<a.length;e+=3)a[e]=i.r,a[e+1]=i.g,a[e+2]=i.b;return r.setAttribute(`color`,new K(a,3)),r}var Cy=(e,t,n,r=0)=>new W().compose(new H(e,t,n),new pt().setFromAxisAngle(by,r),new H(1,1,1)),wy=(e,t,n,r)=>e.clone().multiply(new W().makeTranslation(t,n,r));function Ty(e){let t=document.createElement(`canvas`);t.width=256,t.height=96;let n=t.getContext(`2d`);n.fillStyle=`#f5f5f0`,n.fillRect(0,0,256,96),n.fillStyle=`#1f5a36`,n.fillRect(10,10,236,76),n.fillStyle=`#ffffff`,n.font=`bold 54px system-ui, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(`Tee ${e}`,128,50);let r=new Li(t);return r.colorSpace=ze,r}function Ey(e,t){let n=new un,r=[],i=[];for(let a of e.holes){let e=a.pins[0],o=a.tees.gelb??a.tees.weiss;if(!e||!o)continue;let s=new Map;for(let[n,i]of Object.entries(a.tees)){if(!i||n===`orange`)continue;let a=`${i[0]},${i[1]}`,o=s.get(a)??0;s.set(a,o+1);let c=Math.atan2(e[0]-i[0],-(e[1]-i[1])),l=Math.sin(c),u=-Math.cos(c),d=Math.cos(c),f=Math.sin(c),p=i[0]-l*o*3,m=i[1]-u*o*3;for(let e of[-2,2]){let i=p+d*e,a=m+f*e;r.push(Sy(new mo(.1,10,8),xy[n]??16777215,Cy(i,t(i,a)+.08,a)))}}let c=Math.atan2(e[0]-o[0],-(e[1]-o[1])),l=Math.sin(c),u=-Math.cos(c),d=Math.cos(c),f=Math.sin(c),p=o[0]-d*8-l*6,m=o[1]-f*8-u*6,h=Cy(p,t(p,m),m,-c);i.push(Array.from({length:12},(e,t)=>[p+Math.cos(t/12*Math.PI*2)*2.6,m+Math.sin(t/12*Math.PI*2)*2.6])),r.push(Sy(new Wi(2.3,2.3,.06,28),12170669,wy(h,0,.03,0)));let g=new qi(.75,0);g.scale(.9,1.25,.75),r.push(Sy(g,5591887,wy(h,-.3,.75,.2))),r.push(Sy(new Vi(.07,1.9,.07),15921904,wy(h,-1.1,.95,0))),r.push(Sy(new Vi(.5,.05,.05),15921904,wy(h,-.85,1.82,0))),r.push(Sy(new Vi(.06,.8,.6),15658730,wy(h,.5,.75,.1))),r.push(Sy(new Vi(.05,.4,.05),5592405,wy(h,.5,.2,.1))),r.push(Sy(new Wi(.04,.04,1,6),2829099,wy(h,-1.6,.5,.9))),r.push(Sy(new Vi(.2,.3,.14),2039583,wy(h,-1.6,1.05,.9))),r.push(Sy(new Wi(.22,.2,.6,12),1989178,wy(h,1.3,.3,.9))),r.push(Sy(new Vi(1.6,.06,.4),9067062,wy(h,.2,.45,-1.6))),r.push(Sy(new Vi(1.6,.35,.05),9067062,wy(h,.2,.72,-1.8)));for(let e of[-.7,.7])r.push(Sy(new Vi(.06,.45,.4),3815994,wy(h,.2+e,.22,-1.6)));r.push(Sy(new Wi(.05,.06,2.2,6),7031342,wy(h,1.9,1.1,-.3))),r.push(Sy(new Gi(.75,1.6,7).rotateX(Math.PI),7248442,wy(h,1.9,2.7,-.3))),r.push(Sy(new mo(.7,8,6),8037700,wy(h,1.9,2.5,-.3))),r.push(Sy(new Wi(.035,.035,1.6,5),13218954,wy(h,2.05,.8,-.3)));let _=new q(new lo(.6,.23),new Do({map:Ty(a.n),side:2}));_.applyMatrix4(wy(h,-.75,1.68,0).multiply(new W().makeRotationY(Math.PI/2))),_.castShadow=!0,n.add(_)}for(let n of _y(e)){let e=t(n.x,n.z);r.push(Sy(new Wi(.055,.06,.9,8),my[n.d],Cy(n.x,e+.45,n.z))),r.push(Sy(new Wi(.065,.065,.06,8),2236962,Cy(n.x,e+.92,n.z)))}let a=new q(Bm(r),new Do({vertexColors:!0}));return a.castShadow=!0,a.receiveShadow=!0,n.add(a),n.userData.pads=i,n}function Dy(){let e=[],t=[],n=ed(31),r=new G(4022054),i=new G(9086538);for(let a=0;a<5;a++){let a=n()*Math.PI,o=(n()-.5)*.35,s=(n()-.5)*.35,c=.6+n()*.4,l=.035+n()*.02,u=(n()-.5)*.4,d=Math.cos(a),f=Math.sin(a);for(let n=0;n<3;n++){let a=n/3,p=(n+1)/3,m=e=>{let t=u*e*e,n=l*(1-e);return[o+-f*t,c*e,s+d*t,n]},[h,g,_,v]=m(a),[y,b,x,S]=m(p),C=[[h-d*v,g,_-f*v],[h+d*v,g,_+f*v],[y+d*S,b,x+f*S],[y-d*S,b,x-f*S]];for(let n of[0,1,2,0,2,3]){let a=C[n];e.push(a[0],a[1],a[2]);let o=r.clone().lerp(i,a[1]/c);t.push(o.r,o.g,o.b)}}}let a=new fr;a.setAttribute(`position`,new K(e,3)),a.setAttribute(`color`,new K(t,3));let o=new Float32Array(e.length);for(let e=1;e<o.length;e+=3)o[e]=1;return a.setAttribute(`normal`,new K(o,3)),a}function Oy(e){switch(e){case Z.Rough:return 1;case Z.Forest:return .9;case Z.OutOfBounds:return 1;case Z.SemiRough:return .45;default:return 0}}function ky(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let o=e[i][0],s=e[i][1],c=e[a][0],l=e[a][1];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}var Ay=4,jy=22,My=.2,Ny=class{max;radius;mesh=new un;parts=[];filled=[];density=1;geo;mat;uTime={value:0};uWind={value:new H(1,0,0)};cx=1/0;cz=1/0;terrain=null;exclude=[];constructor(e,t){this.max=e,this.radius=t;let n=new Do({vertexColors:!0,side:2});n.onBeforeCompile=e=>{e.uniforms.uTime=this.uTime,e.uniforms.uWind=this.uWind,e.vertexShader=e.vertexShader.replace(`void main() {`,`uniform float uTime;
uniform vec3 uWind;
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  {
    // Wiegen: oben stärker, Phase je Büschel aus seiner Weltposition, Richtung = Wind (Stärke in uWind.y)
    vec2 ip = vec2(instanceMatrix[3][0], instanceMatrix[3][2]);
    float ph = uTime * (1.4 + uWind.y * 1.6) + ip.x * 0.31 + ip.y * 0.23;
    float sway = (sin(ph) * 0.5 + 0.5 * sin(ph * 2.3 + 1.7)) * (0.05 + uWind.y * 0.18) + uWind.y * 0.12;
    float k = transformed.y * transformed.y;
    transformed.x += uWind.x * sway * k;
    transformed.z += uWind.z * sway * k;
  }`)},this.mat=n,this.geo=Dy()}get capacity(){return this.max}dispose(){this.clear(),this.geo.dispose(),this.mat.dispose()}clear(){for(let e of this.parts)this.mesh.remove(e),e.dispose();this.parts=[],this.filled=[]}setCamera(e,t,n){if(!this.terrain||!Number.isFinite(this.cx))return;let r=Math.hypot(e-this.cx,t-this.terrain.height(this.cx,this.cz),n-this.cz),i=Math.min(1,Math.max(My,jy/Math.max(1,r)));Math.abs(i-this.density)<.02||(this.density=i,this.parts.forEach((e,t)=>e.count=Math.round(this.filled[t]*i)))}setTerrain(e){this.terrain=e,this.cx=1/0,this.clear()}setExclude(e){this.exclude=e,this.cx=1/0}reset(){this.cx=1/0}update(e,t,n,r,i,a=!0){this.uTime.value+=n,this.uWind.value.set(Math.sin(r),Math.min(1,i),-Math.cos(r));let o=this.terrain;if(!o||!a||Math.hypot(e-this.cx,t-this.cz)<this.radius*.35)return;this.cx=e,this.cz=t;let s=ed(Math.floor(e)*73856093^Math.floor(t)*19349663),c=new W,l=new pt,u=new H(0,1,0),d=new H,f=new H,p=this.radius/Ay,m=new Map,h=0;for(let n=0;n<this.max*3&&h<this.max;n++){let n=this.radius*s()**.7,r=s()*Math.PI*2,i=e+Math.cos(r)*n,a=t+Math.sin(r)*n;if(o.inside&&!o.inside(i,a)||this.exclude.length&&this.exclude.some(e=>ky(e,i,a)))continue;let g=Oy(o.surface(i,a));if(g<=0)continue;let _=n/this.radius,v=_<.7?1:1-((_-.7)/.3)**1.5,y=(.16+s()*.14)*g*v;if(y<.03)continue;l.setFromAxisAngle(u,s()*Math.PI*2),d.set(i,o.height(i,a)-.02,a),f.set(.5+s()*.4,y,.5+s()*.4),c.compose(d,l,f);let b=(Math.floor((i-e)/p)+64)*256+(Math.floor((a-t)/p)+64),x=m.get(b);x||m.set(b,x=[]);for(let e of c.elements)x.push(e);h++}this.clear();for(let e of m.values()){let t=e.length/16,n=new gi(this.geo,this.mat,t);n.instanceMatrix.array.set(e),n.instanceMatrix.needsUpdate=!0,n.receiveShadow=!0,n.computeBoundingSphere(),n.boundingSphere&&(n.boundingSphere.radius+=1),n.count=Math.round(t*this.density),this.parts.push(n),this.filled.push(t),this.mesh.add(n)}}},Py=8381439,Fy=48,Iy=class{group=new un;ring;pole;line;linePos=new Float32Array(144);constructor(){let e=new qr({color:Py,transparent:!0,opacity:.9,depthWrite:!1,side:2,fog:!1});this.ring=new q(new uo(.75,1,40).rotateX(-Math.PI/2),e),this.ring.renderOrder=4,this.pole=new q(new Wi(.035,.035,2.4,6).translate(0,1.2,0),e),this.pole.renderOrder=4;let t=new fr;t.setAttribute(`position`,new K(this.linePos,3)),this.line=new ji(t,new Ao({color:Py,dashSize:1.2,gapSize:.8,transparent:!0,opacity:.75,depthWrite:!1,fog:!1})),this.line.renderOrder=4,this.line.frustumCulled=!1,this.group.add(this.ring,this.pole,this.line),this.group.visible=!1}hide(){this.group.visible=!1}show(e,t,n,r,i,a,o){this.group.visible=!0;let s=Math.hypot(o.position.x-e,o.position.y-t,o.position.z-n),c=Math.max(.6,s/45);this.ring.position.set(e,t+.06,n),this.ring.scale.setScalar(c),this.pole.position.set(e,t,n),this.pole.scale.set(c,c,c);for(let t=0;t<Fy;t++){let o=t/47,s=r+(e-r)*o,c=i+(n-i)*o;this.linePos[t*3]=s,this.linePos[t*3+1]=a.height(s,c)+.15,this.linePos[t*3+2]=c}let l=this.line.geometry.getAttribute(`position`);l.needsUpdate=!0,this.line.geometry.computeBoundingSphere(),this.line.computeLineDistances()}},Ly={box:34,height:20,speed:9,streak:.7},Ry=class{mesh;uTime={value:0};uCam={value:new H};uWind={value:new H};constructor(e){let t=ed(99),n=new Float32Array(e*6);for(let r=0;r<e;r++){let e=t()*Ly.box,i=t()*Ly.height,a=t()*Ly.box;n.set([e,i,a,e,i,a],r*6)}let r=new fr;r.setAttribute(`position`,new K(n,3));let i=new Float32Array(e*4);for(let n=0;n<e;n++){let e=t();i.set([e,1,e,0],n*4)}r.setAttribute(`aDrop`,new K(i,2));let a=new Ci({color:13950438,transparent:!0,opacity:.5,depthWrite:!1,fog:!0});a.onBeforeCompile=e=>{e.uniforms.uTime=this.uTime,e.uniforms.uCam=this.uCam,e.uniforms.uWind=this.uWind,e.vertexShader=e.vertexShader.replace(`void main() {`,`uniform float uTime;
uniform vec3 uCam;
uniform vec3 uWind;
attribute vec2 aDrop;
void main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  {
    float B = ${Ly.box.toFixed(1)};
    float H = ${Ly.height.toFixed(1)};
    float sp = ${Ly.speed.toFixed(1)} * (0.85 + aDrop.x * 0.3);
    // fallen (mit Wind schräg), im Kasten um die Kamera einrasten
    vec3 drift = vec3(uWind.x, -sp, uWind.z) * uTime;
    vec3 p = position + drift;
    p.y = mod(p.y, H);
    p.x = mod(p.x - uCam.x, B);
    p.z = mod(p.z - uCam.z, B);
    p += vec3(uCam.x - B * 0.5, uCam.y - H * 0.55, uCam.z - B * 0.5);
    // Strich entlang der Fallrichtung: Oberende liegt ein Stück zurück
    vec3 dir = normalize(vec3(uWind.x, -sp, uWind.z));
    p -= dir * aDrop.y * ${Ly.streak.toFixed(2)};
    transformed = p;
  }`)},a.customProgramCacheKey=()=>`rain`,this.mesh=new Fi(r,a),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1}update(e,t,n,r,i){this.mesh.visible=i,i&&(this.uTime.value+=e,this.uCam.value.copy(t),this.uWind.value.set(n*.6,0,r*.6))}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}};function zy(e,t,n,r=2500){let i=r=>e.y+t.y*r-n(e.x+t.x*r,e.z+t.z*r);if(i(0)<=0)return{x:e.x,y:n(e.x,e.z),z:e.z};let a=0,o=0;for(;o<r;)if(a=o,o+=Math.max(.5,o*.02),i(o)<=0){let r=a,s=o;for(let e=0;e<24&&s-r>.01;e++){let e=(r+s)/2;i(e)>0?r=e:s=e}let c=e.x+t.x*s,l=e.z+t.z*s;return{x:c,y:n(c,l),z:l}}return null}var By=.35,Vy=1.4,Hy=3.5,Uy=1.6,Wy=[0,10,20,30],Gy=45,Ky=256,qy=750,Jy=.24,Yy=.32,Xy={delay:.9,down:.6},Zy={back:.5,wait:.35,swing:1.3,step:.55},Qy=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function $y(e){let{back:t,wait:n,swing:r,step:i}=Zy;if(e<0||e>=n+r+i)return{active:!1,pose:0,back:0};if(e<n)return{active:!0,pose:0,back:t};if(e<n+r){let i=(e-n)/r;return{active:!0,pose:i<.4?-.5*Qy(i/.4):i<.75?-.5+1.05*Qy((i-.4)/.35):.55*(1-Qy((i-.75)/.25)),back:t}}return{active:!0,pose:0,back:t*(1-Qy((e-n-r)/i))}}var eb=5,tb=[[0,0,`kein Spin`],[1,0,`Backspin`],[-1,0,`Topspin`],[0,-1,`Draw`],[0,1,`Fade`]],nb=class{renderer;scene=new yn;camera=new Cd;input;hud;touch;sky;sun;tmpV=new H;grass=null;leaves=null;quality;fps=60;puttRead=null;practiceKey=``;practiceStart=-99;holeOutAt=-1;marks=new zh;splash=new Fh;sand=new Fh(14206362,!1);rain=null;clubDist=Nm();holeShots=[];reviewOpen=!1;rangeOn=!1;rangePt=null;rangeBall=``;rangeKey=``;rangeView=new Iy;raycaster=new zs;autoQ=new Jd(Wd(),Bd(),zd.length-1);course;terrainMesh=null;ballView=new rh;flags=[];distFlags=[];aimMarker=new ah;courseGroup=[];phase=`aim`;ball=nd();heading=0;clubIdx=0;wind=Kf;windKmh=0;windHeading=0;windStep=0;topView=!1;shot=null;camHook=null;landCam=!1;landCamOn=!1;landCamActive(){return this.landCam&&(this.phase===`flight`||this.phase===`rest`)&&!!this.shot&&!this.shot.club.putter}landCamera(e,t,n){let r=this.shot,i=this.course.terrain,a=r.res.landing,o=r.launch.pos,s=a.x-o.x,c=a.z-o.z,l=Math.hypot(s,c)||1;s/=l,c/=l;let u=a.x+s*22-c*9,d=a.z+c*22+s*9,f=i.inside(u,d)?i.height(u,d):a.y,p=this.camera.cam;p.position.set(u,Math.max(f+7,a.y+5),d),p.lookAt(e,t+.5,n),this.landCamOn=!0}hemi;life=null;lod=[];golfer=new j_;golferClub=``;grassExclude=[];restT=0;preview=null;assistView=new U_;greenRead=null;lastShot=null;replaying=!1;replaySaved=null;beforeShot=null;gimmied=!1;real=null;round=null;realGroup=[];holeDone=!1;holePutts=0;holeFairway=null;holeGir=!1;introT=0;nearTrees=null;onRoundEnd=null;time=0;shotType=`full`;spinBack=0;spinSide=0;puttLength=10;explodeLength=15;reach=null;putt=null;plugged=!1;treeObs=[];powerObs=null;strokes=0;penalties=0;lastStart=null;dropCancel=null;ntp=null;pendingSpot=null;meter=null;meterP=null;meterView;minimap;contours=!1;hitLabel=``;constructor(e,t,n){this.quality=Kd(X.quality),this.renderer=new $u({canvas:e,antialias:this.quality.antialias,powerPreference:`high-performance`}),this.renderer.outputColorSpace=ze,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.14,this.renderer.shadowMap.type=2,this.input=new Ld(e),this.hud=new av(t,this.input),this.touch=new sv(n,this.input),this.meterView=new vv(t),this.minimap=new bv(t),this.minimap.onPick=(e,t)=>{this.reviewOpen?this.nextShot():this.phase===`aim`&&(this.heading=od(e-this.ball.x,t-this.ball.z),this.preview=null,Zd.tick())},this.scene.fog=new vn(14083570,500,3400),this.sky=new Fv(this.scene),this.hemi=new as(12901631,5664826,.95),this.scene.add(this.hemi),this.scene.add(new xs(16774376,.18)),this.sun=new bs(16769720,2.9),this.sun.castShadow=!0;let r=this.sun.shadow.camera;r.left=-70,r.right=70,r.top=70,r.bottom=-70,r.near=1,r.far=900,this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.04,this.scene.add(this.sun,this.sun.target),this.scene.add(this.ballView.group,this.aimMarker.mesh,this.assistView.group,this.golfer.group,this.rangeView.group,this.splash.group,this.sand.group,...this.marks.meshes),this.hud.onOpenPicker=()=>{this.phase===`aim`&&this.hud.openPicker(this.clubs.map(e=>({...e,...this.shownCarry(e)})),this.clubIdx)},this.hud.onPickClub=e=>this.selectClub(e),this.hud.onSpin=(e,t)=>{this.phase!==`aim`||this.club.putter||(this.spinBack=e,this.spinSide=t,this.preview=null)},this.hud.onShotType=()=>this.cycleShotType(),this.hud.onMute=()=>this.toggleMute(),this.hud.onInfoTap=()=>this.toggleScorecard(),this.hud.onReviewNext=()=>{this.reviewOpen&&this.nextShot()},this.applySettings(),this.resize()}loadTestGround(){this.loadCourse(`test`)}loadCourse(e){this.clearRealView(),this.real=null,this.round=null,this.ntp=null,this.course=e===`range`?_f():e===`putt`?Sf():hf(),this.putt=e===`putt`?{spot:null,advance:!0,station:0,rnd:ed(Date.now()%1e5),stations:0,putts:0,holed:0,one:0}:null,this.grass?.setTerrain(this.course.terrain),this.leaves?.setTerrain(this.course.terrain),this.buildCourseView(),this.resetToTee()}clearRealView(){this.life=null,this.lod=[];for(let e of this.realGroup)this.scene.remove(e),e.traverse?.(e=>{e instanceof q&&e.geometry.dispose()});this.realGroup.length=0}startRound(e,t){this.real=e,this.round=t,this.clearRealView();let n=e.terrain,r=wp(n,this.renderer,{px:.7,stripeHeading:0,step:4,drop:.35,simple:!0,vector:$p(e.data),painted:!0});this.addReal(r);let i=gh(e.trees,n,5,this.quality.detail>=.9);this.addReal(i);for(let t of e.data.waters)this.addReal(Dh(t.pts,t.level)),this.addReal(Eh(t.pts,t.level,!0)),t.islandPts&&this.addReal(Eh(t.islandPts,t.level,!1));for(let t of e.data.creeks)this.addReal(Mh(t.pts,t.width,t.levels));this.quality.detail>=.5&&(this.addReal(kh([...e.data.creeks.map(e=>({pts:e.pts,off:e.width/2+.2,chance:.4}))],n)),this.addReal(Ah(e.data.waters.map(e=>({pts:e.pts,island:e.islandPts??null,dens:e.islandPts?.9:.35,patches:e.islandPts?.6:.1})),n)));let a=n.width/2,o=n.depth/2,s=0,c=0;for(let e=0;e<=n.nx;e+=20)s+=n.at(e,0)+n.at(e,n.nz),c+=2;this.sky.outerY=s/c-1;let l=this.sky.outerY;this.addReal(Lv(n,l,this.sky.groundColor)),this.sky.groundAt=(e,t)=>Iv(n,l,e,t);let u=(e,t)=>n.inside(e,t)?n.height(e,t):Iv(n,l,e,t);this.addReal(Uv(e.data.buildings??[],u)),(e.data.roads||e.data.parking)&&this.addReal(ey(e.data.roads??[],e.data.parking??[],u,(e,t)=>e>-450&&t>-450&&e<n.width+450&&t<n.depth+450));let d=Ey(e.data,u);this.addReal(d);let f=d.userData.pads;if(this.life=new py(e.data,u,this.quality.detail>=.5),this.addReal(this.life.group),this.lod=this.life.lodItems(),e.data.farm){let t=ay(e.data.farm,u);this.addReal(t);let n=e.data.farm.arena.reduce((t,n)=>[t[0]+(n[0]??0)/e.data.farm.arena.length,t[1]+(n[1]??0)/e.data.farm.arena.length],[0,0]);this.lod.push({obj:t,x:n[0],z:n[1]});let r=e.data.farm,i=Array.from({length:16},(e,t)=>[(r.pen.c[0]??0)+Math.cos(t/16*Math.PI*2)*r.pen.r,(r.pen.c[1]??0)+Math.sin(t/16*Math.PI*2)*r.pen.r]);this.grassExclude=[r.track,r.paddock.pts,r.yard,i]}else this.grassExclude=[];this.grassExclude=[...this.grassExclude,...f],this.grass?.setExclude(this.grassExclude),e.data.power?(this.addReal(Yv(e.data.power.lines,u)),this.powerObs=$h(e.data.power.lines,u)):this.powerObs=null,this.sky.setArea(a,o,Math.hypot(n.width,n.depth)/2,this.scene.fog,23,{x0:-420,z0:-420,w:n.width+840,d:n.depth+840}),this.applyAtmosphere(),this.startHole()}addReal(e){this.scene.add(e),this.realGroup.push(e)}get holeInfo(){return!this.real||!this.round?null:this.real.data.holes[this.round.holes[this.round.cur]]??null}startHole(){let e=this.real,t=this.round,n=t.holes[t.cur],r=e.data.holes[n];this.life?.setHole(r.n),this.holeShots=[],this.marks.clear(),this.course=rm(e,n,t.tee,t.pins[n]??0),this.grass?.setTerrain(this.course.terrain),this.leaves?.setTerrain(this.course.terrain);let i=nm(e.data,r.green),a=[...Object.values(r.tees),i],o=Math.min(...a.map(e=>e[0]))-140,s=Math.min(...a.map(e=>e[1]))-140,c=Math.max(...a.map(e=>e[0]))+140,l=Math.max(...a.map(e=>e[1]))+140;this.buildCourseView({x0:o,z0:s,w:c-o,d:l-s});let u=Tf(t.seed+n*31);this.windKmh=u.kmh,this.windHeading=u.heading,this.wind=u.kmh>0?qf(u.kmh,u.heading,u.gust,u.phase):Kf,this.nearTrees=null,this.holeDone=!1,this.resetToTee(),this.holePutts=0,this.holeFairway=r.par>3?!1:null,this.holeGir=!1,t.live&&(this.placeAt({x:t.live.x,z:t.live.z,plugged:t.live.plugged}),this.strokes=t.live.strokes,this.penalties=t.live.penalties,this.holePutts=t.live.putts,this.holeFairway=t.live.fairway,this.holeGir=t.live.gir),!t.live&&X.flyover&&(this.phase=`intro`,this.introT=0);let d=r.len[[4,3,2,1][[`weiss`,`gelb`,`blau`,`rot`].indexOf(t.tee)]??3];this.hud.banner(`Loch ${r.n} · Par ${r.par} · ${d} m`,r.name,r.desc,t.live?2.5:5.5),this.saveLive()}saveLive(){let e=this.round;e&&(e.live=this.holeDone?null:{x:this.ball.x,z:this.ball.z,strokes:this.strokes,penalties:this.penalties,putts:this.holePutts,plugged:this.plugged,fairway:this.holeFairway,gir:this.holeGir},xm(e))}completeHole(e=!1){let t=this.round,n=this.holeInfo;t.scores[t.cur]={strokes:this.strokes,putts:this.holePutts,penalties:this.penalties,fairway:this.holeFairway,gir:this.holeGir,...e?{pickedUp:!0}:{}},this.holeDone=!0;let r=this.holeFormatText(e),i=`${r?`${r} · `:``}gesamt ${gm(t,this.real.data.holes)}`;e?(Zd.tick(),this.hud.toast(`<b>Ball aufgenommen</b> · Höchstwert ${this.strokes} (${lm(this.strokes,n.par)}) · ${i}`,3.6)):(Zd.fanfare(),this.hud.toast(`<b>${lm(this.strokes,n.par)}</b> · ${this.strokes} Schläge · ${i}`,3.6)),this.restT=3.4,this.saveLive(),X.holeReview&&this.openReview(e)}openReview(e){let t=this.holeInfo;this.reviewOpen=!0,document.body.classList.add(`reviewing`),this.restT=14,this.minimap.shots=this.holeShots,this.minimap.big||this.minimap.toggle();let n=e=>`${Math.round(e)} m`,r=this.holeShots.map((e,t)=>`<tr><td class="n${e.putt?` p`:``}">${t+1}</td><td>${e.club}</td><td>${e.putt?n(e.total):`${n(e.carry)} <small>(${n(e.total)})</small>`}</td><td>${e.note}</td></tr>`).join(``),i=this.strokes-this.penalties-this.holeShots.length-+!!this.gimmied,a=[this.penalties?`${this.penalties} Strafschl.`:``,e?`Ball aufgenommen`:``,this.gimmied?`letzter Putt geschenkt`:``,!e&&i>0?`${i} ${i===1?`Schlag`:`Schläge`} vor dem Fortsetzen (nicht auf der Karte)`:``].filter(Boolean).join(` · `);this.hud.showReview(`<h3>Loch ${t.n} · Par ${t.par} · <b>${lm(this.strokes,t.par)}</b> (${this.strokes})${this.round?.format&&this.round.format!==`stroke`?` · ${this.holeFormatText(e)}`:``}</h3>
       <table>${r||`<tr><td>–</td></tr>`}</table>
       ${a?`<p class="rv-extra">${a}</p>`:``}
       <button class="rv-next">Weiter zum nächsten Loch ▶</button>`)}closeReview(){this.reviewOpen&&(this.reviewOpen=!1,document.body.classList.remove(`reviewing`),this.minimap.shots=null,this.minimap.close(),this.hud.showReview(null))}pickupMax(){if(this.course.mode!==`hole`||!this.round||!this.holeInfo)return null;let e=cm(this.holeInfo.par,X.maxScore);return e!==null&&this.round.format===`stableford`?this.holeInfo.par+this.holeRecv()+2:e}holeRecv(){return this.round&&this.real?dm(this.round,this.real.data.holes)[this.round.cur]??0:0}holeFormatText(e){let t=this.round,n=this.holeInfo,r=this.holeRecv();if(t.format===`stableford`){let t=fm(this.strokes,n.par,r,e);return`${t} ${t===1?`Punkt`:`Punkte`}`}if(t.format===`match`){let t=pm(this.strokes,n.par,r,e);return t>0?`Loch gewonnen`:t<0?`Loch verloren`:`Loch geteilt`}return``}checkPickup(){let e=this.pickupMax();return e===null||this.holeDone||this.strokes<e?!1:(this.pickUp(),!0)}pickUp(){let e=this.pickupMax();e===null||this.holeDone||(this.strokes=e,this.shot=null,this.meter=null,this.phase=`rest`,this.completeHole(!0))}get canPickUp(){return this.pickupMax()!==null&&!this.holeDone&&(this.phase===`aim`||this.phase===`rest`)}advanceHole(){this.closeReview();let e=this.round;e.cur++,e.live=null,e.cur>=e.holes.length?(e.cur=e.holes.length-1,this.phase=`rest`,this.restT=1e9,this.onRoundEnd?.()):(xm(e),this.startHole())}buildCourseView(e){this.marks.clear(),this.minimap.setView(this.course.terrain,{cx:0,cz:0,heading:0,span:1});for(let e of this.courseGroup)this.scene.remove(e);this.courseGroup.length=0;for(let e of this.flags)this.scene.remove(e.group);this.flags.length=0;for(let e of this.distFlags)this.scene.remove(e.group);this.distFlags.length=0,this.terrainMesh&&(this.scene.remove(this.terrainMesh),this.terrainMesh.geometry.dispose());let t=this.course,n=t.terrain;this.terrainMesh=wp(n,this.renderer,{px:e?Math.min(4,this.quality.groundPx):this.quality.groundPx,stripeHeading:t.teeHeading,region:e,surfaceAt:t.surfaceAt,vector:t.mode===`hole`&&this.real?$p(this.real.data):void 0}),this.scene.add(this.terrainMesh);for(let e of t.pins){let r=new ih(t.pinColors?.[this.flags.length]??15218990);r.place(e.x,n.height(e.x,e.z),e.z),this.flags.push(r),this.scene.add(r.group)}if(t.mode!==`hole`){let e=gh(t.trees,n,3);this.scene.add(e),this.courseGroup.push(e)}if(this.treeObs=lg(t.trees,n),t.waterLevel!==void 0){let e=vh(n.x0,n.z0,n.width,n.depth,t.waterLevel);this.scene.add(e),this.courseGroup.push(e)}if(t.stakes){let e=bh(t.stakes,n);this.scene.add(e),this.courseGroup.push(e)}for(let e of t.bridges??[]){let t=ad(e.heading),r=n.height(e.x+t.x*e.len*.5,e.z+t.z*e.len*.5),i=n.height(e.x-t.x*e.len*.5,e.z-t.z*e.len*.5),a=n.baseHeight,o=xh(e,a?cp(e,a):Math.max(r,i,n.height(e.x,e.z))+.04);this.scene.add(o),this.courseGroup.push(o)}let r=ad(t.teeHeading),i=t.markerSide??34;for(let e of t.markers){if(t.mode===`range`){let i=t.tee.x+r.x*e+-r.z*-32,a=t.tee.z+r.z*e+r.x*-32,o=new ih(16777215,!1);o.place(i,n.height(i,a),a),this.distFlags.push(o),this.scene.add(o.group)}for(let a of[-1,1]){let o=t.tee.x+r.x*e+-r.z*a*i,s=t.tee.z+r.z*e+r.x*a*i,c=_h(String(e),`#ffffff`,`rgba(30,60,30,0.8)`,2.4);c.position.set(o,n.height(o,s)+2,s),this.scene.add(c),this.courseGroup.push(c)}}if(t.mode===`hole`)return;let a=n.x0+n.width/2,o=n.z0+n.depth/2;this.sky.outerY=-.6;let s=Lv(n,-.6,this.sky.groundColor);this.scene.add(s),this.courseGroup.push(s),this.sky.groundAt=(e,t)=>Iv(n,-.6,e,t),this.sky.setArea(a,o,Math.hypot(n.width,n.depth)/2,this.scene.fog,11,{x0:n.x0-420,z0:n.z0-420,w:n.width+840,d:n.depth+840}),this.applyAtmosphere()}resetToTee(){let e=this.course,t=this.putt?this.puttSpot():e.tee;this.placeBall(t.x,t.z),this.phase=`aim`,this.shot=null,this.meter=null,this.plugged=!1,this.strokes=0,this.penalties=0,this.lastStart=null,this.pendingSpot=null,this.beforeShot=null,this.gimmied=!1,this.replaying=!1,this.hud.closeChoice(),this.ballView.clearTrace(),this.ballView.showLanding(0,0,0,!1),this.aimAtPin(),this.clubIdx=this.suggestClub(),this.prepareClub(!0),this.camera.resetPan(),this.camera.aim(this.ball.x,this.ball.y,this.ball.z,this.heading),this.camera.snap()}puttSpot(){let e=this.putt;return(e.advance||!e.spot)&&(e.station++,e.spot=wf(this.course,e.rnd,Cf[(e.station-1)%Cf.length],e.spot?.cup??-1),e.advance=!1,this.flags.forEach((t,n)=>t.setFlagShown(n===e.spot.cup))),e.spot}puttStationResult(e){let t=this.putt;if(!e&&this.strokes<3)return;t.stations++,t.putts+=e?this.strokes:4,e&&t.holed++,e&&this.strokes===1&&t.one++,t.advance=!0;let n=this.fmtDist(t.spot.dist);this.hud.toast(e?`<b>${this.strokes===1?`Eingelocht!`:this.gimmied?`Geschenkt`:`Drin`}</b> aus ${n} · ${this.strokes} ${this.strokes===1?`Putt`:`Putts`}`:`<b>3 Putts</b> aus ${n} – weiter zur nächsten Station`,3),this.restT=Math.max(this.restT,2.6)}ntpSubtitle(){let e=this.ntp,t=Zg(e.shots);return`Nächster zur Fahne · ${this.rangeTargetName(e.target)} · Ball ${Math.min(5,e.shots.length+1)}/5${t?` · bester ${e_(t.best)} · Ø ${e_(t.avg)}`:``}`}puttSubtitle(){let e=this.putt,t=e.spot?`Station ${e.station} · ${this.fmtDist(e.spot.dist)} · Putt ${this.strokes+1}`:``;if(!e.stations)return t;let n=(e.putts/e.stations).toFixed(2).replace(`.`,`,`);return`${t} · 1-Putts ${e.one}/${e.stations} · Ø ${n}`}placeBall(e,t){this.ball.x=e,this.ball.z=t,this.ball.y=this.course.terrain.height(e,t)+Q}toggleScorecard(){!this.round||!this.real?this.hud.showScorecard(null):this.hud.showScorecard(this.hud.scorecardOpen?null:Am(this.real.data.holes,this.round,this.round.tee))}get wet(){return+(X.weather===`rain`)}get stimp(){return X.stimp-pg.stimp*this.wet}carryFactor=e=>X.ownDistances?Rm(this.clubDist,e.id)??1:1;shownCarry(e){let t=X.ownDistances?zm(this.clubDist,e):null;return t===null?{carry:e.carry,own:!1}:{carry:t,own:!0}}puttInfoText(){let e=this.puttRead?.r;if(!this.club.putter||X.assist===`pro`||!e||!e.holed||this.phase!==`aim`&&this.phase!==`swing`)return;let t=Math.abs(e.breakSide),n=t<.05?`gerade`:`Break ${t.toFixed(1).replace(`.`,`,`)} m ${e.breakSide<0?`links`:`rechts`} zielen`,r=Math.round(e.length/this.puttLength*100);return r>110?`${n} · Leiste zu kurz (Q)`:`${n} · Kraft ≈ ${r} %`}toggleRange(){this.rangeOn=!this.rangeOn,this.rangePt=null;let e=this.input.device===`kbm`?`Maus auf einen Punkt, Klick = dorthin zielen`:this.input.device===`touch`?`Punkt antippen`:`Bildmitte wird gemessen`;this.hud.toast(this.rangeOn?`Entfernungsmesser: an · ${e}`:`Entfernungsmesser: aus`,2)}screenToGround(e,t){let n=this.renderer.domElement.getBoundingClientRect();if(n.width<=0||n.height<=0)return null;let r=new V((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1);this.camera.cam.updateMatrixWorld(),this.raycaster.setFromCamera(r,this.camera.cam);let{origin:i,direction:a}=this.raycaster.ray,o=this.course.terrain;return zy({x:i.x,y:i.y,z:i.z},{x:a.x,y:a.y,z:a.z},(e,t)=>o.height(e,t))}updateRange(){let e=`${this.ball.x.toFixed(2)},${this.ball.z.toFixed(2)}`;if(e!==this.rangeBall&&(this.rangeBall=e,this.rangePt=null),!this.rangeOn||this.phase!==`aim`||this.fly){this.rangeView.hide(),this.hud.setRange(null),this.rangeKey=``;return}let t=this.input.device;if(t===`kbm`&&this.input.pointer)this.rangePt=this.screenToGround(this.input.pointer.x,this.input.pointer.y)??this.rangePt;else if(t===`gamepad`){let e=this.renderer.domElement.getBoundingClientRect();this.rangePt=this.screenToGround(e.left+e.width/2,e.top+e.height/2)}let n=this.rangePt;if(!n){this.rangeView.hide(),this.hud.setRange(`<b>Entfernungsmesser</b><br>${t===`touch`?`Punkt im Bild antippen`:`Maus auf einen Punkt im Bild`}`);return}this.rangeView.show(n.x,n.y,n.z,this.ball.x,this.ball.z,this.course.terrain,this.camera.cam);let r=`${Math.round(n.x*2)},${Math.round(n.z*2)}|${this.clubIdx}|${this.shotType}|${this.wind.x},${this.wind.z}|${e}`;if(r===this.rangeKey)return;this.rangeKey=r;let i=Math.hypot(n.x-this.ball.x,n.z-this.ball.z),a=n.y-this.ball.y,o=e=>e.toFixed(1).replace(`.`,`,`),s=[`<b>${Math.round(i)} m</b>`];Math.abs(a)>=.5&&s.push(`${a>0?`▲`:`▼`} ${o(Math.abs(a))} m`);let c=this.setup(),l=this.clubs.filter(e=>!e.putter),u=``;if(i>=8&&l.length){let e=l[P_(l,c,this.ballStart(l[0]),n,this.wind,void 0,this.carryFactor)]??l[l.length-1],t=N_({...c,club:e},this.ballStart(e),n,this.wind);Math.abs(t-i)>=1&&s.push(`spielt sich wie ${Math.round(t)} m`),u=` · <b>${e.name}</b>`}let d=this.pin(),f=Math.hypot(d.x-n.x,d.z-n.z),p=Yd[this.course.terrain.surface(n.x,n.z)];this.hud.setRange(`${s.join(` · `)}<br>${p} · zur Fahne ${Math.round(f)} m${u}`)}pin(){if(this.ntp&&this.course.mode===`range`)return this.course.pins[this.ntp.target];if(this.putt?.spot)return this.course.pins[this.putt.spot.cup];let e=this.course.pins[0],t=1/0,n=this.course.mode===`range`,r=ad(this.heading),i=this.club.putter?10:this.club.carry,a=this.ball.x+r.x*i,o=this.ball.z+r.z*i;for(let r of this.course.pins){let i=n?Math.hypot(r.x-a,r.z-o):Math.hypot(r.x-this.ball.x,r.z-this.ball.z);i<t&&(t=i,e=r)}return e}aimAtPin(){let e=this.pin();this.heading=od(e.x-this.ball.x,e.z-this.ball.z)}get clubs(){return Ef}selectClub(e){this.phase===`aim`&&(this.clubIdx=Math.max(0,Math.min(this.clubs.length-1,e)),this.prepareClub())}canExplode(){return!!this.club.flop&&this.course.terrain.surface(this.ball.x,this.ball.z)===Z.Bunker}prepareClub(e=!1){let t=this.club;if(this.shotType===`explode`&&!this.canExplode()&&(this.shotType=`full`),e&&!t.putter&&this.canExplode()&&this.distToPin()<Gy){this.shotType=`explode`;let e=this.distToPin();this.explodeLength=Ag.find(t=>t>=e*1.1)??Ag[Ag.length-1]}if(t.putter){let e=this.distToPin();this.puttLength=Og.find(t=>t>=e*1.15)??Og[Og.length-1],this.spinBack=this.spinSide=0}else(this.shotType===`flop`&&!t.flop||this.shotType===`chip`&&(t.id===`dr`||t.id===`3w`||t.id===`hy`))&&(this.shotType=`full`);this.preview=null}cycleShotType(){if(this.phase!==`aim`)return;let e=this.club;if(e.putter){let e=Og.indexOf(this.puttLength);this.puttLength=Og[(e+1)%Og.length]}else if(this.shotType===`explode`&&this.explodeLength<Ag[Ag.length-1]){let e=Ag.indexOf(this.explodeLength);this.explodeLength=Ag[e+1]??Ag[0],this.hud.toast(`Explosion ${this.explodeLength} m`,1.2)}else{let t=e.id===`dr`||e.id===`3w`||e.id===`hy`?[`full`,`pitch`,`punch`]:e.flop?[`full`,`pitch`,`chip`,`punch`,`flop`]:[`full`,`pitch`,`chip`,`punch`],n=this.canExplode()?[`explode`,...t]:t;this.shotType=n[(n.indexOf(this.shotType)+1)%n.length],this.shotType===`explode`&&(this.explodeLength=Ag[0]),this.hud.toast(this.shotType===`explode`?`Explosion ${this.explodeLength} m`:`Schlagart: ${kg[this.shotType].name}`,1.2)}this.preview=null}cycleSpin(){if(this.club.putter)return;let[e,t,n]=tb[(tb.findIndex(([e,t])=>e===this.spinBack&&t===this.spinSide)+1)%tb.length];this.spinBack=e,this.spinSide=t,this.hud.toast(`Spin: ${n}`,1.2),this.preview=null}lie(){let e=this.course.terrain,t=e.slope(this.ball.x,this.ball.z),n=ad(this.heading);return{surface:e.surface(this.ball.x,this.ball.z),up:t.gx*n.x+t.gz*n.z,side:t.gx*-n.z+t.gz*n.x,plugged:this.plugged}}reachText(e){let t=this.setup(),n=`${t.club.id}|${t.type}|${t.lie.surface}|${+!!t.lie.plugged}|${t.spinBack}|${t.spinSide}|${Math.round(t.lie.up*50)}`;this.reach?.key!==n&&(this.reach={key:n,t:Jg(t)});let r=Yg(this.reach.t,e);return t.type===`chip`?`≈ ${Math.round(r.total)} m mit Rollen`:`≈ ${Math.round(r.carry)} m Carry`}setup(){return{club:this.club,type:this.club.putter?`full`:this.shotType,lie:this.lie(),spinBack:this.spinBack,spinSide:this.spinSide,leftHanded:X.leftHanded,puttLength:this.puttLength,explodeLength:this.explodeLength,stimp:this.stimp}}ballStart(e){let t=this.course.terrain.surface(this.ball.x,this.ball.z)===Z.Tee&&!e.putter?e.teeHeight??.005:0;return{x:this.ball.x,y:this.ball.y+t,z:this.ball.z}}get club(){return this.clubs[this.clubIdx]??this.clubs[0]}suggestClub(){let e=this.pin(),t=Math.hypot(e.x-this.ball.x,e.z-this.ball.z),n=this.clubs,r=n.findIndex(e=>e.putter),i=this.course.terrain.surface(this.ball.x,this.ball.z);if(i===Z.Green||i===Z.Fringe&&t<25)return r;if(i===Z.Bunker&&t<Gy){let e=n.findIndex(e=>e.id===`sw`);if(e>=0)return e}let a=this.setup(),o={x:e.x,y:this.course.terrain.height(e.x,e.z),z:e.z};return P_(n,a,this.ballStart(n[0]),o,this.wind,void 0,this.carryFactor)}makeLaunch(e,t){let n=this.setup();return Gg(n,Ig(n,X.meterLevel),1,0,this.ballStart(e),t).launch}startSwing(e){let t=this.setup();this.meterP=Ig(t,X.meterLevel),this.meter=Lg(this.meterP,e),this.phase=`swing`,this.hud.closePicker(),this.hud.hideResult(),Zd.tick()}updateSwing(e){let t=this.meter;for(let n of e)if(t.t1,zg(t,n)){this.releaseSwing();return}Bg(t,performance.now())&&this.releaseSwing()}cancelSwing(){this.meter&&this.meter.t1===null&&(this.meter=null,this.phase=`aim`,this.hud.toast(`Abgebrochen`,1))}releaseSwing(){let e=this.meter,t=this.club,n=Gg(this.setup(),this.meterP,e.power??1,e.hit??0,this.ballStart(t),this.heading);this.hitLabel=n.label,n.perfect&&Zd.perfect(),n.label&&this.hud.toast(n.perfect?`<b class="perfect">Perfekt!</b>`:n.label,1.6);let r=!t.putter&&this.shotType===`full`&&(e.power??1)>=jm.minPower,i=r?this.simulate(this.makeLaunch(t,this.heading),t).carry:0;this.shoot(n.launch,n.inZone,e.power??1),r&&this.shot&&!this.shot.res.events.some(e=>e.type===`tree`||e.type===`trunk`||e.type===`wall`||e.type===`power`)&&Im(this.clubDist,t.id,this.shot.res.carry,i)&&Pm(this.clubDist),this.plugged=!1}shoot(e,t,n=1){let r=this.club,i=this.simulate(e,r);this.beforeShot={x:this.ball.x,z:this.ball.z,strokes:this.strokes,penalties:this.penalties,plugged:this.plugged,heading:this.heading};let a=!r.putter&&this.shotType===`full`;this.lastShot={res:i,launch:e,club:r,aim:this.heading,power:n,full:a},r.putter&&this.holePutts++,this.gimmied=!1,this.holeOutAt=-1,this.lastStart={x:this.ball.x,z:this.ball.z,plugged:this.plugged},this.strokes++;let o=r.putter?Yy:Jy;this.shot={res:i,launch:e,club:r,aim:this.heading,power:n,t:-o,prevT:-o,nextEv:0,landed:!1},this.phase=`flight`,this.ballView.keepGhost(),this.ballView.clearTrace(),this.ballView.showLanding(0,0,0,!1),this.hud.hideResult(),this.camera.resetPan();let s=r.putter?`putter`:r.id===`dr`||r.id===`3w`||r.id===`hy`?`wood`:r.flop||r.id===`pw`||r.id===`gw`?`wedge`:`iron`;a&&Zd.whoosh(n,o,s===`wood`);let c=this.course.terrain.surface(this.ball.x,this.ball.z),l=c===Z.Fairway||c===Z.Tee||c===Z.SemiRough||c===Z.Rough,u=this.shotType===`explode`&&!r.putter&&c===Z.Bunker?{x:this.ball.x,y:this.course.terrain.height(this.ball.x,this.ball.z),z:this.ball.z,h:this.heading}:null,d=(s===`iron`||s===`wedge`)&&l?{x:this.ball.x,z:this.ball.z,h:this.heading,size:Math.min(1,(r.loft-20)/35)*n}:null;this.shot.hitSfx=()=>{Zd.hit(s,r.putter?Math.min(1,e.speed/5):e.speed/65,t),d&&this.marks.divot(this.course.terrain,d.x,d.z,d.h,d.size),u&&(this.sand.trigger(u.x,u.y,u.z,.6+n*.4,u.h),Zd.land(Z.Bunker,.9),this.marks.sandMark(this.course.terrain,u.x,u.z,u.h))}}simulate(e,t){return hg(e,{wind:this.wind,terrain:this.course.terrain,hole:this.pin(),stimp:this.stimp,trees:this.treesNearBall(),buildings:this.course.mode===`hole`?this.real?.buildings:void 0,power:this.course.mode===`hole`?this.powerObs??void 0:void 0,wet:this.wet},!!t.putter)}treesNearBall(){if(this.treeObs.length<300)return this.treeObs;let e=`${Math.round(this.ball.x/20)},${Math.round(this.ball.z/20)}`;return this.nearTrees&&this.nearTrees.key===e||(this.nearTrees={key:e,list:this.treeObs.filter(e=>(e.x-this.ball.x)**2+(e.z-this.ball.z)**2<176400)}),this.nearTrees.list}windCycle(){this.course.mode!==`hole`&&(this.windStep=(this.windStep+1)%Wy.length,this.windKmh=Wy[this.windStep],this.windHeading=Math.round(Math.random()*8)*(Math.PI/4),this.wind=this.windKmh>0?qf(this.windKmh,this.windHeading,.15,Math.random()*6):Kf,this.preview=null,this.hud.toast(this.windKmh>0?`Wind: ${this.windKmh} km/h`:`Windstill`))}fly=null;flyUi=null;flyBtn={up:!1,down:!1,fwd:!1,back:!1};flyTiles=new Map;updateFlyTiles(e,t){if(!this.real||this.course.mode!==`hole`)return;let n=this.real.terrain,r=Ky,i=qy*(this.quality.detail>=.9?1:.6);for(let[a,o]of this.flyTiles){let[s,c]=a.split(`,`).map(Number);Math.hypot(n.x0+(s+.5)*r-e,n.z0+(c+.5)*r-t)>i+r*1.5&&(this.disposeTile(o),this.flyTiles.delete(a))}let a=null,o=1/0,s=Math.ceil(n.width/r),c=Math.ceil(n.depth/r);for(let l=0;l<c;l++)for(let c=0;c<s;c++){if(this.flyTiles.has(`${c},${l}`))continue;let s=Math.max(n.x0+c*r,Math.min(n.x0+(c+1)*r,e)),u=Math.max(n.z0+l*r,Math.min(n.z0+(l+1)*r,t)),d=Math.hypot(s-e,u-t);d<i&&d<o&&(o=d,a=[c,l])}if(!a)return;let[l,u]=a,d=wp(n,this.renderer,{px:2,step:2,stripeHeading:this.course.teeHeading,region:{x0:n.x0+l*r,z0:n.z0+u*r,w:r,d:r},vector:$p(this.real.data)});this.scene.add(d),this.flyTiles.set(`${l},${u}`,d)}disposeTile(e){this.scene.remove(e),e.geometry.dispose();let t=e.material,n=t.userData.uniforms;n?.uMask1?.value.dispose(),n?.uMask2?.value.dispose(),t.dispose()}clearFlyTiles(){for(let e of this.flyTiles.values())this.disposeTile(e);this.flyTiles.clear()}groundAt(e,t){let n=this.course.terrain;return n.inside(e,t)?n.height(e,t):this.sky.groundAt?this.sky.groundAt(e,t):this.sky.outerY}startFly(){let e=this.camera.cam,t=e.getWorldDirection(new H),n=e.position;this.fly={x:n.x,y:Math.max(n.y,this.groundAt(n.x,n.z)+25),z:n.z,yaw:Math.atan2(t.x,-t.z),pitch:Math.max(-.6,Math.asin(t.y))},document.body.classList.add(`flying`),this.hud.closePicker(),this.minimap.close();let r=document.createElement(`div`);r.id=`fly-ui`;let i=this.input.device;r.innerHTML=`<div class="fly-hint">${i===`touch`?`Rundflug · Ziehen = umsehen · zwei Finger: spreizen = vorwärts, schieben = verschieben`:i===`gamepad`?`Rundflug · linker Stick = fliegen · rechter Stick = umsehen · Trigger = höher/tiefer · B = Ende`:`Rundflug · W/A/S/D fliegen · Maus ziehen = umsehen · E/Q höher/tiefer · Shift schneller · Mausrad vor/zurück · Esc beendet`}</div>
    <div class="fly-btns">
      <button data-fly="fwd">▲<small>vor</small></button><button data-fly="back">▼<small>zurück</small></button>
      <button data-fly="up">⇑<small>höher</small></button><button data-fly="down">⇓<small>tiefer</small></button>
      <button data-fly="end" class="end">✕<small>Ende</small></button>
    </div>`;let a=(e,t)=>{let n=e.target.closest(`[data-fly]`);if(!n)return;let r=n.dataset.fly;r===`end`?t&&this.stopFly():((r===`up`||r===`down`||r===`fwd`||r===`back`)&&(this.flyBtn[r]=t),e.preventDefault())};r.addEventListener(`pointerdown`,e=>a(e,!0));for(let e of[`pointerup`,`pointercancel`,`pointerleave`])r.addEventListener(e,e=>a(e,!1));document.getElementById(`app`).appendChild(r),this.flyUi=r}stopFly(){this.fly&&(this.fly=null,this.flyUi?.remove(),this.flyUi=null,Object.assign(this.flyBtn,{up:!1,down:!1,fwd:!1,back:!1}),document.body.classList.remove(`flying`),this.clearFlyTiles(),this.terrainMesh&&(this.terrainMesh.visible=!0),this.grass?.reset(),this.camera.resetPan(),this.camera.aim(this.ball.x,this.ball.y,this.ball.z,this.heading),this.camera.snap())}tickFly(e){let t=this.fly,n=this.input,r=n.state,i=n.padSticks;if(n.wasPressed(`cancel`)){this.stopFly();return}t.yaw=sd(t.yaw+r.look.x*.0042+i.rx*1.9*e),t.pitch=Math.max(-1.45,Math.min(.8,t.pitch-r.look.y*.0042-i.ry*1.3*e));let a=(e,t)=>n.held(e)||t&&n.held(t)?1:0,o=a(`KeyW`,`ArrowUp`)-a(`KeyS`,`ArrowDown`)+ +!!this.flyBtn.fwd-+!!this.flyBtn.back-i.ly,s=a(`KeyD`,`ArrowRight`)-a(`KeyA`,`ArrowLeft`)+i.lx,c=a(`KeyE`,`PageUp`)+a(`Space`)-a(`KeyQ`,`PageDown`)-a(`KeyC`)+ +!!this.flyBtn.up-+!!this.flyBtn.down+i.rt-i.lt,l=Math.max(0,t.y-this.groundAt(t.x,t.z)),u=Math.max(14,Math.min(140,14+l*.7))*(r.aimFast?3:1),d=Math.sin(t.yaw),f=-Math.cos(t.yaw),p=Math.cos(t.yaw),m=Math.sin(t.yaw);if(t.x+=(d*o+p*s)*u*e,t.z+=(f*o+m*s)*u*e,t.y+=c*u*.7*e,r.zoom){let e=r.zoom*Math.max(5,l*.12+4),n=Math.cos(t.pitch);t.x+=d*n*e,t.z+=f*n*e,t.y+=Math.sin(t.pitch)*e}if(r.pan.x||r.pan.y){let e=.06+l*.0025;t.x+=(-p*r.pan.x+d*r.pan.y)*e,t.z+=(-m*r.pan.x+f*r.pan.y)*e}let h=this.course.terrain;t.x=Math.max(h.x0-380,Math.min(h.x0+h.width+380,t.x)),t.z=Math.max(h.z0-380,Math.min(h.z0+h.depth+380,t.z));let g=this.groundAt(t.x,t.z);t.y=Math.max(g+1.8,Math.min(g+700,t.y))}tick(e){if(this.input.update(),this.fly){this.time+=e,this.tickFly(e),this.input.takeSwings(),this.input.endTick();return}let t=this.input.state,n=this.input.takeSwings();this.hud.pickerOpen&&(n.length>0||this.phase!==`aim`)&&(this.hud.closePicker(),n=[]),this.hud.scorecardOpen&&n.length>0&&(this.hud.showScorecard(null),n=[]),this.minimap.big&&n.length>0&&this.phase!==`swing`&&(this.minimap.close(),n=[]),this.time+=e,this.camera.addZoom(t.zoom),this.camera.addPan(t.pan.x,t.pan.y,this.renderer.domElement.clientHeight),this.input.wasPressed(`view`)&&((this.phase===`flight`||this.phase===`rest`)&&this.shot&&!this.shot.club.putter?(this.landCam=!this.landCam,this.hud.toast(this.landCam?`Kamera: Landezone`:`Kamera: folgt dem Ball`,1.2)):this.topView=!this.topView,this.camera.resetPan()),this.input.wasPressed(`windCycle`)&&this.windCycle(),this.input.wasPressed(`map`)&&this.minimap.toggle(),this.input.wasPressed(`mute`)&&this.toggleMute(),this.input.wasPressed(`range`)&&this.toggleRange(),this.input.wasPressed(`scorecard`)&&this.toggleScorecard();for(let e of this.input.takePicks()){if(!this.rangeOn||this.phase!==`aim`)continue;let t=this.screenToGround(e.x,e.y);t&&(this.rangePt=t,this.heading=od(t.x-this.ball.x,t.z-this.ball.z),this.preview=null,Zd.tick())}if(this.input.rangeMode=this.rangeOn&&this.phase===`aim`&&!this.minimap.big,this.input.wasPressed(`contours`)&&(this.contours=!this.contours,Ep(this.contours),this.hud.toast(this.contours?`Höhenlinien: an (alle 0,5 m)`:`Höhenlinien: aus`,1.2)),this.phase===`intro`)this.introT+=e,(n.length>0||this.input.wasPressed(`confirm`)||this.introT>eb)&&(this.phase=`aim`,this.camera.aim(this.ball.x,this.ball.y,this.ball.z,this.heading),this.camera.snap(),n=[]);else if(this.phase===`aim`){let r=t.aimFast?Vy:By;if(this.heading=sd(this.heading+t.aim*r*e+t.aimDrag),this.input.wasPressed(`clubNext`)&&this.selectClub(this.clubIdx+1),this.input.wasPressed(`clubPrev`)&&this.selectClub(this.clubIdx-1),this.input.wasPressed(`shotType`)&&this.cycleShotType(),this.input.wasPressed(`spin`)&&this.cycleSpin(),!this.club.putter){let e=(e,t,n)=>{this.input.wasPressed(e)&&(this.spinBack=Math.max(-1,Math.min(1,Math.round((this.spinBack+t)*2)/2)),this.spinSide=Math.max(-1,Math.min(1,Math.round((this.spinSide+n)*2)/2)),this.preview=null)};e(`spinUp`,-.5,0),e(`spinDown`,.5,0),e(`spinLeft`,0,-.5),e(`spinRight`,0,.5)}if(this.input.wasPressed(`greenRead`)){let e=this.greenRead??(this.club.putter&&X.assist!==`pro`);this.greenRead=!e,this.hud.toast(this.greenRead?`Grün lesen: an`:`Grün lesen: aus`,1)}let i=this.course.mode===`hole`;this.input.wasPressed(`replay`)?this.startReplay():this.input.wasPressed(`undo`)&&!i?this.mulligan():this.input.wasPressed(`undo`)&&i&&!this.holeDone?this.offerUnplayable():this.input.wasPressed(`reset`)&&this.course.mode===`range`?this.toggleNtp():this.input.wasPressed(`reset`)&&!i?this.resetToTee():n.length>0&&(this.startSwing(n[0]),this.updateSwing(n.slice(1)))}else if(this.phase===`swing`&&this.meter)this.input.wasPressed(`cancel`)?this.cancelSwing():this.updateSwing(n);else if(this.phase===`flight`&&this.shot){let n=this.shot;n.prevT=n.t,n.t+=e*(t.fast?Hy:1),n.prevT<0&&n.t>=0&&n.hitSfx?.(),this.playEvents(),n.t>=n.res.time&&this.finishShot()}else this.phase===`drop`?this.input.wasPressed(`opt1`)||this.input.wasPressed(`confirm`)||n.length>0?this.hud.choose(0):this.input.wasPressed(`opt2`)?this.hud.choose(1):this.input.wasPressed(`opt3`)?this.hud.choose(2):this.input.wasPressed(`cancel`)&&this.dropCancel&&this.dropCancel():this.phase===`rest`&&(this.restT-=e,(this.restT<=0||n.length>0||this.input.wasPressed(`confirm`))&&this.nextShot());this.input.swingActive=this.phase===`swing`,this.input.endTick()}playEvents(){let e=this.shot,t=e.res.events;for(;e.nextEv<t.length&&t[e.nextEv].t<=e.t;){let n=t[e.nextEv++];switch(n.type){case`land`:e.landed=!0,this.ballView.showLanding(n.x,n.y-Q,n.z,!0),Zd.land(n.surface,Math.min(1,n.speed/40)),n.surface===Z.Green&&n.speed>6&&!e.club.putter&&this.marks.pitchMark(this.course.terrain,n.x,n.z,e.aim,Math.min(1,n.speed/30));break;case`bounce`:Zd.land(n.surface,Math.min(1,n.speed/40)*.6);break;case`flag`:Zd.tick(),this.hud.toast(`Fahne getroffen!`);break;case`lipout`:Zd.tick(),this.hud.toast(`Lip-out!`);break;case`hole`:Zd.cup();break;case`water`:Zd.land(Z.Water,1),this.splash.trigger(n.x,this.waterLevelAt(n.x,n.z,n.y),n.z,Math.min(1,n.speed/30));break;case`plugged`:Zd.land(Z.Bunker,1);break;case`tree`:Zd.leaves(Math.min(1,n.speed/40));break;case`trunk`:Zd.trunk(Math.min(1,n.speed/30)),this.hud.toast(`Baum getroffen!`,1.2);break;case`wall`:Zd.trunk(Math.min(1,n.speed/25)),this.hud.toast(`Gebäude getroffen!`,1.2);break;case`power`:Zd.trunk(Math.min(1,n.speed/25)),this.hud.toast(`Stromleitung getroffen!`,1.4)}}}finishShot(){let e=this.shot,t=e.res;if(e.t=e.prevT=t.time,this.replaying){this.replaying=!1;let e=this.replaySaved;this.ball.x=e.x,this.ball.y=e.y,this.ball.z=e.z,this.heading=e.heading,this.shot=null,this.phase=`aim`,this.preview=null,this.ballView.showLanding(0,0,0,!1);return}if(this.playEvents(),t.events.some(e=>e.type===`power`)&&this.beforeShot&&this.lastStart){this.ball.x=t.final.x,this.ball.z=t.final.z,this.ball.y=t.final.y,this.strokes=this.beforeShot.strokes,this.penalties=this.beforeShot.penalties,this.pendingSpot=this.lastStart,this.heading=this.beforeShot.heading,this.hud.toast(`<b>Stromleitung getroffen</b> – Platzregel: Schlag zählt nicht, straflos wiederholen`,3.2),this.phase=`rest`,this.restT=2.6,this.course.mode===`hole`&&this.round&&this.saveLive();return}this.ball.x=t.final.x,this.ball.z=t.final.z,this.ball.y=t.final.y;let n=this.course.terrain.surface(this.ball.x,this.ball.z);if(this.course.mode===`hole`&&this.round){let r=n===Z.OutOfBounds||!this.course.terrain.inside(t.final.x,t.final.z);this.holeShots.push({x0:e.launch.pos.x,z0:e.launch.pos.z,x1:t.final.x,z1:t.final.z,putt:!!e.club.putter,club:e.club.name,carry:t.carry,total:t.total,note:t.end===`hole`?`eingelocht`:t.end===`water`?`Wasser`:r?`Aus`:t.end===`plugged`?`Spiegelei`:Yd[n]})}if(!e.club.putter){let n=ad(e.aim),r=t.final.x-e.launch.pos.x,i=t.final.z-e.launch.pos.z;this.hud.showResult({carry:t.carry,total:t.total,side:r*-n.z+i*n.x,apex:t.apex,speed:e.launch.speed,spin:e.launch.backspin,time:t.flightTime})}this.phase=`rest`,this.restT=Uy,this.ntp&&this.course.mode===`range`&&!this.replaying&&this.ntpShot(t.final.x,t.final.z,n===Z.OutOfBounds||!this.course.terrain.inside(t.final.x,t.final.z));let r=this.course.mode!==`range`,i=this.course.mode===`hole`;if(i&&this.round){let e=this.holeInfo;if(this.strokes===1&&e.par>3&&n===Z.Fairway&&(this.holeFairway=!0,this.round.longestDrive=Math.max(this.round.longestDrive,Math.round(t.total))),this.strokes===1&&e.par===3&&(n===Z.Green||t.end===`hole`)){let n=this.pin(),r=t.end===`hole`?0:Math.hypot(t.final.x-n.x,t.final.z-n.z),i=this.round.nearestPin?.d;km(this.round,e.n,r)&&t.end!==`hole`&&this.hud.toast(`<b>Nächster zur Fahne</b>: ${this.fmtDist(r)}${i===void 0?``:` (vorher ${this.fmtDist(i)})`}`,2.4)}(n===Z.Green||t.end===`hole`)&&this.strokes<=e.par-2&&(this.holeGir=!0)}t.end===`hole`?(this.holeOutAt=this.time,Zd.fanfare(),i&&this.round?this.completeHole():(this.hud.toast(r?`<b>Eingelocht!</b> ${this.strokes} ${this.strokes===1?`Schlag`:`Schläge`}${this.penalties?` (davon ${this.penalties} Strafschl.)`:``}`:`<b>Eingelocht!</b>`,3.2),this.restT=2.8)):t.end===`water`?r?this.offerDrop(t):this.hud.toast(`Wasser`):t.end===`plugged`?(this.plugged=!0,this.hud.toast(`Spiegelei – der Ball steckt im Sand`)):n===Z.OutOfBounds||!this.course.terrain.inside(this.ball.x,this.ball.z)?r&&this.lastStart?(this.penalties++,this.strokes++,this.pendingSpot=this.lastStart,this.hud.toast(`<b>Aus</b> – 1 Strafschlag, nochmal von der letzten Stelle (Schlag und Distanz)`,3),this.restT=2.4):this.hud.toast(`Aus`):r&&X.gimmie>0&&this.distToPin()<=X.gimmie&&this.course.terrain.surface(this.ball.x,this.ball.z)===Z.Green?(this.strokes++,this.holePutts++,this.gimmied=!0,this.holeOutAt=this.time,Zd.cup(),i&&this.round?this.completeHole():(this.hud.toast(`<b>Geschenkt!</b> ${this.strokes} Schläge`,3),this.restT=2.4)):e.club.putter&&this.hud.toast(`noch ${this.fmtDist(this.distToPin())}`),this.putt&&this.puttStationResult(t.end===`hole`||this.gimmied),i&&this.round&&!this.holeDone&&this.saveLive()}startReplay(){if(!this.lastShot||this.phase!==`aim`)return;this.replaySaved={x:this.ball.x,y:this.ball.y,z:this.ball.z,heading:this.heading},this.replaying=!0;let e=this.lastShot.club.putter?Yy:Jy;this.shot={...this.lastShot,t:-e,prevT:-e,nextEv:0,landed:!1},this.phase=`flight`;let t=this.lastShot.club;this.lastShot.full&&Zd.whoosh(this.lastShot.power,e,t.id===`dr`||t.id===`3w`||t.id===`hy`),this.ballView.clearTrace(),this.ballView.showLanding(0,0,0,!1),this.hud.toast(`Replay`,1.2)}mulligan(){let e=this.beforeShot;e&&this.phase===`aim`&&(this.placeAt({x:e.x,z:e.z,plugged:e.plugged}),this.strokes=e.strokes,this.penalties=e.penalties,this.heading=e.heading,this.beforeShot=null,this.lastShot=null,this.ballView.clearTrace(),this.hud.toast(`Mulligan – Schlag zurückgenommen`,1.6))}offerDrop(e){let t=this.course.terrain,n=this.pin(),r=Y_(e.path,t),i=this.course.hazardAt?.(r.x,r.z)??`yellow`,a=[],o=X_(r,n,t);if(o&&a.push({label:`Zurück auf der Linie droppen`,sub:`hinter dem Wasser, auf der Linie Fahne → Eintrittspunkt`,spot:{...o,plugged:!1}}),i===`red`){let e=Z_(r,n,t);e&&a.push({label:`Seitlich droppen`,sub:`neben dem Eintrittspunkt, nicht näher zur Fahne (rote Pfähle)`,spot:{...e,plugged:!1}})}this.lastStart&&a.push({label:`Schlag wiederholen`,sub:`von der letzten Stelle (Schlag und Distanz)`,spot:this.lastStart}),this.phase=`drop`,this.hud.showChoice(`Wasser – 1 Strafschlag`,i===`red`?`Rote Penalty Area (Teich). Wo geht es weiter?`:`Gelbe Penalty Area (Bach). Wo geht es weiter?`,a.map(e=>({label:e.label,sub:e.sub})),e=>{let t=a[e];this.penalties++,this.strokes++,this.placeAt(t.spot),this.hud.toast(`${t.label} · Schlag ${this.strokes+1}`,2)})}toggleNtp(){if(this.ntp){this.ntp=null,this.hud.toast(`Nächster zur Fahne: abgebrochen`,1.6);return}let e=this.pin(),t=Math.max(0,this.course.pins.indexOf(e));this.ntp={target:t,shots:[]};let n=Qg()[t];this.aimAtPin(),this.clubIdx=this.suggestClub(),this.prepareClub(!0),this.hud.toast(`<b>Nächster zur Fahne</b> · ${this.rangeTargetName(t)} · 5 Bälle${n===void 0?``:` · Rekord Ø ${e_(n)}`} · R bricht ab`,3)}rangeTargetName(e){let t=gf[e];return t?`${-t.z}-m-Grün`:`Zielgrün`}ntpShot(e,t,n){let r=this.ntp,i=this.course.pins[r.target],a=n?60:Math.min(60,Math.hypot(e-i.x,t-i.z));if(r.shots.push(a),r.shots.length<5){this.hud.toast(`Ball ${r.shots.length}: <b>${e_(a)}</b> zur Fahne`,2);return}let o=Zg(r.shots),s=$g(r.target,o.avg),c=s===null?` · erster Rekord`:o.avg<s?` · <b>neuer Rekord!</b> (vorher Ø ${e_(s)})`:` · Rekord Ø ${e_(s)}`;(s===null||o.avg<s)&&Zd.fanfare(),this.hud.toast(`<b>Nächster zur Fahne</b> ${this.rangeTargetName(r.target)}: Ø <b>${e_(o.avg)}</b>, bester ${e_(o.best)}${c}`,5),this.restT=4,this.ntp=null}offerUnplayable(){if(this.club.putter&&this.course.terrain.surface(this.ball.x,this.ball.z)===Z.Green)return;let e=this.course.terrain,t=this.pin(),n={x:this.ball.x,z:this.ball.z},r=this.treesNearBall(),i=(e,t)=>r.some(n=>(n.x-e)**2+(n.z-t)**2<(n.trunkR+.7)**2),a=[],o=tv(n,t,e,i),s=e.surface(n.x,n.z)===Z.Bunker;o&&a.push({label:`Seitlich droppen`,sub:`innerhalb von 2 Schlägerlängen, nicht näher zur Fahne → ${Yd[e.surface(o.x,o.z)]}${s?` (bleibt im Bunker)`:``}`,spot:{...o,plugged:!1}});let c=nv(n,t,e,i);c&&a.push({label:`Zurück auf der Linie droppen`,sub:`${Math.round(Math.hypot(c.x-n.x,c.z-n.z))} m hinter dem Ball, Linie Fahne → Ball → ${Yd[e.surface(c.x,c.z)]}`,spot:{...c,plugged:!1}}),this.lastStart&&a.push({label:`Schlag wiederholen`,sub:`von der letzten Stelle (Schlag und Distanz)`,spot:this.lastStart});let l=a.length;this.phase=`drop`;let u=()=>{this.dropCancel=null,this.hud.closeChoice(),this.phase=`aim`};this.dropCancel=u,this.hud.showChoice(`Ball unspielbar – 1 Strafschlag`,`Wo geht es weiter? (X = abbrechen, Ball bleibt liegen)`,[...a.map(e=>({label:e.label,sub:e.sub})),{label:`Abbrechen`,sub:`ohne Strafe weiterspielen, wie der Ball liegt`}],e=>{if(this.dropCancel=null,e>=l){this.phase=`aim`;return}let t=a[e];this.penalties++,this.strokes++,this.placeAt(t.spot),this.hud.toast(`Unspielbar: ${t.label} · Schlag ${this.strokes+1}`,2)})}placeAt(e){this.placeAtInner(e),this.checkPickup()||this.course.mode===`hole`&&!this.holeDone&&this.saveLive()}placeAtInner(e){this.placeBall(e.x,e.z),this.plugged=e.plugged,this.phase=`aim`,this.shot=null,this.meter=null,this.ballView.showLanding(0,0,0,!1),this.aimAtPin(),this.clubIdx=this.suggestClub(),this.prepareClub(!0),this.camera.resetPan()}distToPin(){let e=this.pin();return Math.hypot(e.x-this.ball.x,e.z-this.ball.z)}fmtDist(e){return e<10?`${e.toFixed(1).replace(`.`,`,`)} m`:`${Math.round(e)} m`}nextShot(){let e=this.course.terrain,t=this.shot?.res.end;if(this.course.mode===`range`){let e=this.heading,t=this.clubIdx;this.resetToTee(),this.heading=e,this.clubIdx=t,this.prepareClub()}else if(this.holeDone&&this.round)this.advanceHole();else if(this.putt?.advance)this.resetToTee();else if(this.pendingSpot){let e=this.pendingSpot;this.pendingSpot=null,this.placeAt(e)}else this.gimmied||t===`hole`||t===`water`||e.surface(this.ball.x,this.ball.z)===Z.OutOfBounds||!e.inside(this.ball.x,this.ball.z)?this.resetToTee():this.checkPickup()||(this.phase=`aim`,this.shot=null,this.aimAtPin(),this.clubIdx=this.suggestClub(),this.meter=null,this.prepareClub(!0),e.surface(this.ball.x,this.ball.z)===Z.Path&&this.offerPathRelief())}offerPathRelief(){let e=this.treesNearBall(),t=iv({x:this.ball.x,z:this.ball.z},this.pin(),this.course.terrain,(t,n)=>e.some(e=>(e.x-t)**2+(e.z-n)**2<(e.trunkR+.7)**2));if(!t)return;let n=Math.hypot(t.x-this.ball.x,t.z-this.ball.z);this.phase=`drop`;let r=()=>{this.dropCancel=null,this.hud.closeChoice(),this.phase=`aim`};this.dropCancel=r,this.hud.showChoice(`Ball auf dem Weg`,`Straflose Erleichterung (Weg = unbewegliches Hemmnis)?`,[{label:`Straflos droppen`,sub:`nächster Punkt neben dem Weg, nicht näher zur Fahne (${n.toFixed(1).replace(`.`,`,`)} m) → ${Yd[this.course.terrain.surface(t.x,t.z)]}`},{label:`Spielen, wie er liegt`,sub:`vom Weg schlagen`}],e=>{if(this.dropCancel=null,e===0){let e=this.heading;this.placeAt({...t,plugged:!1}),this.heading=e,this.hud.toast(`Straflos gedroppt`,1.4)}else this.phase=`aim`})}ballAt(e){let t=this.shot.res.path,n=t.length/3,r=Math.min(n-1,Math.max(0,e)*60),i=Math.min(n-2,Math.floor(r)),a=Math.min(1,r-i);return{x:t[i*3]+(t[i*3+3]-t[i*3])*a,y:t[i*3+1]+(t[i*3+4]-t[i*3+1])*a,z:t[i*3+2]+(t[i*3+5]-t[i*3+2])*a}}updatePreview(){let e=`${this.heading.toFixed(4)}|${this.clubIdx}|${this.shotType}|${this.spinBack},${this.spinSide}|${this.puttLength}|${this.ball.x.toFixed(2)},${this.ball.z.toFixed(2)}|${this.wind.x},${this.wind.z}`;if(!this.preview||this.preview.key!==e){let t=this.makeLaunch(this.club,this.heading),n=this.simulate(t,this.club),r=this.setup(),i=this.pin(),a=this.course.terrain,o={x:i.x,y:a.height(i.x,i.z),z:i.z},s=0,c=null;if(this.club.putter){let e=`${this.ball.x.toFixed(2)},${this.ball.z.toFixed(2)}|${i.x},${i.z}|${this.stimp}`;if(this.puttRead?.key!==e){let t=this.ballStart(this.club),n=(e,n)=>this.simulate(Gg({...r,puttLength:n},Ig(r,X.meterLevel),1,0,t,e).launch,this.club);this.puttRead={key:e,r:R_(n,this.ball,i)};let a=this.puttRead.r.holed?this.puttRead.r.length:Math.hypot(i.x-this.ball.x,i.z-this.ball.z);this.puttLength=Og.find(e=>e>=a*1.12)??Og[Og.length-1]}let t=Math.hypot(i.x-this.ball.x,i.z-this.ball.z),n=Gg({...r,puttLength:Math.max(.3,t)},Ig(r,X.meterLevel),1,0,this.ballStart(this.club),this.heading);c=this.simulate(n.launch,this.club).path}else{let e=I_(r,this.ballStart(this.club),this.heading,this.wind,a);s=Math.hypot(e.left.x-e.right.x,e.left.z-e.right.z)}this.preview={key:e,res:n,playsLike:N_(r,this.ballStart(this.club),o,this.wind),spread:s,puttPath:c}}return this.preview.res}renderAssist(e){let t=this.course.terrain,n=X.assist,r=this.preview,i=this.club;if(i.putter){this.assistView.showShot([],0,!1,!1),this.assistView.hideEllipse(),n!==`pro`&&r.puttPath?this.assistView.showPutt(r.puttPath,n===`beginner`?4:2):this.assistView.hidePutt();let i=this.puttRead?.r;if(n!==`pro`&&i&&i.holed){let e=this.camera.cam.position.distanceTo(new H(i.aim.x,t.height(i.aim.x,i.aim.z),i.aim.z));this.assistView.showRead(n===`beginner`?i.path:null,{x:i.aim.x,y:t.height(i.aim.x,i.aim.z),z:i.aim.z},n===`beginner`&&i.apex?{x:i.apex.x,y:t.height(i.apex.x,i.apex.z),z:i.apex.z}:null,Math.max(1,e/12))}else this.assistView.hideRead();this.aimMarker.mesh.visible=n!==`pro`,this.aimMarker.place(e.final.x,t.height(e.final.x,e.final.z),e.final.z,.25)}else{this.assistView.hidePutt();let i=Math.min(e.path.length/3-1,Math.round(e.flightTime*60));this.assistView.showShot(e.path,i,n===`beginner`,n===`beginner`),n===`beginner`?this.assistView.showEllipse(e.landing.x,t.height(e.landing.x,e.landing.z),e.landing.z,this.heading,r.spread+2,e.carry*F_*2+2):this.assistView.hideEllipse(),this.aimMarker.mesh.visible=n!==`pro`,this.aimMarker.place(e.landing.x,t.height(e.landing.x,e.landing.z),e.landing.z,n===`beginner`?.8:Math.max(1.2,e.carry*.025))}let a=t.surface(this.ball.x,this.ball.z),o=a===Z.Green||a===Z.Fringe;if((this.greenRead??(i.putter&&n!==`pro`))&&o){let e=this.pin();this.assistView.showArrows(t,(this.ball.x+e.x)/2,(this.ball.z+e.z)/2)}else this.assistView.hideArrows()}render(e,t){let n=this.course.terrain,r=this.renderer.domElement.clientHeight,i=this.ball.x,a=this.ball.y,o=this.ball.z;if(this.fly){let e=this.fly,t=this.camera.cam,r=Math.cos(e.pitch);if(t.position.set(e.x,e.y,e.z),t.lookAt(e.x+Math.sin(e.yaw)*r,e.y+Math.sin(e.pitch),e.z-Math.cos(e.yaw)*r),this.real&&this.course.mode===`hole`){let t=Math.min(250,Math.max(40,(e.y-n.height(Math.max(n.x0,Math.min(n.x0+n.width,e.x)),Math.max(n.z0,Math.min(n.z0+n.depth,e.z))))*1.2));this.updateFlyTiles(e.x+Math.sin(e.yaw)*t,e.z-Math.cos(e.yaw)*t),this.terrainMesh&&(this.terrainMesh.visible=this.flyTiles.size===0)}this.aimMarker.mesh.visible=!1,this.assistView.hideAll()}else if(this.phase===`flight`&&this.shot){let t=this.shot,r=this.ballAt(t.prevT+(t.t-t.prevT)*e);if(i=r.x,a=r.y,o=r.z,this.ballView.addTrace(i,a,o),this.landCam&&!t.club.putter)this.landCamera(i,a,o);else if(t.club.putter){let e=t.launch.pos;this.camera.aim(e.x,e.y,e.z,t.launch.heading)}else{let e=od(t.res.landing.x-t.launch.pos.x,t.res.landing.z-t.launch.pos.z);this.camera.follow(i,a,o,n.height(i,o),t.landed?e:t.launch.heading)}this.aimMarker.mesh.visible=!1}else if(this.phase===`intro`){let e=this.pin(),t=Math.min(1,this.introT/eb),r=t*t*(3-2*t),a=i+(e.x-i)*r,s=o+(e.z-o)*r;this.camera.free(a,n.height(a,s),s,this.heading,36+14*r,95-35*r),this.aimMarker.mesh.visible=!1}else if(this.phase===`rest`&&this.shot){if(this.landCam&&!this.shot.club.putter)this.landCamera(i,a,o);else if(this.shot.club.putter){let e=this.shot.launch.pos;this.camera.aim(e.x,e.y,e.z,this.shot.launch.heading)}else{let e=od(this.ball.x-this.shot.launch.pos.x,this.ball.z-this.shot.launch.pos.z);this.camera.follow(i,a,o,n.height(i,o),e)}this.aimMarker.mesh.visible=!1}else{let e=this.updatePreview();if(this.pin(),this.topView)this.camera.top(i,a,o,e.landing.x,e.landing.y,e.landing.z,this.heading);else{let e=ad(this.heading),t=i+e.x*40,r=o+e.z*40,s=((n.inside(t,r)?n.height(t,r):a)-(a-Q))/40;this.camera.aim(i,a,o,this.heading,-s)}this.renderAssist(e)}this.phase!==`aim`&&this.phase!==`swing`&&this.assistView.hideAll(),this.phase===`intro`&&this.assistView.hideAll(),!this.fly&&!this.landCamOn&&this.camera.update(t),this.landCamOn=!1;let s=this.camera.cam.position,c=n.inside(s.x,s.z)?n.height(s.x,s.z):this.sky.outerY;!this.fly&&!this.landCamActive()&&s.y<c+1.5&&(s.y=c+1.5,this.camera.cam.lookAt(i,a,o));let l=(this.phase===`aim`||this.phase===`swing`)&&this.club.putter,u=(this.phase===`flight`||this.phase===`rest`)&&!!this.shot?.club.putter;l?this.ballView.setTraceAlpha(.28,.08):u?this.ballView.setTraceAlpha(.9,.08):this.ballView.setTraceAlpha(.9,.4),this.ballView.place(i,a,o,n,this.camera.cam,r,this.camera.cam.fov),this.updateRange(),this.ballView.update(this.time);let d=Yf(this.wind,this.time),f=Math.min(1.3,this.windKmh/30*d);Um(t,this.windHeading,f);for(let e of[...this.flags,...this.distFlags])e.update(t,this.windHeading,f),e.fitToCamera(this.camera.cam,r,this.camera.cam.fov);let p=this.camera.cam.getWorldDirection(this.tmpV),m=Math.hypot(p.x,p.z)||1,h=this.sun.shadow.camera.right,g=Math.min(h*.55,Math.hypot(i-s.x,o-s.z)*.5+h*.3),_=s.x+p.x/m*g,v=s.z+p.z/m*g,y=2*h/this.sun.shadow.mapSize.width,b=Dv.z,x=-Dv.x,S=Math.hypot(b,x)||1,C=Math.round((_*b+v*x)/S/y)*y,w=Math.round((_*-x+v*b)/S/(y/Dv.y))*(y/Dv.y);_=(C*b-w*x)/S,v=(C*x+w*b)/S;let T=n.inside(_,v)?n.height(_,v):a;if(this.sun.position.set(_+Dv.x*400,T+Dv.y*400,v+Dv.z*400),this.sun.target.position.set(_,T,v),this.updateGolfer(),Sh.value+=t,this.splash.update(t),this.sand.update(t),this.life?.update(t),this.lod.length){let e=this.quality.detail>=.9?1/0:400,t=this.camera.cam.position;for(let n of this.lod){let r=Math.hypot(n.x-t.x,n.z-t.z)<e;n.obj.visible=r&&(!this.life||this.life.holeOf(n.obj)!==this.life.hole||this.life.holeOf(n.obj)===0)}}this.sky.update(t,s),this.fly?this.grass?.update(s.x,s.z,t,this.windHeading,f,s.y-c<120):this.grass?.update(i,o,t,this.windHeading,f,this.phase!==`flight`),this.grass?.setCamera(s.x,s.y,s.z),this.rain?.update(t,s,this.wind.x*d,this.wind.z*d,this.wet>0),this.fly?this.leaves?.update(t,s.x,s.z,this.windHeading,this.windKmh*d):this.leaves?.update(t,i,o,this.windHeading,this.windKmh*d),this.camHook?.(this.camera.cam),this.renderer.render(this.scene,this.camera.cam),this.updateHud(t),this.drawMinimap(),Ev.update(t,this.windKmh,this.waterNear(i,o),this.wet>0)}updateGolfer(){let e=this.golfer,t=this.shot,n=(this.phase===`flight`||this.phase===`rest`)&&t;if(e.group.visible=this.phase!==`drop`&&this.phase!==`intro`,!e.group.visible)return;let r=n?t.club:this.club;r.id!==this.golferClub&&(this.golferClub=r.id,e.setClub(r.putter?.86:Math.max(.88,1.15-(r.loft-10.5)*.0055),!!r.putter,r.putter?`putter`:r.id===`dr`||r.id===`3w`||r.id===`hy`?`wood`:`iron`));let i=this.course.terrain,a=0;if(n){let n=t.launch.pos,r=n.x,o=n.z;e.place(r,i.height(r,o),o,t.aim,X.leftHanded);let s=t.club.putter?Yy:Jy,c=-Math.min(1.1,t.power);if(t.t<0){let e=1+t.t/s;a=c*(1-e*e)}else{let e=Math.min(1,t.t/(t.club.putter?.5:.7));a=(t.club.putter?Math.min(1,t.power)*.8:1)*(1-(1-e)*(1-e))}if(this.phase===`rest`&&(a=t.club.putter?Math.min(1,t.power)*.8:1),e.bend=0,this.phase===`rest`&&this.holeOutAt>=0){let n=this.time-this.holeOutAt;if(n>Xy.delay){let r=this.pin();e.place(r.x,i.height(r.x,r.z),r.z,t.aim,X.leftHanded,0,j_.PICK_REACH),e.bend=Qy((n-Xy.delay)/Xy.down),a=0}}}else{e.bend=0;let t=`${this.ball.x.toFixed(2)},${this.ball.z.toFixed(2)}`;this.phase===`aim`&&t!==this.practiceKey&&(this.practiceKey=t,this.practiceStart=this.time);let n=$y(this.phase===`aim`&&!this.replaying?this.time-this.practiceStart:99);if(e.place(this.ball.x,i.height(this.ball.x,this.ball.z),this.ball.z,this.heading,X.leftHanded,n.back),this.phase===`swing`&&this.meter){let e=performance.now();a=this.meter.t1===null?-Math.max(0,Rg(this.meter,e)):-(this.meter.power??1)}else a=n.active?n.pose:Math.sin(this.time*1.3)*.015}e.setPose(a)}waterNear(e,t){let n=this.course.terrain;for(let r=4;r<=60;r+=8)for(let i=0;i<6.28;i+=.8)if(n.surface(e+Math.cos(i)*r,t+Math.sin(i)*r)===Z.Water)return r;return 999}drawMinimap(){let e=this.course,t=this.pin(),n,r,i;if(e.mode===`hole`)n=(e.tee.x+t.x)/2,r=(e.tee.z+t.z)/2,i=Math.max(240,Math.hypot(t.x-e.tee.x,t.z-e.tee.z)*1.3);else{let t=e.pins.reduce((t,n)=>Math.max(t,Math.hypot(n.x-e.tee.x,n.z-e.tee.z)),0),a=ad(e.teeHeading);n=e.tee.x+a.x*t*.5,r=e.tee.z+a.z*t*.5,i=t*1.25+40}this.minimap.setView(e.terrain,{cx:n,cz:r,heading:e.teeHeading,span:i});let a=(this.phase===`aim`||this.phase===`swing`)&&this.preview?this.club.putter?this.preview.res.final:this.preview.res.landing:null;this.minimap.draw(this.ball,a,t)}updateHud(e){let t=this.course.terrain,n=this.pin(),r=t.height(n.x,n.z),i=t.surface(this.ball.x,this.ball.z),a=t.slope(this.ball.x,this.ball.z),o=this.club,s=sd(this.windHeading-this.camera.heading),c=``;if(this.phase===`aim`){let e=this.input.device;c=e===`touch`?`Wischen = zielen · Schläger antippen = Liste · Schlag-Button`:e===`gamepad`?`Stick = zielen · LB/RB = Schläger · X = Schlagart · ↑ = Spin · A = Schlag`:`Ziehen / ←→ zielen · ↑↓ Schläger · Q Schlagart`+(o.putter?`/Puttlänge`:``)+` · B/IJKL Spin · Leertaste/Klick = Schlag · Z Replay`+(this.course.mode===`hole`?` · G Grün · U unspielbar`:this.course.mode===`range`?` · G Grün · T Wind · R Nächster zur Fahne`:` · U Mulligan · G Grün · T Wind`)}else this.phase===`intro`?c=this.input.device===`touch`?`Schlag-Button = Überflug überspringen`:`Klick / Leertaste = Überflug überspringen`:this.phase===`swing`?c=this.meter?.t1===null?this.input.device===`kbm`?`Klick 2 = Kraft · Rechtsklick/X = abbrechen`:`nochmal drücken = Kraft`:`Klick 3 in der grünen Zone = Genauigkeit`:this.phase===`flight`&&(c=this.input.device===`kbm`?`F halten = schneller`:``);this.hud.update({title:this.holeInfo?`Loch ${this.holeInfo.n} · Par ${this.holeInfo.par}`:this.course.name,subtitle:this.holeInfo?`${this.holeInfo.name} · Schlag ${this.strokes+1}${this.penalties?` · ${this.penalties} Strafschl.`:``}${this.holeRecv()?` (Vorgabe +${this.holeRecv()})`:``} · ${gm(this.round,this.real.data.holes)}`:this.putt?this.puttSubtitle():this.ntp&&this.course.mode===`range`?this.ntpSubtitle():(this.course.mode===`test`?`Schlag ${this.strokes+1}${this.penalties?` · ${this.penalties} Strafschl.`:``} · `:``)+(o.putter?`Putt-Leiste ${this.puttLength} m (Q)`:this.shotType===`explode`?`Explosion ${this.explodeLength} m (Q)`:this.course.mode===`range`?`Übung · Ball kommt zurück`:`Übung`),pinDist:Math.hypot(n.x-this.ball.x,n.z-this.ball.z),playsLike:(this.phase===`aim`||this.phase===`swing`)&&!o.putter&&this.preview?this.preview.playsLike:null,puttInfo:this.puttInfoText(),pinDy:r-(this.ball.y-Q),clubShort:o.short,clubName:o.name,clubCarry:this.shownCarry(o).carry,clubOwn:this.shownCarry(o).own,lie:Yd[i],slope:Math.hypot(a.gx,a.gz)*100,windKmh:this.windKmh,windRel:s,fps:this.fps,showFps:X.showFps,hint:c},e),this.touch.setMode(this.phase===`swing`,this.phase===`flight`),this.touch.setRound(this.course.mode===`hole`);let l=this.phase===`aim`||this.phase===`swing`;if(l&&window.innerHeight>window.innerWidth&&this.hud.hideResult(),this.meterView.show(l),l){let e=this.meter?this.meterP:Ig(this.setup(),X.meterLevel),t=!!o.putter,n=!t&&this.shotType===`explode`,r=t?this.puttLength:this.explodeLength,i=this.phase===`swing`?this.meter.t1===null?`Kraft …`:`Treffen!`:t?`Putt ${this.puttLength} m`:n?`Explosion ${this.explodeLength} m`:this.shotType===`full`?kg.full.name:`${kg[this.shotType].name} · 100 % ${this.reachText(1)}`,a=this.meter?.power,s=a==null?this.input.device===`touch`?`Schlag-Button`:this.input.device===`gamepad`?`A drücken`:`Leertaste / Klick`:t||n?`${(Math.min(1,a)*r).toFixed(1).replace(`.`,`,`)} m`:`${Math.round(a*100)} % · ${this.reachText(a)}`;this.meterView.draw(e,this.meter,performance.now(),i,s,t||n)}this.hud.setSetup(o.putter?null:{type:kg[this.shotType].name,back:this.spinBack,side:this.spinSide},this.phase===`aim`)}toggleMute(){X.muted=!X.muted,Dd(),Zd.unlock(),this.applySettings()}applyAtmosphere(){let e=Ov(this.sky,this.scene.fog,X.daytime??`afternoon`,X.weather??`sunny`);this.sun.color.set(e.sunColor),this.sun.intensity=e.sun,this.hemi.color.set(e.hemiSky),this.hemi.groundColor.set(e.hemiGround),this.hemi.intensity=e.hemi,this.renderer.toneMappingExposure=e.exposure,Ch.uSkyTop.value.copy(this.sky.uniforms.uZenith.value),Ch.uSkyHorizon.value.copy(this.sky.uniforms.uHorizon.value),Ch.uRain.value=this.wet}waterLevelAt(e,t,n){let r=this.course;if(r.waterLevel!==void 0)return r.waterLevel;let i=this.real?.data;if(i){let r=n=>{let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let o=n[i][0],s=n[i][1],c=n[a][0],l=n[a][1];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r};for(let e of i.waters)if(r(e.pts))return e.level;let a=1/0,o=n;for(let n of i.creeks)n.pts.forEach((r,i)=>{let s=Math.hypot(r[0]-e,r[1]-t);s<a&&(a=s,o=n.levels[i]??o)});if(a<15)return o}return n}measureFrame(e,t){let n=this.autoQ.sample(e,t&&X.quality===`auto`);if(n===null)return;let r=n>Wd();Gd(n),this.applySettings(),this.hud.toast(`Grafik automatisch ${r?`gesenkt`:`erhöht`}: <b>${zd[n].label}</b>`,2.4)}applySettings(){this.camera.heightMul=xd[X.camHeight]??1,this.camera.distMul=Sd[X.camDist]??1,this.applyAtmosphere(),this.golfer.setLook({shirt:X.golferShirt,pants:X.golferPants,cap:X.golferCap,skin:X.golferSkin}),this.quality=Kd(X.quality);let e=this.quality.detail>=.9?48e3:this.quality.detail>=.5?6e3:0;(this.grass?this.grass.capacity:0)!==e&&(this.grass&&=(this.scene.remove(this.grass.mesh),this.grass.dispose(),null),e>0&&(this.grass=new Ny(e,e>1e4?80:30),this.scene.add(this.grass.mesh),this.course&&this.grass.setTerrain(this.course.terrain),this.grass.setExclude(this.grassExclude)));let t=this.quality.detail>=.9?6e3:this.quality.detail>=.5?3e3:1200;this.rain&&this.rain.mesh.geometry.getAttribute(`position`).count===t*2||(this.rain&&(this.scene.remove(this.rain.mesh),this.rain.dispose()),this.rain=new Ry(t),this.scene.add(this.rain.mesh));let n=this.quality.detail>=.9?160:this.quality.detail>=.5?60:0;(this.leaves?this.leaves.mesh.instanceMatrix.count:0)!==n&&(this.leaves&&=(this.scene.remove(this.leaves.mesh),this.leaves.dispose(),null),n>0&&(this.leaves=new Xm(n),this.scene.add(this.leaves.mesh),this.course&&this.leaves.setTerrain(this.course.terrain))),this.renderer.shadowMap.enabled=this.quality.shadows,this.sun.castShadow=this.quality.shadows;let r=this.quality.shadowMapSize>=4096?130:85,i=this.sun.shadow.camera;i.right!==r&&(i.left=i.bottom=-r,i.right=i.top=r,i.updateProjectionMatrix()),this.sun.shadow.mapSize.width!==this.quality.shadowMapSize&&(this.sun.shadow.mapSize.set(this.quality.shadowMapSize,this.quality.shadowMapSize),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),Zd.setVolume(X.muted?0:X.volume),this.hud.setMuted(X.muted),this.touch.applySize(),this.resize()}resize(){let e=this.renderer.domElement,t=e.clientWidth||window.innerWidth,n=e.clientHeight||window.innerHeight;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,this.quality.pixelRatioMax)),this.renderer.setSize(t,n,!1),this.camera.resize(t,n)}},rb=`
  <h4>Tastatur &amp; Maus</h4>
  <table>
    <tr><td>Linke Maustaste ziehen, <kbd>←</kbd><kbd>→</kbd> / <kbd>A</kbd><kbd>D</kbd></td><td>Zielrichtung drehen (mit <kbd>Shift</kbd> schneller)</td></tr>
    <tr><td><kbd>↑</kbd><kbd>↓</kbd> / <kbd>W</kbd><kbd>S</kbd></td><td>Schläger wechseln: ↑ = längerer, ↓ = kürzerer</td></tr>
    <tr><td>Schläger-Anzeige links unten anklicken</td><td>Liste aller Schläger mit Weite – direkt auswählen</td></tr>
    <tr><td><kbd>Leertaste</kbd> / Linksklick</td><td>Schlag</td></tr>
    <tr><td>Mausrad, <kbd>+</kbd> <kbd>−</kbd></td><td>Zoom</td></tr>
    <tr><td>Rechte/mittlere Maustaste ziehen</td><td>Kamera schwenken</td></tr>
    <tr><td><kbd>V</kbd></td><td>Ansicht: hinter dem Ball / von oben · im Flug: Landekamera an/aus</td></tr>
    <tr><td><kbd>F</kbd> halten</td><td>Schneller Vorlauf im Flug</td></tr>
    <tr><td><kbd>Q</kbd></td><td>Schlagart (beim Putter: Puttlänge)</td></tr>
    <tr><td><kbd>B</kbd>, <kbd>I</kbd><kbd>J</kbd><kbd>K</kbd><kbd>L</kbd></td><td>Spin-Treffpunkt</td></tr>
    <tr><td><kbd>Z</kbd> / <kbd>U</kbd></td><td>Replay des letzten Schlags / Mulligan (Übung) bzw. Ball unspielbar (Runde)</td></tr>
    <tr><td><kbd>E</kbd></td><td>Entfernungsmesser an/aus: Maus auf einen Punkt zeigt Distanz, Höhe, „spielt sich wie“, Untergrund, Rest zur Fahne und den passenden Schläger · Klick = dorthin zielen</td></tr>
    <tr><td><kbd>C</kbd> / Lochanzeige anklicken</td><td>Zählspiel: Scorekarte einblenden/ausblenden</td></tr>
    <tr><td><kbd>G</kbd></td><td>Grün lesen (Gefällepfeile) an/aus</td></tr>
    <tr><td><kbd>M</kbd> / <kbd>Tab</kbd></td><td>Minikarte groß/klein (Klick in der großen Karte = Ziel; schließen mit ✕, <kbd>Esc</kbd>, <kbd>M</kbd> oder Klick daneben)</td></tr>
    <tr><td><kbd>N</kbd> / 🔊 oben rechts</td><td>Ton aus/an</td></tr>
    <tr><td><kbd>H</kbd></td><td>Höhenlinien an/aus</td></tr>
    <tr><td><kbd>1</kbd>–<kbd>3</kbd></td><td>Auswahl beim Droppen</td></tr>
    <tr><td><kbd>R</kbd></td><td>Testgelände: Ball zurück auf den Abschlag · Putting-Grün: Station wiederholen</td></tr>
    <tr><td><kbd>T</kbd></td><td>Testgelände: Wind ändern (0 / 10 / 20 / 30 km/h)</td></tr>
    <tr><td><kbd>Esc</kbd> / <kbd>P</kbd></td><td>Pause</td></tr>
  </table>`,ib=`
  <h4>Touch</h4>
  <table>
    <tr><td>Mit einem Finger waagrecht wischen</td><td>Zielrichtung drehen</td></tr>
    <tr><td>Zwei Finger auseinander/zusammen</td><td>Zoom; zwei Finger verschieben = Kamera schwenken</td></tr>
    <tr><td>Großer Button rechts unten</td><td>Schlag</td></tr>
    <tr><td>▲ ▼ links</td><td>Schläger wechseln (▲ = längerer, ▼ = kürzerer)</td></tr>
    <tr><td>Schläger-Anzeige antippen</td><td>Liste aller Schläger mit Weite – direkt auswählen</td></tr>
    <tr><td>◉ Ansicht</td><td>hinter dem Ball / von oben · im Flug: Landekamera an/aus</td></tr>
    <tr><td>⏩ halten</td><td>Schneller Vorlauf im Flug</td></tr>
    <tr><td>▶ / ↺ / ⛔ oben</td><td>Replay / Mulligan (Übung) / Ball unspielbar (Runde)</td></tr>
    <tr><td>📏 Messen</td><td>Entfernungsmesser an/aus: Punkt im Bild antippen zeigt Distanz, Höhe, „spielt sich wie“, Rest zur Fahne und den Schläger – und zielt dorthin</td></tr>
    <tr><td>Lochanzeige oben links antippen</td><td>Zählspiel: Scorekarte einblenden (antippen schließt)</td></tr>
    <tr><td>Minikarte antippen</td><td>groß; in der großen Karte Ziel antippen, ✕ schließt</td></tr>
    <tr><td>🔊 oben rechts</td><td>Ton aus/an</td></tr>
    <tr><td>❚❚</td><td>Pause</td></tr>
  </table>
  <p>Größe der Buttons stellst du in den Optionen ein. Im Querformat siehst du mehr vom Platz.</p>`,ab=`
  <h4>Gamepad</h4>
  <table>
    <tr><td>Linker Stick, Steuerkreuz ←→</td><td>Zielrichtung drehen (Steuerkreuz = fein)</td></tr>
    <tr><td>LB / RB</td><td>Schläger wechseln (LB = längerer, RB = kürzerer)</td></tr>
    <tr><td>A</td><td>Schlag</td></tr>
    <tr><td>B</td><td>Abbrechen</td></tr>
    <tr><td>Rechter Stick ↑↓</td><td>Zoom</td></tr>
    <tr><td>Y</td><td>Ansicht: hinter dem Ball / von oben · im Flug: Landekamera an/aus</td></tr>
    <tr><td>Steuerkreuz ↓</td><td>Entfernungsmesser an/aus (misst den Punkt in der Bildmitte)</td></tr>
    <tr><td>RT halten</td><td>Schneller Vorlauf im Flug</td></tr>
    <tr><td>Start</td><td>Pause</td></tr>
  </table>`,ob=()=>Ef.filter(e=>!e.putter).map(e=>`<tr><td>${e.name}</td><td>≈ ${e.carry} m Carry · ${Math.round(e.speed*3.6)} km/h · ${e.launch}° · ${e.spin} U/min</td></tr>`).join(``),sb=[{id:`controls`,title:`Steuerung`,html:e=>`<p>Das Gerät wechselt automatisch – je nachdem, was du zuletzt benutzt hast. Deine aktuelle Steuerung steht oben.</p>${(e===`touch`?[ib,rb,ab]:e===`gamepad`?[ab,rb,ib]:[rb,ib,ab]).join(``)}
        <p><b>Kamera</b>: In den Optionen stellst du <b>Kamerahöhe</b> (tief/normal/hoch) und <b>Kameraabstand</b> (nah/normal/weit) für das Zielen und das Verfolgen des Balls ein; Zoomen (Mausrad, zwei Finger) kommt dazu.</p>`},{id:`round`,title:`Zählspiel`,html:e=>`
      <p><b>Längsee Golf</b> ist ein 18-Loch-Platz (Par 72), <b>inspiriert vom Golfclub St. Veit-Längsee</b> in Kärnten – nachgebaut aus
        offenen Karten- und Höhendaten. Kein offizielles Produkt des Clubs.</p>
      <h4>Runde starten</h4>
      <p>Titelmenü → <b>Runde spielen</b>: Abschlag wählen (Weiß, Gelb = Herren, Blau, Rot = Damen) und 18 Löcher, vordere oder hintere 9.
        Vor jedem Loch zeigt ein Banner Nummer, Par, Länge, Namen und eine kurze Beschreibung; die Kamera fliegt vom Abschlag zur Fahne
        (${e===`touch`?`Schlag-Button`:`Klick oder Leertaste`} überspringt, abschaltbar in den Optionen).</p>
      <p>Jedes Loch hat eigenen <b>Wind</b> (bis 30 km/h, leichte Böen) und eine von drei <b>Fahnenpositionen</b>.</p>
      <h4>Zählen</h4>
      <p>Oben links: Loch, Par, Schlag und Stand zum Par (E = even). Strafschläge (Wasser, Aus) zählen mit. Nach dem Einlochen
        erscheint das Ergebnis (Birdie, Par, Bogey …) und es geht zum nächsten Loch. <b>Pausemenü → Scorekarte</b> zeigt alle Löcher.</p>
      <p>Mulligan, Zurücksetzen und die Wind-Taste gibt es im Zählspiel nicht – Replay schon.</p>
      <h4>Spielform und Vorgabe</h4>
      <p>Beim Start wählst du die <b>Spielform</b> und deine <b>Spielvorgabe</b> (Handicap-Schläge 0–54, bei 9 Löchern zählt die Hälfte).
        Die Vorgabe verteilt Extraschläge nach der Schwierigkeit der Löcher (Handicap-Reihenfolge der Scorekarte): bei Vorgabe 18 einer auf jedem Loch,
        darüber zwei auf den schwersten. Oben links steht „(Vorgabe +1)“, auf der Scorekarte ein Punkt • je Vorgabeschlag.</p>
      <ul>
        <li><b>Zählspiel</b>: alle Schläge zählen, Stand zum Par (Brutto).</li>
        <li><b>Stableford</b>: Punkte je Loch nach dem Netto-Ergebnis (Schläge minus Vorgabe): Netto-Par 2, Birdie 3, Eagle 4, Bogey 1, schlechter 0.
          Ist kein Punkt mehr möglich (Netto-Doppel-Bogey), wird der Ball automatisch aufgenommen – außer der Höchstwert steht in den Optionen auf „aus“.</li>
        <li><b>Lochspiel gegen Par</b>: Jedes Loch spielst du gegen das Netto-Par – darunter gewonnen (+), gleich geteilt (=), darüber verloren (−).
          Stand: „2 auf“, „All Square“ oder „1 ab“. Ein aufgenommener Ball verliert das Loch.</li>
      </ul>
      <p><b>Höchstwert</b> (Optionen, Standard Triple-Bogey = Par + 3): Wer ihn erreicht, ohne eingelocht zu haben, nimmt den Ball automatisch auf; eingetragen wird der Höchstwert (auf der Scorekarte mit °). Im Pausemenü kannst du den Ball auch vorher aufnehmen. Die <b>Scorekarte</b> blendest du jederzeit mit <kbd>C</kbd> oder durch Antippen der Lochanzeige ein.</p>
      <p><b>Lochrückblick</b>: Am Ende jedes Lochs zeigt die große Karte alle Schläge als nummerierte Linien (gelb = volle Schläge, weiß = Putts), daneben Schläger, Carry (Gesamtweite) und wo der Ball lag. Klick, Leertaste oder „Weiter“ geht zum nächsten Loch, sonst nach 14 Sekunden automatisch. Abschaltbar in den Optionen.</p>
      <h4>Speichern</h4>
      <p>Die Runde wird nach jedem Schlag gespeichert. Über „Zum Hauptmenü“ unterbrechen, im Titelmenü <b>Fortsetzen</b>.</p>
      <h4>Rundenende und Statistik</h4>
      <p>Am Ende: Scorekarte mit Schlägen, Putts, Fairways, Grüns in Regulation und längstem Drive. Titelmenü → <b>Statistik</b>:
        Bestscore (18/vordere/hintere 9), Fairway- und Grün-Quote, Putts pro Loch, längster Drive, <b>nächster zur Fahne</b> (Abschlag auf einem Par 3, der auf dem Grün liegen bleibt), Bestscore je Loch, letzte Runden und ein <b>geschätztes Handicap</b> (ab 3 Runden, Näherung an das World Handicap System:
        die besten Ergebnisse der letzten 20 Runden zählen, Par als Platzwert, 9-Loch-Runden doppelt; ▼/▲ zeigt die Änderung durch die letzte Runde).</p>
      <h4>Minikarte und Höhenlinien</h4>
      <p>Oben links die <b>Minikarte</b> des Lochs (Spielrichtung nach oben) mit Ball, Fahne und Landepunkt samt Entfernungen.
        ${e===`kbm`?`<kbd>M</kbd>/<kbd>Tab</kbd> oder Klick`:`Antippen`} vergrößert sie; in der großen Karte setzt ein ${e===`touch`?`Tippen`:`Klick`} das Ziel,
        ${e===`touch`?`Tippen`:`ein Klick`} an den Rand schließt sie.
        ${e===`kbm`?`<kbd>H</kbd> blendet <b>Höhenlinien</b> im Gelände ein (alle 0,5 m, kräftig alle 2,5 m).`:`Höhenlinien gibt es mit der Taste H.`}</p>
      <h4>Rundflug</h4>
      <p><b>Pausemenü → Rundflug</b>: frei über den Platz fliegen und alles ansehen – Bahnen, Grüns, Clubhaus, Häuser. ${e===`kbm`?`<kbd>W</kbd>/<kbd>A</kbd>/<kbd>S</kbd>/<kbd>D</kbd> fliegen, Maus ziehen = umsehen, <kbd>E</kbd>/<kbd>Q</kbd> höher/tiefer, <kbd>Shift</kbd> schneller, Mausrad vor/zurück, <kbd>Esc</kbd> zurück zum Ball.`:e===`touch`?`Ziehen = umsehen, zwei Finger spreizen = vorwärts, zwei Finger schieben = verschieben, Knöpfe rechts unten: vor/zurück, höher/tiefer, Ende.`:`Linker Stick fliegt, rechter Stick sieht sich um, Trigger höher/tiefer, B oder Start beendet.`} Je höher, desto schneller.</p>
      <h4>Ausstattung</h4>
      <p>Neben jedem Abschlag: Schild mit Lochnummer, Infotafel, Ballwascher, Mistkübel und Bank. Auf Par 4 und 5 zeigen
        <b>Entfernungspfähle</b> am rechten Fairwayrand die Entfernung zur Grünmitte: <b style="color:#e0453a">rot 100 m</b>,
        <b>weiß 150 m</b>, <b style="color:#4a7be7">blau 200 m</b>.</p>
      <h4>Gebäude</h4>
      <p>Clubhaus, Halfway-Haus und die Häuser rund um den Platz stehen nach den OpenStreetMap-Grundrissen. Ein Ball prallt von Wänden ab
        und rollt von Dächern herunter.</p>
      <h4>Quellen</h4>
      <p><em>Karten © OpenStreetMap-Mitwirkende (ODbL) · Höhen: BEV – Bundesamt für Eich- und Vermessungswesen (CC BY 4.0) ·
        Luftbild-Abgleich: basemap.at (CC BY 4.0)</em></p>`},{id:`shot`,title:`3-Klick-Schlag`,html:e=>`
      <p>Die <b>Schlagleiste</b> ist ein Bogen unten in der Mitte. Bedienung mit <b>${e===`touch`?`Schlag-Button`:e===`gamepad`?`A`:`Leertaste oder Linksklick`}</b>:</p>
      <table>
        <tr><td>Klick 1</td><td>Schwung beginnt – der Zeiger läuft von rechts unten über den Bogen nach links (100 %) und pendelt hin und her, bis du klickst.</td></tr>
        <tr><td>Klick 2</td><td>legt die <b>Kraft</b> fest. Der rote Bereich hinter 100 % ist <b>Überschwung</b> (bis 110 %):
          etwas mehr Weite, aber die grüne Zone wird schmaler und Fehler wirken stärker. Ohne Klick pendelt der Zeiger einfach weiter.</td></tr>
        <tr><td>Klick 3</td><td>Der Zeiger läuft (schneller) zurück. Triff die <b>grüne Zone</b> rechts unten – der weiße Strich in der Mitte ist „Perfekt“. Zu schnell? Optionen → <b>Schwungmesser</b>: Leicht (Standard) läuft 40 % langsamer mit 30 % breiterer Zone, Schwer ist schneller und schmaler.</td></tr>
      </table>
      <h4>Genauigkeit (Rechtshänder)</h4>
      <table>
        <tr><td>zu früh (Zeiger noch über der Zone)</td><td>Ball startet rechts und krümmt nach rechts: <b>Push</b>, weit daneben <b>Slice</b></td></tr>
        <tr><td>zu spät (Zeiger schon darunter)</td><td>Ball startet links und krümmt nach links: <b>Pull</b>, weit daneben <b>Hook</b></td></tr>
        <tr><td>in der Zone</td><td>nur kleine Abweichung, proportional zum Abstand von der Mitte</td></tr>
      </table>
      <p>Linkshänder (Optionen): alles gespiegelt. Außerhalb der Zone verliert der Ball zusätzlich Geschwindigkeit.
        Verpasst du Klick 3 ganz, wird es ein kräftiger Hook.</p>
      <p><b>Abbrechen</b> geht, solange Klick 2 noch nicht gesetzt ist: ${e===`kbm`?`Rechtsklick, <kbd>X</kbd> oder <kbd>Backspace</kbd>`:e===`gamepad`?`B`:`✕-Button oben`}.</p>
      <h4>Tempo und Zone</h4>
      <p>Der Driver hat den schnellsten Zeiger und die schmalste Zone, Wedges sind langsamer und gutmütiger.
        Aus dem <b>Rough</b>, dem <b>Bunker</b>, von <b>Hanglagen</b> und mit dem <b>Flop</b> wird die Zone schmaler.</p>
      <p>Die Kraft wirkt ungefähr linear auf die Weite: 50 % ≈ halbe Weite. Der weiße Ring vor dir zeigt den Landepunkt
        bei 100 % und perfektem Treffer (mit Wind, Spin, Schlagart und Lage).</p>
      <h4>Schläger (100 %, windstill, eben)</h4>
      <table>${ob()}</table>
      <p>Der Schläger wird automatisch vorgeschlagen: der kürzeste, der die Fahne erreicht (auf dem Grün der Putter).
        Die Weiten sind <b>Carry</b> (Flug) – dazu kommt das Ausrollen.</p>`},{id:`spin`,title:`Spin & Schlagart`,html:e=>`
      <h4>Treffpunkt am Ball (Spin)</h4>
      <p>Der kleine <b>Ball links unten</b> zeigt, wo du den Ball triffst: ${e===`touch`?`antippen oder`:`anklicken oder`} den roten Punkt ziehen.
        ${e===`kbm`?`Tasten: <kbd>I</kbd> oben, <kbd>K</kbd> unten, <kbd>J</kbd> links, <kbd>L</kbd> rechts; <kbd>B</kbd> schaltet Voreinstellungen durch.`:e===`gamepad`?`Gamepad: Steuerkreuz ↑ schaltet Voreinstellungen durch (kein Spin, Backspin, Topspin, Draw, Fade).`:``}</p>
      <table>
        <tr><td>unten (Backspin)</td><td>bis +30 % Spin: höherer Ball, stoppt auf dem Grün schneller oder zieht zurück</td></tr>
        <tr><td>oben (Topspin)</td><td>weniger Spin, flacher, rollt weiter</td></tr>
        <tr><td>links (Draw)</td><td>Ball krümmt nach links</td></tr>
        <tr><td>rechts (Fade)</td><td>Ball krümmt nach rechts</td></tr>
      </table>
      <h4>Schlagart</h4>
      <p>Knopf neben dem Spin-Ball${e===`kbm`?` oder <kbd>Q</kbd>`:e===`gamepad`?` oder X`:``}:</p>
      <table>
        <tr><td>Voll</td><td>normaler Schlag</td></tr>
        <tr><td>Halb (Pitch)</td><td>etwa 60 % Ballgeschwindigkeit, etwas höher, breitere Zone – für kurze Annäherungen</td></tr>
        <tr><td>Chip</td><td>Bump &amp; Run: flach, wenig Spin, rollt weit – ideal knapp neben dem Grün (Eisen und Wedges, ≈ 45 % Weite)</td></tr>
        <tr><td>Punch</td><td>flacher Ball mit wenig Spin, kaum windanfällig, rollt weiter</td></tr>
        <tr><td>Flop</td><td>nur Sand- und Lob Wedge: sehr hoch und kurz, landet weich – schmale Zone</td></tr>
        <tr><td>Explosion</td><td>nur aus dem Bunker mit Sand- oder Lob Wedge: Du triffst den Sand vor dem Ball. Im <b>Grünbunker</b> (bis 45 m zur Fahne) schlägt das Spiel automatisch Sand Wedge + Explosion vor. Wie beim Putt gibt die Leiste die <b>Weite</b> vor (6 / 10 / 15 / 20 / 30 / 40 m bei 100 %, mit Q weiterschalten). <b>Zu früh</b> = zu viel Sand: zu kurz, der Ball bleibt evtl. im Bunker. <b>Zu spät</b> = zu dünn: flach und weit übers Grün. Beim <b>Spiegelei</b> ist die Zone schmaler und der Ball kommt fast ohne Spin heraus – er rollt weit.</td></tr>
      </table>
      <p><b>Weite an der Schlagleiste</b>: Bei Pitch, Chip, Punch und Flop steht über der Leiste, wie weit der Schlag mit 100 % geht;
        beim Schwung zeigt sie zur Kraft die Weite – Carry, beim Chip die Gesamtweite mit Rollen (perfekt getroffen, eben, ohne Wind; Lage und Spin zählen mit).
        So spielst du kurze Schläge auf den Meter genau.</p>
      <h4>Lage</h4>
      <p>Links unten steht die Lage (Untergrund, Hangneigung). <b>Semi-Rough/Rough</b>: weniger Spin (Ball rollt mehr), im Rough
        etwas kürzer; Hölzer leiden stärker. <b>Bunker</b>: deutlich kürzer, wenig Spin; beim <b>Spiegelei</b> noch kürzer und schwerer.
        <b>Bergauf</b> fliegt der Ball höher und nach links, <b>bergab</b> flacher und nach rechts; liegt der Ball über den Füßen, geht er nach links.
        Der Driver vom Boden (nicht vom Tee) verliert Weite.</p>`},{id:`putt`,title:`Putten`,html:e=>`
      <p>Auf dem Grün wählt das Spiel den <b>Putter</b>. Die Leiste reicht dann nur bis 100 % (kein Überschwung) und
        ist <b>linear</b>: 100 % = die eingestellte <b>Puttlänge</b> auf ebenem Grün, 50 % = halbe Länge.</p>
      <p>Die Puttlänge wird passend zur Entfernung (und zur Steigung) vorgeschlagen (2, 4, 7, 10, 15, 20, 30 m) und steht über der Leiste;
        ${e===`kbm`?`<kbd>Q</kbd>`:e===`gamepad`?`X`:`der Knopf`} schaltet weiter. Während des Schwungs steht unter der Leiste die gewählte Länge in Metern.</p>
      <p>Die Genauigkeit wirkt nur auf die Richtung (zu früh = rechts vorbei, zu spät = links). Der kleine Ring zeigt, wo ein 100-%-Putt liegen bliebe.</p>
      <p><b>Grün lesen:</b> Bergauf brauchst du mehr Kraft, bergab weniger. Am Seitenhang bricht der Ball zur tieferen Seite –
        ziel entsprechend höher. Mittig fällt der Ball bis etwa 1,3 m/s ins Loch, am Rand nur langsamer, sonst Lip-out.</p>
      <p><b>Putt-Vorschau</b> (Hilfestufe): Das Spiel liest das Grün mit der echten Rollphysik und sucht den Putt, der fällt. Ein gelber <b>Zielstab</b> zeigt, wohin du zielen musst; oben steht z. B. „Break 0,8 m rechts zielen · Kraft ≈ 75 %“ – mit dieser Kraft auf der Leiste läuft der Ball knapp am Loch vorbei bzw. hinein. Die Puttlänge der Leiste wird passend zur gelesenen Stärke vorgeschlagen (bergauf länger). Anfänger sehen zusätzlich die ganze <b>Laufbahn</b> (gestrichelt) und den <b>Breakpunkt</b> (Ring), an dem der Ball am weitesten von der Geraden abweicht. Fortgeschrittene: nur Zielstab und Hinweis, Profi: nichts.</p>`},{id:`physics`,title:`Ballflug & Wind`,html:()=>`
      <p>Der Ball (45,9 g, Ø 42,7 mm) fliegt physikalisch berechnet: Schwerkraft, Luftwiderstand und
        <b>Magnus-Auftrieb</b> durch den Backspin – deshalb steigt ein guter Schlag erst an und fällt dann steil herab.
        Der Spin nimmt im Flug langsam ab.</p>
      <h4>Wind</h4>
      <p>Der Pfeil oben rechts zeigt, <b>wohin</b> der Wind weht (nach oben = in Schlagrichtung = Rückenwind).
        Gegenwind kostet mehr Weite, als Rückenwind bringt. Seitenwind versetzt den Ball.
        Oben weht es stärker als am Boden – hohe Bälle (Wedges) werden stärker verweht als flache. Leichte Böen ändern die Stärke.</p>
      <p>Den Wind sieht man auch im Bild: <b>Fahnen</b> hängen bei Flaute schlaff und flattern bei Sturm straff, <b>Bäume, Schilf und Gras</b> neigen und wiegen sich mit den Böen, ab etwa 10 km/h <b>wehen Blätter</b> über den Platz.</p>
      <h4>Aufprall und Rollen</h4>
      <p>Beim Aufprall drückt der Ball eine kleine Mulde in den Rasen, springt ab und rollt aus. Wie weit, hängt vom Untergrund ab:</p>
      <table>
        <tr><td>Fairway</td><td>Driver rollt ~20 m aus, Eisen 7 ~13 m, Wedges bleiben fast liegen</td></tr>
        <tr><td>Grün</td><td>weich: lange Eisen rollen 10–15 m, Wedges stoppen; viel <b>Backspin zieht den Ball zurück</b></td></tr>
        <tr><td>Rough</td><td>kaum Rollen, Spin wird vom Gras geschluckt</td></tr>
        <tr><td>Bunker</td><td>Ball bleibt fast sofort liegen; steiler Einschlag = <b>Spiegelei</b> (steckt im Sand)</td></tr>
        <tr><td>Weg, Fels</td><td>springt hoch und rollt weit</td></tr>
      </table>
      <p>Am <b>Hang</b> zieht die Schwerkraft: Putts brechen zur tieferen Seite, auf steilen Hängen rollt der Ball hinunter,
        in Mulden bleibt er liegen. Auf dem Grün gilt Stimp 10 (Standard).</p>
      <h4>Loch</h4>
      <p>Mittig fällt der Ball bis etwa 1,3 m/s hinein, am Rand nur bei weniger Tempo – sonst <b>Lip-out</b> (der Rand lenkt ihn ab)
        oder er rollt drüber. Trifft der Ball im Flug die Fahnenstange, prallt er ab.</p>
      <h4>Gelände</h4>
      <p>Bergauf landet der Ball früher (kürzerer Carry), bergab später. Höhenunterschied zur Fahne steht oben links (▲ höher, ▼ tiefer).</p>`},{id:`comfort`,title:`Hilfen & Komfort`,html:e=>`
      <h4>Spielt sich wie</h4>
      <p>Unter der Entfernung zur Fahne steht „spielt sich wie … m“, sobald Wind oder Höhenunterschied etwas ausmachen.
        Gerechnet wird mit der echten Flugphysik: bergauf und gegen den Wind länger, bergab und mit Rückenwind kürzer.
        Danach richtet sich auch der <b>Schlägervorschlag</b> (inklusive Lage, z. B. Rough).</p>
      <h4>Hilfestufe (Optionen)</h4>
      <table>
        <tr><td>Anfänger</td><td>Flugkurve mit Wind, gelbe <b>Streu-Ellipse</b> um den Landepunkt (so weit streuen Treffer am Rand der grünen Zone), gestrichelter <b>Rollweg</b>; Putt-Linie 4 m; Gefällepfeile auf dem Grün</td></tr>
        <tr><td>Fortgeschritten</td><td>nur der Landepunkt (weißer Ring); Putt-Linie 2 m; Gefällepfeile</td></tr>
        <tr><td>Profi</td><td>keine Hilfen</td></tr>
      </table>
      <h4>Putt-Hilfe und Grün lesen</h4>
      <p>Die hellblaue <b>Putt-Linie</b> zeigt die ersten Meter eines Putts, der genau bis zum Loch reichen würde – inklusive Bruch.
        Die <b>Gefällepfeile</b> zeigen bergab; je größer und röter, desto steiler. ${e===`kbm`?`<kbd>G</kbd> schaltet sie jederzeit an/aus.`:``}</p>
      <h4>Replay und Mulligan</h4>
      <p><b>Replay</b> (${e===`kbm`?`<kbd>Z</kbd>`:e===`touch`?`▶ oben`:`Taste Z`}) spielt den letzten Schlag noch einmal ab, ohne etwas zu ändern.
        <b>Mulligan</b> (${e===`kbm`?`<kbd>U</kbd>`:e===`touch`?`↺ oben`:`Pausemenü`}, auch im Pausemenü) nimmt den letzten Schlag zurück – nur in der Übung.</p>
      <h4>Schneller Vorlauf</h4>
      <p>${e===`kbm`?`<kbd>F</kbd> halten`:e===`touch`?`⏩ halten`:`RT halten`} spielt Flug und Rollen 3,5-mal so schnell ab.</p>
      <h4>Optionen</h4>
      <p><b>Musik</b>: ruhige Lounge-Musik (weiche Akkorde, E-Piano, Bass, Besen), wird im Spiel erzeugt und wechselt die Akkordfolgen; beim Schwung etwas leiser. <b>Umgebung</b>: Wind mit Böen, Blätterrauschen, Plätschern nahe am Wasser, Grillen, Vögel (Zwitschern, Amsel, ferner Kuckuck) und ferne Kuhglocken. Beide Regler in den Optionen (0 = aus).</p>
      <p><b>Schwunggeräusch</b>: Bei vollen Schlägen (Schlagart „Voll“ mit Hölzern, Eisen und Wedges) hörst du im Abschwung ein „Wusch“, das bis zum Treffmoment anschwillt – je mehr Kraft, desto lauter, mit Hölzern tiefer. Chip, Pitch, Punch, Flop und Putts bleiben leise.</p>
      <p><b>Wetter „Regen“</b> (Optionen): grauer Himmel, Dunst, Regentropfen und Regenrauschen, Tropfenkringel auf dem Wasser. Der Platz ist nass: Grüns rollen langsamer (Stimp −2), der Ball springt weniger ab, steckt eher im Boden und rollt kürzer aus – Carry bleibt gleich.</p>
      <p><b>Wasser</b> spiegelt den Himmel (je flacher der Blick, desto stärker), am Ufer laufen kleine Wellen. Fällt ein Ball hinein, spritzt es und eine Ringwelle breitet sich aus.</p>
      <p><b>Spuren</b>: Eisen und Wedges schlagen vom Rasen ein <b>Divot</b> (Erdstelle, das Rasenstück fliegt ein Stück nach vorn); landet ein angeflogener Ball auf dem Grün, bleibt eine kleine <b>Pitchmarke</b>. Beim nächsten Loch ist alles wieder repariert.</p>
      <p><b>Golfer</b>: Aussehen (Hemd, Hose, Kappe, Hautton) in den Optionen. Vor jedem Schlag macht er neben dem Ball einen Probeschwung und tritt dann an den Ball; im Schwung verlagert er das Gewicht; nach dem Einlochen holt er den Ball aus dem Loch.</p>
      <p><b>Grafik „Automatisch“</b>: Das Spiel misst die Bildrate und senkt bei Ruckeln (mehrere Sekunden unter ~47 FPS) eine Stufe – Hoch, Hoch (reduziert), Mittel, Mittel (reduziert), Niedrig. Läuft es lange flüssig, geht es wieder eine Stufe hinauf (am PC bis Hoch, am Handy bis Mittel). Die gefundene Stufe wird gemerkt; welche gerade gilt, steht in den Optionen. <b>FPS anzeigen</b> blendet die Bildrate ein.</p>
      <p><b>Grüngeschwindigkeit</b> (Stimp 7–13, Standard 10) und <b>Gimmie</b> (aus / 0,5 m / 1 m: kürzere Putts werden geschenkt und zählen als Schlag).</p>`},{id:`rules`,title:`Regeln & Strafen`,html:e=>`
      <p>Im Testgelände zählt oben links der <b>Schlag</b> (inklusive Strafschlägen). Lochst du ein, siehst du die Zahl der Schläge;
        <b>R</b> bzw. „Zurück zum Abschlag“ setzt die Zählung zurück.</p>
      <h4>Wasser (Penalty Areas)</h4>
      <p>Landet oder rollt der Ball ins Wasser, kostet das <b>1 Strafschlag</b>. Danach wählst du
        (${e===`touch`?`antippen`:e===`gamepad`?`A = erste Option`:`Taste 1–3, Enter/Leertaste = erste Option, oder anklicken`}):</p>
      <table>
        <tr><td>Zurück auf der Linie</td><td>hinter dem Wasser auf der Linie Fahne → Eintrittspunkt (das Wasser bleibt zwischen dir und der Fahne)</td></tr>
        <tr><td>Seitlich droppen</td><td>nur bei <b class="red">roten Pfählen</b> (Teich): bis 4 m neben dem Eintrittspunkt, nicht näher zur Fahne</td></tr>
        <tr><td>Schlag wiederholen</td><td>von der letzten Stelle (Schlag und Distanz)</td></tr>
      </table>
      <p>Der <b class="yel">Bach</b> (gelbe Pfähle) quert die Bahn bei rund 105 m; über die Holzbrücke am Weg kommst du trocken hinüber.
        Der <b class="red">Teich</b> liegt in der Mulde links bei 80 m.</p>
      <h4>Aus</h4>
      <p>Hinter den <b>weißen Pfählen</b> (links und rechts am Rand) ist Aus: 1 Strafschlag, der Ball kommt automatisch an die letzte Stelle zurück
        (Schlag und Distanz). Rollt er wieder herein, ist er im Spiel.</p>
      <h4>Bäume</h4>
      <p>Fliegt der Ball durch eine <b>Krone</b>, raschelt es und er wird stark gebremst und abgelenkt – oft fällt er fast senkrecht herunter.
        Trifft er den <b>Stamm</b>, prallt er zurück. Rechts der Bahn bei ~90 m steht eine Baumgruppe, vor dem Hügelgrün ein einzelner hoher Baum.</p>
      <h4>Ball unspielbar (Regel 19)</h4>
      <p>Liegt der Ball hinter einem Baum, im Unterholz oder ungünstig im Bunker, erklärst du ihn in der Runde für <b>unspielbar</b>
        (${e===`kbm`?`<kbd>U</kbd>`:e===`touch`?`⛔ oben`:`Pausemenü`}, auch im Pausemenü). Mit <b>1 Strafschlag</b> wählst du:
        <b>seitlich droppen</b> innerhalb von 2 Schlägerlängen, nicht näher zur Fahne (das Spiel sucht die beste Lage, nicht direkt an einem Stamm),
        <b>zurück auf der Linie</b> Fahne → Ball (so weit nötig, bis die Lage spielbar ist) oder <b>Schlag wiederholen</b> von der letzten Stelle.
        Im Bunker bleibt der Ball beim Droppen im Bunker. „Abbrechen“ (X) spielt ohne Strafe weiter.</p>
      <h4>Ball auf dem Weg (Regel 16)</h4>
      <p>Bleibt der Ball auf einem Weg liegen, bietet das Spiel <b>straflose Erleichterung</b> an: Der Ball kommt zum nächsten Punkt, an dem Ball
        und Stand nicht mehr auf dem Weg sind – nicht näher zur Fahne, nicht ins Grün oder in einen Bunker. Du kannst auch vom Weg spielen.</p>
      <h4>Stromleitung (Platzregel)</h4>
      <p>Über Längsee Golf läuft eine 110-kV-Leitung (u. a. Mast an Loch 4), am Rand 20-kV-Leitungen. Trifft der Ball einen <b>Mast oder ein Seil</b>,
        zählt der Schlag nicht: Er wird <b>straflos von derselben Stelle wiederholt</b>.</p>
      <h4>Gebäude</h4>
      <p>Von Wänden prallt der Ball ab, von Dächern rollt er herunter – gespielt wird, wo er liegt (oft im Aus).</p>`},{id:`range`,title:`Driving Range`,html:()=>`
      <p>Breite Übungswiese mit <b>Entfernungsfahnen</b> (weiß, links) und Schildern alle 50 m sowie vier <b>Zielgrüns</b>:
        rot 75 m, gelb 125 m, blau 175 m, weiß 225 m. Oben links steht die Entfernung zum Zielgrün, das zu deinem Schläger und deiner Richtung passt.</p>
      <p>Nach jedem Schlag erscheinen rechts die <b>Schlagdaten</b> (Carry, Gesamt, Abweichung, Apex, Ballgeschwindigkeit, Spin, Flugzeit),
        dann liegt der nächste Ball auf dem Abschlag – Richtung und Schläger bleiben.</p>
      <p><b>T</b> ändert den Wind (0/10/20/30 km/h, Richtung zufällig).</p>
      <h4>Nächster zur Fahne</h4>
      <p>Mit <b>R</b> (oder Pausemenü) startest du die Herausforderung auf das Zielgrün, das du gerade anpeilst: <b>5 Bälle</b>, gemessen wird,
        wo jeder Ball liegen bleibt (höchstens 60 m). Oben links stehen Ball, bester und Durchschnitt; am Ende der Durchschnitt mit deinem
        <b>Rekord je Grün</b>. R bricht ab.</p>
      <h4>Deine Schlägerweiten</h4>
      <p>Jeder volle Schlag ab 90 % Kraft (überall, nicht nur hier) wird mit einem perfekten 100-%-Schlag unter denselben Bedingungen verglichen – Wind, Höhe und Lage rechnen sich so heraus.
        Ab 5 Schlägen je Schläger zeigen Schlägerliste (●) und Schläger-Anzeige („deine“) deine typische Weite, und der Schlägervorschlag rechnet damit.
        Übersicht und Zurücksetzen in der <b>Statistik</b>, abschaltbar in den Optionen. Gemerkt werden die letzten 20 Schläge je Schläger; Treffer in Bäume, Gebäude und Leitungen zählen nicht.</p>`},{id:`putt`,title:`Putting-Grün`,html:()=>`
      <p>Großes Übungsgrün mit <b>neun Löchern</b>: leichtes Gefälle nach Süden, eine <b>Stufe</b> quer über das Grün, ein Buckel und eine Mulde.
        Nur am Ziel-Loch steht eine Fahne.</p>
      <p>Die <b>Stationen</b> wechseln reihum zwischen kurz (1,5–4 m), mittel (4–9 m) und lang (9–16 m), Loch und Richtung zufällig.
        Nach dem Einlochen – oder nach dem 3. Putt – geht es zur nächsten Station. <b>R</b> spielt dieselbe Station noch einmal.</p>
      <p>Oben links stehen Station, Entfernung und Putt, dazu deine <b>1-Putts</b> und der <b>Schnitt</b> (Putts je Station; nicht gelochte Stationen zählen 4).
        Putt-Vorschau, Grünlesen (G) und geschenkte Putts wirken wie auf dem Platz; die Grüngeschwindigkeit stellst du in den Optionen ein.</p>`},{id:`test`,title:`Testgelände`,html:()=>`
      <p>Abschlag im Süden, gespielt wird nach Norden. Schilder am Rand zeigen die Entfernung vom Abschlag (50–250 m).</p>
      <p>Die ersten ~150 m sind <b>flach</b>: Hier liest du die echten Weiten ab. Danach steigt ein <b>Hügel</b> um 9 m an,
        rechts (Osten) liegt ein <b>Querhang</b>, links eine flache Mulde.</p>
      <p><b>Rote Fahne:</b> flaches Grün bei 140 m mit leichter Stufe. <b>Gelbe Fahne:</b> Grün oben auf dem Hügel (≈ 245 m).</p>
      <p>Nach jedem Schlag spielst du von der Landestelle weiter. <b>R</b> setzt den Ball zurück auf den Abschlag,
        <b>T</b> ändert den Wind. Landet der Ball im Aus (außerhalb des Geländes), geht es zurück zum Abschlag.</p>
      <p>Lochst du ein, geht es zurück zum Abschlag. Wasser, Aus und Bäume: siehe „Regeln &amp; Strafen“.</p>`}],cb=class{root;input;cb;screen=`none`;back=`title`;helpPage=0;constructor(e,t,n){this.root=e,this.input=t,this.cb=n,e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act]`);t&&(Zd.ui(),this.act(t.dataset.act,t.dataset.arg))}),e.addEventListener(`input`,e=>this.onOption(e.target)),e.addEventListener(`change`,e=>this.onOption(e.target))}get isOpen(){return this.screen!==`none`}get current(){return this.screen}act(e,t){switch(e){case`start`:this.cb.start(t??`test`);break;case`title`:this.cb.toTitle();break;case`resume`:this.cb.resume();break;case`restart`:this.cb.restart();break;case`ntp`:this.cb.ntp?.();break;case`mulligan`:this.cb.mulligan();break;case`pickup`:this.cb.pickUp();break;case`resetClubDist`:window.confirm(`Deine gemessenen Schlägerweiten löschen? Danach gelten wieder die Tabellenweiten, bis je Schläger 5 neue volle Schläge gespielt sind.`)&&(this.cb.resetClubDist(),this.showStats());break;case`setup`:this.showRoundSetup();break;case`round`:{let e=this.root.querySelector(`[name=kind]`)?.value??`18`,t=this.root.querySelector(`[name=tee]`)?.value??`gelb`,n=this.root.querySelector(`[name=format]`)?.value??`stroke`,r=Math.max(0,Math.min(54,Math.round(Number(this.root.querySelector(`[name=hcp]`)?.value)||0)));X.roundFormat=n,X.hcp=r,Dd(),this.cb.startRound(e,t,n,r);break}case`continueRound`:this.cb.continueRound();break;case`scorecard`:this.showScorecard();break;case`flyover`:this.cb.flyover();break;case`stats`:this.showStats();break;case`help`:this.showHelp(t?Number(t):0);break;case`options`:this.showOptions();break;case`back`:this.back===`title`||this.screen===`stats`&&!this.cb.roundInfo()?this.showTitle():this.showPause()}}open(e,t){this.root.innerHTML=`<div class="panel ${t}">${e}</div>`,this.root.classList.add(`open`)}hide(){this.screen=`none`,this.root.classList.remove(`open`),this.root.innerHTML=``}showTitle(){this.screen=`title`,this.back=`title`;let e=Sm();this.open(`<h1>GOLF <span>ADVENTURE</span></h1>
       <p class="sub">Längsee Golf · 18 Löcher · Par 72</p>
       <div class="btns">
         ${e?`<button class="primary" data-act="continueRound">Fortsetzen<small>${e.kind===`18`?`18 Löcher`:e.kind===`front`?`Vordere 9`:`Hintere 9`}${e.format&&e.format!==`stroke`?` · ${_m[e.format]}`:``} · Loch ${e.holes[e.cur]+1}</small></button>`:``}
         <button class="${e?``:`primary`}" data-act="setup">Runde spielen<small>Längsee Golf · Zählspiel, Stableford oder Lochspiel</small></button>
         <button data-act="start" data-arg="range">Driving Range<small>Schläger einschlagen, Zielgrüns, Schlagdaten</small></button>
         <button data-act="start" data-arg="putt">Putting-Grün<small>Übungsputts auf neun Löchern, kurz bis lang</small></button>
         <button data-act="start" data-arg="test">Testgelände<small>Hindernisse, Hang, zwei Grüns zum Putten</small></button>
         <button data-act="stats">Statistik</button>
         <button data-act="help">Hilfe</button>
         <button data-act="options">Optionen</button>
       </div>
       <p class="rot-hint">Tipp: Im Querformat siehst du mehr vom Platz.</p>
       <p class="credit">Platz inspiriert vom Golfclub St. Veit-Längsee (kein offizielles Produkt). Karten © OpenStreetMap-Mitwirkende · Höhen © BEV (CC BY 4.0) · Luftbild-Abgleich basemap.at</p>`,`title`)}showRoundSetup(){this.screen=`setup`,this.back=`title`;let e=Sm();this.open(`<h2>Runde spielen</h2>
       <p class="sub">Längsee Golf – inspiriert vom Golfclub St. Veit-Längsee</p>
       <div class="opts">
         <label class="opt"><span>Abschlag</span><select name="tee">${Ip.map(e=>`<option value="${e.id}" ${e.id===`gelb`?`selected`:``}>${e.name}</option>`).join(``)}</select></label>
         <label class="opt"><span>Runde</span><select name="kind"><option value="18">18 Löcher</option><option value="front">Vordere 9 (1–9)</option><option value="back">Hintere 9 (10–18)</option></select></label>
         <label class="opt"><span>Spielform</span><select name="format">${[`stroke`,`stableford`,`match`].map(e=>`<option value="${e}" ${X.roundFormat===e?`selected`:``}>${_m[e]}</option>`).join(``)}</select></label>
         <label class="opt"><span>Spielvorgabe <small>(Handicap-Schläge, 0–54)</small></span><input name="hcp" type="number" min="0" max="54" step="1" value="${X.hcp}"></label>
       </div>
       <p class="sub">Stableford: Punkte je Loch (Netto-Par = 2). Lochspiel gegen Par: jedes Loch gegen Netto-Par gewinnen, teilen oder verlieren. Die Spielvorgabe verteilt Extraschläge nach der Schwierigkeit der Löcher (bei 9 Löchern die Hälfte).</p>
       ${e?`<p class="sub">Eine gespeicherte Runde wird dabei überschrieben.</p>`:``}
       <div class="btns row"><button data-act="title">Zurück</button><button class="primary" data-act="round">Abschlagen</button></div>`,`pause`)}showLoading(e){this.screen=`loading`,this.open(`<h2>${e}</h2><p class="sub">Gelände, Bäume und Wasser werden aufgebaut …</p>`,`pause`)}showScorecard(){let e=this.cb.roundInfo();e&&(this.screen=`scorecard`,this.open(`<h2>Scorekarte</h2>${Am(e.holes,e.round,e.round.tee)}
       <div class="btns row"><button data-act="back">Zurück</button></div>`,`help`))}showRoundEnd(e,t,n){this.screen=`end`,this.back=`title`;let r=um(t,e.map(e=>e.par)),i=hm(t,e),a=t.format??`stroke`,o=a===`stableford`?`<b>${i.points} Punkte</b> · `:a===`match`?`<b>${mm(i.match)}</b> gegen Par (${i.won} gewonnen, ${i.halved} geteilt, ${i.lost} verloren) · `:``;this.open(`<h2 class="win">Runde beendet</h2>
       <p class="sub">${o}${r.strokes} Schläge · ${vm(r.toPar)}${n?` · <b>neue Bestleistung!</b>`:``}</p>
       ${Am(e,t,t.tee)}
       <div class="btns row"><button data-act="stats">Statistik</button><button class="primary" data-act="title">Zum Titelmenü</button></div>`,`help`)}showStats(){this.screen=`stats`;let e=Tm(),t=(e,t)=>t?`${Math.round(e/t*100)} %`:`–`,n=(t,n)=>{let r=e.best[t];return`<tr><td>Bestscore ${n}</td><td>${r?`${r.strokes} (${vm(r.toPar)})`:`–`}</td></tr>`},r=Om(e.history),i=Om(e.history.slice(1)),a=r===null?`–`:`<b>${r.toFixed(1).replace(`.`,`,`)}</b>${i!==null&&Math.abs(r-i)>=.1?` <small>${r<i?`▼`:`▲`} ${Math.abs(r-i).toFixed(1).replace(`.`,`,`)} seit der letzten Runde</small>`:``}`;this.open(`<h2>Statistik</h2>
       <div class="help-body"><table>
         <tr><td>Runden</td><td>${e.rounds}</td></tr>
         <tr><td>Geschätztes Handicap<br><small>WHS-Näherung aus den letzten 20 Runden (beste zählen, Par als Platzwert), ab 3 Runden</small></td><td>${a}</td></tr>
         ${n(`18`,`18 Löcher`)}${n(`front`,`vordere 9`)}${n(`back`,`hintere 9`)}
         <tr><td>Fairways getroffen</td><td>${t(e.fairways,e.fairwayChances)}</td></tr>
         <tr><td>Grüns in Regulation</td><td>${t(e.gir,e.holesPlayed)}</td></tr>
         <tr><td>Putts pro Loch</td><td>${e.holesPlayed?(e.putts/e.holesPlayed).toFixed(2).replace(`.`,`,`):`–`}</td></tr>
         <tr><td>Längster Drive</td><td>${e.longestDrive?`${e.longestDrive} m`:`–`}</td></tr>
         <tr><td>Nächster zur Fahne<br><small>Abschlag auf einem Par 3, liegt auf dem Grün</small></td><td>${e.nearestPin?`${e.nearestPin.d.toFixed(1).replace(`.`,`,`)} m <small>(Loch ${e.nearestPin.hole})</small>`:`–`}</td></tr>
       </table>
       <h4>Bestscore je Loch</h4>
       <table><tr>${e.holeBest.map((e,t)=>`<td>${t+1}<br><b>${e??`–`}</b></td>`).join(``)}</tr></table>
       ${this.clubDistHtml()}
       ${e.history.length?`<h4>Letzte Runden</h4><table>${e.history.map(e=>`<tr><td>${new Date(e.date).toLocaleDateString(`de-AT`)}</td><td>${e.kind===`18`?`18 Löcher`:e.kind===`front`?`Vordere 9`:`Hintere 9`}</td><td>${e.strokes} (${vm(e.toPar)})${e.format===`stableford`?` · ${e.points} Pkt`:e.format===`match`?` · ${mm(e.match??0)}`:``}${e.format?` <small>(${_m[e.format]}, Vorgabe ${e.hcp??0})</small>`:``}</td></tr>`).join(``)}</table>`:``}
       </div>
       <div class="btns row"><button data-act="back">Zurück</button></div>`,`help`)}clubDistHtml(){let e=Nm(),t=Ef.filter(e=>!e.putter).map(t=>{let n=e[t.id]?.length??0,r=zm(e,t),i=r===null?``:` <small>(${r-t.carry>=0?`+`:``}${r-t.carry})</small>`;return`<tr><td>${t.name}</td><td>${t.carry} m</td><td>${r===null?`<small>${n}/${jm.minSamples} Schläge</small>`:`<b>${r} m</b>${i}`}</td><td>${n||`–`}</td></tr>`}).join(``),n=Object.values(e).some(e=>e.length>0);return`<h4>Deine Schlägerweiten (Carry)</h4>
       <p class="sub">Aus deinen vollen Schlägen ab 90 % Kraft (die letzten ${jm.keep} je Schläger), umgerechnet auf Windstille und ebenes Gelände. Ab ${jm.minSamples} Schlägen nutzen Schlägerliste und Schlägervorschlag deine Weite (abschaltbar in den Optionen).</p>
       <table><tr><th>Schläger</th><th>Tabelle</th><th>deine</th><th>Schläge</th></tr>${t}</table>
       ${n?`<div class="btns row"><button data-act="resetClubDist">Schlägerweiten zurücksetzen</button></div>`:``}`}showPause(){this.screen=`pause`,this.back=`pause`,this.open(`<h2>Pause</h2>
       <div class="btns">
         <button class="primary" data-act="resume">Weiter</button>
         ${this.cb.roundInfo()?`<button data-act="scorecard">Scorekarte</button><button data-act="mulligan">Ball unspielbar<small>1 Strafschlag: seitlich, zurück auf der Linie oder wiederholen (U)</small></button>${this.cb.canPickUp()?`<button data-act="pickup">Ball aufnehmen<small>Loch mit dem Höchstwert beenden (Optionen)</small></button>`:``}`:this.cb.isRange?.()?`<button data-act="ntp">Nächster zur Fahne<small>5 Bälle auf das angepeilte Zielgrün, Rekord je Grün (R)</small></button>`:`<button data-act="mulligan">Mulligan<small>letzten Schlag zurücknehmen (Übung)</small></button><button data-act="restart">Zurück zum Abschlag</button>`}
         <button data-act="flyover">Rundflug<small>frei über den Platz fliegen und alles ansehen</small></button>
         <button data-act="help">Hilfe</button>
         <button data-act="options">Optionen</button>
         <button data-act="title">Zum Hauptmenü${this.cb.roundInfo()?`<small>die Runde bleibt gespeichert</small>`:``}</button>
       </div>`,`pause`)}showHelp(e=this.helpPage){this.screen=`help`,this.helpPage=Math.max(0,Math.min(sb.length-1,e));let t=sb.map((e,t)=>`<button class="tab${t===this.helpPage?` on`:``}" data-act="help" data-arg="${t}">${e.title}</button>`).join(``),n=sb[this.helpPage];this.open(`<h2>Hilfe</h2>
       <nav class="tabs">${t}</nav>
       <div class="help-body">${n.html(this.input.device)}</div>
       <div class="btns row"><button data-act="back">Zurück</button></div>`,`help`)}showOptions(){this.screen=`options`;let e=(e,t,n=``)=>`<label class="opt"><span>${t}${n?`<small>${n}</small>`:``}</span>
         <input type="checkbox" data-opt="${e}" ${X[e]?`checked`:``}></label>`,t=(e,t)=>`<option value="${e}" ${X.quality===e?`selected`:``}>${t}</option>`,n=(e,t)=>`<option value="${e}" ${X.assist===e?`selected`:``}>${t}</option>`;this.open(`<h2>Optionen</h2>
       <div class="opts">
         <label class="opt"><span>Lautstärke</span>
           <input type="range" min="0" max="1" step="0.05" data-opt="volume" value="${X.volume}"></label>
         <label class="opt"><span>Musik<small>ruhige Lounge-Musik, im Spiel erzeugt (0 = aus)</small></span>
           <input type="range" min="0" max="1" step="0.05" data-opt="music" value="${X.music}"></label>
         <label class="opt"><span>Umgebung<small>Wind, Blätter, Vögel, Grillen, Wasser, ferne Kuhglocken</small></span>
           <input type="range" min="0" max="1" step="0.05" data-opt="ambience" value="${X.ambience}"></label>
         <label class="opt"><span>Grafik<small>Automatisch passt die Stufe an die Bildrate an · Pixeldichte, Schatten, Vegetation · Geländetextur und Bäume wirken beim nächsten Laden</small></span>
           <select data-opt="quality">${t(`auto`,X.quality===`auto`?`Automatisch (zurzeit: ${zd[Wd()].label})`:`Automatisch`)}${t(`low`,`Niedrig`)}${t(`medium`,`Mittel`)}${t(`high`,`Hoch`)}</select></label>
         <label class="opt"><span>Hilfestufe<small>Anfänger: Flugkurve, Streu-Ellipse, Rollweg, Putt-Linie 4 m, Gefällepfeile · Fortgeschritten: nur Landepunkt, Putt-Linie 2 m · Profi: keine Hilfen</small></span>
           <select data-opt="assist">${n(`beginner`,`Anfänger`)}${n(`advanced`,`Fortgeschritten`)}${n(`pro`,`Profi`)}</select></label>
         <label class="opt"><span>Schwungmesser<small>Leicht: Marker 40 % langsamer, Treffzone 30 % breiter · Schwer: schneller und schmaler · gilt für alle Schläge inkl. Putts</small></span>
           <select data-opt="meterLevel">${Object.keys(Fg).map(e=>`<option value="${e}" ${X.meterLevel===e?`selected`:``}>${Fg[e].name}</option>`).join(``)}</select></label>
         <label class="opt"><span>Kamerahöhe<small>beim Zielen und beim Verfolgen des Balls · tief: mehr Gefühl für Hänge, hoch: besserer Überblick</small></span>
           <select data-opt="camHeight">${[`low`,`normal`,`high`].map(e=>`<option value="${e}" ${X.camHeight===e?`selected`:``}>${{low:`Tief`,normal:`Normal`,high:`Hoch`}[e]}</option>`).join(``)}</select></label>
         <label class="opt"><span>Kameraabstand<small>Abstand hinter dem Ball (Mausrad zoomt zusätzlich)</small></span>
           <select data-opt="camDist">${[`near`,`normal`,`far`].map(e=>`<option value="${e}" ${X.camDist===e?`selected`:``}>${{near:`Nah`,normal:`Normal`,far:`Weit`}[e]}</option>`).join(``)}</select></label>
         ${e(`leftHanded`,`Linkshänder`,`spiegelt Hook/Slice und Hanglage`)}
         ${e(`flyover`,`Überflug vor jedem Loch`,`Kamera fliegt vom Abschlag zur Fahne – mit Klick überspringen`)}
         ${e(`holeReview`,`Rückblick am Lochende`,`alle Schläge auf der Karte mit Schläger und Weite – Klick geht weiter`)}
         ${e(`ownDistances`,`Eigene Schlägerweiten`,`Schlägerliste und -vorschlag nutzen deine gemessenen Weiten (Statistik), sobald je Schläger 5 volle Schläge da sind`)}
         <label class="opt"><span>Grüngeschwindigkeit<small>Stimp ${X.stimp} – höher = schneller (Standard 10)</small></span>
           <input type="range" min="7" max="13" step="0.5" data-opt="stimp" value="${X.stimp}"></label>
         <label class="opt"><span>Tageszeit<small>Sonnenstand, Lichtfarbe und Himmel</small></span>
           <select data-opt="daytime">${[[`morning`,`Morgen`],[`afternoon`,`Nachmittag`],[`evening`,`Abend`]].map(([e,t])=>`<option value="${e}" ${X.daytime===e?`selected`:``}>${t}</option>`).join(``)}</select></label>
         <label class="opt"><span>Wetter<small>bewölkt: weiches Licht, kaum Schatten, mehr Dunst · Regen: nasser Platz – langsamere Grüns, weniger Absprung und Ausrollen</small></span>
           <select data-opt="weather">${[[`sunny`,`sonnig`],[`cloudy`,`bewölkt`],[`rain`,`Regen`]].map(([e,t])=>`<option value="${e}" ${X.weather===e?`selected`:``}>${t}</option>`).join(``)}</select></label>
         <label class="opt"><span>Gimmie<small>kurze Putts im Testgelände automatisch einlochen (+1 Schlag)</small></span>
           <select data-opt="gimmie">${[0,.5,1].map(e=>`<option value="${e}" ${X.gimmie===e?`selected`:``}>${e===0?`aus`:`${String(e).replace(`.`,`,`)} m`}</option>`).join(``)}</select></label>
         <label class="opt"><span>Höchstwert je Loch<small>Zählspiel: Wer ihn erreicht, nimmt den Ball auf und schreibt den Höchstwert (° auf der Scorekarte) – auch per Pausemenü</small></span>
           <select data-opt="maxScore">${[[`off`,`aus`],[`double`,`Doppel-Bogey (Par + 2)`],[`triple`,`Triple-Bogey (Par + 3)`],[`x2`,`Doppel-Par`]].map(([e,t])=>`<option value="${e}" ${X.maxScore===e?`selected`:``}>${t}</option>`).join(``)}</select></label>
         <label class="opt"><span>Golfer<small>Hemd · Hose · Kappe · Hautton</small></span>
           <span class="opt-row">${[[`golferShirt`,O_.shirt],[`golferPants`,O_.pants],[`golferCap`,O_.cap],[`golferSkin`,O_.skin]].map(([e,t])=>`<select data-opt="${e}">${Object.entries(t).map(([t,[n]])=>`<option value="${t}" ${X[e]===t?`selected`:``}>${n}</option>`).join(``)}</select>`).join(``)}</span></label>
         ${e(`vibration`,`Vibration`,`nur Handy`)}
         ${e(`showFps`,`FPS anzeigen`)}
         <label class="opt"><span>Größe Touch-Buttons</span>
           <input type="range" min="0.8" max="1.4" step="0.05" data-opt="touchSize" value="${X.touchSize}"></label>
       </div>
       <div class="btns row"><button data-act="back">Zurück</button></div>`,`options`)}onOption(e){let t=e.dataset.opt;if(!t)return;let n=X;n[t]=e instanceof HTMLInputElement&&e.type===`checkbox`?e.checked:e instanceof HTMLInputElement&&e.type===`range`||t===`gimmie`?Number(e.value):e.value,Dd(),this.cb.settingsChanged()}},lb=72,ub=.32,db=.5,fb=e=>440*2**((e-69)/12),pb=[[[53,[0,4,7,11]],[52,[0,3,7,10]],[50,[0,3,7,10,14]],[48,[0,4,7,11]]],[[50,[0,4,7,11,14]],[47,[0,3,7,10]],[55,[0,4,7,11]],[57,[0,4,7,9]]],[[57,[0,3,7,10,14]],[53,[0,4,7,11]],[48,[0,4,7,11]],[55,[0,4,7,9]]],[[51,[0,4,7,11]],[48,[0,3,7,10,14]],[56,[0,4,7,11]],[58,[0,4,7,9]]]],mb=new class{ctx=null;out=null;dry=null;wet=null;noise=null;next=0;step=0;prog=0;duck=1;paused=!1;setup(){if(this.ctx)return!0;let e=Zd.context,t=Zd.output;if(!e||!t||e.state!==`running`)return!1;this.ctx=e,this.out=e.createGain(),this.out.gain.value=0,this.out.connect(t);let n=Math.floor(e.sampleRate*3.5),r=e.createBuffer(2,n,e.sampleRate);for(let e=0;e<2;e++){let t=r.getChannelData(e);for(let e=0;e<n;e++)t[e]=(Math.random()*2-1)*(1-e/n)**2.6}let i=e.createConvolver();i.buffer=r,this.wet=e.createGain(),this.wet.gain.value=.55,this.dry=e.createGain(),this.dry.gain.value=.75;let a=e.createBiquadFilter();a.type=`lowpass`,a.frequency.value=3200,this.dry.connect(a),this.wet.connect(i).connect(a),a.connect(this.out);let o=e.sampleRate;this.noise=e.createBuffer(1,o,e.sampleRate);let s=this.noise.getChannelData(0);for(let e=0;e<o;e++)s[e]=Math.random()*2-1;return this.next=e.currentTime+.3,this.prog=Math.floor(Math.random()*pb.length),!0}send(e,t){let n=this.ctx.createGain();n.gain.value=1-t*.5;let r=this.ctx.createGain();r.gain.value=t,e.connect(n).connect(this.dry),e.connect(r).connect(this.wet)}pad(e,t,n){let r=this.ctx,i=r.createGain();i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(.05,e+1.6),i.gain.setValueAtTime(.05,e+n-1.2),i.gain.linearRampToValueAtTime(1e-4,e+n+1.5);let a=r.createBiquadFilter();a.type=`lowpass`,a.frequency.setValueAtTime(500,e),a.frequency.linearRampToValueAtTime(1100,e+n*.5),a.frequency.linearRampToValueAtTime(600,e+n),a.Q.value=.4,a.connect(i),this.send(i,.7);for(let i of t)for(let t of[-7,7]){let o=r.createOscillator();o.type=`sawtooth`,o.frequency.value=fb(i),o.detune.value=t;let s=r.createGain();s.gain.value=.18,o.connect(s).connect(a),o.start(e),o.stop(e+n+1.6)}}keys(e,t,n){let r=this.ctx,i=r.createGain();i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(.09*n,e+.01),i.gain.exponentialRampToValueAtTime(1e-4,e+2.2),this.send(i,.6);let a=r.createOscillator();a.type=`sine`,a.frequency.value=fb(t),a.connect(i);let o=r.createOscillator();o.type=`triangle`,o.frequency.value=fb(t)*2;let s=r.createGain();s.gain.setValueAtTime(.25,e),s.gain.exponentialRampToValueAtTime(.01,e+.4),o.connect(s).connect(i);for(let t of[a,o])t.start(e),t.stop(e+2.3)}bass(e,t,n){let r=this.ctx,i=r.createOscillator();i.type=`sine`,i.frequency.value=fb(t);let a=r.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(.16,e+.04),a.gain.exponentialRampToValueAtTime(.05,e+n*.6),a.gain.exponentialRampToValueAtTime(1e-4,e+n),i.connect(a),this.send(a,.15),i.start(e),i.stop(e+n+.05)}brush(e,t,n){let r=this.ctx,i=r.createBufferSource();i.buffer=this.noise;let a=r.createBiquadFilter();a.type=n?`bandpass`:`highpass`,a.frequency.value=n?2200:7e3,a.Q.value=.7;let o=r.createGain(),s=n?.35:.06;o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.03*t,e+(n?.05:.004)),o.gain.exponentialRampToValueAtTime(1e-4,e+s),i.connect(a).connect(o),this.send(o,.35),i.start(e,Math.random()*.5),i.stop(e+s+.05)}kick(e){let t=this.ctx,n=t.createOscillator();n.frequency.setValueAtTime(110,e),n.frequency.exponentialRampToValueAtTime(45,e+.18);let r=t.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(.12,e+.008),r.gain.exponentialRampToValueAtTime(1e-4,e+.3),n.connect(r),this.send(r,.1),n.start(e),n.stop(e+.32)}setPaused(e){this.paused=e}setDuck(e){this.duck=e}update(){if(!this.setup())return;let e=this.ctx;if(this.paused){this.out.gain.setTargetAtTime(0,e.currentTime,.05),this.next=e.currentTime+.15;return}let t=X.music*ub*this.duck;if(this.out.gain.setTargetAtTime(t,e.currentTime,.8),X.music<=.001){this.next=e.currentTime+.2;return}let n=60/lb/2;for(this.next<e.currentTime-.5&&(this.next=e.currentTime+.1);this.next<e.currentTime+.4;)this.schedule(this.next,n),this.next+=n,this.step++}schedule(e,t){let n=this.step%64;n===0&&this.step>0&&(this.prog=(this.prog+1+Math.floor(Math.random()*2))%pb.length);let[r,i]=pb[this.prog][Math.floor(n/16)],a=n%8,o=n%16==0,s=e+(a%2==1?t*.12:0);if(o&&(this.pad(e,i.map(e=>r+e),t*16),this.bass(e,r-12,t*5)),a===5&&Math.random()<.6&&this.bass(s,r-12+(Math.random()<.5?7:12),t*2.5),Math.random()<db*(a===0?1.4:1)){let e=r+12+i[Math.floor(Math.random()*i.length)]+(Math.random()<.3?12:0);this.keys(s,e,.6+Math.random()*.4)}a===0&&this.kick(e),a===5&&Math.random()<.35&&this.kick(s),(a===2||a===6)&&this.brush(s,.8,!0),Math.random()<.7&&this.brush(s,a%2?.5:.8,!1)}},hb=null;async function gb(){return hb||=await tm(`./courses/laengsee`,Kd(X.quality).detail),hb}var _b=1/60,vb=.1,$=new nb(document.getElementById(`game`),document.getElementById(`hud`),document.getElementById(`touch`));$.loadTestGround();var yb=`title`;function bb(e){yb=e,document.body.classList.toggle(`playing`,e===`playing`),document.body.classList.toggle(`paused`,e===`paused`),e!==`playing`&&($.touch.releaseAll(),$.input.releaseAll())}function xb(e){document.body.classList.remove(`dev-kbm`,`dev-touch`,`dev-gamepad`),document.body.classList.add(`dev-${e}`)}xb($.input.device),$.input.onDeviceChange(e=>{xb(e),Sb.current===`help`&&Sb.showHelp()});var Sb=new cb(document.getElementById(`overlay`),$.input,{start(e){Zd.unlock(),$.input.device===`touch`&&Ad(),$.loadCourse(e===`range`||e===`putt`?e:`test`),Sb.hide(),bb(`playing`)},toTitle(){Sb.showTitle(),bb(`title`)},resume(){Zd.unlock(),Sb.hide(),bb(`playing`)},flyover(){Zd.unlock(),Sb.hide(),bb(`playing`),$.startFly()},restart(){$.resetToTee(),Sb.hide(),bb(`playing`)},startRound(e,t,n,r){Zd.unlock(),$.input.device===`touch`&&Ad(),Sb.showLoading(`Lade Längsee Golf …`),gb().then(i=>{let a=sm(e,t,i.data.holes.map(e=>e.pins.length),void 0,n,r);$.startRound(i,a),Sb.hide(),bb(`playing`)})},continueRound(){let e=Sm();e&&(Zd.unlock(),$.input.device===`touch`&&Ad(),Sb.showLoading(`Lade Längsee Golf …`),gb().then(t=>{$.startRound(t,e),Sb.hide(),bb(`playing`)}))},roundInfo(){return $.round&&$.real?{holes:$.real.data.holes,round:$.round}:null},resetClubDist(){Fm(),$.clubDist={}},canPickUp(){return $.canPickUp},pickUp(){$.pickUp(),Sb.hide(),bb(`playing`)},isRange(){return $.course.mode===`range`},ntp(){$.input.press(`reset`),Sb.hide(),bb(`playing`)},mulligan(){$.input.press(`undo`),Sb.hide(),bb(`playing`)},settingsChanged(){$.applySettings()}});$.onRoundEnd=()=>{let e=$.round,t=$.real;if(!e||!t)return;let n=t.data.holes.map(e=>e.par),r=Tm().best[e.kind];Em(e,t.data.holes),Cm();let i=um(e,n);setTimeout(()=>{bb(`paused`),Sb.showRoundEnd(t.data.holes,e,!r||i.toPar<r.toPar)},1500)};function Cb(){yb===`playing`&&(bb(`paused`),Sb.showPause())}Sb.showTitle(),bb(`title`),document.addEventListener(`visibilitychange`,()=>{document.hidden?(Cb(),Zd.suspend()):Zd.resume()}),window.addEventListener(`resize`,()=>$.resize()),window.visualViewport?.addEventListener(`resize`,()=>$.resize());var wb=performance.now(),Tb=0,Eb=0,Db=0,Ob=window.devicePixelRatio;function kb(e){let t=(e-wb)/1e3,n=Math.min(vb,t);if(wb=e,Eb++,Db+=n,Db>=.5&&($.fps=Eb/Db,Eb=0,Db=0),yb===`playing`){if($.input.consume(`pause`))$.fly?$.stopFly():$.minimap.close()||Cb();else for(Tb+=n;Tb>=_b;)$.tick(_b),Tb-=_b}else $.input.poll(),yb===`paused`&&$.input.consume(`pause`)&&(Sb.current===`pause`?(Sb.hide(),bb(`playing`)):Sb.showPause()),$.input.endTick(),$.input.takeSwings(),Tb=0;mb.setPaused(yb===`paused`),mb.setDuck($.phase===`swing`?.55:1),mb.update(),window.devicePixelRatio!==Ob&&(Ob=window.devicePixelRatio,$.resize()),$.render(yb===`playing`?Tb/_b:1,n),$.measureFrame(t,yb===`playing`&&document.visibilityState===`visible`&&document.hasFocus()),requestAnimationFrame(kb)}requestAnimationFrame(kb),window.game=$,window.music=mb;for(let e of[`pointerdown`,`keydown`])window.addEventListener(e,()=>Zd.unlock(),{once:!0,capture:!0});