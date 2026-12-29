import{A as c,B as io,F as hd,H,I as i,L as a,M as o,N as s,P as e,R as l,U as u,V as d,a as f,i as p,j as m,n as h,r as g,t as _,z as v}from"./index-3Ecsid5k.js";function y(e,t,n,r){let i=Math.imul(e,668265261)^Math.imul(t,374761393)^Math.imul(n,0x9e3779b1)^r;return i=Math.imul(i^i>>>15,0x85ebca6b),(((i=Math.imul(i^i>>>13,0xc2b2ae35))^i>>>16)>>>0)/4294967296}var b=e=>e*e*e*(e*(e*6-15)+10);function x(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=b(e-r),o=b(t-i),s=y(r,i,0,n),c=y(r+1,i,0,n),l=y(r,i+1,0,n),u=y(r+1,i+1,0,n);return s+(c-s)*a+(l-s)*o+(s-c-l+u)*a*o}function S(e,t,n,r){let i=Math.floor(e),a=Math.floor(t),o=Math.floor(n),s=b(e-i),c=b(t-a),l=b(n-o),u=e=>{let t=y(i,a,e,r),n=y(i+1,a,e,r),o=y(i,a+1,e,r),l=y(i+1,a+1,e,r);return t+(n-t)*s+(o-t)*c+(t-n-o+l)*s*c},d=u(o);return d+(u(o+1)-d)*l}var C=14,w=48,T=336,E=2.4,D=(e,t,n)=>e+(t-e)*n,O=(e,t,n)=>{let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n*.25},k=class{seed;shelters=[];dens=[];heads=[];deep;spires=[];vents=[];bones=[];reefDens;solidBones=!0;rocks=[];tubes=[];bins=Array.from({length:2304},()=>({rocks:[],tubes:[],bones:[]}));constructor(e){this.seed=e|0;let t=new i(e^1514),n=t.range(0,a),r=n+a*.6;this.deep={x:Math.sin(r)*m.distance,z:Math.cos(r)*m.distance,angle:r,floor:m.floor};let o=(e,n,r)=>this.head(t,Math.cos(e)*n,Math.sin(e)*n,r);for(let e=0;e<5;e++)o(n+e/5*a+t.range(-.2,.2),t.range(27,34),t.range(6.5,8.5));for(let e=0;e<8;e++)o(n+(e+.5)/8*a+t.range(-.15,.15),t.range(60,78),t.range(7.5,11));this.arch(t,n+a*.1);for(let e=0;e<46;e++){let e=t.range(0,a),n=t.range(14,94),r=Math.cos(e)*n,i=Math.sin(e)*n,o=t.range(.9,2.6);this.addRock({x:r,y:this.height(r,i)+o*.2,z:i,r:o,sy:t.range(.6,.95)})}this.reefDens=this.dens.length,this.abyss(new i(e^704085))}abyss(e){let{deep:t}=this;t.floor=this.height(t.x,t.z);let n=e.range(0,a);for(let r=0;r<7;r++){let i=n+r/7*a+e.range(-.14,.14),o=e.range(57,68),s=t.x+Math.cos(i)*o,c=t.z+Math.sin(i)*o;this.head(e,s,c,e.range(6.5,9),this.height(s,c)+e.range(22,46),!0)}let r=Math.atan2(-t.z,-t.x);for(let n of[-1,1]){let i=r+n*e.range(.34,.5),a=t.x+Math.cos(i)*100,o=t.z+Math.sin(i)*100,s=this.height(a,o);this.head(e,a,o,e.range(7,8.5),s+e.range(15,21),!0)}for(let r=0;r<4;r++){let i=n+(r+.5)/4*a+e.range(-.2,.2),o=e.range(36,44),s=t.x+Math.cos(i)*o,c=t.z+Math.sin(i)*o;for(let t=0;t<3;t++){let n=e.range(0,a),r=t?e.range(3,5):0,i=s+Math.cos(n)*r,o=c+Math.sin(n)*r,l=this.height(i,o),u=e.range(5,11)*(t?.6:1),d=Math.ceil(u/1.1),f=i,p=o;for(let t=0;t<=d;t++)f+=e.range(-.3,.3),p+=e.range(-.3,.3),this.addRock({x:f,y:l+u*t/d-.6,z:p,r:2.1*(1-t/d*.42)*e.range(.9,1.15),sy:.95});this.vents.push({x:f,y:l+u+.5,z:p,r:.8})}}for(let n=0;n<60;n++){let n=e.range(0,a),r=e.range(26,88),i=t.x+Math.cos(n)*r,o=t.z+Math.sin(n)*r,s=e.range(.8,3);this.addRock({x:i,y:this.height(i,o)+s*.15,z:o,r:s,sy:e.range(.55,.95)})}this.skeleton(e,n+.9)}skeleton(e,t){let{deep:n}=this,r=n.x+Math.cos(t)*25,i=n.z+Math.sin(t)*25,a=-Math.sin(t),o=Math.cos(t),s=Math.cos(t),c=Math.sin(t),l=(e,t,n)=>{let l=r+a*e+s*t,u=i+o*e+c*t;return[l,this.height(l,u)+n,u]},d=(e,t,n,r)=>this.addBone({ax:e[0],ay:e[1],az:e[2],bx:t[0],by:t[1],bz:t[2],r:n,kind:r}),f=e=>l(e,Math.sin(e*.09)*1.2,7.6*u(-22,4,e)+.5);for(let e=0;e<27;e++){let t=13-e*1.32,n=f(t),r=f(t-.78),i=.74*u(-26,-6,t)+.2;d(n,r,i,1),e%2==0&&d([n[0],n[1]+i*.6,n[2]],[n[0]-a*.7,n[1]+i*2.7,n[2]-o*.7],i*.26,0)}for(let t=0;t<11;t++){let n=11.4-t*1.65,r=f(n),i=5.3*Math.sin(Math.PI*(.3+t/11*.55));for(let t of[1,-1]){let a=e.chance(.82)?5:2,o=r;for(let e=1;e<=a;e++){let a=e/5,s=l(n-a*.9,t*i*Math.sin(a*2.5)**.8,0),c=D(r[1],s[1]+.1,1-Math.cos(a*Math.PI*.5)),u=[s[0],c,s[2]];d(o,u,.36*(1-a*.35),0),o=u}}}d(l(16.5,.3,4.4),l(27,.8,1.7),2.1,2),d(l(15,0,6.4),l(17.5,.2,6.2),2.7,2);for(let e of[1,-1])d(l(16,e*1.9,1.3),l(28.5,.8+e*.35,.55),.46,0)}addBone(e){this.bones.push(e);let t=e.r+1.5;this.fill(Math.min(e.ax,e.bx)-t,Math.max(e.ax,e.bx)+t,Math.min(e.az,e.bz)-t,Math.max(e.az,e.bz)+t,`bones`,this.bones.length-1)}bounds(e,t,n){let{deep:r}=this,i=m.distance,a=r.x/i,o=r.z/i,s=v(e*a+t*o,0,i),c=1/0;for(let[i,l,u]of[[0,0,104],[a*s,o*s,m.passage],[r.x,r.z,m.radius]]){let r=i-e,a=l-t,o=Math.hypot(r,a),s=o-u;s>=c||(c=s,n[0]=o>.001?r/o:0,n[1]=o>.001?a/o:0)}return c}head(e,t,n,r,i,o=!1){let s=this.height(t,n),c=i??e.range(-13,-5.5),l=Math.max(3,Math.ceil((c-s)/(r*.62))+1);for(let i=0;i<l;i++){let a=i/(l-1),o=r*(1-a*.38)*e.range(.88,1.08);this.addRock({x:t+e.range(-1,1)*r*.3,y:s+(c-s)*a-o*.35,z:n+e.range(-1,1)*r*.3,r:o,sy:e.range(.7,.95)})}for(let i=0;i<6;i++){let o=i/6*a+e.range(-.4,.4),s=r*e.range(.35,.62),c=r*e.range(.9,1.45),l=t+Math.cos(o)*c,u=n+Math.sin(o)*c;this.addRock({x:l,y:this.height(l,u)+s*e.range(.1,.7),z:u,r:s,sy:e.range(.65,1)})}o?this.spires.push({x:t,y:(s+c)/2,z:n,r,top:c}):this.heads.push({x:t,y:(s+c)/2,z:n,r});let u=e.range(0,a),d=s+(c-s)*e.range(.3,.45),f=r*1.75,p=e.range(1.75,2.1),m=e.range(-1.4,1.4),h=Math.cos(u)*f,g=Math.sin(u)*f;this.addTube({ax:t-h,ay:d-m,az:n-g,bx:t,by:d,bz:n,r:p}),this.addTube({ax:t,ay:d,az:n,bx:t+h,by:d+m,bz:n+g,r:p}),this.addTube({ax:t,ay:d,az:n,bx:t,by:d+.7,bz:n,r:p+.7}),this.shelters.push({x:t,y:d,z:n,r:r*.95});let _=u+Math.PI/2+(e.chance(.5)?Math.PI:0)+e.range(-.3,.3),v=s+(c-s)*e.range(.4,.68),y=Math.cos(_),b=Math.sin(_),x=r*1.9;for(;x>r*.4&&this.sdf(t+y*x,v,n+b*x)>0;)x-=.25;let S={x:t+y*x,y:v,z:n+b*x,dx:y,dy:.08,dz:b};this.addTube({ax:S.x+y*1.2,ay:v,az:S.z+b*1.2,bx:t+y*r*.25,by:v-.5,bz:n+b*r*.25,r:.95}),this.dens.push(S)}arch(e,t){let n=Math.cos(t)*46,r=Math.sin(t)*46,i=-Math.sin(t),a=Math.cos(t),o=this.height(n,r);for(let t=0;t<=14;t++){let s=t/14*Math.PI,c=Math.cos(s)*10.5,l=Math.sin(s)*13.5;this.addRock({x:n+i*c+e.range(-.5,.5),y:o+l-.5,z:r+a*c+e.range(-.5,.5),r:e.range(2.2,3.1)+Math.abs(Math.cos(s))*1.3,sy:.92})}}addRock(e){this.rocks.push(e),this.fill(e.x-e.r-E-1,e.x+e.r+E+1,e.z-e.r-E-1,e.z+e.r+E+1,`rocks`,this.rocks.length-1)}addTube(e){this.tubes.push(e);let t=e.r+1.5;this.fill(Math.min(e.ax,e.bx)-t,Math.max(e.ax,e.bx)+t,Math.min(e.az,e.bz)-t,Math.max(e.az,e.bz)+t,`tubes`,this.tubes.length-1)}fill(e,t,n,r,i,a){let o=e=>v(Math.floor((e+T)/C),0,47);for(let s=o(n);s<=o(r);s++)for(let n=o(e);n<=o(t);n++)this.bins[s*w+n][i].push(a)}height(e,t){let n=this.seed,r=Math.hypot(e,t),i=-24.5+(x(e*.028+40,t*.028,n)-.5)*9+(x(e*.09,t*.09+9,n)-.5)*2.2;i+=u(26,4,r)*-1.5;let a=Math.max(0,r-104+10+(x(e*.05,t*.05,n+5)-.5)*14);if(i-=Math.min(60,a*.55+a*a*.035),a<=0)return i;let o=Math.hypot(e-this.deep.x,t-this.deep.z);if(o>150)return i;let s=99+(x(e*.03+11,t*.03,n+6)-.5)*34,c=u(s+17,s-17,o),l=c*4,d=Math.floor(l),f=(d+u(.25,.75,l-d))/4;return i-(c*.45+f*.55)*73+(x(e*.075,t*.075+30,n+7)-.5)*5*c*u(12,45,o)}rockness=0;sdf(e,t,n,r=this.height(e,n)){let i=Math.floor((e+T)/C),a=Math.floor((n+T)/C),o=(t-r)*(e*e+n*n<10816?.8:.5);if(this.rockness=0,i<0||a<0||i>=w||a>=w)return o;let s=this.bins[a*w+i],c=1e3;for(let r of s.rocks){let i=this.rocks[r],a=e-i.x,o=(t-i.y)/i.sy,s=n-i.z,l=Math.sqrt(a*a+o*o+s*s)-i.r;l<c+E&&(c=O(c,l*i.sy,E))}let l=o;if(c<6){let r=this.seed;c+=(S(e*.24,t*.24,n*.24,r)-.5)*2.6+Math.abs(S(e*.62,t*.62,n*.62,r+3)-.5)*1.5-.25,this.rockness=u(.9,-.9,c-o),l=O(o,c,1.3)}for(let r of s.tubes){let i=this.tubes[r],a=i.bx-i.ax,o=i.by-i.ay,s=i.bz-i.az,c=e-i.ax,u=t-i.ay,d=n-i.az,f=v((c*a+u*o+d*s)/(a*a+o*o+s*s),0,1),p=Math.hypot(c-a*f,u-o*f,d-s*f)-i.r;p<2&&(l=-O(-l,p,.9))}if(this.solidBones)for(let r of s.bones){let i=this.bones[r],a=i.bx-i.ax,o=i.by-i.ay,s=i.bz-i.az,c=e-i.ax,u=t-i.ay,d=n-i.az,f=v((c*a+u*o+d*s)/(a*a+o*o+s*s),0,1);l=Math.min(l,Math.hypot(c-a*f,u-o*f,d-s*f)-i.r)}return l}normal(e,t,n,r,i=.35){let a=this.sdf(e+i,t-i,n-i),o=this.sdf(e-i,t-i,n+i),s=this.sdf(e-i,t+i,n-i),c=this.sdf(e+i,t+i,n+i),l=a-o-s+c,u=-a-o+s+c,d=-a+o-s+c,f=Math.hypot(l,u,d)||1;return r[0]=l/f,r[1]=u/f,r[2]=d/f,r}reach(e,t,n,r,i,a,o,s=.2){let c=0;for(let l=0;l<40&&c<o;l++){let o=this.sdf(e+r*c,t+i*c,n+a*c)-s;if(o<.02)return c;c+=Math.max(.12,o*.8)}return Math.min(c,o)}shelterAt(e,t,n){for(let r of this.shelters){let i=e-r.x,a=t-r.y,o=n-r.z;if(i*i+o*o<r.r*r.r&&Math.abs(a)<4&&this.sdf(e,t,n)<3.4&&this.reach(e,t,n,0,1,0,9)<8.5)return r}return null}},A=1e3,j=1001,M=1002,N=1003,P=1004,ee=1005,te=1006,ne=1007,re=1008,ie=1009,ae=1010,oe=1011,se=1012,ce=1013,le=1014,ue=1015,de=1016,fe=1017,pe=1018,me=1020,he=35902,ge=35899,_e=1021,et=1022,tt=1023,nt=1026,rt=1027,it=1028,at=1029,ot=1030,st=1031,ct=1033,lt=33776,ut=33777,dt=33778,ft=33779,pt=35840,mt=35841,ht=35842,gt=35843,_t=36196,en=37492,tn=37496,F=37488,nn=37489,rn=37490,an=37491,I=37808,on=37809,L=37810,R=37811,sn=37812,cn=37813,ln=37814,un=37815,dn=37816,fn=37817,pn=37818,mn=37819,hn=37820,gn=37821,_n=36492,er=36494,tr=36495,nr=36283,rr=36284,ir=36285,ar=36286,or=2300,sr=2301,cr=2302,lr=2303,ur=2400,dr=2401,fr=2402,pr=3200,mr=3201,hr=`srgb`,gr=`srgb-linear`,_r=`linear`,ei=`srgb`,ti=7680,ni=35044,ri=35048,ii=`300 es`,ai=2e3;function oi(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var si={};function ci(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function li(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=li(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=li(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ui(...e){let t=e.join(` `);t in si||(si[t]=!0,z(...e))}var di={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},pi=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),mi=Math.PI/180,hi=180/Math.PI;function gi(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(pi[e&255]+pi[e>>8&255]+pi[e>>16&255]+pi[e>>24&255]+`-`+pi[t&255]+pi[t>>8&255]+`-`+pi[t>>16&15|64]+pi[t>>24&255]+`-`+pi[n&63|128]+pi[n>>8&255]+`-`+pi[n>>16&255]+pi[n>>24&255]+pi[r&255]+pi[r>>8&255]+pi[r>>16&255]+pi[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function _i(e,t,n){return(1-n)*e+n*t}function ea(e){return 2**Math.floor(Math.log2(e))}function ta(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var J=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},na=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ia.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ia.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ra.copy(this).projectOnVector(e),this.sub(ra)}reflect(e){return this.sub(ra.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ra=new U,ia=new na,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ui(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(aa.makeScale(e,t)),this}rotate(e){return ui(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(aa.makeRotation(-e)),this}translate(e,t){return ui(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(aa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},aa=new W,oa=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sa=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),G=function(){let e={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ca(e.r),e.g=ca(e.g),e.b=ca(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=la(e.r),e.g=la(e.g),e.b=la(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_r:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gr]:{primaries:t,whitePoint:r,transfer:_r,toXYZ:oa,fromXYZ:sa,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:hr},outputColorSpaceConfig:{drawingBufferColorSpace:hr}},[hr]:{primaries:t,whitePoint:r,transfer:ei,toXYZ:oa,fromXYZ:sa,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:hr}}}),e}();function ca(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function la(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ua,da=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ua===void 0&&(ua=oi(`canvas`)),ua.width=e.width,ua.height=e.height;let t=ua.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ua}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=oi(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ca(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ca(t[e]/255)*255):t[e]=ca(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},fa=0,pa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fa++}),this.uuid=gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ma(r[t].image)):e.push(ma(r[t]))}else e=ma(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ma(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?da.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var ha=0,ga=new U,_a=class e extends fi{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=j,i=j,a=te,o=re,s=tt,c=ie,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ha++}),this.uuid=gi(),this.name=``,this.source=new pa(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new J(0,0),this.repeat=new J(1,1),this.center=new J(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ga).x}get height(){return this.source.getSize(ga).y}get depth(){return this.source.getSize(ga).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case A:e.x-=Math.floor(e.x);break;case j:e.x=e.x<0?0:1;break;case M:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case A:e.y-=Math.floor(e.y);break;case j:e.y=e.y<0?0:1;break;case M:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_a.DEFAULT_IMAGE=null,_a.DEFAULT_MAPPING=300,_a.DEFAULT_ANISOTROPY=1;var eo=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=V(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},to=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:te,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new eo(0,0,e,t),this.scissorTest=!1,this.viewport=new eo(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new _a({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:te,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new pa(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},no=class extends to{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ro=class extends _a{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=N,this.minFilter=N,this.wrapR=j,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends _a{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=N,this.minFilter=N,this.wrapR=j,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ao=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/oo.setFromMatrixColumn(e,0).length(),i=1/oo.setFromMatrixColumn(e,1).length(),a=1/oo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(co,e,lo)}lookAt(e,t,n){let r=this.elements;return po.subVectors(e,t),po.lengthSq()===0&&(po.z=1),po.normalize(),uo.crossVectors(n,po),uo.lengthSq()===0&&(Math.abs(n.z)===1?po.x+=1e-4:po.z+=1e-4,po.normalize(),uo.crossVectors(n,po)),uo.normalize(),fo.crossVectors(po,uo),r[0]=uo.x,r[4]=fo.x,r[8]=po.x,r[1]=uo.y,r[5]=fo.y,r[9]=po.y,r[2]=uo.z,r[6]=fo.z,r[10]=po.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=oo.set(r[0],r[1],r[2]).length(),o=oo.set(r[4],r[5],r[6]).length(),s=oo.set(r[8],r[9],r[10]).length();i<0&&(a=-a),so.copy(this);let c=1/a,l=1/o,u=1/s;return so.elements[0]*=c,so.elements[1]*=c,so.elements[2]*=c,so.elements[4]*=l,so.elements[5]*=l,so.elements[6]*=l,so.elements[8]*=u,so.elements[9]*=u,so.elements[10]*=u,t.setFromRotationMatrix(so),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ai,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ai,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},oo=new U,so=new ao,co=new U(0,0,0),lo=new U(1,1,1),uo=new U,fo=new U,po=new U,mo=new ao,ho=new na,go=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ho.setFromEuler(this),this.setFromQuaternion(ho,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};go.DEFAULT_ORDER=`XYZ`;var _o=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},es=0,ts=new U,ns=new na,rs=new ao,is=new U,as=new U,os=new U,ss=new na,cs=new U(1,0,0),ls=new U(0,1,0),us=new U(0,0,1),ds={type:`added`},fs={type:`removed`},ps={type:`childadded`,child:null},ms={type:`childremoved`,child:null},hs=!0,gs=!0,_s=class e extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:es++}),this.uuid=gi(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new go,r=new na,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ao},normalMatrix:{value:new W}}),this.matrix=new ao,this.matrixWorld=new ao,this.matrixAutoUpdate=hs,this.matrixWorldAutoUpdate=gs,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(cs,e)}rotateY(e){return this.rotateOnAxis(ls,e)}rotateZ(e){return this.rotateOnAxis(us,e)}translateOnAxis(e,t){return ts.copy(e).applyQuaternion(this.quaternion),this.position.add(ts.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cs,e)}translateY(e){return this.translateOnAxis(ls,e)}translateZ(e){return this.translateOnAxis(us,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?is.copy(e):is.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(as,is,this.up):rs.lookAt(is,as,this.up),this.quaternion.setFromRotationMatrix(rs),r&&(rs.extractRotation(r.matrixWorld),ns.setFromRotationMatrix(rs),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ds),ps.child=e,this.dispatchEvent(ps),ps.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fs),ms.child=e,this.dispatchEvent(ms),ms.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ds),ps.child=e,this.dispatchEvent(ps),ps.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,e,os),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,ss,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),hs}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ui(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),hs=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),gs}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ui(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),gs=e}};_s.DEFAULT_UP=new U(0,1,0);var ec=class extends _s{constructor(){super(),this.isGroup=!0,this.type=`Group`}},tc={type:`move`},nc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ec,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ec,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ec,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tc)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ec;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rc={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ic={h:0,s:0,l:0},ac={h:0,s:0,l:0};function oc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,G.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=G.workingColorSpace){return this.r=e,this.g=t,this.b=n,G.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=G.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=oc(i,r,e+1/3),this.g=oc(i,r,e),this.b=oc(i,r,e-1/3)}return G.colorSpaceToWorking(this,r),this}setStyle(e,t=hr){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hr){let n=rc[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}copyLinearToSRGB(e){return this.r=la(e.r),this.g=la(e.g),this.b=la(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hr){return G.workingToColorSpace(sc.copy(this),e),Math.round(V(sc.r*255,0,255))*65536+Math.round(V(sc.g*255,0,255))*256+Math.round(V(sc.b*255,0,255))}getHexString(e=hr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=G.workingColorSpace){G.workingToColorSpace(sc.copy(this),t);let n=sc.r,r=sc.g,i=sc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=G.workingColorSpace){return G.workingToColorSpace(sc.copy(this),t),e.r=sc.r,e.g=sc.g,e.b=sc.b,e}getStyle(e=hr){G.workingToColorSpace(sc.copy(this),e);let t=sc.r,n=sc.g,r=sc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ic),this.setHSL(ic.h+e,ic.s+t,ic.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ic),e.getHSL(ac),ic.s===0&&(ic.h=ac.h),ac.s===0&&(ac.h=ic.h);let n=_i(ic.h,ac.h,t),r=_i(ic.s,ac.s,t),i=_i(ic.l,ac.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sc=new K;K.NAMES=rc;var cc=class extends _s{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new go,this.environmentIntensity=1,this.environmentRotation=new go,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},lc=new U,uc=new U,dc=new U,fc=new U,pc=new U,mc=new U,hc=new U,gc=new U,_c=new U,el=new U,tl=new eo,nl=new eo,rl=new eo,il=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),lc.subVectors(e,t),r.cross(lc);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){lc.subVectors(r,t),uc.subVectors(n,t),dc.subVectors(e,t);let a=lc.dot(lc),o=lc.dot(uc),s=lc.dot(dc),c=uc.dot(uc),l=uc.dot(dc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,fc)!==null&&fc.x>=0&&fc.y>=0&&fc.x+fc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,fc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,fc.x),s.addScaledVector(a,fc.y),s.addScaledVector(o,fc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return tl.setScalar(0),nl.setScalar(0),rl.setScalar(0),tl.fromBufferAttribute(e,t),nl.fromBufferAttribute(e,n),rl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(tl,i.x),a.addScaledVector(nl,i.y),a.addScaledVector(rl,i.z),a}static isFrontFacing(e,t,n,r){return lc.subVectors(n,t),uc.subVectors(e,t),lc.cross(uc).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return lc.subVectors(this.c,this.b),uc.subVectors(this.a,this.b),lc.cross(uc).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;pc.subVectors(r,n),mc.subVectors(i,n),gc.subVectors(e,n);let s=pc.dot(gc),c=mc.dot(gc);if(s<=0&&c<=0)return t.copy(n);_c.subVectors(e,r);let l=pc.dot(_c),u=mc.dot(_c);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(pc,a);el.subVectors(e,i);let f=pc.dot(el),p=mc.dot(el);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(mc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return hc.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(hc,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(pc,a).addScaledVector(mc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},al=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sl.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sl.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=sl.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,sl):sl.fromBufferAttribute(r,t),sl.applyMatrix4(e.matrixWorld),this.expandByPoint(sl);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),cl.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),cl.copy(e.boundingBox)),cl.applyMatrix4(e.matrixWorld),this.union(cl)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,sl),sl.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(hl),gl.subVectors(this.max,hl),ll.subVectors(e.a,hl),ul.subVectors(e.b,hl),dl.subVectors(e.c,hl),!nu(tu,ll,ul,dl,gl)))return!1;fl.subVectors(ul,ll),pl.subVectors(dl,ul),ml.subVectors(ll,dl);let t=[0,-fl.z,fl.y,0,-pl.z,pl.y,0,-ml.z,ml.y,fl.z,0,-fl.x,pl.z,0,-pl.x,ml.z,0,-ml.x,-fl.y,fl.x,0,-pl.y,pl.x,0,-ml.y,ml.x,0];return nu(t,ll,ul,dl,gl)?(_l.crossVectors(fl,pl),t=[_l.x,_l.y,_l.z],nu(t,ll,ul,dl,gl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sl).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sl).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ol[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ol[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ol[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ol[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ol[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ol[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ol[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ol[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ol)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ol=[new U,new U,new U,new U,new U,new U,new U,new U],sl=new U,cl=new al,ll=new U,ul=new U,dl=new U,fl=new U,pl=new U,ml=new U,hl=new U,gl=new U,_l=new U,eu=new U,tu=[1,0,0,0,1,0,0,0,1];function nu(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){eu.fromArray(e,a);let o=i.x*Math.abs(eu.x)+i.y*Math.abs(eu.y)+i.z*Math.abs(eu.z),s=t.dot(eu),c=n.dot(eu),l=r.dot(eu);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ru=new U,iu=new J,au=0,ou=class extends fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:au++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ni,this.updateRanges=[],this.gpuType=ue,this.version=0,this._normalizationScale=e===void 0?void 0:ta(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)iu.fromBufferAttribute(this,t),iu.applyMatrix3(e),this.setXY(t,iu.x,iu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ru.fromBufferAttribute(this,t),ru.applyMatrix3(e),this.setXYZ(t,ru.x,ru.y,ru.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ru.fromBufferAttribute(this,t),ru.applyMatrix4(e),this.setXYZ(t,ru.x,ru.y,ru.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ru.fromBufferAttribute(this,t),ru.applyNormalMatrix(e),this.setXYZ(t,ru.x,ru.y,ru.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ru.fromBufferAttribute(this,t),ru.transformDirection(e),this.setXYZ(t,ru.x,ru.y,ru.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ta(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ta(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},su=class extends ou{constructor(e,t,n){super(new Uint16Array(e),t,n)}},cu=class extends ou{constructor(e,t,n){super(new Uint32Array(e),t,n)}},q=class extends ou{constructor(e,t,n){super(new Float32Array(e),t,n)}},lu=new al,uu=new U,du=new U,fu=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?lu.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uu.subVectors(e,this.center);let t=uu.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(uu,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(du.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uu.copy(e.center).add(du)),this.expandByPoint(uu.copy(e.center).sub(du)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pu=0,mu=new ao,hu=new _s,gu=new U,_u=new al,ed=new al,td=new U,nd=new U,rd=new U,id=class e extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=gi(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?cu:su)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mu.makeRotationFromQuaternion(e),this.applyMatrix4(mu),this}rotateX(e){return mu.makeRotationX(e),this.applyMatrix4(mu),this}rotateY(e){return mu.makeRotationY(e),this.applyMatrix4(mu),this}rotateZ(e){return mu.makeRotationZ(e),this.applyMatrix4(mu),this}translate(e,t,n){return mu.makeTranslation(e,t,n),this.applyMatrix4(mu),this}scale(e,t,n){return mu.makeScale(e,t,n),this.applyMatrix4(mu),this}lookAt(e){return hu.lookAt(e),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gu).negate(),this.translate(gu.x,gu.y,gu.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new q(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new al);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_u.setFromBufferAttribute(n),this.morphTargetsRelative?(nd.addVectors(this.boundingBox.min,_u.min),rd.addVectors(this.boundingBox.max,_u.max),this.boundingBox.expandByPoint(nd),this.boundingBox.expandByPoint(rd)):(this.boundingBox.expandByPoint(_u.min),this.boundingBox.expandByPoint(_u.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fu);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(_u.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ed.setFromBufferAttribute(n),this.morphTargetsRelative?(nd.addVectors(_u.min,ed.min),rd.addVectors(_u.max,ed.max),_u.expandByPoint(nd),_u.expandByPoint(rd)):(_u.expandByPoint(ed.min),_u.expandByPoint(ed.max))}_u.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)td.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(td));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)td.fromBufferAttribute(a,t),o&&(gu.fromBufferAttribute(e,t),td.add(gu)),r=Math.max(r,n.distanceToSquared(td))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ou(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new J,p=new J,m=new J,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ou(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)td.fromBufferAttribute(e,t),td.normalize(),e.setXYZ(t,td.x,td.y,td.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ou(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ad=new U,od=new U,sd=new W,cd=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ad.subVectors(n,t).cross(od.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ad),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sd.getNormalMatrix(e),r=this.coplanarPoint(ad).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ld=0,ud=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=gi(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ti,this.stencilZFail=ti,this.stencilZPass=ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new cd().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new J().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new J().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},dd=new U,fd=new U,pd=new U,md=new U,n=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dd)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dd.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dd.copy(this.origin).addScaledVector(this.direction,t),dd.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){fd.copy(e).add(t).multiplyScalar(.5),pd.copy(t).sub(e).normalize(),md.copy(this.origin).sub(fd);let i=e.distanceTo(t)*.5,a=-this.direction.dot(pd),o=md.dot(this.direction),s=-md.dot(pd),c=md.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(fd).addScaledVector(pd,d),f}intersectSphere(e,t){if(e.radius<0)return null;dd.subVectors(e.center,this.origin);let n=dd.dot(this.direction),r=dd.dot(dd)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,dd)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,ne=T-P*D,re=E-ee*D,ie=O-P*A,ae=k-ee*A,oe=j-P*N,se=M-ee*N,ce=oe*ae-se*ie,le=ne*se-re*oe,ue=ie*re-ae*ne;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=te*(ce*D+le*A+ue*N);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gd=class extends ud{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new go,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_d=new ao,ef=new n,tf=new fu,nf=new U,rf=new U,af=new U,of=new U,sf=new U,cf=new U,lf=new U,uf=new J,df=new J,ff=new J,pf=new eo,mf=new eo,hf=new U,gf=new U,_f=class extends _s{constructor(e=new id,t=new gd){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){mf.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(pf.fromBufferAttribute(a[e],t),o?mf.addScaledVector(pf,r):mf.addScaledVector(pf.sub(n),r))}n.add(mf)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tf.copy(n.boundingSphere),tf.applyMatrix4(i),ef.copy(e.ray).recast(e.near),tf.containsPoint(ef.origin)===!1&&(ef.intersectSphere(tf,nf)===null||ef.origin.distanceToSquared(nf)>(e.far-e.near)**2)||(_d.copy(i).invert(),ef.copy(e.ray).applyMatrix4(_d),(n.boundingBox===null||ef.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ef)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ep(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ep(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ep(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ep(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ep(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,rf),e.getVertexAttribute(`position`,c,af),e.getVertexAttribute(`position`,l,of);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;gf.copy(s),gf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(gf);return c<n.near||c>n.far?null:{distance:c,point:gf.clone(),object:e}}(e,t,n,r,rf,af,of,hf);if(u){let t=new U;il.getBarycoord(hf,rf,af,of,t),i&&(e.getVertexAttribute(`uv`,s,uf),e.getVertexAttribute(`uv`,c,df),e.getVertexAttribute(`uv`,l,ff),u.uv=new J().addScaledVector(uf,t.x).addScaledVector(df,t.y).addScaledVector(ff,t.z)),a&&(e.getVertexAttribute(`uv1`,s,uf),e.getVertexAttribute(`uv1`,c,df),e.getVertexAttribute(`uv1`,l,ff),u.uv1=new J().addScaledVector(uf,t.x).addScaledVector(df,t.y).addScaledVector(ff,t.z)),o&&(e.getVertexAttribute(`normal`,s,sf),e.getVertexAttribute(`normal`,c,cf),e.getVertexAttribute(`normal`,l,lf),u.normal=new U().addScaledVector(sf,t.x).addScaledVector(cf,t.y).addScaledVector(lf,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};il.getNormal(rf,af,of,n.normal),u.face=n,u.barycoord=t}return u}var tp=class extends _a{constructor(e=null,t=1,n=1,r,i,a,o,s,c=N,l=N,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},np=class extends ou{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rp=new ao,ip=new ao,ap=[],op=new al,sp=new ao,cp=new _f,lp=new fu,up=class extends _f{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new np(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,sp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new al),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rp),op.copy(e.boundingBox).applyMatrix4(rp),this.boundingBox.union(op)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fu),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rp),lp.copy(e.boundingSphere).applyMatrix4(rp),this.boundingSphere.union(lp)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(cp.geometry=this.geometry,cp.material=this.material,cp.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lp.copy(this.boundingSphere),lp.applyMatrix4(n),e.ray.intersectsSphere(lp)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,rp),ip.multiplyMatrices(n,rp),cp.matrixWorld=ip,cp.raycast(e,ap);for(let e=0,n=ap.length;e<n;e++){let n=ap[e];n.instanceId=i,n.object=this,t.push(n)}ap.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new np(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new tp(new Float32Array(r*this.count),r,this.count,it,ue));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},dp=new fu,fp=new J(.5,.5),pp=new U,mp=class{constructor(e=new cd,t=new cd,n=new cd,r=new cd,i=new cd,a=new cd){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dp.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dp.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dp)}intersectsSprite(e){return dp.center.set(0,0,0),dp.radius=.7071067811865476+fp.distanceTo(e.center),dp.applyMatrix4(e.matrixWorld),this.intersectsSphere(dp)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(pp.x=r.normal.x>0?e.max.x:e.min.x,pp.y=r.normal.y>0?e.max.y:e.min.y,pp.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(pp)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hp=new ao,gp=class e{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];hp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new mp),n[e].setFromProjectionMatrix(hp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new mp),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},_p=class extends ud{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},em=new ao,tm=new n,nm=new fu,rm=new U,im=class extends _s{constructor(e=new id,t=new _p){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nm.copy(n.boundingSphere),nm.applyMatrix4(r),nm.radius+=i,e.ray.intersectsSphere(nm)===!1)return;em.copy(r).invert(),tm.copy(e.ray).applyMatrix4(em);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);rm.fromBufferAttribute(l,n),am(rm,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)rm.fromBufferAttribute(l,a),am(rm,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function am(e,t,n,r,i,a,o){let s=tm.distanceSqToPoint(e);if(s<n){let n=new U;tm.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var om=class extends _a{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sm=class extends _a{constructor(e,t,n=le,r,i,a,o=N,s=N,c,l=nt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cm=class extends sm{constructor(e,t=le,n=301,r,i,a=N,o=N,s,c=nt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lm=class extends _a{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},um=class e extends id{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},dm=class e extends id{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new J;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new q(a,3)),this.setAttribute(`normal`,new q(o,3)),this.setAttribute(`uv`,new q(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fm=class e extends id{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new U,t=new U,n=new U,r=new U,o=new J,s=new J,c=new J;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new q(i,3)),this.setAttribute(`normal`,new q(i.slice(),3)),this.setAttribute(`uv`,new q(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},pm=class e extends fm{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},mm=class e extends id{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},hm=class e extends id{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function gm(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(_m(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(_m(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function r(e){let t={};for(let n=0;n<e.length;n++){let r=gm(e[n]);for(let e in r)t[e]=r[e]}return t}function _m(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function eh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:G.workingColorSpace}var th={clone:gm,merge:r},nh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ih=class extends ud{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nh,this.fragmentShader=rh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gm(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new eo().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ao().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ah=class extends ih{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},oh=class extends ud{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new go,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sh=class extends oh{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new J(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new K(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return V(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ui(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ui(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ch=class extends ud{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lh=class extends ud{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function uh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function dh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var fh=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ph=class extends fh{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ur,endingEnd:ur}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dr:i=e,o=2*t-n;break;case fr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dr:a=e,s=2*n-t;break;case fr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},mh=class extends fh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},hh=class extends fh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gh=class extends fh{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=tg(n,t,g,y,r);i[p]=_h(x,o,_,b,m)}return i}};function _h(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function eg(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function tg(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=_h(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=eg(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ng=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=uh(t,this.TimeBufferType),this.values=uh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:uh(e.times,Array),values:uh(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),dh(e.settings)&&(n.settings={inTangents:uh(e.settings.inTangents,Array),outTangents:uh(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ph(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case sr:t=this.InterpolantFactoryMethodLinear;break;case cr:t=this.InterpolantFactoryMethodSmooth;break;case lr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return sr;case this.InterpolantFactoryMethodSmooth:return cr;case this.InterpolantFactoryMethodBezier:return lr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;dh(this.settings)&&(rg(this.settings.inTangents,e),rg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;dh(this.settings)&&(ig(this.settings.inTangents,e),ig(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===cr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,dh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function rg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ig(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ng.prototype.ValueTypeName=``,ng.prototype.TimeBufferType=Float32Array,ng.prototype.ValueBufferType=Float32Array,ng.prototype.DefaultInterpolation=sr;var ag=class extends ng{constructor(e,t,n){super(e,t,n)}};ag.prototype.ValueTypeName=`bool`,ag.prototype.ValueBufferType=Array,ag.prototype.DefaultInterpolation=or,ag.prototype.InterpolantFactoryMethodLinear=void 0,ag.prototype.InterpolantFactoryMethodSmooth=void 0;var og=class extends ng{constructor(e,t,n,r){super(e,t,n,r)}};og.prototype.ValueTypeName=`color`;var sg=class extends ng{constructor(e,t,n,r){super(e,t,n,r)}};sg.prototype.ValueTypeName=`number`;var cg=class extends fh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)na.slerpFlat(i,0,a,c-o,a,c,s);return i}},lg=class extends ng{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cg(this.times,this.values,this.getValueSize(),e)}};lg.prototype.ValueTypeName=`quaternion`,lg.prototype.InterpolantFactoryMethodSmooth=void 0;var ug=class extends ng{constructor(e,t,n){super(e,t,n)}};ug.prototype.ValueTypeName=`string`,ug.prototype.ValueBufferType=Array,ug.prototype.DefaultInterpolation=or,ug.prototype.InterpolantFactoryMethodLinear=void 0,ug.prototype.InterpolantFactoryMethodSmooth=void 0;var dg=class extends ng{constructor(e,t,n,r){super(e,t,n,r)}};dg.prototype.ValueTypeName=`vector`;var fg=class extends _s{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pg=new ao,mg=new U,hg=new U,gg=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new J(512,512),this.mapType=ie,this.map=null,this.mapPass=null,this.matrix=new ao,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mp,this._frameExtents=new J(1,1),this._viewportCount=1,this._viewports=[new eo(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mg.setFromMatrixPosition(e.matrixWorld),t.position.copy(mg),hg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){pg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(pg,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(pg)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_g=new U,e_=new na,t_=new U,n_=class extends _s{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ao,this.projectionMatrix=new ao,this.projectionMatrixInverse=new ao,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_g,e_,t_),t_.x===1&&t_.y===1&&t_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_g,e_,t_.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(_g,e_,t_),t_.x===1&&t_.y===1&&t_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_g,e_,t_.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},r_=new U,i_=new J,a_=new J,o_=class extends n_{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hi*2*Math.atan(Math.tan(mi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){r_.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(r_.x,r_.y).multiplyScalar(-e/r_.z),r_.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(r_.x,r_.y).multiplyScalar(-e/r_.z)}getViewSize(e,t){return this.getViewBounds(e,i_,a_),t.subVectors(a_,i_)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mi*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},s_=class extends n_{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},c_=class extends gg{constructor(){super(new s_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},l_=class extends fg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(_s.DEFAULT_UP),this.updateMatrix(),this.target=new _s,this.shadow=new c_}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},u_=-90,d_=1,f_=class extends _s{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new o_(u_,d_,e,t);r.layers=this.layers,this.add(r);let i=new o_(u_,d_,e,t);i.layers=this.layers,this.add(i);let a=new o_(u_,d_,e,t);a.layers=this.layers,this.add(a);let o=new o_(u_,d_,e,t);o.layers=this.layers,this.add(o);let s=new o_(u_,d_,e,t);s.layers=this.layers,this.add(s);let c=new o_(u_,d_,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},p_=class extends o_{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},m_=RegExp(`[\\[\\]\\.:\\/]`,`g`),h_=`[^\\[\\]\\.:\\/]`,g_=`((?:WC+[\\/:])*)`.replace(`WC`,h_),__=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,h_),e1=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,h_),t1=RegExp(`^`+g_+`([^\\[\\]:\\/]+)?`+__+e1+`$`),n1=[`material`,`materials`,`bones`,`map`],r1=[`__proto__`,`constructor`,`prototype`],i1=class{constructor(e,t,n){let r=n||a1.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},a1=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(m_,``)}static parseTrackName(e){let t=t1.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);n1.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r1.includes(r)||r1.includes(n.objectIndex)||r1.includes(i)||r1.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function o1(e,t,n,r){let i=function(e){switch(e){case ie:case ae:return{byteLength:1,components:1};case se:case oe:case de:return{byteLength:2,components:1};case fe:case pe:return{byteLength:2,components:4};case le:case ce:case ue:return{byteLength:4,components:1};case he:case ge:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case _e:return e*t;case it:case at:return e*t/i.components*i.byteLength;case ot:case st:return e*t*2/i.components*i.byteLength;case et:return e*t*3/i.components*i.byteLength;case tt:case ct:return e*t*4/i.components*i.byteLength;case lt:case ut:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case dt:case ft:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case mt:case gt:return Math.max(e,16)*Math.max(t,8)/4;case pt:case ht:return Math.max(e,8)*Math.max(t,8)/2;case _t:case en:case F:case nn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case tn:case rn:case an:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case on:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case L:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case R:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case sn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case cn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ln:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case un:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case dn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case fn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case pn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case mn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case hn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case gn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case _n:case er:case tr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nr:case rr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ir:case ar:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}a1.Composite=i1,a1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},a1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},a1.prototype.GetterByBindingType=[a1.prototype._getValue_direct,a1.prototype._getValue_array,a1.prototype._getValue_arrayElement,a1.prototype._getValue_toArray],a1.prototype.SetterByBindingTypeAndVersioning=[[a1.prototype._setValue_direct,a1.prototype._setValue_direct_setNeedsUpdate,a1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[a1.prototype._setValue_array,a1.prototype._setValue_array_setNeedsUpdate,a1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[a1.prototype._setValue_arrayElement,a1.prototype._setValue_arrayElement_setNeedsUpdate,a1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[a1.prototype._setValue_fromArray,a1.prototype._setValue_fromArray_setNeedsUpdate,a1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function s1(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function c1(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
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
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
}`},l1=class extends no{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new om(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new um(5,5,5),i=new ih({name:`CubemapFromEquirect`,uniforms:gm(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new _f(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=te),new f_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},u1=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new f_(1,10,null),this._boxMesh=new _f(new um(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=m1(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=p1(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=m1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=p1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function d1(e,t,n){return new l1(e,{minFilter:re,generateMipmaps:t,type:de,colorSpace:gr,depthBuffer:n})}function f1(e,t,n){return new ih({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function p1(e){return f1(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function m1(e){return f1(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var h1=256,g1=256,_1=512,e0=class{constructor(e){this._cubeMapGenerator=new u1(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ea(6/i),16),h1),o=Math.min(2*a,g1),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=d1(a,!1,!1),n.texture.minFilter=te);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=f1(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ea(n),g1),_1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=d1(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},X={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},t0={basic:{uniforms:r([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:r([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:r([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:r([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:r([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new K(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:r([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:r([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:r([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:r([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:r([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:r([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:r([X.common,X.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:r([X.lights,X.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};t0.physical={uniforms:r([t0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var n0={r:0,b:0,g:0},r0=new ao,i0=new W;i0.set(-1,0,0,0,1,0,0,0,1);function a0(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new e0(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(n0,eh(e)),n.buffers.color.setClear(n0.r,n0.g,n0.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new _f(new um(1,1,1),new ih({name:`BackgroundCubeMaterial`,uniforms:gm(t0.backgroundCube.uniforms),vertexShader:t0.backgroundCube.vertexShader,fragmentShader:t0.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(r0.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(i0),l.material.toneMapped=G.getTransfer(i.colorSpace)!==ei,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new _f(new mm(2,2),new ih({name:`BackgroundMaterial`,uniforms:gm(t0.background.uniforms),vertexShader:t0.background.vertexShader,fragmentShader:t0.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=G.getTransfer(i.colorSpace)!==ei,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function o0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function s0(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function c0(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function l0(e){let t=this,n=null,r=0,i=!1,a=!1,o=new cd,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var u0=256,d0=3,f0=20,p0=256,m0=16,h0=3,g0=new U,_0=new K,ev=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new u1(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=g0}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(_0));let h=new f_(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(u0,ea(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?u0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=d1(e,!1,!1),n=Math.log2(e)-d0;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=d1(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=f1(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${p0}u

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
	`),this._integrationMaterial=f1(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:m0}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/m0);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-h0)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(p0*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=f1(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f0}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function tv(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ev(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new ev(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new l1(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function nv(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ui(`WebGLRenderer: `+e+` extension not supported.`),t}}}function rv(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?cu:su)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function iv(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function av(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function ov(e,t,n){let r=new WeakMap,i=new eo;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ro(h,p,m,u);g.type=ue,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new J(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function sv(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var cv={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function lv(e,t,n,r,i,a){let o=new no(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new id;u.setAttribute(`position`,new q([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new q([0,2,0,0,2,0],2));let d=new ah({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new _f(u,d),p=new s_(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new no(t,n,{type:de,depthBuffer:!1,stencilBuffer:!1}),c=new no(t,n,{type:de,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new sm(t,n),a===!0&&(l.format=rt,l.type=me)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},G.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=cv[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var uv=new _a,dv=new sm(1,1),fv=new cm(1),pv=new ro,mv=new t,hv=new om,gv=[],_v=[],ey=new Float32Array(16),ty=new Float32Array(9),ny=new Float32Array(4);function ry(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=gv[i];if(a===void 0&&(a=new Float32Array(i),gv[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function iy(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ay(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function oy(e,t){let n=_v[t];n===void 0&&(n=new Int32Array(t),_v[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function sy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function cy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(iy(n,t))return;e.uniform2fv(this.addr,t),ay(n,t)}}function ly(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(iy(n,t))return;e.uniform3fv(this.addr,t),ay(n,t)}}function uy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(iy(n,t))return;e.uniform4fv(this.addr,t),ay(n,t)}}function dy(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(iy(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ay(n,t)}else{if(iy(n,r))return;ny.set(r),e.uniformMatrix2fv(this.addr,!1,ny),ay(n,r)}}function fy(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(iy(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ay(n,t)}else{if(iy(n,r))return;ty.set(r),e.uniformMatrix3fv(this.addr,!1,ty),ay(n,r)}}function py(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(iy(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ay(n,t)}else{if(iy(n,r))return;ey.set(r),e.uniformMatrix4fv(this.addr,!1,ey),ay(n,r)}}function my(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function hy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(iy(n,t))return;e.uniform2iv(this.addr,t),ay(n,t)}}function gy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(iy(n,t))return;e.uniform3iv(this.addr,t),ay(n,t)}}function _y(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(iy(n,t))return;e.uniform4iv(this.addr,t),ay(n,t)}}function e2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function t2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(iy(n,t))return;e.uniform2uiv(this.addr,t),ay(n,t)}}function n2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(iy(n,t))return;e.uniform3uiv(this.addr,t),ay(n,t)}}function r2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(iy(n,t))return;e.uniform4uiv(this.addr,t),ay(n,t)}}function i2(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function a2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?i2(dv):uv,n.setTexture2D(t||a,i)}function o2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||mv,i)}function s2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?i2(fv):hv,n.setTextureCube(t||a,i)}function c2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||pv,i)}function l2(e,t){e.uniform1fv(this.addr,t)}function u2(e,t){let n=ry(t,this.size,2);e.uniform2fv(this.addr,n)}function d2(e,t){let n=ry(t,this.size,3);e.uniform3fv(this.addr,n)}function f2(e,t){let n=ry(t,this.size,4);e.uniform4fv(this.addr,n)}function p2(e,t){let n=ry(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function m2(e,t){let n=ry(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function h2(e,t){let n=ry(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function g2(e,t){e.uniform1iv(this.addr,t)}function _2(e,t){e.uniform2iv(this.addr,t)}function e4(e,t){e.uniform3iv(this.addr,t)}function t4(e,t){e.uniform4iv(this.addr,t)}function n4(e,t){e.uniform1uiv(this.addr,t)}function r4(e,t){e.uniform2uiv(this.addr,t)}function i4(e,t){e.uniform3uiv(this.addr,t)}function a4(e,t){e.uniform4uiv(this.addr,t)}function o4(e,t,n){let r=this.cache,i=t.length,a=oy(n,i),o;iy(r,a)||(e.uniform1iv(this.addr,a),ay(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?i2(dv):uv;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function s4(e,t,n){let r=this.cache,i=t.length,a=oy(n,i);iy(r,a)||(e.uniform1iv(this.addr,a),ay(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||mv,a[e])}function c4(e,t,n){let r=this.cache,i=t.length,a=oy(n,i),o;iy(r,a)||(e.uniform1iv(this.addr,a),ay(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?i2(fv):hv;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function l4(e,t,n){let r=this.cache,i=t.length,a=oy(n,i);iy(r,a)||(e.uniform1iv(this.addr,a),ay(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||pv,a[e])}var u4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return sy;case 35664:return cy;case 35665:return ly;case 35666:return uy;case 35674:return dy;case 35675:return fy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return hy;case 35668:case 35672:return gy;case 35669:case 35673:return _y;case 5125:return e2;case 36294:return t2;case 36295:return n2;case 36296:return r2;case 35678:case 36198:case 36298:case 36306:case 35682:return a2;case 35679:case 36299:case 36307:return o2;case 35680:case 36300:case 36308:case 36293:return s2;case 36289:case 36303:case 36311:case 36292:return c2}}(t.type)}},d4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return l2;case 35664:return u2;case 35665:return d2;case 35666:return f2;case 35674:return p2;case 35675:return m2;case 35676:return h2;case 5124:case 35670:return g2;case 35667:case 35671:return _2;case 35668:case 35672:return e4;case 35669:case 35673:return t4;case 5125:return n4;case 36294:return r4;case 36295:return i4;case 36296:return a4;case 35678:case 36198:case 36298:case 36306:case 35682:return o4;case 35679:case 36299:case 36307:return s4;case 35680:case 36300:case 36308:case 36293:return c4;case 36289:case 36303:case 36311:case 36292:return l4}}(t.type)}},f4=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},p4=/(\w+)(\])?(\[|\.)?/g;function m4(e,t){e.seq.push(t),e.map[t.id]=t}function h4(e,t,n){let r=e.name,i=r.length;for(p4.lastIndex=0;;){let a=p4.exec(r),o=p4.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){m4(n,l===void 0?new u4(s,e,t):new d4(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new f4(s),m4(n,e)),n=e}}}var g4=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);h4(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function _4(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var e3=37297,t3=0,n3=new W;function r3(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var i3={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},a3=new U;function o3(e){return e!==``}function s3(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function c3(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l3=/^[ \t]*#include +<([\w\d./]+)>/gm;function u3(e){return e.replace(l3,d3)}function d3(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return u3(n)}var f3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function p3(e){return e.replace(f3,m3)}function m3(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function h3(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var g3={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},_3={302:`ENVMAP_MODE_REFRACTION`},e6={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function t6(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return g3[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:_3[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:e6[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(o3).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(o3).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(o3).join(`
`)).length>0&&(g+=`
`)):(h=[h3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(o3).join(`
`),g=[h3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=i3[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,function(e,t){let n=function(e){G._getMatrix(n3,G.workingColorSpace,e);let t=`mat3( ${n3.elements.map(e=>e.toFixed(4))} )`;switch(G.getTransfer(e)){case _r:return[t,`LinearTransferOETF`];case ei:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(G.getLuminanceCoefficients(a3),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${a3.x.toFixed(4)}, ${a3.y.toFixed(4)}, ${a3.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(o3).join(`
`)),o=u3(o),o=s3(o,n),o=c3(o,n),s=u3(s),s=s3(s,n),s=c3(s,n),o=p3(o),s=p3(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=_4(i,i.VERTEX_SHADER,v),x=_4(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=r3(i,b,`vertex`),n=r3(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new g4(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,e3)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=t3++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var n6=0,r6=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new i6(e),t.set(e,n)),n}},i6=class{constructor(e){this.id=n6++,this.code=e,this.usedTimes=0}};function a6(e,t,n,r,i,a){let o=new _o,s=new r6,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=t0[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,et=i.sheen>0,tt=i.transmission>0,nt=fe&&!!i.anisotropyMap,rt=pe&&!!i.clearcoatMap,it=pe&&!!i.clearcoatNormalMap,at=pe&&!!i.clearcoatRoughnessMap,ot=me&&!!i.diffuseRoughnessMap,st=_e&&!!i.iridescenceMap,ct=_e&&!!i.iridescenceThicknessMap,lt=et&&!!i.sheenColorMap,ut=et&&!!i.sheenRoughnessMap,dt=!!i.specularMap,ft=!!i.specularColorMap,pt=!!i.specularIntensityMap,mt=tt&&!!i.transmissionMap,ht=tt&&!!i.thicknessMap,gt=!!i.gradientMap,_t=!!i.alphaMap,en=i.alphaTest>0,tn=!!i.alphaHash,F=!!i.extensions,nn=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(nn=e.toneMapping);let rn=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,an={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:G.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?rn.length-1:null,envMapSize:re?rn[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:nt,clearcoat:pe,clearcoatMap:rt,clearcoatNormalMap:it,clearcoatRoughnessMap:at,diffuseRoughness:me,diffuseRoughnessMap:ot,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:st,iridescenceThicknessMap:ct,sheen:et,sheenColorMap:lt,sheenRoughnessMap:ut,specularMap:dt,specularColorMap:ft,specularIntensityMap:pt,transmission:tt,transmissionMap:mt,thicknessMap:ht,gradientMap:gt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:_t,alphaTest:en,alphaHash:tn,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:nt&&p(i.anisotropyMap.channel),clearcoatMapUv:rt&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:it&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:st&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ut&&p(i.sheenRoughnessMap.channel),specularMapUv:dt&&p(i.specularMap.channel),specularColorMapUv:ft&&p(i.specularColorMap.channel),specularIntensityMapUv:pt&&p(i.specularIntensityMap.channel),transmissionMapUv:mt&&p(i.transmissionMap.channel),thicknessMapUv:ht&&p(i.thicknessMap.channel),alphaMapUv:_t&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||_t),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:nn,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&G.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&G.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:F&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(F&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return an.vertexUv1s=c.has(1),an.vertexUv2s=c.has(2),an.vertexUv3s=c.has(3),c.clear(),an},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=t0[t];n=th.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new t6(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function o6(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function s6(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function c6(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function l6(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||s6),r.length>1&&r.sort(t||c6),i.length>1&&i.sort(t||c6)}}}function u6(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new l6,e.set(t,[i])):n>=r.length?(i=new l6,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function d6(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new K};break;case`SpotLight`:n={position:new U,direction:new U,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var f6=0;function p6(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function m6(e){let t=new d6,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new ao,o=new ao;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(p6);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=f6++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function h6(e){let t=new m6(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function g6(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new h6(e),t.set(n,[a])):r>=i.length?(a=new h6(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eb=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,tb=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],nb=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],rb=new ao,ib=new U,ab=new U;function ob(e,t,n){let r=new mp,i=new J,a=new J,o=new eo,s=new ch,c=new lh,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ih({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:_6,fragmentShader:eb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new id;m.setAttribute(`position`,new ou(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new _f(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new no(i.x,i.y,{format:ot,type:de,minFilter:te,magFilter:te,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new sm(i.x,i.y,ue),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=nt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=N,d.map.depthTexture.magFilter=N}else l.isPointLight?(d.map=new l1(i.x),d.map.depthTexture=new cm(i.x,le)):(d.map=new no(i.x,i.y),d.map.depthTexture=new sm(i.x,i.y,le)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=nt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=te,d.map.depthTexture.magFilter=te):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=N,d.map.depthTexture.magFilter=N);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ib.setFromMatrixPosition(l.matrixWorld),e.position.copy(ib),ab.copy(e.position),ab.add(tb[t]),e.up.copy(nb[t]),e.lookAt(ab),e.updateMatrixWorld(),n.makeTranslation(-ib.x,-ib.y,-ib.z),rb.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(rb,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new no(i.x,i.y,{format:ot,type:de}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function sb(e,t){let n=new function(){let t=!1,n=new eo,r=null,i=new eo(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=di[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new eo().fromArray(ee),re=new eo().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function cb(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new J,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):oi(`canvas`)}function v(e,t,n){let r=1,i=st(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_r:G.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){ie(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function ie(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let oe=0;function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=pe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=G.getPrimaries(G.workingColorSpace),r=o.colorSpace===``?null:G.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ot(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(fe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===rt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=st(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let le={[A]:e.REPEAT,[j]:e.CLAMP_TO_EDGE,[M]:e.MIRRORED_REPEAT},ue={[N]:e.NEAREST,[P]:e.NEAREST_MIPMAP_NEAREST,[ee]:e.NEAREST_MIPMAP_LINEAR,[te]:e.LINEAR,[ne]:e.LINEAR_MIPMAP_NEAREST,[re]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ui(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=N,s=s!==1003&&s!==1006&&a.mipmaps.length>0?P:N),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=pe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=G.getPrimaries(G.workingColorSpace),r=o.colorSpace===``?null:G.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ot(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);fe(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===rt,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=o1(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=o1(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=st(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=st(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ge(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),at(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,it(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;at(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,it(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,it(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);at(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,it(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,it(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function et(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let u=c.__webglTexture,d=it(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)at(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)at(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function tt(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)et(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?et(i.__webglFramebuffer[0],t,0):et(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let nt=[];function it(e){return Math.min(i.maxSamples,e.samples)}function at(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ot(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(G.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function st(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=oe;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),oe+=1,e},this.resetTextureUnits=function(){oe=0},this.getTextureUnits=function(){return oe},this.setTextureUnits=function(e){oe=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&tt(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&at(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=it(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),fe(c,a),ge(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&tt(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(at(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(nt.length=0,nt.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&nt.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,nt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=at,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):k(t))}m.clear(),d.clear()}}function lb(e,t){return{convert:function(n,r=``){let i,a=G.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ub=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,db=`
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

}`,fb=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ih({vertexShader:ub,fragmentShader:db,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _f(new mm(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pb=class extends fi{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new fb,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new J,C=null,w=null,T=new o_;T.viewport=new eo;let E=new o_;E.viewport=new eo;let D=[T,E],O=new p_,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new nc,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new nc,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new nc,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?rt:nt,a=_.stencil?me:le);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new no(d.textureWidth,d.textureHeight,{format:tt,type:ie,depthTexture:new sm(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new no(f.framebufferWidth,f.framebufferHeight,{format:tt,type:ie,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=hi*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ee=null,te=new s1;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new o_,o.layers.enable(n),o.viewport=new eo,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new lm,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ee&&ee(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ee=e},this.dispose=function(){}}},mb=new ao,hb=new W;hb.set(-1,0,0,0,1,0,0,0,1);function gb(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(mb.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(hb),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,eh(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function _b(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var e8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),t8=null,n8=class{constructor(e={}){let{canvas:t=function(){let e=oi(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ie}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ct,st,at]),g=new Set([ie,le,se,me,fe,pe]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=hr;let M=0,N=0,P=null,ee=-1,ne=null,ae=new eo,oe=new eo,ce=null,ue=new K(0),he=0,ge=t.width,_e=t.height,et=1,tt=null,nt=null,rt=new eo(0,0,ge,_e),it=new eo(0,0,ge,_e),lt=!1,ut=new mp,dt=new gp,ft=!1,pt=!1,mt=new ao,ht=new U,gt=new eo,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},en=!1;function tn(){return P===null?et:1}let F=n;function nn(e,n){return t.getContext(e,n)}let rn,an,I,on,L,R,sn,cn,ln,un,dn,fn,pn,mn,hn,gn,_n,er,tr,nr,rr,ir,ar;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,cr,!1),t.addEventListener(`webglcontextrestored`,lr,!1),t.addEventListener(`webglcontextcreationerror`,ur,!1),F===null){let t=`webgl2`;if((F=nn(t,e))===null)throw nn(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}or()}catch(e){throw t.removeEventListener(`webglcontextlost`,cr,!1),t.removeEventListener(`webglcontextrestored`,lr,!1),t.removeEventListener(`webglcontextcreationerror`,ur,!1),B(`WebGLRenderer: `+e.message),e}function or(){rn=new nv(F),rn.init(),rr=new lb(F,rn),an=new c0(F,rn,e,rr),I=new sb(F,rn),an.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=F.createFramebuffer(),k=F.createFramebuffer(),A=F.createFramebuffer(),on=new av(F),L=new o6,R=new cb(F,rn,I,L,an,rr,on),sn=new tv(T),cn=new c1(F),ir=new o0(F,cn),ln=new rv(F,cn,on,ir),un=new sv(F,ln,cn,ir,on),er=new ov(F,an,R),hn=new l0(L),dn=new a6(T,sn,rn,an,ir,hn),fn=new gb(T,L),pn=new u6,mn=new g6(rn),_n=new a0(T,sn,I,un,p,s),gn=new ob(T,un,an),ar=new _b(F,on,an,I),tr=new s0(F,rn,on),nr=new iv(F,rn,on),on.programs=dn.programs,T.capabilities=an,T.extensions=rn,T.properties=L,T.renderLists=pn,T.shadowMap=gn,T.state=I,T.info=on}m!==1009&&(w=new lv(m,t.width,t.height,o,r,i));let sr=new pb(T,F);function cr(e){e.preventDefault(),ci(`WebGLRenderer: Context Lost.`),E=!0}function lr(){ci(`WebGLRenderer: Context Restored.`),E=!1;let e=on.autoReset,t=gn.enabled,n=gn.autoUpdate,r=gn.needsUpdate,i=gn.type;or(),on.autoReset=e,gn.enabled=t,gn.autoUpdate=n,gn.needsUpdate=r,gn.type=i}function ur(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dr(e){let t=e.target;t.removeEventListener(`dispose`,dr),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){dn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&dn.releaseShaderCache(e)})(e),L.remove(e)}(t)}function fr(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ft===!0&&hn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,li(e,t,r),e.side=0,e.needsUpdate=!0,li(e,t,r),e.side=2):li(e,t,r)}this.xr=sr,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=rn.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=rn.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(e){e!==void 0&&e!==et&&(et=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){sr.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*et),t.height=Math.floor(n*et),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*et,_e*et).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,et=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ae)},this.getViewport=function(e){return e.copy(rt)},this.setViewport=function(e,t,n,r){e.isVector4?rt.set(e.x,e.y,e.z,e.w):rt.set(e,t,n,r),I.viewport(ae.copy(rt).multiplyScalar(tn()).round())},this.getScissor=function(e){return e.copy(it)},this.setScissor=function(e,t,n,r){e.isVector4?it.set(e.x,e.y,e.z,e.w):it.set(e,t,n,r),I.scissor(oe.copy(it).multiplyScalar(tn()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(e){I.setScissorTest(lt=e)},this.setOpaqueSort=function(e){tt=e},this.setTransparentSort=function(e){nt=e},this.getClearColor=function(e){return e.copy(_n.getClearColor())},this.setClearColor=function(){_n.setClearColor(...arguments)},this.getClearAlpha=function(){return _n.getClearAlpha()},this.setClearAlpha=function(){_n.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=h.has(t)}if(e){let e=P.texture.type,t=g.has(e),n=_n.getClearColor(),r=_n.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cr,!1),t.removeEventListener(`webglcontextrestored`,lr,!1),t.removeEventListener(`webglcontextcreationerror`,ur,!1),w!==null&&w.dispose(),_n.dispose(),pn.dispose(),mn.dispose(),R.dispose(),L.dispose(),sn.dispose(),un.dispose(),ln.dispose(),ir.dispose(),ar.dispose(),dn.dispose(),sr.dispose(),sr.removeEventListener(`sessionstart`,mr),sr.removeEventListener(`sessionend`,gr),_r.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=_t);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=_t),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?T.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:G.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=sn.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),b=x.state.lights;if(ft===!0&&(pt===!0||e!==ne)){let t=e===ne&&r.id===ee;hn.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==hn.numPlanes||v.numIntersection!==hn.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===si(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=li(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):li(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),M=v.uniforms;if(I.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||ne!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,ht.setFromMatrixPosition(e.matrixWorld)),an.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,b.state.sunShadowMap,R),b.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,R),b.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,b.state.spotShadowMap,R),b.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,b.state.pointShadowMap,R)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,R),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,R),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let N=n.morphAttributes;if((N.position!==void 0||N.normal!==void 0||N.color!==void 0)&&er.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(M.envMapIntensity.value=t.environmentIntensity),M.dfgLUT!==void 0&&(M.dfgLUT.value=(t8===null&&(t8=new tp(e8,16,16,ot,de),t8.name=`DFG_LUT`,t8.minFilter=te,t8.magFilter=te,t8.wrapS=j,t8.wrapT=j,t8.generateMipmaps=!1,t8.needsUpdate=!0),t8)),O){if(A.setValue(F,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(M,k),a&&r.fog===!0&&fn.refreshFogUniforms(M,a),fn.refreshMaterialUniforms(M,r,et,_e,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;M.probesSH.value=e.textures,M.probesMin.value=e.min,M.probesMax.value=e.max,M.probesResolution.value=e.resolution,M.probesIntensity.value=e.intensity}g4.upload(F,ui(v),M,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(g4.upload(F,ui(v),M,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ar.update(n,w),ar.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ln.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ir.setup(i,r,s,n,c);let h,g=tr;if(c!==null&&(h=cn.get(c),(g=nr).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*tn()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*tn()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(rn.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?cn.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=mn.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),pt=this.localClippingEnabled,(ft=hn.init(this.clippingPlanes,pt))===!0&&hn.setGlobalState(this.clippingPlanes,t),D!==null&&gn.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fr(o,n,t,e),r.add(o)}else fr(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}rn.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pr=null;function mr(){_r.stop()}function gr(){_r.start()}let _r=new s1;function ei(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?dt:ut;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&gt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(mt);let i=un.update(e),a=e.material;a.visible&&b.push(e,i,a,n,gt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?dt:ut;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=un.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),gt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),gt.copy(e.boundingSphere.center)),gt.applyMatrix4(e.matrixWorld).applyMatrix4(mt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,gt.z,s,t)}}else a.visible&&b.push(e,i,a,n,gt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ei(i[e],t,n,r)}function ti(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ft===!0&&hn.setGlobalState(T.clippingPlanes,n),r&&I.viewport(ae.copy(r)),i.length>0&&ri(i,t,n),a.length>0&&ri(a,t,n),o.length>0&&ri(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function ni(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=rn.has(`EXT_color_buffer_half_float`)||rn.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new no(1,1,{generateMipmaps:!0,type:e?de:ie,minFilter:re,samples:Math.max(4,an.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:G.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ae;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ue),(he=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),en&&_n.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ft===!0&&hn.setGlobalState(T.clippingPlanes,r),ri(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),rn.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ii(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ue,he),d!==void 0&&(r.viewport=d),T.toneMapping=u}function ri(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ii(o,t,n,s,l,c)}}function ii(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function si(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function li(e,t,n){t.isScene!==!0&&(t=_t);let r=L.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=dn.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=dn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=sn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dr),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return di(e,s),d}else s.uniforms=dn.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=dn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=hn.uniform),di(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=si(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ui(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=g4.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function di(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function fi(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=an.textureFormatReadable(e.format),t.__typeReadable=an.textureTypeReadable(e.type)),t}_r.setAnimationLoop(function(e){pr&&pr(e)}),typeof self<`u`&&_r.setContext(self),this.setAnimationLoop=function(e){pr=e,sr.setAnimationLoop(e),e===null?_r.stop():_r.start()},sr.addEventListener(`sessionstart`,mr),sr.addEventListener(`sessionend`,gr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=sr.enabled===!0&&sr.isPresenting===!0,r=w!==null&&(P===null||n)&&w.begin(T,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sr.enabled===!0&&sr.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(sr.cameraAutoUpdate===!0&&sr.updateCamera(t),t=sr.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,P),x=mn.get(e,C.length),x.init(t),x.state.textureUnits=R.getTextureUnits(),C.push(x),mt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?dt.setFromArrayCamera(t):ut.setFromProjectionMatrix(mt,ai,t.reversedDepth),pt=this.localClippingEnabled,ft=hn.init(this.clippingPlanes,pt),b=pn.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,sr.enabled===!0&&sr.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&ei(e,t,-1/0,T.sortObjects)}ei(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(tt,nt),(en=sr.enabled===!1||sr.isPresenting===!1||sr.hasDepthSensing()===!1)&&_n.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ft===!0&&hn.beginShadows();let i=x.state.shadowsArray;if(gn.render(i,e,t),ft===!0&&hn.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)ni(n,r,e,i[t]);en&&_n.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ti(b,e,n,n.viewport)}}else r.length>0&&ni(n,r,e,t),en&&_n.render(e),ti(b,e,t)}P!==null&&N===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ir.resetDefaultState(),ee=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],R.setTextureUnits(x.state.textureUnits),ft===!0&&hn.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,M=t,N=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),ae.copy(e.viewport),oe.copy(e.scissor),ce=e.scissorTest,I.viewport(ae),I.scissor(oe),I.setScissorTest(ce),ee=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ae.copy(e.viewport),oe.copy(e.scissor),ce=e.scissorTest}else ae.copy(rt).multiplyScalar(et).round(),oe.copy(it).multiplyScalar(et).round(),ce=lt;if(n!==0&&(r=O),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(ae),I.scissor(oe),I.setScissorTest(ce),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=fi(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,rr.convert(c),rr.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=fi(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,rr.convert(u),rr.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rr.convert(t.format),_=rr.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,k),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){M=0,N=0,P=null,I.reset(),ir.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=G._getDrawingBufferColorSpace(e),t.unpackColorSpace=G._getUnpackColorSpace()}},r8=e(`kraken`),i8=e(`krakenarm`),a8=25,o8=43,s8=46,c8=.3,l8=[.66,.33],u8=.42,d8=9,f8=class{limbs=Array.from({length:10},(e,t)=>({p:new Float32Array(42),o:new Float32Array(42),angle:t<8?(t+.5)/8*a:t===8?-.5:Math.PI+.5,tentacle:t>=8,mode:`sway`,timer:0,span:1,from:[0,0,0],goal:[0,0,0],glow:0,grow:1,hit:!1,body:-1,bleed:0}));pieces=Array.from({length:3},()=>({p:new Float32Array(42),o:new Float32Array(42),v:new Float32Array(42),time:0,seg:1}));state=`away`;timer=0;body=-1;phase=0;cuts=0;open=0;rage=0;holding=-1;grip=0;awake=0;last=``;inkRest=14;wait=3;bump=!1;f=[0,0,1];u=[0,1,0];r=[1,0,0];n=[0,0,0];sim;constructor(e){this.sim=e}get health(){let{s:e}=this.sim;return this.body<0?0:v(e.hp[this.body]/e.maxHp[this.body],0,1)}get toStun(){return 3-this.cuts%3}get fighting(){return this.body>=0&&this.state!==`sleep`&&this.state!==`away`}get home(){let{deep:e}=this.sim.reef;return[e.x,e.floor+15,e.z]}step(e){let{sim:t}=this;for(let t of this.pieces)t.time>0&&this.drift(t,e);if(this.body<0){let e=t.evolution.seaTask;if(e?.def.target!==`kraken`||e.value>=e.def.count)return;this.appear()}for(let e of this.limbs)e.o.set(e.p);let{s:n}=t,r=this.body,i=n.x[0]-n.x[r],a=n.y[0]-n.y[r],o=n.z[0]-n.z[r],s=Math.hypot(i,a,o)||.001;s>150&&this.state===`sleep`||(n.hurt[r]=Math.max(0,n.hurt[r]-e*2),n.phase[r]=n.phase[r]+e*(this.state===`ram`?6:this.state===`sleep`?.6:1.5),this.timer-=e,this.inkRest-=e,this.open=io(this.open,+(this.state===`stunned`),4,e),this.rage=io(this.rage,+(this.state===`rage`||this.state===`wake`),3,e),this.awake=io(this.awake,this.state===`sleep`?.12:this.state===`dying`?0:1,1.6,e),this.think(e,i,a,o,s),this.body<0||(this.frame(),this.shove(),this.limbs.forEach((t,n)=>this.stepLimb(t,n,e))))}appear(){let{sim:e}=this,{s:t}=e,[n,r,i]=this.home,o=n,c=r,l=i,u=Math.hypot(t.x[0]-o,t.y[0]-c,t.z[0]-l);if(u<80)for(let s=0;s<24;s++){let d=s/24*a,f=n+Math.sin(d)*72,p=i+Math.cos(d)*72,m=r+14,h=Math.hypot(t.x[0]-f,t.y[0]-m,t.z[0]-p);h>u&&e.reef.sdf(f,m,p)>7&&(u=h,o=f,c=m,l=p)}let d=e.spawn(r8,o,c,l);if(!(d<0)){this.timer=5,this.body=d,this.state=`sleep`,this.phase=this.cuts=0,t.length[d]=s[r8].length[0],t.hp[d]=t.maxHp[d]=s[r8].hp,t.pitch[d]=t.opitch[d]=-.2,this.frame();for(let e of this.limbs){e.mode=`sway`,e.grow=1,this.root(e,e.from);for(let t=0;t<14;t++)for(let n=0;n<3;n++)e.p[t*3+n]=e.from[n]+this.f[n]*t*this.segment(e);e.o.set(e.p),this.sprout(e)}}}sprout(e){let{sim:t}=this;e.body=t.spawn(i8,e.p[33],e.p[34],e.p[35]),e.body>=0&&(t.s.hp[e.body]=t.s.maxHp[e.body]=s[i8].hp*(e.tentacle?1.3:1))}enter(e,t){this.state=e,this.timer=t}calm(){if(this.body<0||this.state===`sleep`||this.state===`dying`)return;let{s:e}=this.sim;this.release(),e.hp[this.body]=Math.min(e.maxHp[this.body],e.hp[this.body]+e.maxHp[this.body]*.2),this.phase=l8.filter(e=>this.health<=e).length,this.enter(`sleep`,4);for(let e of this.limbs)e.mode!==`cut`&&(e.mode=`sway`,e.glow=0)}stun(e){let{sim:t}=this,{s:n}=t;this.release(),this.enter(`stunned`,e);for(let e of this.limbs)e.mode!==`cut`&&(e.mode=`sway`,e.glow=0);t.events.push(g.stun,n.x[this.body],n.y[this.body],n.z[this.body])}spill(){let{sim:e}=this,{s:t}=e;e.ink=7,this.inkRest=20,e.events.push(g.ink,t.x[this.body]+this.f[0]*5,t.y[this.body]+this.f[1]*5,t.z[this.body]+this.f[2]*5,r8,1)}think(e,t,n,r,i){let{sim:a}=this,{s:o,reef:c}=a,l=this.body,[d,f,p]=this.home,m=(t,n,r,i)=>{let a=1-Math.exp(-i*e);o.vx[l]=o.vx[l]+(t-o.vx[l])*a,o.vy[l]=o.vy[l]+(n-o.vy[l])*a,o.vz[l]=o.vz[l]+(r-o.vz[l])*a},h=this.timer<=0&&i<50&&o.y[0]<-104&&a.exposed;switch(this.state){case`sleep`:m(v((d-o.x[l])*.3,-6,6),v((f+Math.sin(a.time*.4)*.8-o.y[l])*.5,-5,5),v((p-o.z[l])*.3,-6,6),1.5),Math.hypot(d-o.x[l],p-o.z[l])>12?a.turnTo(l,o.x[l]-d,o.y[l]-f,o.z[l]-p,.8,e):a.turnTo(l,Math.sin(a.time*.05),-.25,Math.cos(a.time*.05),.3,e),(h||o.hurt[l]>.5)&&(this.enter(`wake`,2.6),this.wait=1.2,a.events.push(g.bossWake,o.x[l],o.y[l],o.z[l]));break;case`wake`:case`rage`:m(0,1.2,0,2),a.turnTo(l,t,n,r,1.6,e),this.timer<=0&&this.enter(`idle`,this.wait);break;case`ink`:case`idle`:{if(i>95||a.dead>0&&a.dead<2){this.calm();break}let s=this.state===`ink`?30:18,c=v((i-s)*.5,-5,7),u=Math.sin(a.time*.17)>0?3.4:-3.4,h=Math.hypot(t,r)||1,g=this.state===`ink`?2.2:1,_=t/h*c+r/h*u*g,y=r/h*c-t/h*u*g,b=o.x[l]-d,x=o.z[l]-p,S=Math.hypot(b,x);if(S>38){let e=(S-s8+8)*.9;_-=b/S*e,y-=x/S*e}let C=a.exposed;m(C?_:_*.3,v(v(o.y[0]+1,f-5,f+24)-o.y[l],-4,4),C?y:y*.3,1.8),a.turnTo(l,t,n*.8,r,1.3,e),this.timer<=0&&(this.state===`ink`?this.enter(`idle`,.8):C&&this.holding<0?this.attack(t,n,r,i):this.timer=.5);break}case`turn`:m(t/i*-2.5,n/i*-2.5,r/i*-2.5,3),a.turnTo(l,-t,-n,-r,4.2,e),this.timer<=0&&(this.enter(`ram`,1.9),this.bump=!1,a.events.push(g.dart,o.x[l],o.y[l],o.z[l],r8));break;case`ram`:{let e=s[r8].burst*u(0,.3,1.9-this.timer);o.vx[l]=-this.f[0]*e,o.vy[l]=-this.f[1]*e,o.vz[l]=-this.f[2]*e;let t=o.x[l]-this.f[0]*21,n=o.y[l]-this.f[1]*21,r=o.z[l]-this.f[2]*21;!this.bump&&a.bodyDistance(l,o.x[0],o.y[0],o.z[0])<.6+a.radius&&(this.bump=!0,this.knock(o.vx[l]*.5,5,o.vz[l]*.5),a.damagePlayer(s[r8].damage*1.15*a.difficulty.enemyDamage,l,!0)),c.sdf(t,n,r)<1.2&&this.timer<1.6?(a.events.push(g.crash,t,n,r),o.vx[l]=this.f[0]*5,o.vy[l]=this.f[1]*5,o.vz[l]=this.f[2]*5,this.stun(5.6)):(this.timer<=0||Math.hypot(t-d,r-p)>78)&&this.enter(`idle`,1);break}case`stunned`:m(0,-1.4,0,1.2),o.pitch[l]=io(o.pitch[l],-.35,1.2,e),this.timer<=0&&(this.spill(),this.enter(`ink`,1.6));break;case`dying`:m(0,-2.6,0,.8),o.pitch[l]=io(o.pitch[l],.5,.5,e),this.timer<=0&&this.vanish()}if(!(this.body<0)){o.x[l]=o.x[l]+o.vx[l]*e,o.y[l]=o.y[l]+o.vy[l]*e,o.z[l]=o.z[l]+o.vz[l]*e;for(let e of[0,10,20]){let t=o.x[l]-this.f[0]*e,n=o.y[l]-this.f[1]*e,r=o.z[l]-this.f[2]*e,i=e===20?1.2:3.4,a=c.sdf(t,n,r);if(a>=i)continue;let s=c.normal(t,n,r,this.n),u=Math.min(i-a,.6);o.x[l]=o.x[l]+s[0]*u,o.y[l]=o.y[l]+s[1]*u,o.z[l]=o.z[l]+s[2]*u}}}attack(e,t,n,r){let{sim:i}=this,{s:a}=i,o=this.body,s=i.rng,c=[2.5,1.9,1.35][this.phase],l=this.limbs.filter(e=>e.mode===`sway`),u=l.filter(e=>!e.tentacle),d=l.filter(e=>e.tentacle),f=[[`slam`,u.length&&r<25?3:0],[`grab`,d.length&&r>9&&r<40?this.last===`grab`?.4:1.8:0],[`ram`,this.phase>0&&r>9&&this.last!==`ram`?1.6:0],[`ink`,this.phase>0&&this.inkRest<=0?1.6:0]],p=s.next()*f.reduce((e,[,t])=>e+t,0),m=``;for(let[e,t]of f)if(t>0&&(m=e)&&(p-=t)<=0)break;this.last=m;let h=()=>i.events.push(g.windup,a.x[o],a.y[o],a.z[o],r8);if(m===`slam`){let e=e=>Math.hypot(e.p[39]-a.x[0],e.p[40]-a.y[0],e.p[41]-a.z[0]);u.sort((t,n)=>e(t)-e(n)).slice(0,this.phase+1).forEach((e,t)=>this.order(e,`coil`,[1.05,.9,.75][this.phase]+t*.42)),h(),this.timer=c+1.2+this.phase*.4}else m===`grab`?(this.order(d[s.int(d.length)],`aim`,1.15),i.events.push(g.windup,a.x[o],a.y[o],a.z[o],r8,1),this.timer=c+1.6):m===`ram`?(this.enter(`turn`,1.35),h()):m===`ink`?(this.spill(),this.enter(`ink`,2.8)):this.timer=.4}order(e,t,n){e.mode=t,e.timer=e.span=n,e.hit=!1;for(let t=0;t<3;t++)e.from[t]=e.p[39+t]}knock(e,t,n){let{s:r}=this.sim;r.vx[0]=e,r.vy[0]=t,r.vz[0]=n}release(){this.holding<0||(this.order(this.limbs[this.holding],`spent`,2.6),this.holding=-1)}struggle(e){if(this.holding<0)return;let{sim:t}=this,{s:n}=t,r=this.limbs[this.holding];this.grip-=e,r.body>=0&&t.strike(r.body,t.stats.bite*.9,`bite`),t.events.push(g.struggle,n.x[0],n.y[0],n.z[0],0,this.grip),this.grip>0||this.holding<0||(this.release(),this.loose())}loose(){let{sim:e}=this,{s:t}=e;this.knock((t.x[0]-t.x[this.body])*1.1,4,(t.z[0]-t.z[this.body])*1.1),e.events.push(g.free,t.x[0],t.y[0],t.z[0])}strike(e,t,n){let{sim:r}=this,{s:i}=r;if(this.state===`dying`||this.body<0)return;let a=n===`toxin`,o=this.limbs.findIndex(t=>t.body===e);if(o>=0){let s=this.limbs[o],c=t*(s.mode===`spent`||s.mode===`hold`?1.6:1),l=n===`bite`||n===`ability`,u=l?r.mouth:[i.x[e],i.y[e],i.z[e]];if(i.hp[e]=i.hp[e]-c,i.hurt[e]=1,s.bleed=d8,this.state===`sleep`&&(i.hurt[this.body]=1),l&&r.landed(e,n===`ability`,!1),a||r.events.push(g.bite,u[0],u[1],u[2],i8,+(n===`ability`)),n===`ability`&&(s.mode===`coil`||s.mode===`aim`)&&this.order(s,`spent`,2.8),this.wound(c*.35),i.hp[e]>0||this.body<0||s.body<0)return;let d=[i.x[e],i.y[e],i.z[e]];r.remove(e),s.body=-1,this.sever(s),r.scatter(...d,4,1),this.holding===o&&(this.holding=-1,this.loose()),s.mode=`cut`,s.glow=0,this.cuts++,r.evolution.won(n),r.events.push(g.cut,...d,i8,this.toStun%3),this.cuts%3==0&&this.state!==`dying`&&this.stun(5.6);return}this.state===`sleep`&&(i.hurt[e]=1);let s=t*(this.state===`stunned`?1.25:c8);i.hurt[e]=this.state===`stunned`?1:.55,this.wound(s);let c=this.state!==`stunned`&&this.state!==`dying`,l=r.mouth;(n===`bite`||n===`ability`)&&r.landed(e,n===`ability`,c),a||r.events.push(c?g.blocked:g.bite,l[0],l[1],l[2],r8,+(n===`ability`))}wound(e){let{sim:t}=this,{s:n}=t,r=this.body;if(n.hp[r]=n.hp[r]-e,n.hp[r]<=0){n.hp[r]=.01,this.release(),this.enter(`dying`,7);for(let e of this.limbs)e.body>=0&&t.remove(e.body),e.body=-1,e.glow=0,e.mode!==`cut`&&(e.mode=`sway`);t.ink=Math.min(t.ink,1),t.events.push(g.bossDown,n.x[r],n.y[r],n.z[r],r8)}else if(this.phase<l8.length&&this.health<=l8[this.phase]){this.phase++,this.release(),this.enter(`rage`,2.4),this.wait=.8,this.spill();let e=4;for(let t of this.limbs)t.mode===`cut`&&e-->0&&(t.mode=`sway`,this.sprout(t));t.events.push(g.bossWake,n.x[r],n.y[r],n.z[r],r8,this.phase)}}vanish(){let{sim:e}=this,{s:t}=e,n=this.body;e.scatter(t.x[n],t.y[n],t.z[n],26,6),e.gainFrom(r8),e.remove(n),this.body=-1,this.state=`away`,this.awake=0}sever(e){let t=this.pieces.reduce((e,t)=>t.time<e.time?t:e),n=e.p.slice(),{s:r}=this.sim,i=(e,t)=>{let r=Math.min(e*13,12.999),i=Math.floor(r),a=r-i;return n[i*3+t]*(1-a)+n[i*3+3+t]*a};t.seg=this.segment(e)*.5800000000000001,t.time=13;for(let n=0;n<14;n++)for(let a=0;a<3;a++){let o=n/13;e.p[n*3+a]=e.o[n*3+a]=i(o*u8,a),t.p[n*3+a]=t.o[n*3+a]=i(u8+o*.5800000000000001,a),t.v[n*3+a]=[r.vx[0],r.vy[0],r.vz[0]][a]*.25}e.grow=u8}drift(e,t){let{p:n,o:r,v:i}=e,{reef:a,time:o}=this.sim,s=Math.exp(-1.1*t);e.time=Math.max(0,e.time-t),r.set(n);let c=v((e.time-13+6)/6,0,1),l=n[0]-n[39],u=n[2]-n[41],d=Math.hypot(l,u)||1;for(let e=0;e<14;e++){let r=e*3,f=Math.sin(o*9-e*.9)*26*c*t;i[r]=i[r]*s+u/d*f,i[r+1]=i[r+1]*s-.9*t+Math.cos(o*7-e*.7)*9*c*t,i[r+2]=i[r+2]*s-l/d*f;for(let e=0;e<3;e++)n[r+e]=n[r+e]+i[r+e]*t;let p=a.height(n[r],n[r+2])+.35;n[r+1]<p&&(n[r+1]=p,i[r]=i[r]*.9,i[r+1]=0,i[r+2]=i[r+2]*.9)}for(let t=1;t<14;t++)this.link(n,t*3,t*3-3,e.seg)}offer(e,t){let{sim:n}=this,{s:r}=n,i=e.p,a=Math.cos(n.lookPitch),o=r.x[0]+Math.sin(n.lookYaw)*a*3,s=r.y[0]+Math.sin(n.lookPitch)*3,c=r.z[0]+Math.cos(n.lookYaw)*a*3,l=1/0,u=0,d=0;for(let e=3;e<13;e++){let t=e*3,n=i[t+3]-i[t],r=i[t+4]-i[t+1],a=i[t+5]-i[t+2],f=o-i[t],p=s-i[t+1],m=c-i[t+2],h=v((n*f+r*p+a*m)/(n*n+r*r+a*a||1),0,1),g=Math.hypot(f-n*h,p-r*h,m-a*h);g<l&&(l=g,u=t,d=h)}let f=i[u+3]-i[u],p=i[u+4]-i[u+1],m=i[u+5]-i[u+2];r.x[t]=i[u]+f*d,r.y[t]=i[u+1]+p*d,r.z[t]=i[u+2]+m*d,r.yaw[t]=Math.atan2(f,m),r.pitch[t]=Math.atan2(p,Math.hypot(f,m))}frame(){let{s:e}=this.sim,t=this.body,n=Math.cos(e.yaw[t]),r=Math.sin(e.yaw[t]),i=Math.cos(e.pitch[t]),a=Math.sin(e.pitch[t]);this.f[0]=r*i,this.f[1]=a,this.f[2]=n*i,this.r[0]=n,this.r[1]=0,this.r[2]=-r,this.u[0]=-r*a,this.u[1]=i,this.u[2]=-n*a}segment(e){return(e.tentacle?o8:a8)*e.grow/13}root(e,t){let{s:n}=this.sim,r=this.body,i=Math.cos(e.angle)*(e.tentacle?1.1:1.7),a=Math.sin(e.angle)*(e.tentacle?1.1:1.7),o=[n.x[r],n.y[r],n.z[r]];for(let e=0;e<3;e++)t[e]=o[e]+this.f[e]*2.6+this.r[e]*i+this.u[e]*a}shove(){let{sim:e}=this,{s:t}=e,n=this.body;if(this.holding>=0||e.dead>0)return;let r=v((t.x[0]-t.x[n])*this.f[0]+(t.y[0]-t.y[n])*this.f[1]+(t.z[0]-t.z[n])*this.f[2],-21,2.5),i=t.x[0]-t.x[n]-this.f[0]*r,a=t.y[0]-t.y[n]-this.f[1]*r,o=t.z[0]-t.z[n]-this.f[2]*r,s=Math.hypot(i,a,o)||1,c=2.9*u(-24,-8,r)+e.radius;if(s>=c)return;let l=(c-s)/s;t.x[0]=t.x[0]+i*l,t.y[0]=Math.min(-1,t.y[0]+a*l),t.z[0]=t.z[0]+o*l}stepLimb(e,t,n){let{sim:r}=this,{s:i,reef:a}=r,o=this.body,c=e.p,l=[i.x[0],i.y[0],i.z[0]],d=[0,0,0];this.root(e,d),e.timer-=n,e.grow=io(e.grow,e.mode===`cut`?u8:1,2.2,n);let f=e.timer<=0,p=r.dead<=0,m=0,h=this.state===`stunned`||this.state===`dying`?.25:1;switch(e.mode){case`coil`:{let t=u(0,.55,1-e.timer/e.span),n=Math.cos(e.angle),a=Math.sin(e.angle);for(let t=0;t<3;t++)e.goal[t]=d[t]-this.f[t]*3+this.r[t]*n*11+this.u[t]*(Math.max(a,.1)*6+11);if(m=5*t+1,e.glow=Math.max(e.glow,t),f){this.order(e,`lash`,.4);let t=Math.hypot(l[0]-d[0],l[1]-d[1],l[2]-d[2])||1;for(let n=0;n<3;n++)e.goal[n]=l[n]+[i.vx[0],i.vy[0],i.vz[0]][n]*.24+(l[n]-d[n])/t*3.5;r.events.push(g.dart,e.p[39],e.p[40],e.p[41],i8)}break}case`lash`:m=40,!e.hit&&p&&this.touch(e,5,.85)&&(e.hit=!0,this.knock((l[0]-i.x[o])*.7,3,(l[2]-i.z[o])*.7),r.damagePlayer(s[i8].damage*r.difficulty.enemyDamage,o,!0)),f&&this.order(e,`spent`,2.5);break;case`aim`:{let t=Math.hypot(l[0]-d[0],l[1]-d[1],l[2]-d[2])||1,n=1-e.timer/e.span;for(let i=0;i<3;i++)e.goal[i]=d[i]+(l[i]-d[i])/t*(15-7*n)+this.u[i]*Math.sin(r.time*22)*.25*n;if(m=6,e.glow=Math.max(e.glow,u(0,.5,n)),f){this.order(e,`shoot`,.5);for(let n=0;n<3;n++)e.goal[n]=l[n]+[i.vx[0],i.vy[0],i.vz[0]][n]*.2+(l[n]-d[n])/t*3;r.events.push(g.dart,e.p[39],e.p[40],e.p[41],i8,1)}break}case`shoot`:m=34,p&&this.holding<0&&r.lunge<=0&&this.touch(e,11,1.15)?(this.holding=t,this.grip=1,this.order(e,`hold`,2.9),r.lunge=0,r.events.push(g.grab,l[0],l[1],l[2],r8)):f&&this.order(e,`spent`,2.2);break;case`hold`:{let n=u(0,1,1-e.timer/e.span);for(let t=0;t<3;t++)e.goal[t]=e.from[t]+(d[t]+this.f[t]*1.5-e.from[t])*n;if(m=16,this.holding!==t||!p){this.holding=this.holding===t?-1:this.holding,this.order(e,`spent`,2);break}f&&(this.release(),this.knock(this.f[0]*17,this.f[1]*17+4,this.f[2]*17),r.damagePlayer(s[r8].damage*1.3*r.difficulty.enemyDamage,o,!0));break}case`spent`:e.goal[1]=e.goal[1]-n*1.5,m=2.2*v(e.timer,0,1),h=.35,f&&(e.mode=`sway`)}e.mode!==`coil`&&e.mode!==`aim`&&(e.glow=io(e.glow,e.mode===`lash`||e.mode===`shoot`?1:e.mode===`hold`?.8:e.mode===`spent`?.22:0,4,n));let _=this.segment(e),y=Math.cos(e.angle),b=Math.sin(e.angle),x=1-Math.exp(-(e.mode===`lash`||e.mode===`shoot`||e.mode===`hold`?.6:2.6*h)*n),S=this.state===`ram`||this.state===`turn`,C=r.time*(this.state===`sleep`?.35:1),w=S?.12:this.state===`sleep`?1.25:e.tentacle?.45:.72,T=d[0],E=d[1],D=d[2];for(let e=1;e<14;e++){let n=w+(S?.04:.5)*Math.sin(C*.8+t*1.31-e*.42)+(S?0:e*(this.state===`sleep`?.1:.035)),r=(S?.05:.42)*Math.cos(C*.62+t*2.1-e*.33),i=Math.cos(n),a=Math.sin(n),o=y*a-b*r,s=b*a+y*r;T+=(this.f[0]*i+this.r[0]*o+this.u[0]*s)*_,E+=(this.f[1]*i+this.r[1]*o+this.u[1]*s)*_-(h<1?.35*_:0),D+=(this.f[2]*i+this.r[2]*o+this.u[2]*s)*_;let l=e*3,u=x*(m>5?.4:1);c[l]=c[l]+(T-c[l])*u,c[l+1]=c[l+1]+(E-c[l+1])*u,c[l+2]=c[l+2]+(D-c[l+2])*u}let O=m>0?1-Math.exp(-m*n):0;for(let t=0;t<3;t++)c[39+t]=c[39+t]+(e.goal[t]-c[39+t])*O;for(let e=0;e<2;e++){for(let e=12;e>0;e--)this.link(c,e*3,e*3+3,_);c[0]=d[0],c[1]=d[1],c[2]=d[2];for(let e=1;e<14;e++)this.link(c,e*3,e*3-3,_)}for(let e=2;e<14;e+=1){let t=e*3,n=a.height(c[t],c[t+2])+.7;c[t+1]<n&&(c[t+1]=n)}if(this.holding===t&&(i.x[0]=c[39],i.y[0]=c[40],i.z[0]=c[41],i.vx[0]=i.vy[0]=i.vz[0]=0),e.body<0)return;let k=e.body;this.offer(e,k),e.bleed=Math.max(0,e.bleed-n),i.hurt[k]=Math.max(0,i.hurt[k]-n*2.4),e.bleed<=0&&(i.hp[k]=Math.min(i.maxHp[k],i.hp[k]+n*1.2))}link(e,t,n,r){let i=e[t]-e[n],a=e[t+1]-e[n+1],o=e[t+2]-e[n+2],s=r/(Math.hypot(i,a,o)||1);e[t]=e[n]+i*s,e[t+1]=e[n+1]+a*s,e[t+2]=e[n+2]+o*s}touch(e,t,n){let{sim:r}=this,{s:i}=r,a=n+r.radius,o=i.x[0],s=i.y[0],c=i.z[0];for(let n=t;n<14;n++)for(let t of[0,.5,1]){let r=n*3;if(Math.hypot(e.o[r]+(e.p[r]-e.o[r])*t-o,e.o[r+1]+(e.p[r+1]-e.o[r+1])*t-s,e.o[r+2]+(e.p[r+2]-e.o[r+2])*t-c)<a)return!0}return!1}gaze(){let{s:e}=this.sim,t=this.body;return t<0?0:l(e.yaw[t],Math.atan2(e.x[0]-e.x[t],e.z[0]-e.z[t]))}},p8=1/60,Z={roam:0,flee:1,stalk:2,windup:3,strike:4,recover:5,puffed:6,graze:7},m8=e(`morsel`),h8=e(`glassfish`),g8=e(`puffer`),_8=e(`moray`),ex=e(`whale`),tx=e(`jelly`),nx=s.map(e=>e.behavior===`school`),rx=s.map(e=>e.behavior===`stalk`),ix={glassfish:4,mackerel:3,lanternfish:4},ax=118,ox={speed:25,time:.36,cooldown:1.7,energy:9,range:15,damage:1.9},sx=1.5,cx=4,lx={cooldown:7,energy:16,life:5,radius:4.2},ux=2.4,dx=46,Q=()=>new Float32Array(900),fx=class{alive=new Uint8Array(900);species=new Uint8Array(900);state=new Uint8Array(900);home=new Int16Array(900);x=Q();y=Q();z=Q();ox=Q();oy=Q();oz=Q();vx=Q();vy=Q();vz=Q();yaw=Q();pitch=Q();oyaw=Q();opitch=Q();hp=Q();maxHp=Q();length=Q();timer=Q();cool=Q();fear=Q();phase=Q();bend=Q();gape=Q();hurt=Q();swell=Q();poison=Q();numb=Q();tx=Q();ty=Q();tz=Q();noticed=Q();fx=Q();fy=Q();fz=Q();near=Q()},px=class{reef;s=new fx;events=new p;evolution;difficulty;cells;counts=new Int32Array(s.length);clouds=[];mates=[];prey=-1;preyTime=0;stats;time=0;playTime=0;mass=0;energy=100;lookYaw=0;lookPitch=-.05;aimYaw=0;aimPitch=0;lunge=0;cooldown=0;toxinCooldown=0;sprinting=!1;dead=0;zone=`reef`;pressure=0;ink=0;hidden=!1;lurk=0;aim=-1;impact={n:0,i:-1,left:1,heavy:!1,weak:!1};mouth=[0,0,0];hunter=-1;assistAim=.6;peaceful=!1;rng;kraken;inward=[0,0];pressed=0;song=12;tmp=[0,0,0];lungeDir=[0,0,1];chain=0;charges=1;veil=0;lungePower=1;lungeHit=!1;lungeEaten=0;bite=0;spin=[0,0];hideTime=0;edgeWarned=0;spawnTimer=0;beat=0;glass=new Int32Array(900);glassCount=0;pack=new Int32Array(900);packCount=0;wasSprint=!1;schools=[];packs=[];reefPacks=0;constructor(e){this.evolution=e.evolution,this.difficulty=e.difficulty,this.cells=e.cells,this.reef=e.reef??new k(e.seed),this.rng=new i(e.seed^251370),this.kraken=new f8(this),this.refresh();let t=this.s,n=e.player;t.alive[0]=1,t.species[0]=255,this.mates.length=0,t.x[0]=n?.x??0,t.y[0]=n?.y??-8,t.z[0]=n?.z??0,this.lookYaw=t.yaw[0]=n?.yaw??Math.atan2(this.reef.heads[0].x,this.reef.heads[0].z),this.lookPitch=t.pitch[0]=n?.pitch??-.1,this.mass=n?.mass??0,this.resize(),t.hp[0]=n?Math.min(n.hp,t.maxHp[0]):t.maxHp[0],this.energy=n?Math.min(n.energy,this.stats.maxEnergy):this.stats.maxEnergy,this.reef.sdf(t.x[0],t.y[0],t.z[0])<.15&&(t.x[0]=0,t.y[0]=-8,t.z[0]=0),this.refresh(),this.populate(),this.keepOld()}refresh(){let e=this.evolution;for(this.stats=h(e.stats,{cells:this.cells,mutations:e.state.mutations,parts:e.state.sea.parts},o),this.resize();this.mates.length>this.stats.allies;)this.mates.pop();let t=this.s,n=t.x[0],r=t.y[0],i=t.z[0];for(;this.mates.length<this.stats.allies;)this.mates.push({x:n,y:r,z:i,ox:n,oy:r,oz:i,vx:0,vy:0,vz:0,yaw:0,pitch:0,phase:this.mates.length*1.7,bend:0,cool:0})}get size(){return this.stats.size*(1+.8*(1-Math.exp(-this.mass/320)))}resize(){let e=this.s,t=this.size;e.length[0]=ux*t;let n=this.stats.maxHp*(.75+.25*t);e.maxHp[0]>0&&n>e.maxHp[0]&&(e.hp[0]=e.hp[0]+n-e.maxHp[0]),e.maxHp[0]=n,e.hp[0]=Math.min(e.hp[0],n)}get radius(){return this.s.length[0]*.17}snapshot(){let e=this.s;return{x:e.x[0],y:e.y[0],z:e.z[0],yaw:this.lookYaw,pitch:this.lookPitch,hp:this.dead>0?e.maxHp[0]:e.hp[0],energy:this.energy,mass:this.mass}}spawn(e,t,n,r,i=-1){let o=this.s,c=1;for(;c<900&&o.alive[c];)c++;if(c>=900)return-1;let l=s[e],u=this.rng.next();o.alive[c]=1,o.species[c]=e,o.state[c]=Z.roam,o.home[c]=i,o.x[c]=o.ox[c]=o.tx[c]=t,o.y[c]=o.oy[c]=o.ty[c]=n,o.z[c]=o.oz[c]=o.tz[c]=r,o.vx[c]=o.vy[c]=o.vz[c]=0,o.yaw[c]=o.oyaw[c]=this.rng.range(0,a),o.pitch[c]=o.opitch[c]=0;let d=l.kind===`predator`?Math.max(0,this.size-1):0;return o.length[c]=(l.length[0]+(l.length[1]-l.length[0])*u)*(1+.2*d),o.hp[c]=o.maxHp[c]=l.hp*(.85+.3*u)*(1+.8*d),o.timer[c]=this.rng.range(0,4),o.cool[c]=0,o.fear[c]=0,o.phase[c]=this.rng.range(0,a),o.bend[c]=o.gape[c]=o.hurt[c]=o.swell[c]=o.noticed[c]=o.poison[c]=o.numb[c]=0,this.counts[e]++,c}remove(e){this.aim===e&&(this.aim=-1),this.s.alive[e]=0,this.counts[this.s.species[e]]--}populate(){let e=this.rng,t=this.reef.heads;for(let e=0;e<4;e++){let n=t[(e*3+1)%t.length];this.schools.push({sp:h8,x:n.x,y:-9,z:n.z,tx:n.x,ty:-9,tz:n.z,timer:0})}this.schools[0]={sp:h8,x:8,y:-11,z:12,tx:8,ty:-11,tz:12,timer:12};for(let t=0;t<9;t++){let n=e.range(0,a),r=t<3?e.range(6,16):e.range(20,88);this.packs.push([Math.cos(n)*r,e.range(-15,-6),Math.sin(n)*r])}this.reefPacks=this.packs.length;for(let e of[`blue`,`blue`,`twilight`,`twilight`,`twilight`,`twilight`,`abyss`,`abyss`,`abyss`,`abyss`])this.packs.push(this.spot(e,2));s.forEach((e,t)=>{if(e.behavior===`school`&&e.zone)for(let n=0;n<ix[e.id];n++){let[n,r,i]=this.spot(e.zone,4);this.schools.push({sp:t,x:n,y:r,z:i,tx:n,ty:r,tz:i,timer:0})}}),s.forEach((e,t)=>{if(e.behavior===`ambush`)this.reef.dens.slice(0,this.reef.reefDens).forEach((n,r)=>r%3==1&&this.counts[t]<e.count&&this.spawnDen(t,n,r));else for(let e=0;e<this.target(t);e++)this.place(t,e,!0)})}spot(e,t){let n=this.rng,{deep:r}=this.reef;for(let i=0;;i++){let o=n.range(0,a),s=e===`blue`?88:e===`twilight`?76:82,l=Math.sqrt(n.next())*s,u=r.x+Math.cos(o)*l,d=r.z+Math.sin(o)*l;if(e===`blue`&&n.chance(.35)){let e=n.range(118,170)/m.distance,t=n.range(-44,44)/m.distance;u=r.x*e-r.z*t,d=r.z*e+r.x*t}let f=e===`blue`?n.range(-54,-8):e===`twilight`?n.range(-105,-68):n.range(c-6,this.reef.height(u,d)+t+2);if(i>30||this.reef.sdf(u,f,d)>t&&Math.hypot(u,d)>110)return[u,f,d]}}target(e){let t=s[e];return t.count===0?0:t.kind===`predator`?Math.max(1,Math.round(t.count*this.difficulty.enemyCount)):t.count}spawnDen(e,t,n){let r=this.spawn(e,t.x+t.dx*.6,t.y,t.z+t.dz*.6,n);r>=0&&(this.s.yaw[r]=this.s.oyaw[r]=Math.atan2(t.dx,t.dz))}place(e,t,n){let r=this.rng,i=this.s,o=s[e],c=this.reef.heads;for(let s=0;s<12;s++){let s,l,u,d=-1;if(o.behavior===`krill`){d=o.zone?this.reefPacks+t%(this.packs.length-this.reefPacks):t%this.reefPacks;let e=this.packs[d];s=e[0]+r.range(-4,4)+r.range(-3,3),l=e[1]+r.range(-2.4,2.4),u=e[2]+r.range(-4,4)+r.range(-3,3)}else if(o.behavior===`school`){d=this.schools.findIndex(t=>t.sp===e)+t%ix[o.id];let n=this.schools[d];s=n.x+r.range(-4,4),l=n.y+r.range(-2,2),u=n.z+r.range(-4,4)}else if(o.zone){let e=this.spot(o.behavior===`pulse`&&t%5>2?`twilight`:o.zone,o.length[1]*.4);if([s,l,u]=e,o.behavior===`hop`)for(l=this.reef.height(s,u);l<-3&&this.reef.sdf(s,l,u)<.4;)l+=.4}else if(o.behavior===`hop`){let e=r.range(0,a),t=r.range(8,88);for(s=Math.cos(e)*t,u=Math.sin(e)*t,l=this.reef.height(s,u);l<-3&&this.reef.sdf(s,l,u)<.3;)l+=.4}else{let e=c[r.int(c.length)],t=r.range(0,a),n=e.r+(o.behavior===`stalk`?r.range(9,16):r.range(3,7));s=e.x+Math.cos(t)*n,u=e.z+Math.sin(t)*n,l=o.behavior===`stalk`?r.range(-13,-7):this.reef.height(s,u)+r.range(2.5,7)}if((o.zone?this.reef.bounds(s,u,this.inward)>-3:Math.hypot(s,u)>98)||this.reef.sdf(s,l,u)<(o.behavior===`hop`?.15:o.length[1]*.3))continue;let f=Math.hypot(s-i.x[0],l-i.y[0],u-i.z[0]);if(!(n?o.kind===`predator`&&f<34:f<(o.kind===`resource`?20:dx)))return this.spawn(e,s,Math.min(l,-1),u,d),!0}return!1}look(e,t){this.lookYaw+=e,this.lookPitch=v(this.lookPitch+t,-1.1,1.1)}keepOld(){let e=this.s;e.ox.set(e.x),e.oy.set(e.y),e.oz.set(e.z),e.oyaw.set(e.yaw),e.opitch.set(e.pitch);for(let e of this.mates)e.ox=e.x,e.oy=e.y,e.oz=e.z}step(e){let t=p8;this.keepOld(),this.time+=t,this.playTime+=t,this.evolution.forget(t),this.dead>0?(this.dead-=t,this.dead<=0&&this.respawn()):this.stepPlayer(e,t),this.stepSchools(t),this.hunter=-1;let n=this.s;this.beat++,this.glassCount=this.packCount=0;for(let e=1;e<900;e++)n.alive[e]&&(nx[n.species[e]]?this.glass[this.glassCount++]=e:rx[n.species[e]]&&(this.pack[this.packCount++]=e));for(let e=1;e<900;e++)n.alive[e]&&this.stepAnimal(e,t);this.ink=Math.max(0,this.ink-t),this.kraken.step(t),this.sing(t),this.stepMates(t),this.stepClouds(t),this.spawnTimer-=t,this.spawnTimer<=0&&(this.spawnTimer=.5,this.replenish())}replenish(){for(let e=0;e<s.length;e++){let t=s[e];if(t.behavior===`ambush`){if(this.counts[e]<t.count&&this.rng.chance(.012)){let t=this.rng.int(this.reef.reefDens),n=this.reef.dens[t],r=this.s,i=Math.hypot(n.x-r.x[0],n.z-r.z[0])>dx;for(let n=1;n<900;n++)r.alive[n]&&r.species[n]===e&&r.home[n]===t&&(i=!1);i&&this.spawnDen(e,n,t)}}else this.counts[e]<this.target(e)&&this.rng.chance(t.kind===`predator`?.02:t.kind===`resource`?1:.35)&&this.place(e,this.rng.int(999),!1)}}stepPlayer(e,t){let n=this.s,r=this.stats,i=this.reef;this.lookYaw+=e.turn*-1.9*t,this.cooldown=Math.max(0,this.cooldown-t),this.veil=Math.max(0,this.veil-t),this.chain>0&&(this.chain-=t,this.chain<=0&&(this.charges=1,this.cooldown=Math.max(this.cooldown,this.rest-sx))),this.toxinCooldown=Math.max(0,this.toxinCooldown-t),this.bite=Math.max(0,this.bite-t),n.hurt[0]=Math.max(0,n.hurt[0]-t*1.6);let a=Math.abs(e.forward)>.05||Math.abs(e.rise)>.05,o=this.lookYaw+this.aimYaw,s=v(this.lookPitch+this.aimPitch,-1.4,1.4),c=Math.cos(s),d=Math.sin(o)*c,f=Math.sin(s),p=Math.cos(o)*c;if(this.findAim(d,f,p),this.kraken.holding>=0)return this.stepHeld(e,t);e.lunge&&this.lunge<=0&&this.startLunge(d,f,p),this.sprinting=e.sprint&&e.forward>.1&&this.energy>2,this.sprinting&&!this.wasSprint&&this.events.push(g.sprint,n.x[0],n.y[0],n.z[0]),this.wasSprint=this.sprinting;let m=n.vx[0],h=n.vy[0],_=n.vz[0];if(this.lunge>0){this.lunge-=t;let e=this.lungeDir,r=this.aim;if(r>=0){let i=n.x[r]-n.x[0],a=n.y[r]-n.y[0],o=n.z[r]-n.z[0],s=Math.hypot(i,a,o)||1,c=this.assistAim*9*t;e[0]+=(i/s-e[0])*c,e[1]+=(a/s-e[1])*c,e[2]+=(o/s-e[2])*c;let l=Math.hypot(...e)||1;e[0]/=l,e[1]/=l,e[2]/=l}m=e[0]*ox.speed,h=e[1]*ox.speed,_=e[2]*ox.speed,this.turnTo(0,e[0],e[1],e[2],14,t),this.spin[0]=this.spin[1]=0,this.lunge<=0&&(m*=.42,h*=.42,_*=.42)}else{this.steer(a?l(n.yaw[0],o):0,a?s-n.pitch[0]:0,r.turn,t);let i=r.speed*(this.sprinting?1+r.sprint:1)*(e.forward<0?.4:1)*(this.energy<=0?.7:1),c=Math.cos(n.pitch[0]),g=Math.sin(n.yaw[0])*c,v=Math.sin(n.pitch[0]),y=Math.cos(n.yaw[0])*c,b=g*d+v*f+y*p,x=e.forward>0?.3+.7*u(.1,.92,b):1,S=m*g+h*v+_*y,C=e.forward*i*x,w=io(S,C,Math.abs(C)>Math.abs(S)?2.6:x<.95?2.4:.95,t),T=Math.exp(-4.4*t);m=g*w+(m-g*S)*T,h=v*w+(h-v*S)*T+e.rise*18*t,_=y*w+(_-y*S)*T}n.vx[0]=m,n.vy[0]=h,n.vz[0]=_,this.move(0,this.radius,t);let y=i.bounds(n.x[0],n.z[0],this.inward);if(this.edgeWarned=Math.max(0,this.edgeWarned-t),y>-8){let e=v((y+8)/10,0,2)*26*t;n.vx[0]=n.vx[0]+this.inward[0]*e,n.vz[0]=n.vz[0]+this.inward[1]*e,this.edgeWarned<=0&&(this.edgeWarned=20,this.events.push(g.edge,n.x[0],n.y[0],n.z[0]))}let b=Math.hypot(n.vx[0],n.vy[0],n.vz[0]);n.phase[0]=n.phase[0]+t*(1.8+b*.95);let x=i.shelterAt(n.x[0],n.y[0],n.z[0]);this.hideTime=x?this.hideTime+t:0;let S=this.hidden;this.hidden=this.hideTime>.4,this.hidden&&!S&&this.events.push(g.hide,n.x[0],n.y[0],n.z[0]),this.lurk=(this.hidden||b<r.glide)&&this.lunge<=0?Math.min(3,this.lurk+t):Math.max(0,this.lurk-t*.8),this.energy-=t*r.burn*this.difficulty.metabolism*(.42+(this.sprinting?7*r.sprintCost:0)+(a?.25:0)),this.energy=v(this.energy,0,r.maxEnergy),this.energy<=0?this.damagePlayer(t*2.2,-1,!1):this.energy>r.maxEnergy*.25&&n.hurt[0]<=0&&(n.hp[0]=Math.min(n.maxHp[0],n.hp[0]+r.regen*t*(this.hidden?6:1))),e.toxin&&this.emitToxin(),this.feed(t),this.stepDepth(t)}stepDepth(e){let t=this.s,n=t.x[0],r=t.y[0],i=t.z[0],a=hd(n,r,i);a!==this.zone&&(this.zone=a,this.evolution.enterZone(a)&&this.events.push(g.zone,n,r,i));let o=-r-this.stats.dive;this.pressure=v(o/14,0,1),this.pressed=Math.max(0,this.pressed-e),o<=0||(this.pressed<=0&&(this.pressed=9,this.events.push(g.pressure,n,r,i)),this.damagePlayer(e*(2.5+o*.7),-1,!1))}stepHeld(e,t){let n=this.s;n.phase[0]=n.phase[0]+t*16,n.bend[0]=Math.sin(n.phase[0]*.7)*.8,this.sprinting=this.hidden=!1,this.lunge=0,e.lunge&&this.kraken.struggle(.26*this.stats.lunge),e.toxin&&this.stats.toxin>0&&this.toxinCooldown<=0&&this.energy>=lx.energy&&(this.emitToxin(),this.kraken.struggle(1))}sing(e){if(this.zone===`reef`||(this.song-=e)>0)return;this.song=this.rng.range(24,44);let t=this.s;for(let e=1;e<900;e++)if(t.alive[e]&&t.species[e]===ex)return this.events.push(g.song,t.x[e],t.y[e],t.z[e])}steer(e,t,n,r){let i=this.s,a=this.spin,o=1-Math.exp(-15*r);a[0]+=(v(e*4.5,-n,n)-a[0])*o,a[1]+=(v(t*4.5,-n,n)-a[1])*o,i.yaw[0]=i.yaw[0]+a[0]*r,i.pitch[0]=v(i.pitch[0]+a[1]*r,-1.4,1.4),i.bend[0]=io(i.bend[0],v(a[0]/2.6,-1.2,1.2),5,r)}turnTo(e,t,n,r,i,a){let o=this.s,s=Math.atan2(t,r),c=Math.atan2(n,Math.hypot(t,r)),u=l(o.yaw[e],s),d=v(u*4,-i,i)*a;o.yaw[e]=o.yaw[e]+(Math.abs(d)>Math.abs(u)?u:d);let f=c-o.pitch[e],p=v(f*4,-i,i)*a;o.pitch[e]=o.pitch[e]+(Math.abs(p)>Math.abs(f)?f:p),o.bend[e]=io(o.bend[e],v(d/a/2.6,-1.2,1.2),5,a)}move(e,t,n){let r=this.s,i=r.x[e]+r.vx[e]*n,a=r.y[e]+r.vy[e]*n,o=r.z[e]+r.vz[e]*n,s=!1,c=this.reef.sdf(i,a,o);if(c<t){let n=this.reef.normal(i,a,o,this.tmp),l=Math.min(t-c,.5);i+=n[0]*l,a+=n[1]*l,o+=n[2]*l;let u=r.vx[e]*n[0]+r.vy[e]*n[1]+r.vz[e]*n[2];u<0&&(r.vx[e]=r.vx[e]-n[0]*u,r.vy[e]=r.vy[e]-n[1]*u,r.vz[e]=r.vz[e]-n[2]*u),s=!0}return a>-t*1.3&&(a=-t*1.3,r.vy[e]>0&&(r.vy[e]=0)),r.x[e]=i,r.y[e]=a,r.z[e]=o,s}findAim(e,t,n){let r=this.s,i=r.x[0],a=r.y[0],o=r.z[0],c=-1,l=.86;for(let u=1;u<900;u++){if(!r.alive[u]||s[r.species[u]].kind===`resource`||r.species[u]===ex)continue;let d=r.x[u]-i,f=r.y[u]-a,p=r.z[u]-o,m=Math.hypot(d,f,p);if(m-(r.species[u]===r8?5:0)>ox.range||m<.3)continue;let h=(d*e+f*t+p*n)/m-m*.004+(u===this.aim?.02:0);h>l&&(l=h,c=u)}this.aim=c}spotted(e=-1){let t=this.s,n=t.x[0],r=t.y[0],i=t.z[0],a=this.lookYaw+this.aimYaw,o=v(this.lookPitch+this.aimPitch,-1.4,1.4),s=Math.cos(o),c=Math.sin(a)*s,l=Math.sin(o),u=Math.cos(a)*s,d=45-15*v((-r-40)/50,0,1),f=-1,p=.08;for(let a=1;a<900;a++){if(!t.alive[a]||t.species[a]===m8)continue;let o=t.x[a]-n,s=t.y[a]-r,m=t.z[a]-i,h=Math.hypot(o,s,m),g=t.length[a];if(h>Math.min(d+g,10+g*30)||h<.3)continue;let _=Math.acos(v((o*c+s*l+m*u)/h,-1,1))-Math.atan(g*.4/h)+h*8e-4-(a===e?.02:0);_<p&&(p=_,f=a)}if(f<0)return-1;let m=t.x[f]-n,h=t.y[f]-r,g=t.z[f]-i,_=Math.hypot(m,h,g);return this.reef.reach(n,r,i,m/_,h/_,g/_,_,.02)>=_-1-t.length[f]*.3?f:-1}get rest(){return ox.cooldown*this.stats.lungeRest}triumph(e){let t=this.stats;e===`ability`&&t.momentum>0&&(this.cooldown=Math.min(this.cooldown,this.rest*(1-t.momentum)),this.chain=0,this.energy=Math.min(t.maxEnergy,this.energy+ox.energy*.5*t.momentum)),e!==`thorns`&&e!==`toxin`&&(this.veil=Math.max(this.veil,t.vanish))}startLunge(e,t,n){let r=this.s;if(this.cooldown>0||this.energy<ox.energy){this.cooldown<this.rest-.5&&this.events.push(g.denied,r.x[0],r.y[0],r.z[0]),this.cooldown=Math.max(this.cooldown,.01);return}let i=this.aim;this.lungeDir=[e,t,n];let a=i>=0&&r.y[i]-r.y[0]>1.5;this.lungePower=ox.damage*this.stats.lunge*(this.lurk>.8?1+this.stats.ambush:1)*(a?1.3:1),this.lungeHit=!1,this.lungeEaten=0,this.lunge=ox.time,this.chain<=0&&(this.charges=this.stats.lungeCharges),this.charges--,this.charges>0?(this.chain=sx,this.cooldown=ox.time+.08):(this.chain=0,this.cooldown=this.rest),this.energy-=ox.energy,this.events.push(g.lunge,r.x[0],r.y[0],r.z[0],0,this.lungePower)}feed(e){let t=this.s,n=t.length[0],r=Math.cos(t.pitch[0]),i=Math.sin(t.yaw[0])*r,a=Math.sin(t.pitch[0]),o=Math.cos(t.yaw[0])*r,c=t.x[0]+i*n*.42,l=t.y[0]+a*n*.42,u=t.z[0]+o*n*.42;this.mouth[0]=c,this.mouth[1]=l,this.mouth[2]=u;let d=+(this.lunge>0);for(let r=1;r<900;r++){if(!t.alive[r])continue;let f=t.species[r],p=s[f],m=t.x[r]-c,h=t.y[r]-l,_=t.z[r]-u,v=m*m+h*h+_*_;if(v>(f===r8?900:100)||v>36&&t.length[r]<9||f===ex)continue;let y=Math.sqrt(v);if(p.kind===`resource`){let i=n*.3*this.stats.suction;if(y<i*2.4){let n=(1-y/(i*2.4))*16*e;t.vx[r]=t.vx[r]-m/y*n,t.vy[r]=t.vy[r]-h/y*n,t.vz[r]=t.vz[r]-_/y*n,d=Math.max(d,.35)}y<i&&this.swallow(r);continue}let b=this.bodyDistance(r,c,l,u),x=(m*i+h*a+_*o)/(y||1);b<n*.55&&x>0&&(d=Math.max(d,.6));let S=t.length[r]<n*.52;if(b>n*(S?.2:.15)+(this.lunge>0?.55:.12)||x<-.2&&b>n*.1)continue;if(S){if(this.lunge>0?this.lungeEaten>=2:this.bite>0)continue;if(nx[f]&&this.lunge<=0&&this.crowd(r)>7&&this.rng.chance(.85)){this.bite=.35,t.fear[r]=2,this.events.push(g.miss,t.x[r],t.y[r],t.z[r],f);continue}this.lunge>0&&this.lungeEaten++,this.swallow(r);continue}if(this.lunge>0?this.lungeHit:this.bite>0)continue;this.bite=.62;let C=this.lunge>0?this.lungePower:this.lurk>.8?1+this.stats.ambush:1,w=this.lunge>0;w&&(this.lungeHit=!0,this.lunge=Math.min(this.lunge,.05)),this.strike(r,this.stats.bite*C*(.8+.2*this.size),w?`ability`:`bite`)}t.gape[0]=io(t.gape[0],this.bite>.45?0:d,16,e)}bodyDistance(e,t,n,r){let i=this.s,a=Math.cos(i.pitch[e]),o=Math.sin(i.yaw[e])*a,s=Math.sin(i.pitch[e]),c=Math.cos(i.yaw[e])*a;if(i.species[e]===i8)return Math.max(0,Math.hypot(t-i.x[e],n-i.y[e],r-i.z[e])-.8);let l=i.length[e]*.42,d=t-i.x[e],f=n-i.y[e],p=r-i.z[e];if(i.species[e]===r8){let e=v(d*o+f*s+p*c,-21,2.5);return Math.max(0,Math.hypot(d-o*e,f-s*e,p-c*e)-2.9*u(-24,-8,e))}let m=i.species[e]===_8?l*2:l,h=i.species[e]===_8?0:l,g=v(d*o+f*s+p*c,-m,h);return Math.max(0,Math.hypot(d-o*g,f-s*g,p-c*g)-i.length[e]*(i.species[e]===g8?.18+.12*i.swell[e]:.06))}crowd(e){let t=this.s,n=0;for(let r=1;r<900;r++){if(r===e||!t.alive[r]||t.species[r]!==t.species[e])continue;let i=t.x[r]-t.x[e],a=t.y[r]-t.y[e],o=t.z[r]-t.z[e];i*i+a*a+o*o<4&&n++}return n}gainFrom(e){let t=s[e],n=this.evolution,r=this.size;this.mass+=t.mass*this.stats.growth,this.energy=Math.min(this.stats.maxEnergy,this.energy+t.energy);let i=this.s;t.kind!==`resource`&&(i.hp[0]=Math.min(i.maxHp[0],i.hp[0]+t.energy*.12)),n.ate(t.id,t.xp*this.difficulty.xp),Math.abs(this.size-r)>0&&this.resize()}swallow(e){let t=this.s,n=t.species[e];if(this.events.push(g.eat,t.x[e],t.y[e],t.z[e],n,t.length[e]),s[n].kind!==`resource`){let e=this.lunge>0?`ability`:`engulf`;this.evolution.won(e),this.triumph(e),this.bite=.22}this.gainFrom(n),this.remove(e)}strike(e,t,n){let r=this.s,i=r.species[e],a=r.x[e],o=r.y[e],c=r.z[e];if(i===ex)return;if(i===r8||i===i8)return this.kraken.strike(e,t,n);let l=t*(1-this.evolution.resistance(n)),u=!1,d=n===`bite`||n===`ability`,f=this.mouth;if(i===g8&&r.swell[e]>.5&&(n===`bite`||n===`ability`)&&(l*=.25,u=!0,this.damagePlayer(s[i].damage*this.difficulty.enemyDamage,e,!0)),r.hp[e]=r.hp[e]-l,r.hurt[e]=1,r.fear[e]=4,d){this.landed(e,n===`ability`,u),this.events.push(u?g.blocked:g.bite,f[0],f[1],f[2],i,+(n===`ability`));let t=(n===`ability`?9:4)/Math.max(1,r.length[e]*.5),s=a-r.x[0],l=o-r.y[0],d=c-r.z[0],p=Math.hypot(s,l,d)||1;i!==_8&&(r.vx[e]=r.vx[e]+s/p*t,r.vy[e]=r.vy[e]+l/p*t*.6,r.vz[e]=r.vz[e]+d/p*t),r.bend[e]=v(r.bend[e]+(r.bend[e]>0?-1.1:1.1),-1.2,1.2)}else n!==`toxin`&&this.events.push(g.bite,a,o,c,i,0);(n===`bite`||n===`ability`)&&(this.prey=e,this.preyTime=5,this.stats.venom>0&&(r.poison[e]=cx)),(n===`toxin`||r.poison[e]>0)&&this.stats.numb>0&&(r.numb[e]=1.2),(n===`bite`||n===`ability`)&&(r.hp[0]=Math.min(r.maxHp[0],r.hp[0]+l*this.stats.leech)),r.hp[e]>0||(this.events.push(g.kill,a,o,c,i,r.length[e]),this.evolution.won(n),this.triumph(n),this.gainFrom(i),this.scatter(a,o,c,Math.round(v(r.length[e]*1.3,2,9)),1),this.remove(e))}landed(e,t,n){let r=this.impact,i=this.s;r.n++,r.i=e,r.left=v(i.hp[e]/(i.maxHp[e]||1),0,1),r.heavy=t,r.weak=n}scatter(e,t,n,r,i){let a=this.s,o=this.rng;for(let s=0;s<r;s++){let r=this.spawn(m8,e+o.range(-1,1)*i,t+o.range(-.6,.6)*i,n+o.range(-1,1)*i);r>=0&&(a.vx[r]=o.range(-2.5,2.5),a.vy[r]=o.range(-.5,2),a.vz[r]=o.range(-2.5,2.5),a.timer[r]=40)}}damagePlayer(e,t,n){let r=this.s;if(this.dead>0)return;t>=0&&(e*=Math.max(1,r.maxHp[t]/(s[r.species[t]].hp*1.15)));let i=n?e*(1-this.stats.armor)*(this.mates.length?1-this.stats.guard:1):e;r.hp[0]=r.hp[0]-i,n&&(r.hurt[0]=1,this.events.push(g.hurt,t>=0?r.x[t]:r.x[0],t>=0?r.y[t]:r.y[0],t>=0?r.z[t]:r.z[0],t>=0?r.species[t]:0,i),t>=0&&this.stats.thorns>0&&r.alive[t]&&this.strike(t,this.stats.thorns,`thorns`)),r.hp[0]>0||(this.events.push(g.death,r.x[0],r.y[0],r.z[0],t>=0?r.species[t]:-1),this.evolution.state.deaths++,this.mass*=1-this.difficulty.deathLoss*this.stats.deathLoss,this.dead=3.2,this.lunge=0,r.vx[0]=r.vy[0]=r.vz[0]=0)}respawn(){let e=this.s,t=e.x[0],n=e.y[0],r=e.z[0],i=this.reef.shelters[0],a=1e9;for(let e of this.reef.shelters){if(-e.y>this.stats.dive-1)continue;let o=Math.hypot(e.x-t,(e.y-n)*.5,e.z-r);o<a&&(a=o,i=e)}e.x[0]=i.x,e.y[0]=i.y+.3,e.z[0]=i.z,this.dead=this.pressure=0,this.resize(),e.hp[0]=e.maxHp[0],this.energy=Math.max(this.energy,this.stats.maxEnergy*.6),e.hurt[0]=0,this.keepOld(),this.events.push(g.respawn,i.x,i.y,i.z)}emitToxin(){let e=this.s;this.stats.toxin<=0||this.toxinCooldown>0||this.energy<lx.energy||(this.energy-=lx.energy,this.toxinCooldown=lx.cooldown,this.clouds.length>=4&&this.clouds.shift(),this.clouds.push({x:e.x[0],y:e.y[0],z:e.z[0],r:lx.radius*this.stats.cloud,life:lx.life}),this.events.push(g.toxin,e.x[0],e.y[0],e.z[0],0,this.stats.cloud))}stepClouds(e){let t=this.s;for(let n=this.clouds.length-1;n>=0;n--){let r=this.clouds[n];if(r.life-=e,r.life<=0)this.clouds.splice(n,1);else for(let n=1;n<900;n++){if(!t.alive[n]||s[t.species[n]].kind===`resource`)continue;let i=t.x[n]-r.x,a=t.y[n]-r.y,o=t.z[n]-r.z;if(i*i+a*a+o*o>r.r*r.r)continue;let c=t.hurt[n];this.strike(n,this.stats.toxin*e,`toxin`),t.alive[n]&&(t.hurt[n]=Math.max(c,.3))}}}watched(){let e=this.s,t=this.hunter;return this.stats.watch<=0||t<0||!e.alive[t]||this.hidden?-1:Math.hypot(e.x[t]-e.x[0],e.y[t]-e.y[0],e.z[t]-e.z[0])<this.stats.watch?t:-1}stepMates(e){let t=this.s;this.preyTime-=e;let n=this.preyTime>0&&this.prey>=0&&t.alive[this.prey]&&!this.hidden&&t.swell[this.prey]<.5?this.prey:this.watched();this.mates.forEach((r,i)=>{r.cool-=e;let a=i%2?1:-1,o=1+(i>>1),s=t.yaw[0],c=t.length[0],u=(.55-o*.28)*c,d=a*c*(.5+o*.32),f=t.x[0]+Math.sin(s)*u+Math.cos(s)*d,p=t.y[0]+Math.sin(this.time*.9+i*2)*.25-.12*c,m=t.z[0]+Math.cos(s)*u-Math.sin(s)*d,h=13;n>=0&&r.cool<=0&&(f=t.x[n],p=t.y[n],m=t.z[n],h=15);let g=f-r.x,_=p-r.y,y=m-r.z,b=Math.hypot(g,_,y)||.001;if(b>40){r.x=r.ox=f,r.y=r.oy=p,r.z=r.oz=m;return}if(n>=0&&r.cool<=0&&this.bodyDistance(n,r.x,r.y,r.z)<.5){r.cool=1.6;let e=this.prey;this.strike(n,this.stats.bite*.16*this.stats.mateBite,`thorns`),this.prey=e}let x=Math.min(h,b*2.4),S=1-Math.exp(-3.5*e);r.vx+=(g/b*x-r.vx)*S,r.vy+=(_/b*x-r.vy)*S,r.vz+=(y/b*x-r.vz)*S,r.x+=r.vx*e,r.y=Math.min(-.5,r.y+r.vy*e),r.z+=r.vz*e;let C=this.reef.sdf(r.x,r.y,r.z);if(C<.35){let e=this.reef.normal(r.x,r.y,r.z,this.tmp);r.x+=e[0]*(.35-C),r.y+=e[1]*(.35-C),r.z+=e[2]*(.35-C)}let w=Math.hypot(r.vx,r.vy,r.vz),T=w>.8?Math.atan2(r.vx,r.vz):s,E=l(r.yaw,T);r.yaw+=E*Math.min(1,6*e),r.pitch=io(r.pitch,w>.8?Math.asin(v(r.vy/w,-1,1)):0,5,e),r.bend=io(r.bend,v(E*1.6,-1,1),5,e),r.phase+=e*(3+w*1.7)})}stepSchools(e){let t=this.rng,n=this.reef.heads;for(let r of this.schools){if(r.timer-=e,r.timer<=0){let e=s[r.sp].zone;if(e)[r.tx,r.ty,r.tz]=this.spot(e,5);else{let e=n[t.int(n.length)],i=t.range(0,a),o=e.r+t.range(4,9);r.tx=e.x+Math.cos(i)*o,r.tz=e.z+Math.sin(i)*o,r.ty=t.range(-14,-5.5)}r.timer=t.range(14,26)}let i=r.tx-r.x,o=r.ty-r.y,c=r.tz-r.z,l=Math.hypot(i,o,c)||1,u=Math.min(s[r.sp].cruise*.77,l)*e;r.x+=i/l*u,r.y+=o/l*u,r.z+=c/l*u;let d=this.reef.sdf(r.x,r.y,r.z);if(d<4.5){let t=this.reef.normal(r.x,r.y,r.z,this.tmp,.8),n=(4.5-d)*e*1.6;r.x+=t[0]*n-t[2]*n*.6,r.y=Math.min(-3,r.y+t[1]*n),r.z+=t[2]*n+t[0]*n*.6}}}stepAnimal(e,t){let n=this.s,r=s[n.species[e]];if(n.hurt[e]=Math.max(0,n.hurt[e]-t*2.4),n.fear[e]=Math.max(0,n.fear[e]-t),n.cool[e]=Math.max(0,n.cool[e]-t),n.timer[e]=n.timer[e]-t,n.numb[e]=Math.max(0,n.numb[e]-t),n.poison[e]>0){n.poison[e]=n.poison[e]-t;let r=n.hurt[e];if(this.strike(e,this.stats.venom*t,`toxin`),!n.alive[e])return;n.hurt[e]=Math.max(r,.25)}let i=n.x[0]-n.x[e],a=n.y[0]-n.y[e],o=n.z[0]-n.z[e],c=Math.hypot(i,a,o)||.001;if(!(c>ax&&r.behavior!==`giant`))switch(c<this.stats.sense?n.noticed[e]=1.5:n.noticed[e]=Math.max(0,n.noticed[e]-t),r.behavior){case`krill`:case`morsel`:return this.drift(e,t,c);case`school`:return this.school(e,t,i,a,o,c);case`hop`:return this.hop(e,t,i,o,c);case`graze`:return this.graze(e,t,i,a,o,c);case`puff`:return this.puff(e,t,i,a,o,c);case`stalk`:return this.stalk(e,t,i,a,o,c);case`ambush`:return this.ambush(e,t,i,a,o,c);case`pulse`:return this.pulse(e,t,i,a,o,c);case`jet`:return this.jet(e,t,i,a,o,c);case`lure`:return this.angle(e,t,i,a,o,c);case`giant`:return this.giant(e,t)}}drift(e,t,n){let r=this.s,i=Math.exp(-2.2*t),a=r.species[e]!==m8;if(!a&&r.timer[e]<=0)return this.remove(e);if(a&&n>60)return;r.phase[e]=r.phase[e]+t*7;let o=r.phase[e];r.vx[e]=r.vx[e]*i+Math.sin(o*.31+e)*.5*t,r.vy[e]=r.vy[e]*i+(a?Math.sin(o*.53+e*2)*.9:-.55)*t,r.vz[e]=r.vz[e]*i+Math.cos(o*.27+e)*.5*t,r.x[e]=r.x[e]+r.vx[e]*t,r.y[e]=Math.min(-.5,r.y[e]+r.vy[e]*t),r.z[e]=r.z[e]+r.vz[e]*t,!a&&this.reef.sdf(r.x[e],r.y[e],r.z[e])<.25&&(r.vy[e]=Math.max(0,r.vy[e]),r.y[e]=r.y[e]+.6*t),a&&this.turnTo(e,Math.sin(o*.05+e),.3,Math.cos(o*.05+e),2,t)}swim(e,t,n,r,i,a,o=s[this.s.species[e]].turn){let c=this.s,l=c.length[e]*.2,u=Math.hypot(t,n,r)||1;c.numb[e]>0&&(i*=1-this.stats.numb),t/=u,n/=u,r/=u;let d=1.2+c.length[e]*.5+i*.18,f=this.reef.sdf(c.x[e]+t*d,c.y[e]+n*d,c.z[e]+r*d);if(f<l+1.2){let i=this.reef.normal(c.x[e]+t*d,c.y[e]+n*d,c.z[e]+r*d,this.tmp,.7),a=v((l+1.6-f)*.8,0,2.2);t+=i[0]*a,n+=i[1]*a,r+=i[2]*a}c.y[e]>-1.5-l&&(n-=.8),this.turnTo(e,t,n,r,o,a);let p=Math.cos(c.pitch[e]),m=Math.sin(c.yaw[e])*p,h=Math.sin(c.pitch[e]),g=Math.cos(c.yaw[e])*p,_=1-Math.exp(-3.2*a);c.vx[e]=c.vx[e]+(m*i-c.vx[e])*_,c.vy[e]=c.vy[e]+(h*i-c.vy[e])*_,c.vz[e]=c.vz[e]+(g*i-c.vz[e])*_,this.move(e,l,a),c.phase[e]=c.phase[e]+a*(2+i/Math.max(.8,c.length[e])*2.1)}school(e,t,n,r,i,a){let o=this.s,s=this.schools[o.home[e]],c=o.x[e],l=o.y[e],u=o.z[e],d=(s.x-c)*.16-(s.z-u)*.12,f=(s.y-l)*.3,p=(s.z-u)*.16+(s.x-c)*.12;if((e+this.beat)%4)return d+=o.fx[e],f+=o.fy[e],p+=o.fz[e],this.schoolMove(e,t,n,r,i,a,d,f,p,o.near[e]);let m=d,h=f,g=p,_=0,v=0,y=0,b=0,x=0,S=0,C=0;for(let t=0;t<this.glassCount;t++){let n=this.glass[t];if(n===e||!o.alive[n]||o.home[n]!==o.home[e])continue;let r=o.x[n]-c,i=o.y[n]-l,a=o.z[n]-u,s=r*r+i*i+a*a;if(!(s>9)&&(_++,v+=r,y+=i,b+=a,x+=o.vx[n],S+=o.vy[n],C+=o.vz[n],s<1.1)){let e=(1.1-s)*1.6;d-=r*e,f-=i*e,p-=a*e}}_&&(d+=v/_*.35+x/_*.24,f+=y/_*.35+S/_*.24,p+=b/_*.35+C/_*.24),o.fx[e]=d-m,o.fy[e]=f-h,o.fz[e]=p-g,o.near[e]=_,this.schoolMove(e,t,n,r,i,a,d,f,p,_)}schoolMove(e,t,n,r,i,a,o,c,l,u){let d=this.s,f=s[d.species[e]],p=d.x[e],m=d.y[e],h=d.z[e],g=f.cruise,_=Math.hypot(d.vx[0],d.vy[0],d.vz[0]),v=f.sense*(.45+Math.min(1,_/14))*(1-this.stats.stealth);if(a<v&&this.dead<=0){let t=(1-a/v)*5+1;o-=n/a*t,c-=r/a*t,l-=i/a*t,d.fear[e]=Math.max(d.fear[e],.8)}for(let t=0;t<this.packCount;t++){let n=this.pack[t],r=d.x[n]-p,i=d.y[n]-m,a=d.z[n]-h,s=Math.hypot(r,i,a);if(s<8){let t=(8-s)*.7;o-=r/s*t,c-=i/s*t,l-=a/s*t,d.fear[e]=1}}d.fear[e]>0&&(g=u<3?f.burst*.62:f.burst),this.swim(e,o,c*.7,l,g,t)}hop(e,t,n,r,i){let o=this.s,c=s[o.species[e]],l=Math.hypot(o.vx[0],o.vy[0],o.vz[0]);if(i<c.sense*(.5+Math.min(.8,l/12))*(1-this.stats.stealth)&&o.cool[e]<=0&&this.dead<=0){let t=Math.atan2(-n,-r)+this.rng.range(-.7,.7);o.vx[e]=Math.sin(t)*c.burst,o.vz[e]=Math.cos(t)*c.burst,o.vy[e]=this.rng.range(2.5,4.5),o.cool[e]=this.rng.range(.8,1.5),o.fear[e]=.7}let u=Math.exp(-(o.fear[e]>0?1.8:5)*t);if(o.vx[e]=o.vx[e]*u,o.vz[e]=o.vz[e]*u,o.vy[e]=o.vy[e]*u-3.2*t,o.fear[e]<=0){o.timer[e]<=0&&(o.timer[e]=this.rng.range(1.5,5),o.tx[e]=this.rng.range(0,a));let n=o.timer[e]>1.2?c.cruise:0;this.turnTo(e,Math.sin(o.tx[e]),0,Math.cos(o.tx[e]),2,t),o.vx[e]=o.vx[e]+Math.sin(o.yaw[e])*n*5*t,o.vz[e]=o.vz[e]+Math.cos(o.yaw[e])*n*5*t,o.phase[e]=o.phase[e]+t*(n?9:1.5)}else o.phase[e]=o.phase[e]+t*14;this.move(e,o.length[e]*.13,t)}wander(e,t,n){let r=this.s,i=this.rng;if(r.timer[e]>0&&Math.hypot(r.tx[e]-r.x[e],r.tz[e]-r.z[e])>2)return;r.timer[e]=i.range(7,15);let o=s[r.species[e]].zone;if(o){let t=null,n=1e9;for(let i=0;i<3;i++){let i=this.spot(o,3),a=Math.hypot(i[0]-r.x[e],i[1]-r.y[e],i[2]-r.z[e]);a<n&&(n=a,t=i)}[r.tx[e],r.ty[e],r.tz[e]]=t,r.timer[e]=i.range(10,20);return}let c=this.reef.heads[i.int(this.reef.heads.length)];for(let t=0;t<3;t++){let t=this.reef.heads[i.int(this.reef.heads.length)];Math.hypot(t.x-r.x[e],t.z-r.z[e])<Math.hypot(c.x-r.x[e],c.z-r.z[e])&&(c=t)}let l=i.range(0,a),u=c.r+i.range(2.5,8);r.tx[e]=c.x+Math.cos(l)*u,r.tz[e]=c.z+Math.sin(l)*u,r.ty[e]=v(this.reef.height(r.tx[e],r.tz[e])+i.range(t,n),-24,-3)}graze(e,t,n,r,i,a){let o=this.s,c=s[o.species[e]];if(this.lunge>0&&a<5&&(o.fear[e]=Math.max(o.fear[e],2.5)),o.fear[e]>0)return this.swim(e,-n,-r*.4+.1,-i,c.burst*(o.hp[e]<o.maxHp[e]*.4?.72:1),t);this.wander(e,1.5,6);let l=Math.hypot(o.tx[e]-o.x[e],o.ty[e]-o.y[e],o.tz[e]-o.z[e])<3;o.gape[e]=l?.5+.5*Math.sin(this.time*5+e):0,this.swim(e,o.tx[e]-o.x[e],o.ty[e]-o.y[e],o.tz[e]-o.z[e],l?c.cruise*.4:c.cruise,t)}puff(e,t,n,r,i,a){let o=this.s,c=s[g8],l=Math.hypot(o.vx[0],o.vy[0],o.vz[0])/12,u=c.sense*(.55+Math.min(.7,l))*(1-this.stats.stealth)*(this.hidden?.5:1);o.state[e]===Z.puffed?o.timer[e]<=0&&(o.state[e]=Z.recover,o.timer[e]=3.6):o.state[e]===Z.recover?o.timer[e]<=0&&(o.state[e]=Z.roam):(a<u&&this.lunge<=0&&this.dead<=0||o.hurt[e]>.5)&&(o.state[e]=Z.puffed,o.timer[e]=4.2,this.events.push(g.puff,o.x[e],o.y[e],o.z[e],g8));let d=o.state[e]===Z.puffed;if(o.swell[e]=io(o.swell[e],+!!d,d?7:2,t),d)this.swim(e,-n,-r+.4*a,-i,.8,t,1.2),a<o.length[e]*.5+this.radius&&o.cool[e]<=0&&this.lunge<=0&&(o.cool[e]=1.2,this.damagePlayer(c.damage*.5*this.difficulty.enemyDamage,e,!0));else{if(o.state[e]===Z.recover||o.fear[e]>0)return this.swim(e,-n,-r,-i,c.burst,t);this.wander(e,1.5,5),this.swim(e,o.tx[e]-o.x[e],o.ty[e]-o.y[e],o.tz[e]-o.z[e],c.cruise,t)}}get exposed(){return!this.hidden&&this.dead<=0&&!this.peaceful&&this.veil<=0}stalk(e,t,n,r,i,a){let o=this.s,c=o.species[e],l=s[c],u=8+o.length[e]*.7,d=l.sense*(1-this.stats.stealth*.6)*(this.lurk>1.5?.65:1),f=o.state[e]===Z.stalk||o.state[e]===Z.windup||o.state[e]===Z.strike;switch(f&&(!this.exposed||a>d*1.5)&&(this.hidden&&this.dead<=0&&(this.evolution.escaped(),this.events.push(g.escape,o.x[e],o.y[e],o.z[e],c)),o.state[e]=Z.recover,o.timer[e]=9),f&&(this.hunter=e),o.gape[e]=io(o.gape[e],o.state[e]===Z.strike?1:o.state[e]===Z.windup?.45:.08,9,t),o.state[e]){case Z.stalk:{let s=e%2?1:-1,d=v((a-u)*.25,-1,1);this.swim(e,n/a*d+i/a*s,r/a*.8,i/a*d-n/a*s,l.cruise*1.7,t,2.6),o.timer[e]<=0&&a<u+5&&this.hunters()<2&&this.clear(e,n,r,i,a)&&(o.state[e]=Z.windup,o.timer[e]=.75,this.events.push(g.windup,o.x[e],o.y[e],o.z[e],c));return}case Z.windup:if(this.swim(e,n,r,i,.6,t,5),o.timer[e]<=0){o.state[e]=Z.strike,o.timer[e]=.95;let t=a/l.burst*.55;o.tx[e]=n+o.vx[0]*t,o.ty[e]=r+o.vy[0]*t,o.tz[e]=i+o.vz[0]*t,this.events.push(g.dart,o.x[e],o.y[e],o.z[e],c)}return;case Z.strike:{this.swim(e,o.tx[e],o.ty[e],o.tz[e],l.burst,t,3);let n=Math.cos(o.pitch[e]),r=o.length[e]*.42,i=o.x[e]+Math.sin(o.yaw[e])*n*r,a=o.y[e]+Math.sin(o.pitch[e])*r,s=o.z[e]+Math.cos(o.yaw[e])*n*r;if(o.cool[e]<=0&&Math.hypot(o.x[0]-i,o.y[0]-a,o.z[0]-s)<.75+Math.max(0,o.length[e]-6.6)*.07+this.radius){if(o.cool[e]=2,this.damagePlayer(l.damage*this.difficulty.enemyDamage,e,!0),!o.alive[e])return;o.timer[e]=0}o.timer[e]<=0&&(o.state[e]=Z.recover,o.timer[e]=this.rng.range(3.2,5));return}case Z.recover:this.swim(e,-n+i*.5,2,-i-n*.5,l.cruise*1.8,t,2.4),o.timer[e]<=0&&(o.state[e]=Z.roam,o.timer[e]=0);return;default:if(this.exposed&&a<d&&(a<14||this.clear(e,n,r,i,a))&&o.fear[e]<=0){o.state[e]=Z.stalk,o.timer[e]=this.rng.range(2,4);return}if(o.fear[e]>0&&this.exposed){o.state[e]=Z.stalk,o.timer[e]=.8;return}this.wander(e,6,14),this.swim(e,o.tx[e]-o.x[e],o.ty[e]-o.y[e],o.tz[e]-o.z[e],l.cruise,t)}}hunters(){let e=this.s,t=0;for(let n=1;n<900;n++)e.alive[n]&&rx[e.species[n]]&&(e.state[n]===Z.windup||e.state[n]===Z.strike)&&t++;return t}clear(e,t,n,r,i){let a=this.s;return this.reef.reach(a.x[e],a.y[e],a.z[e],t/i,n/i,r/i,i,.3)>=i-1.2}pulse(e,t,n,r,i,a){let o=this.s,c=o.length[e],l=s[tx],u=this.rng;o.phase[e]=o.phase[e]+t*(1.9-c*.12),o.timer[e]<=0&&(o.timer[e]=u.range(9,18),o.tx[e]=u.range(-1,1),o.tz[e]=u.range(-1,1),o.ty[e]===o.y[e]&&(o.ty[e]=o.y[e]));let d=Math.max(0,Math.sin(o.phase[e]))**3,f=o.y[e]<o.ty[e]?3.4:1.5,p=Math.exp(-1.1*t);if(o.vx[e]=o.vx[e]*p+o.tx[e]*.5*t,o.vz[e]=o.vz[e]*p+o.tz[e]*.5*t,o.vy[e]=o.vy[e]*p+(d*f-.62)*t,this.move(e,c*.4,t),o.swell[e]=io(o.swell[e],o.hurt[e]>0||o.cool[e]>.7?1:.25,5,t),a>c*3||o.cool[e]>0||this.dead>0)return;let m=-r,h=Math.hypot(n,i);m>-.1*c&&m<c*1.75&&h<c*.4+this.radius&&(o.cool[e]=1.1,this.damagePlayer(l.damage*this.difficulty.enemyDamage,e,!0),this.events.push(g.sting,o.x[0],o.y[0],o.z[0],tx))}jet(e,t,n,r,i,a){let o=this.s,c=s[o.species[e]],l=this.rng,u=Math.hypot(o.vx[0],o.vy[0],o.vz[0])/12,d=c.sense*(.5+Math.min(.7,u))*(1-this.stats.stealth);if(o.state[e]===Z.flee){let n=Math.exp(-1.7*t);o.vx[e]=o.vx[e]*n,o.vy[e]=o.vy[e]*n,o.vz[e]=o.vz[e]*n,o.phase[e]=o.phase[e]+t*12,this.turnTo(e,-o.vx[e],-o.vy[e],-o.vz[e],9,t),this.move(e,o.length[e]*.2,t),o.timer[e]<=0&&(o.state[e]=Z.roam)}else if((a<d&&this.dead<=0||o.hurt[e]>.6)&&o.cool[e]<=0){let t=Math.hypot(n,r,i)||1,a=c.burst*(o.numb[e]>0?1-this.stats.numb:1);o.vx[e]=(-n/t+l.range(-.4,.4))*a,o.vy[e]=(-r/t+l.range(-.2,.5))*a*.8,o.vz[e]=(-i/t+l.range(-.4,.4))*a,o.y[e]<-56&&(o.vy[e]=Math.abs(o.vy[e])),o.state[e]=Z.flee,o.timer[e]=1.3,o.cool[e]=l.range(3.2,4.6),this.events.push(g.ink,o.x[e],o.y[e],o.z[e],o.species[e],0)}else this.wander(e,0,0),this.swim(e,o.tx[e]-o.x[e],o.ty[e]-o.y[e],o.tz[e]-o.z[e],c.cruise,t)}angle(e,t,n,r,i,a){let o=this.s,c=o.species[e],l=s[c],u=.8+this.radius+o.length[e]*.12,d=Math.cos(o.pitch[e]),f=o.length[e]*.42,p=o.x[e]+Math.sin(o.yaw[e])*d*f,m=o.y[e]+Math.sin(o.pitch[e])*f,h=o.z[e]+Math.cos(o.yaw[e])*d*f,_=Math.hypot(o.x[0]-p,o.y[0]-m,o.z[0]-h);switch((o.state[e]===Z.windup||o.state[e]===Z.strike)&&(this.hunter=e),o.state[e]){case Z.windup:if(o.gape[e]=io(o.gape[e],1.25,8,t),o.swell[e]=io(o.swell[e],1,8,t),this.swim(e,n,r,i,.4,t,3),a<13&&this.dead<=0){let e=11*t/a;o.vx[0]=o.vx[0]-n*e,o.vy[0]=o.vy[0]-r*e,o.vz[0]=o.vz[0]-i*e}o.timer[e]<=0&&(o.state[e]=Z.strike,o.timer[e]=.42,o.tx[e]=n,o.ty[e]=r,o.tz[e]=i,this.events.push(g.dart,o.x[e],o.y[e],o.z[e],c));return;case Z.strike:if(this.swim(e,o.tx[e],o.ty[e],o.tz[e],l.burst*1.4,t,4),o.cool[e]<=0&&_<u&&this.dead<=0){if(o.cool[e]=2,this.damagePlayer(l.damage*this.difficulty.enemyDamage,e,!0),!o.alive[e])return;o.timer[e]=0}o.timer[e]<=0&&(o.state[e]=Z.recover,o.timer[e]=3.4);return;case Z.recover:o.gape[e]=io(o.gape[e],.1,4,t),o.swell[e]=io(o.swell[e],0,3,t),this.swim(e,-n,.3,-i,l.cruise*1.4,t),o.timer[e]<=0&&(o.state[e]=Z.roam,o.timer[e]=0);return;default:{o.gape[e]=io(o.gape[e],.42+.1*Math.sin(this.time*1.3+e),3,t),o.swell[e]=io(o.swell[e],.35+.25*Math.sin(this.time*2.1+e*2),3,t);let s=a<l.sense*2&&this.exposed;if(s&&a<l.sense*(1-this.stats.stealth*.5)&&this.clear(e,n,r,i,a)&&o.cool[e]<=0){o.state[e]=Z.windup,o.timer[e]=.62,this.events.push(g.windup,o.x[e],o.y[e],o.z[e],c);return}this.wander(e,0,0),s?this.swim(e,n,r,i,.3,t):this.swim(e,o.tx[e]-o.x[e],(o.ty[e]-o.y[e])*.3,o.tz[e]-o.z[e],l.cruise*.6,t)}}}giant(e,t){let n=this.s,r=s[ex],{deep:i}=this.reef,a=r.cruise/58,o=this.time*a+n.home[e];n.x[e]=i.x+Math.cos(o)*58,n.z[e]=i.z+Math.sin(o)*58,n.y[e]=-36+Math.sin(this.time*.045)*13,n.vx[e]=-Math.sin(o)*r.cruise,n.vz[e]=Math.cos(o)*r.cruise,n.vy[e]=Math.cos(this.time*.045)*.58,n.yaw[e]=Math.atan2(n.vx[e],n.vz[e]),n.pitch[e]=Math.asin(n.vy[e]/r.cruise),n.bend[e]=-.35,n.phase[e]=n.phase[e]+t*1.05;let c=Math.cos(n.pitch[e]),l=Math.sin(n.yaw[e])*c,d=Math.sin(n.pitch[e]),f=Math.cos(n.yaw[e])*c,p=n.length[e],m=n.x[0]-n.x[e],h=n.y[0]-n.y[e],g=n.z[0]-n.z[e],_=v(m*l+h*d+g*f,-p*.46,p*.42),y=m-l*_,b=h-d*_,x=g-f*_,S=Math.hypot(y,b,x)||1,C=p*.098*u(-.56,-.1,_/p)+this.radius;if(S>=C||this.dead>0)return;let w=(C-S)/S;n.x[0]=n.x[0]+y*w,n.y[0]=Math.min(-.5,n.y[0]+b*w),n.z[0]=n.z[0]+x*w}ambush(e,t,n,r,i,a){let o=this.s,c=s[_8],l=this.reef.dens[o.home[e]],u=l.x+l.dx*.6,d=l.y,f=l.z+l.dz*.6,p=u-o.x[e],m=d-o.y[e],h=f-o.z[e],_=Math.hypot(p,m,h);o.phase[e]=o.phase[e]+t*1.6,o.bend[e]=io(o.bend[e],0,3,t);let v=(n*l.dx+i*l.dz)/a;switch(o.state[e]){case Z.windup:this.turnTo(e,n,r,i,7,t),o.gape[e]=io(o.gape[e],1,9,t),o.x[e]=o.x[e]-l.dx*1.1*t,o.z[e]=o.z[e]-l.dz*1.1*t,o.timer[e]<=0&&(o.state[e]=Z.strike,o.timer[e]=.34,o.tx[e]=n/a,o.ty[e]=r/a,o.tz[e]=i/a,this.events.push(g.dart,o.x[e],o.y[e],o.z[e],_8));return;case Z.strike:{let n=c.burst*t*(o.numb[e]>0?1-this.stats.numb:1);if(o.x[e]=o.x[e]+o.tx[e]*n,o.y[e]=o.y[e]+o.ty[e]*n,o.z[e]=o.z[e]+o.tz[e]*n,o.cool[e]<=0&&a<1+this.radius&&this.dead<=0){if(o.cool[e]=2,this.damagePlayer(c.damage*this.difficulty.enemyDamage,e,!0),!o.alive[e])return;o.timer[e]=0}(o.timer[e]<=0||_>6.6)&&(o.state[e]=Z.recover,o.timer[e]=2.6);return}case Z.recover:{o.gape[e]=io(o.gape[e],.15,5,t);let s=Math.min(1,2.4*t/(_||1));o.x[e]=o.x[e]+p*s,o.y[e]=o.y[e]+m*s,o.z[e]=o.z[e]+h*s,this.turnTo(e,l.dx*2+n/a*v,r/a*.4,l.dz*2+i/a*v,2,t),o.timer[e]<=0&&_<.5&&(o.state[e]=Z.roam);return}default:{let s=1-Math.exp(-2*t),u=a<c.sense*1.7&&v>.1,d=Math.sin(this.time*.7+e)*.25;o.x[e]=o.x[e]+(p+l.dz*d)*s,o.y[e]=o.y[e]+(m+Math.sin(this.time*.9+e)*.15)*s,o.z[e]=o.z[e]+(h-l.dx*d)*s,u?this.turnTo(e,l.dx*.8+n/a,r/a*.7,l.dz*.8+i/a,2.4,t):this.turnTo(e,l.dx+l.dz*d,.05,l.dz-l.dx*d,1.2,t),o.gape[e]=io(o.gape[e],.2+.18*Math.sin(this.time*1.9+e),4,t),a<c.sense*(1-this.stats.stealth*.5)&&v>.25&&o.timer[e]<=0&&o.cool[e]<=0&&this.dead<=0&&!this.peaceful&&this.veil<=0&&this.clear(e,n,r,i,a)&&(o.state[e]=Z.windup,o.timer[e]=.42,this.events.push(g.windup,o.x[e],o.y[e],o.z[e],_8))}}}},mx=new U(.36,1,.2).normalize(),hx={uTime:{value:0},uCaustic:{value:null},uNoise:{value:null},uRelief:{value:null},uInvView:{value:new ao},uSun:{value:mx},uFog:{value:1},uPush:{value:new eo(0,0,0,0)},uMine:{value:2.4},uCausticPower:{value:1},uLamp:{value:Array.from({length:6},()=>new eo)},uLampColor:{value:Array.from({length:6},()=>new U)},uLamps:{value:0},uBeam:{value:new eo(0,0,1,.8)}},gx=`
uniform float uTime; uniform sampler2D uCaustic; uniform sampler2D uNoise; uniform sampler2D uRelief; uniform vec3 uSun; uniform float uFog; uniform float uCausticPower;
uniform vec4 uLamp[6]; uniform vec3 uLampColor[6]; uniform int uLamps; uniform vec4 uBeam;
/** Unterhalb der Dämmerzone verschluckt das Wasser den letzten Rest Tageslicht. */
float daylight(float y) { return exp(min(0.0, y + 50.0) * 0.05); }
vec3 waterColor(vec3 dir, float camY) {
  float dim = exp(camY * 0.021) * daylight(camY) * smoothstep(0.1, 0.6, uFog);
  float up = dir.y;
  vec3 abyss = vec3(0.0015, 0.014, 0.045), mid = vec3(0.004, 0.066, 0.172), high = vec3(0.04, 0.3, 0.46);
  vec3 c = mix(mid, abyss, smoothstep(0.05, -0.85, up));
  c = mix(c, high, pow(smoothstep(-0.12, 1.0, up), 1.7));
  float s = max(dot(dir, uSun), 0.0);
  c += vec3(0.12, 0.38, 0.42) * pow(s, 5.0) * 0.36 + vec3(0.55, 0.85, 0.72) * pow(s, 42.0) * 0.5;
  return c * dim + vec3(0.00008, 0.0007, 0.0019) * (1.0 + 0.7 * up) * min(uFog, 1.0);
}
vec3 extinction() { return vec3(0.036, 0.0165, 0.0135) / uFog; }
vec3 throughWater(vec3 color, vec3 world, vec3 cam) {
  vec3 v = world - cam; float d = length(v);
  vec3 t = exp(-extinction() * max(0.0, d - 1.5));
  return color * t + waterColor(v / max(d, 1e-3), cam.y) * (1.0 - t);
}
vec2 causticUv(vec3 p) { return (p.xz - uSun.xz / uSun.y * p.y) / ${17 .toFixed(1)}; }
float causticAt(vec3 p, float bias) {
  vec2 uv = causticUv(p);
  float a = texture(uCaustic, uv, bias).r, b = texture(uCaustic, uv * 0.63 + vec2(0.31, 0.17), bias).r;
  return a * 0.62 + b * 0.5 + a * b * 1.5;
}
/** Sonnenlicht in dieser Tiefe: Rot geht zuerst verloren, Wellen bündeln den Rest zu tanzenden Linien. */
vec3 sunBelow(vec3 p) {
  float depth = max(0.0, -p.y);
  float k = mix(1.0, 0.45, smoothstep(6.0, 34.0, depth)) * uCausticPower;
  if (depth > 120.0) return vec3(0.0);
  return exp(-vec3(0.031, 0.0135, 0.0125) * depth) * daylight(p.y) * mix(1.0, 0.42 + 1.55 * causticAt(p, smoothstep(4.0, 30.0, depth) * 1.6), k);
}
vec3 skyBelow(vec3 p) { float d = daylight(p.y); return exp(-vec3(0.026, 0.0105, 0.008) * max(0.0, -p.y)) * d + vec3(0.0009, 0.0042, 0.0085) * (1.0 - d); }
/** Licht von Lampe i am Ort p: Stärke mit Farbe; to zeigt zur Lampe. */
vec3 lampAt(int i, vec3 p, out vec3 to) {
  to = uLamp[i].xyz - p; float d2 = dot(to, to), r = uLamp[i].w, d = sqrt(d2); to /= max(d, 1e-3);
  if (d >= r) return vec3(0.0);
  float f = d / r; f = 1.0 - f * f * f * f; f = f * f / (1.0 + d2 * (i == 0 ? 0.016 : 0.045));
  if (i == 0) f *= 0.05 + 0.6 * exp(-d2 * 0.09) + smoothstep(uBeam.w, uBeam.w + 0.2, dot(-to, uBeam.xyz));
  return uLampColor[i] * f * exp(-extinction() * d);
}
vec3 tri(vec3 p, vec3 n, float s) {
  vec3 w = pow(abs(n), vec3(4.0)); w /= w.x + w.y + w.z;
  return texture(uNoise, p.zy * s).rgb * w.x + texture(uNoise, p.xz * s).rgb * w.y + texture(uNoise, p.xy * s).rgb * w.z;
}
/** Oberflächenstruktur von drei Seiten: xyz = Steigung im Raum, w = Höhe */
vec4 relief(vec3 p, vec3 n, float s) {
  vec3 w = pow(abs(n), vec3(4.0)); w /= w.x + w.y + w.z;
  vec4 a = texture(uRelief, p.zy * s), b = texture(uRelief, p.xz * s), c = texture(uRelief, p.xy * s);
  a.xy = a.xy * 2.0 - 1.0; b.xy = b.xy * 2.0 - 1.0; c.xy = c.xy * 2.0 - 1.0;
  return vec4(vec3(0.0, a.y, a.x) * w.x + vec3(b.x, 0.0, b.y) * w.y + vec3(c.xy, 0.0) * w.z, a.z * w.x + b.z * w.y + c.z * w.z);
}
vec3 tilt(vec3 n, vec3 g) { return normalize(n - (g - n * dot(g, n))); }
/** Unebenheit aus einer Höhe, ohne eigene Tangenten */
vec3 bump(vec3 n, vec3 view, float h, float k) {
  vec3 dx = dFdx(view), dy = dFdy(view);
  vec3 r1 = cross(dy, n), r2 = cross(n, dx);
  float det = dot(dx, r1);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * k;
  return normalize(max(abs(det), 1e-9) * n - g);
}
`;function _x(e,t){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,hx,t.uniforms??{}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform mat4 uInvView; uniform float uTime; varying vec3 vWorld;
${t.vertexHead??``}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
${t.vertexNormal??``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${t.vertex??``}`).replace(`#include <project_vertex>`,`#include <project_vertex>
vWorld = (uInvView * mvPosition).xyz;`);let n=Y.lights_fragment_begin.replace(`getDirectionalLightInfo( directionalLight, directLight );`,`getDirectionalLightInfo( directionalLight, directLight );
		directLight.color *= sunBelow(vWorld);`).replace(`#if defined( RE_IndirectDiffuse )`,`#if defined( RE_Direct )
  for (int i = 0; i < uLamps; i++) {
    vec3 lampTo; directLight.color = lampAt(i, vWorld, lampTo);
    if (directLight.color.g + directLight.color.r < 0.002) continue;
    directLight.direction = mat3(viewMatrix) * lampTo; directLight.visible = true;
    RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
  }
#endif
#if defined( RE_IndirectDiffuse )`);e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWorld;
${gx}
${t.head??``}`).replace(`#include <lights_fragment_begin>`,n).replace(`#include <color_fragment>`,`#include <color_fragment>
${t.color??``}`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
${t.rough??``}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
${t.normal??``}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
${t.emissive??``}`).replace(`#include <aomap_fragment>`,`vec3 skyLight = skyBelow(vWorld) * (${t.ao??`1.0`});
reflectedLight.indirectDiffuse *= skyLight;
reflectedLight.indirectSpecular *= skyLight;`).replace(`#include <fog_fragment>`,`gl_FragColor.rgb = throughWater(gl_FragColor.rgb, vWorld, cameraPosition);`)},e.customProgramCacheKey=()=>t.key,e}function e5(e){let t=new ch({depthPacking:mr});return t.onBeforeCompile=t=>{Object.assign(t.uniforms,hx,e.uniforms??{}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;
${e.vertexHead??``}`).replace(`#include <begin_vertex>`,`vec3 objectNormal = normal;
${e.vertexNormal??``}
#include <begin_vertex>
${e.vertex??``}`)},t.customProgramCacheKey=()=>`${e.key}-shadow`,t}var t5=`out vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;function n5(e,t){return new ih({glslVersion:ii,vertexShader:t5,fragmentShader:`precision highp float; in vec2 vUv; layout(location = 0) out vec4 outColor;
${e}`,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1})}var r5=class{scene=new cc;camera=new s_(-1,1,1,-1,0,1);quad=new _f(new mm(2,2));constructor(){this.quad.frustumCulled=!1,this.scene.add(this.quad)}draw(e,t,n){this.quad.material=t,e.setRenderTarget(n),e.render(this.scene,this.camera)}};function i5(e=256){let t=new Uint8Array(e*e*4),n=(e,t,n)=>{let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,0x7fffffff);return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296},r=(t,r,i,a)=>{let o=t/e*i,s=r/e*i,c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l;u=u*u*(3-2*u),d=d*d*(3-2*d);let f=(e,t)=>n((c+e)%i,(l+t)%i,a);return(f(0,0)*(1-u)+f(1,0)*u)*(1-d)+(f(0,1)*(1-u)+f(1,1)*u)*d},i=(e,t,n,i)=>r(e,t,n,i)*.5+r(e,t,n*2,i+1)*.27+r(e,t,n*4,i+2)*.15+r(e,t,n*8,i+3)*.08;for(let r=0;r<e;r++)for(let a=0;a<e;a++){let o=(r*e+a)*4;t[o]=i(a,r,4,1)*255,t[o+1]=i(a,r,8,11)*255,t[o+2]=i(a,r,16,21)*255,t[o+3]=n(a,r,31)*255}let a=new tp(t,e,e,tt);return a.wrapS=a.wrapT=A,a.magFilter=te,a.minFilter=re,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}function a5(e=512){let t=(e,t,n)=>{let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,0x55fdc781);return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296},n=(e,n,r,i)=>{let a=Math.floor(e),o=Math.floor(n),s=e-a,c=n-o;s=s*s*(3-2*s),c=c*c*(3-2*c);let l=(e,n)=>t(((a+e)%r+r)%r,((o+n)%r+r)%r,i);return(l(0,0)*(1-s)+l(1,0)*s)*(1-c)+(l(0,1)*(1-s)+l(1,1)*s)*c},r=(e,n,r,i)=>{let a=Math.floor(e),o=Math.floor(n),s=9;for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let u=((a+l)%r+r)%r,d=((o+c)%r+r)%r;s=Math.min(s,Math.hypot(a+l+t(u,d,i)-e,o+c+t(u,d,i+9)-n))}return s},i=new Float32Array(e*e),a=new Float32Array(e*e);for(let t=0;t<e;t++)for(let o=0;o<e;o++){let s=o/e,c=t/e,l=(n(s*6,c*6,6,3)-.5)*.09,u=t*e+o,d=n((s+l)*7,(c-l)*7,7,5),f=1-Math.abs(n((s+l)*14,(c+l)*14,14,7)*2-1),p=Math.min(1,r(s*26,c*26,26,13)*1.75),m=Math.min(1,r(s*58,c*58,58,17)*1.6);a[u]=p*.6+m*.4,i[u]=d*.42+f*f*.2+p*p*.24+m*.09+n(s*90,c*90,90,23)*.05}let o=new Uint8Array(e*e*4),s=(t,n)=>i[(n+e)%e*e+(t+e)%e];for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=t*e+n,c=e=>Math.max(0,Math.min(255,127.5+e*1100));o[r*4]=c(s(n+1,t)-s(n-1,t)),o[r*4+1]=c(s(n,t+1)-s(n,t-1)),o[r*4+2]=i[r]*255,o[r*4+3]=a[r]*255}let c=new tp(o,e,e,tt);return c.wrapS=c.wrapT=A,c.magFilter=te,c.minFilter=re,c.generateMipmaps=!0,c.anisotropy=8,c.needsUpdate=!0,c}var o5=class{target;material;constructor(e){this.target=new no(e,e,{wrapS:A,wrapT:A,minFilter:re,generateMipmaps:!0,depthBuffer:!1,format:it,type:de,anisotropy:4}),this.material=n5(`
      uniform float uTime;
      vec2 h(vec2 p) { p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }
      float web(vec2 uv, float cells, float t, float seed) {
        vec2 p = uv * cells, i = floor(p), f = p - i; float a = 9.0, b = 9.0;
        for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
          vec2 g = vec2(x, y), o = h(mod(i + g, cells) + seed);
          o = 0.5 + 0.42 * sin(t * (0.7 + 0.5 * o.yx) + 6.2831 * o);
          float d = length(g + o - f);
          if (d < a) { b = a; a = d; } else if (d < b) b = d;
        }
        float e = b - a;
        return exp(-e * 9.0) + 0.28 * exp(-e * 2.6);
      }
      void main() {
        vec2 uv = vUv; float t = uTime;
        uv += 0.022 * vec2(sin(6.2831 * (uv.y * 2.0) + t * 0.6), cos(6.2831 * (uv.x * 2.0) - t * 0.5));
        uv += 0.011 * vec2(sin(6.2831 * (uv.y * 5.0 + uv.x) - t * 0.9), cos(6.2831 * (uv.x * 4.0 - uv.y) + t * 0.8));
        float a = web(uv, 6.0, t * 0.9, 0.0), b = web(uv + 0.37, 9.0, t * 1.15, 7.0);
        outColor = vec4(pow(a, 1.35) * 0.72 + pow(b, 1.5) * 0.36 + a * b * 0.9);
      }`,{uTime:hx.uTime})}update(e,t){t.draw(e,this.material,this.target),hx.uCaustic.value=this.target.texture}},s5=class{mesh;a;constructor(e,t){let n=[],r=[],o=[],s=[],c=new i(3),l=(e,t,i,a,s,c,l,u,d,f)=>(n.push(e,t,i),r.push(a,s,c),o.push(l,u,d,f),n.length/3-1),u=Math.round(H(8,20,t)),d=Math.round(H(16,48,t));for(let e of[1,0]){let t=[];for(let n=0;n<=u;n++){let r=n/u,i=r*1.72,o=.5*Math.sin(i)*(e?.86:1),c=.36*Math.cos(i)*(e?.7:1),f=[];for(let t=0;t<=d;t++){let n=t/d*a,s=1+.05*Math.cos(n*16)*r**5;f.push(l(Math.cos(n)*o*s,c-.03*Math.cos(n*16)*r**7,Math.sin(n)*o*s,Math.sin(i)*Math.cos(n),Math.cos(i),Math.sin(i)*Math.sin(n),e?.4:0,r,n,0))}if(n)for(let e=0;e<d;e++)s.push(t[e],t[e+1],f[e+1],t[e],f[e+1],f[e]);t=f}}for(let e=0;e<4;e++){let n=e/4*a+.4,r=Math.round(H(8,26,t)),i=[];for(let e=0;e<=r;e++){let t=e/r,a=.075*(1-t*.55)*(.5+.5*Math.min(1,t*8)),o=[];for(let e=0;e<=4;e++){let r=e/2-1,i=.09+.035*Math.sin(t*40+r*2)*Math.abs(r);o.push(l(Math.cos(n)*i-Math.sin(n)*a*r,.08-t*1.35,Math.sin(n)*i+Math.cos(n)*a*r+.03*Math.sin(t*47)*r,Math.cos(n),0,Math.sin(n),1,t,n,r))}if(e)for(let e=0;e<4;e++)s.push(i[e],i[e+1],o[e+1],i[e],o[e+1],o[e]);i=o}}let f=Math.round(H(8,20,t));for(let e=0;e<f;e++){let t=e/f*a,n=c.range(1.2,2),r=[];for(let e=0;e<=16;e++){let i=e/16,a=.0065*(1-i*.6),o=-.06-i*n,c=[-1,1].map(e=>l(Math.cos(t)*.485-Math.sin(t)*a*e,o,Math.sin(t)*.485+Math.cos(t)*a*e,Math.cos(t),0,Math.sin(t),2,i,t,e));e&&s.push(r[0],r[1],c[1],r[0],c[1],c[0]),r=c}}let p=new id;p.setAttribute(`position`,new q(n,3)),p.setAttribute(`normal`,new q(r,3)),p.setAttribute(`aData`,new q(o,4)),p.setIndex(s),this.a=new np(new Float32Array(e*4),4).setUsage(ri),p.setAttribute(`iA`,this.a),this.mesh=new up(p,new ih({transparent:!0,depthWrite:!1,side:2,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,blendEquation:100,uniforms:hx,vertexShader:`attribute vec4 aData; attribute vec4 iA; uniform float uTime; varying vec3 vWorld; varying vec3 vN; varying vec4 vD; varying vec4 vI;
        void main() {
          vec3 p = position; float beat = pow(max(0.0, sin(iA.x)), 2.0), lag = pow(max(0.0, sin(iA.x - 0.9)), 2.0); vD = aData; vI = iA;
          float f = aData.x < 0.7 ? aData.y : 1.0; float rim = 1.0 - (0.3 * beat - 0.1 * lag) * f * f;
          if (aData.x < 0.7) { p.xz *= rim; p.y -= (0.13 * beat) * f * f * f - 0.05 * beat; }
          else {
            if (aData.x > 1.5) p.xz *= mix(rim, 0.75, smoothstep(0.0, 0.5, aData.y)); float h = aData.y, t = uTime * 0.7 + iA.w * 40.0;
            p.x += (sin(t - h * 4.2 + aData.z) * 0.13 + sin(iA.x - h * 5.0) * 0.04 - iA.y * 0.9) * h; p.z += (cos(t * 0.8 - h * 3.6 + aData.z * 2.0) * 0.13 - iA.z * 0.9) * h; p.y += 0.1 * lag * h;
          }
          vec4 w = instanceMatrix * vec4(p, 1.0); vWorld = w.xyz; vN = normalize(mat3(instanceMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`varying vec3 vWorld; varying vec3 vN; varying vec4 vD; varying vec4 vI;
${gx}
        void main() {
          vec3 v = normalize(cameraPosition - vWorld), n = normalize(vN); float rim = pow(1.0 - abs(dot(n, v)), 1.8), r = vI.w;
          vec3 tone = mix(vec3(0.95, 0.42, 0.62), vec3(0.52, 0.5, 1.0), smoothstep(0.35, 0.65, r)); tone = mix(tone, vec3(0.3, 0.9, 0.95), step(0.8, r)); float a, glow; vec3 c = tone; float f = vD.y;
          if (vD.x < 0.3) { float ribs = pow(0.5 + 0.5 * cos(vD.z * 16.0), 6.0), sp = smoothstep(0.62, 0.75, texture2D(uNoise, vec2(vD.z * 1.6, f * 1.3) + r).b); a = 0.13 + 0.55 * rim + 0.16 * ribs * f + 0.25 * sp; c = mix(tone, vec3(1.0, 0.9, 0.85), 0.25 + 0.3 * sp); glow = 0.08 + 0.5 * smoothstep(0.86, 1.0, f) + 0.25 * sp; }
          else if (vD.x < 0.7) { float gon = smoothstep(0.24, 0.1, abs(length(vec2(cos(vD.z * 2.0), sin(vD.z * 2.0)) * f) - 0.42)) * pow(abs(cos(vD.z * 2.0)), 0.6) * step(f, 0.7); a = 0.08 + 0.25 * rim + 0.5 * gon; c = mix(tone * 0.7, vec3(1.0, 0.55, 0.35), gon); glow = 0.05 + 0.3 * gon; }
          else if (vD.x < 1.5) { a = (0.34 + 0.3 * abs(vD.w)) * (1.0 - f * 0.75); c = mix(vec3(1.0, 0.82, 0.8), tone, 0.35 + 0.5 * f); glow = 0.12; }
          else { a = 0.5 * (1.0 - f * 0.8); glow = 0.22; }
          float night = 1.0 - daylight(vWorld.y - 10.0); vec3 to; vec3 light = skyBelow(vWorld) * 0.85 + sunBelow(vWorld) * (0.35 + 0.5 * max(dot(n, uSun), 0.0));
          for (int i = 0; i < uLamps; i++) { vec3 q = lampAt(i, vWorld, to); light += q * 0.12; }
          c = c * light + tone * glow * (0.12 + 1.5 * night) * (0.75 + 0.25 * sin(uTime * 1.7 + r * 30.0)); c += vec3(1.0, 0.9, 0.7) * vI.y * 0.0;
          vec3 cam = cameraPosition; float far = length(vWorld - cam); a *= smoothstep(0.3, 1.6, far); gl_FragColor = vec4(throughWater(c, vWorld, cam) * a, a);
        }`}),e),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.renderOrder=6,this.mesh.instanceMatrix.setUsage(ri)}set(e,t,n,r,i,a){this.mesh.setMatrixAt(e,t),this.a.setXYZW(e,n,v(r*.25,-.4,.4),v(i*.25,-.4,.4),a)}flush(e){this.mesh.count=e,this.mesh.instanceMatrix.needsUpdate=this.a.needsUpdate=!0}},$={skin:0,fin:1,eye:2,mouth:3,plate:4,glow:5,horn:6,feeler:7},c5=class{pos=[];nor=[];uv=[];data=[];grow=[];index=[];get count(){return this.pos.length/3}vertex(e,t,n,r,i,a,o,s,c,l=0,u=0,d=0,f=0,p=0,m=0){let h=Math.hypot(r,i,a)||1;return this.pos.push(e,t,n),this.nor.push(r/h,i/h,a/h),this.uv.push(o,s),this.data.push(c,l,u,d),this.grow.push(f,p,m),this.count-1}quad(e,t,n,r){this.index.push(e,t,n,e,n,r)}facing(e,t,n,r){let i=this.pos,a=this.nor,o=(e,t)=>i[e*3+t],s=[0,1,2].map(t=>o(n,t)-o(e,t)),c=[0,1,2].map(e=>o(r,e)-o(t,e)),l=[s[1]*c[2]-s[2]*c[1],s[2]*c[0]-s[0]*c[2],s[0]*c[1]-s[1]*c[0]],u=0;for(let i of[e,t,n,r])for(let e=0;e<3;e++)u+=l[e]*a[i*3+e];u>=0?this.quad(e,t,n,r):this.quad(e,r,n,t)}done(){let e=new id;return e.setAttribute(`position`,new q(this.pos,3)),e.setAttribute(`normal`,new q(this.nor,3)),e.setAttribute(`uv`,new q(this.uv,2)),e.setAttribute(`aData`,new q(this.data,4)),e.setAttribute(`aGrow`,new q(this.grow,3)),e.setIndex(this.index),e}};function l5(e,t,n){let r=e.profile,i=0;for(;i<r.length-2&&r[i+1][0]<t;)i++;let a=r[Math.max(0,i-1)],o=r[i],s=r[i+1],c=r[Math.min(r.length-1,i+2)],l=v((t-o[0])/(s[0]-o[0]),0,1),u=l*l,d=u*l,f=s[0]-o[0];for(let e=1;e<=3;e++){let t=i===0?(s[e]-o[e])*1.4:(s[e]-a[e])/(s[0]-a[0])*f,p=i>=r.length-2?s[e]-o[e]:(c[e]-o[e])/(c[0]-o[0])*f;n[e-1]=(2*d-3*u+1)*o[e]+(d-2*u+l)*t+(-2*d+3*u)*s[e]+(d-u)*p}return n}var u5=1.86;function d5(e,t=1){let n=new c5,r=[0,0,0],o=new i(77),s=(t,n,i=0)=>{let a=.008;l5(e,Math.min(1,t+a),r);let o=r[0],s=r[1],c=r[2];l5(e,Math.max(0,t-a),r);let l=r[0],u=r[1],d=r[2];l5(e,t,r);let[f,p,m]=r,h=t<.018?Math.sqrt(Math.max(0,1-(1-t/.018)**2)):1;f*=h,p*=h;let g=Math.sin(n),_=Math.cos(n);if(e.hide===`warts`){let e=1+.035*Math.sin(t*23+g*5)*Math.sin(n*5+t*9)+.03*Math.sin(t*11+_*3)-.05*Math.exp(-(((t-.33-.03*_)*26)**2));f*=e,p*=e}let v=1-.13*Math.max(0,_)**2,y=p/2*g*v*(e.quills,1),b=f/2*_+m,x=(s-u)/(4*a),S=(o-l)/(4*a),C=(c-d)/(2*a),w=[g/Math.max(p,.004)*1,_/Math.max(f,.004),0],T=Math.hypot(w[0],w[1]);w[0]/=T,w[1]/=T,w[2]=x*g*w[0]+(S*_+C)*w[1]+(1-h)*4;let E=Math.hypot(...w);return w[0]/=E,w[1]/=E,w[2]/=E,{p:[y+w[0]*i,b+w[1]*i,.5-t+w[2]*i],n:w}},c=Math.round(H(12,54,t)),l=Math.round(H(8,30,t)),u=[],d=l/2,f=e.jaw>0;for(let e=0;e<=d;e++){let t=e/d*Math.PI;u.push({a:t,jaw:0})}if(f){let e=1;u.forEach((t,n)=>{Math.abs(t.a-u5)<Math.abs(u[e].a-u5)&&(e=n)}),u[e].a=u5,u.splice(e+1,0,{a:u5,jaw:1});for(let t=e+2;t<u.length;t++)u[t].jaw=1}let p=[...u,...u.slice(0,-1).reverse().map(e=>({a:a-e.a,jaw:e.jaw}))],m=[];for(let t=0;t<=c;t++){let i=t/c,o=t<3?[0,.004,.018][t]:.018+(t-2)/(c-2)*.982*(.6+.4*i),l=[];for(let t of p){let{p:i,n:c}=s(o,t.a),u=f&&o<e.jaw?t.jaw?1:-.22:0,d=e.quills?Math.sin(Math.PI*v((o-.1)/.8,0,1))**.8:0,p=l5(e,o,r),m=Math.sin(t.a)*d*.11,h=Math.cos(t.a)*d*(Math.cos(t.a)<0?.17:.07)+p[2]*0;l.push(n.vertex(i[0],i[1],i[2],c[0],c[1],c[2],o,t.a/a,$.skin,0,Math.sign(Math.sin(t.a)),u,m,h,0))}m.push(l)}for(let e=0;e<c;e++)for(let t=0;t<p.length-1;t++)f&&p[t].a===p[t+1].a||n.quad(m[e][t],m[e][t+1],m[e+1][t+1],m[e+1][t]);if(f){let i=Math.max(3,Math.round(H(3,9,t)));for(let t of[!1,!0]){let o=[];for(let c=0;c<=i;c++){let l=c/i*e.jaw*1.02,u=[];for(let o=0;o<=4;o++){let d=o/4,f=s(l,u5).p,p=s(l,a-u5).p,m=H(f[1],p[1],d)+(t?-1:1)*Math.sin(d*Math.PI)*Math.min(.02,r[0]*.2);u.push(n.vertex(H(f[0],p[0],d),m,f[2],0,t?1:-1,.2,c/i,d,$.mouth,0,0,l<e.jaw?t?1:-.22:0))}if(c)for(let e=0;e<4;e++)t?n.quad(o[e],u[e],u[e+1],o[e+1]):n.quad(o[e],o[e+1],u[e+1],u[e]);o=u}}for(let t of[u5,a-u5]){let r=-1,a=-1;for(let o=0;o<=i;o++){let c=e.jaw*H(.55,1,o/i),{p:l,n:u}=s(c,t,-.0015),d=n.vertex(l[0],l[1],l[2],u[0],u[1],u[2],.9,.5,$.mouth,0,0,c<e.jaw*.99?-.22:0),f=n.vertex(l[0],l[1],l[2],u[0],u[1],u[2],.9,.5,$.mouth,0,0,+(c<e.jaw*.99));o&&(t===u5?n.quad(r,a,f,d):n.quad(r,d,f,a)),r=d,a=f}}}let h=(e,t,r,i,o,s,c=0,l=0,u=0)=>{let d=Math.abs(t[1])<.9?[0,1,0]:[1,0,0],f=t[1]*d[2]-t[2]*d[1],p=t[2]*d[0]-t[0]*d[2],m=t[0]*d[1]-t[1]*d[0],h=Math.hypot(f,p,m);f/=h,p/=h,m/=h;let g=t[1]*m-t[2]*p,_=t[2]*f-t[0]*m,v=t[0]*p-t[1]*f,y=[];for(let r=0;r<=s;r++){let u=r/s*a,d=Math.cos(u),h=Math.sin(u),b=f*d+g*h,x=p*d+_*h,S=m*d+v*h;y.push(n.vertex(e[0]+b*i,e[1]+x*i,e[2]+S*i,b,x,S,0,r/s,o,0,0,c,t[0]*l*.62,t[1]*l*.62,t[2]*l*.62))}let b=n.vertex(e[0]+t[0]*r,e[1]+t[1]*r,e[2]+t[2]*r,t[0],t[1],t[2],1,0,o,u,0,c,t[0]*l,t[1]*l,t[2]*l);for(let e=0;e<s;e++)n.index.push(y[e],y[e+1],b)};if(e.teeth>0&&t>.3){let t=Math.round(6+e.teeth*7);for(let n of[!1,!0])for(let r of[u5,a-u5])for(let i=0;i<t;i++){let{p:a}=s(e.jaw*(.05+.78*((i+(n?.5:0))/t)),r,-.003),c=(i%3==1?1.5:.85)*(i<3?1.25:1),l=e.teeth*e.jaw*.105*c,u=e.teeth>1.5,d=u?o.range(.45,1.25):1;h([a[0]*.93,a[1]+(n?-.001:.001),a[2]],[0,n?.985:-.985,u?o.range(-.3,.12):-.17],l*d,Math.min(l*d*(u?.13:.26),.012),$.horn,5,n?1:-.22)}}for(let[r,i,o]of e.eyes)for(let c of[1,-1]){let{p:l,n:u}=s(r,c*Math.acos(v(i,-1,1)),-o*.42),d=Math.round(H(5,14,t)),f=new U(u[0],u[1]*.75,u[2]*.6+.2).normalize(),p=new U(0,1,0).cross(f).normalize(),m=f.clone().cross(p),h=[];for(let t=0;t<=d;t++){let r=t/d*Math.PI*.62,i=Math.sin(r),s=Math.cos(r),g=[];for(let t=0;t<=d*1.5;t++){let h=t/Math.floor(d*1.5)*a,_=Math.cos(h)*i,v=Math.sin(h)*i,y=f.x*s+p.x*_+m.x*v,b=f.y*s+p.y*_+m.y*v,x=f.z*s+p.z*_+m.z*v;g.push(n.vertex(l[0]+y*o,l[1]+b*o,l[2]+x*o,y,b,x,r/(Math.PI*.62),t/(d*1.5),$.eye,0,c,0,e.quills?u[0]*.02:0,0,0))}if(t)for(let e=0;e<g.length-1;e++)n.quad(h[e],g[e],g[e+1],h[e+1]);h=g}}let g=new Map,_=(t,r,i,o,s,c,l,u)=>{if(r!==0&&(t.side!==`tail`||r!==i))return;let d=`${e.fins.indexOf(t)}/${u}/${r}`,f=Math.min(.011,.004+t.height*.03)*(1-.82*o),p=[];for(let e=0;e<=5;e++){let r=e/5*a,i=Math.cos(r),d=Math.sin(r),m=t.side===`pair`?[0,i,d]:[i,0,d];p.push(n.vertex(s+m[0]*f,c+m[1]*f,l+m[2]*f,m[0],m[1],m[2],t.side===`pair`?1/22:1/34,.12,$.fin,o,t.side===`pair`?u:t.side===`tail`?0:1e-4))}let m=g.get(d);if(m)for(let e=0;e<5;e++)n.facing(m[e],m[e+1],p[e+1],p[e]);g.set(d,p)},y=(i,a)=>{let o=Math.round(H(5,i.side===`tail`?22:16,t)),c=Math.round(H(2,7,t)),l=[];for(let u=0;u<=c;u++){let d=u/c,f=[];for(let c=0;c<=o;c++){let l=c/o,u=0,p=0,m=0,h=1,g=0,y=0,b=1-(i.fringe??0)*.35*Math.abs(Math.sin(l*Math.PI*(i.side===`tail`?9:7)));if(i.side===`tail`){let t=l*2-1,n=Math.sign(t)*Math.abs(t)**.82,[a]=l5(e,1,r),o=i.height*H(1,.32+.68*Math.abs(t)**1.25,i.fork??0)*b,s=n*H(.62,1.12,1-i.sweep*.55);p=r[2]+t*a*.46*(1-d)+Math.sin(s)*o*d*1.12,m=.5-i.at-i.base*.35*d-Math.cos(s)*o*d,u=0;let c=(e.extra?.streamers??0)*Math.max(0,(Math.abs(t)-.8)/.2)**2.2*d**3;m-=c*.3,p+=Math.sign(t)*c*.045}else if(i.side===`pair`){let e=i.at+i.base*l*.5,t=s(Math.min(1,e),a*2.05).p,n=i.height*b*Math.sin(Math.PI*H(.28,.95,l)**.9)**.75,r=i.sweep*n*d,o=.32+.25*l;u=t[0]*(1-.1*d)+a*n*d*.86,p=t[1]-n*d*o,m=.5-i.at-i.base*l*H(.35,1.25,d)-r*H(.62,1.05,l),h=a*.3,g=1,y=0}else{let e=i.side===`top`?1:-1,t=i.at+i.base*l,n=s(Math.min(1,t),e>0?0:Math.PI,-.004).p,r=Math.sin(Math.PI*v(l*.86+.14,0,1))**.6*H(1,.55,l),a=i.height*b*r;p=n[1]+e*a*d,m=n[2]-i.sweep*a*d-i.base*.12*d*l}e.extra?.head&&t>.4&&_(i,c,o,d,u,p,m,a),f.push(n.vertex(u,p,m,h,g,y,l,d,$.fin,d,i.side===`pair`?a:i.side===`tail`?0:1e-4,0,0,e.quills&&i.side!==`tail`?i.side===`bottom`?-.05:.03:0,0))}l.push(f)}for(let e=0;e<c;e++)for(let t=0;t<o;t++)n.quad(l[e][t],l[e][t+1],l[e+1][t+1],l[e+1][t])};for(let t of e.fins)t.side===`pair`?(y(t,1),y(t,-1)):y(t,0);e.extra&&function(e,t,n,r,i,o){let s=o>.6,c=[1,-1],l=(e,n)=>e<t.jaw?n?1:-.22:0,u=(t,n,i,o,s=!1,c=0)=>{let u=[];for(let d=0;d<=t;d++){let f=[];for(let u=0;u<=n;u++){let p=d/t,m=u/n,[h,g,_]=o(p,m),{p:y,n:b}=r(v(h,0,1),g,_),x=(g%a+a)%a;f.push(e.vertex(y[0],y[1],y[2],b[0],b[1],b[2],s?p:h,s?m:x/a,i,0,Math.sign(g),c?l(h,c>0):0))}u.push(f)}let d=(r,i)=>{let a=u[v(r,0,t)][v(i,0,n)]*3;return new U(e.pos[a],e.pos[a+1],e.pos[a+2])},f=[];for(let e=0;e<=t;e++)for(let t=0;t<=n;t++)f.push(d(e+1,t).sub(d(e-1,t)).cross(d(e,t+1).sub(d(e,t-1))));for(let r=0;r<=t;r++)for(let t=0;t<=n;t++){let i=u[r][t]*3,a=f[r*(n+1)+t];if(a.lengthSq()<1e-14)continue;a.normalize();let o=a.x*e.nor[i]+a.y*e.nor[i+1]+a.z*e.nor[i+2]<0?-1:1;e.nor[i]=a.x*o,e.nor[i+1]=a.y*o,e.nor[i+2]=a.z*o}for(let r=0;r<t;r++)for(let t=0;t<n;t++)e.facing(u[r][t],u[r][t+1],u[r+1][t+1],u[r+1][t])},d=(t,n,r,i,o,s,c=0,l=0,u=()=>0)=>{let d=[],f=new U,p=new U,m=new U;for(let h=0;h<=t;h++){let g=h/t,_=i(g),v=i(Math.max(0,g-.02)),y=i(Math.min(1,g+.02)),[b,x]=s(g),S=[];f.set(y[0]-v[0],y[1]-v[1],y[2]-v[2]).normalize(),p.set(0,1,0),Math.abs(f.y)>.92&&p.set(1,0,0),p.cross(f).normalize(),m.copy(f).cross(p);for(let t=0;t<=n;t++){let i=t/n*a,s=Math.cos(i),d=Math.sin(i),f=p.x*s+m.x*d,h=p.y*s+m.y*d,v=p.z*s+m.z*d;S.push(e.vertex(_[0]+f*o(g),_[1]+h*o(g),_[2]+v*o(g),f,h,v,b,x,r,c*g*g,l,u(g)))}if(h)for(let t=0;t<n;t++)e.facing(d[t],d[t+1],S[t+1],S[t]);d=S}},f=(e,t,n,r,i,a)=>d(s?7:4,6,$.horn,i=>[0,1,2].map(a=>e[a]+(t[a]*i+n[a]*i*i)*r),e=>i*(1-e)**.7,e=>[e,.5],0,0,()=>a),p=t.eyes[0],m=Math.acos(v(p[1],-1,1));if(n.head)for(let e of c){if(u(s?9:4,s?12:5,$.skin,(t,n)=>{let r=n*2-1,i=.166+.062*Math.sqrt(1-r*r*.96);return[H(.15,i,t),e*(1.62+r*.82),8e-4+.0115*t**1.6*(1-.35*r*r)]}),u(2,s?10:4,$.mouth,(t,n)=>{let r=n*2-1;return[.162+.064*Math.sqrt(1-r*r*.96)-.012+.02*t,e*(1.62+r*.8),.0016]},!0),d(s?12:5,6,$.skin,t=>r(p[0]-.052+.115*t,e*(m-.34-.1*Math.sin(t*Math.PI)),.0015).p,e=>(.004+p[2]*.24)*Math.sin(Math.PI*(.08+.86*e))**.8,e=>[p[0]+.05*e,.06]),s){d(18,5,$.skin,t=>{let n=t*a,i=p[2]*1.04;return r(p[0]+Math.cos(n)*i,e*(m+Math.sin(n)*i*6.2),.001).p},()=>.0036,()=>[.03,.2]);for(let t of[.042,.056])u(1,8,$.mouth,(n,r)=>[t+Math.cos(r*a)*.0042*n,e*(.72+Math.sin(r*a)*.075*n),.0012],!0)}if(t.jaw>0)for(let n of[!1,!0])d(s?12:5,5,$.skin,i=>r(.006+t.jaw*.97*i,e*(u5+(n?.07:-.07)),4e-4).p,e=>.0052*(1-.55*e),()=>[.02,n?.42:.12],0,e,e=>l(.006+t.jaw*.97*e,n))}for(let e of c){for(let i=0;i<n.tusks;i++){let a=i%2==0,{p:o}=r(t.jaw*[.2,.42,.66,.1][i],e*(u5+(a?.12:-.12)),.001),s=[.05,.056,.04,.034][i]*(1+.22*n.beak);f(o,[e*.42,a?.78:-.82,a?.16:-.05],[e*-.2,a?.1:-.05,a?-.3:-.4],s,s*.17,a?1:-.22)}if(n.beak>=3)for(let n=0;n<3;n++){let a=t.jaw*(.3+n*.32),{p:o,n:s}=r(a,e*2.55,-.002);i(o,[s[0],s[1],-.55].map(e=>e/1.14),.03-n*.005,.0065,$.horn,6,+(a<t.jaw))}}if(n.beak>=2)for(let e of[!1,!0]){let r=t.jaw*(n.beak>=3?.62:.4);u(s?8:4,s?14:6,$.horn,(t,n)=>{let i=n*2-1,a=e?Math.PI+i*(Math.PI-u5-.1):i*1.76,o=1-t;return[.002+r*(1-.3*i*i-.08*Math.cos(i*9))*o,a,.0012+.0052*Math.sin(Math.PI*(.3+.62*o))+.0045*Math.exp(-i*i*40)*t]},!0,e?1:-1)}n.helm>0&&u(s?14:6,s?24:8,$.plate,(e,t)=>{let r=t*2-1;return[H(.026,.205-.05*r*r,e),r*(.62+.14*n.helm)*(.62+.38*e),.002+.0085*Math.sin(Math.PI*(.12+.8*e))*(1-.5*r*r)+.0085*n.helm*(Math.exp(-r*r*45)+.6*Math.exp(-((Math.abs(r)-.55)**2)*90))*e**1.3]},!0);for(let e=0;e<n.scutes;e++){let r=[.78,1.62,2.16][e],i=8+n.scutes,a=t.plates>0?.011:.002;for(let t=0;t<i;t++)for(let o of c){let c=t/(i-1),l=.078*(1-.25*c),d=.225+.6*c,f=.17*(1+.6*c),p=(.029+.003*n.scutes)*(1-.4*c)*(e===2?.7:1);u(s?6:3,s?6:4,$.plate,(e,t)=>{let n=t*2-1;return[d+l*e*(1-.25*n*n),o*(r+n*f*(1-e**1.8)**.6*(.7+.6*e)),a+p*(.12+.88*e**1.4)*(1-Math.abs(n)**1.25)]},!0)}}for(let e=0;e<n.spikes;e++)for(let t of c){let{p:n,n:i}=r(.235+e*.05,t*(1.24+e*.1),.004),a=.15-e*.035;f(n,[i[0]*.85,i[1]*.6+.12,-.35],[t*-.2,.06,-.55],a,a*.115,0)}if(n.keel>0)for(let t of c){let i=s?12:5,a=[],o=[],c=[],l=.012+.007*n.keel;for(let n=0;n<=i;n++){let s=n/i,u=H(.78,1,s),d=Math.sin(Math.PI*(.06+.8*s))**.8,f=r(u,t*Math.PI/2).p,p=r(u,t*1.2).p,m=r(u,t*1.94).p;a.push(e.vertex(p[0],p[1],p[2],t*.4,.9,0,.3,.6,$.plate,0,t)),o.push(e.vertex(f[0]+t*l*d,f[1],f[2]-.012*d,t,.05,0,.7,.5,$.plate,0,t)),c.push(e.vertex(m[0],m[1],m[2],t*.4,-.9,0,.3,.4,$.plate,0,t)),n&&(e.facing(a[n-1],a[n],o[n],o[n-1]),e.facing(o[n-1],o[n],c[n],c[n-1]))}}if(n.organ>0){let e=(e,t,n,r,i,o)=>u(4,s?12:7,$.glow,(s,c)=>[e+Math.cos(c*a)*n*s,t+Math.sin(c*a)*n*r*s,i+o*Math.sqrt(1-s*s*.98)]),t=.017+.007*n.organ,i=n.helm>0?.012:.001;e(.085,0,t,9,i+.004,.012+.006*n.organ),d(20,6,$.skin,e=>{let n=e*a;return r(.085+Math.cos(n)*t*1.12,Math.sin(n)*t*10,i+.004).p},()=>.0055+.0012*n.organ,()=>[.03,.05]);for(let t of c){e(p[0]-.004,t*(m+.34+p[2]*5),.008+.003*n.organ,7,.002,.005);for(let r=0;r<n.organ;r++){let n=9+r*2;for(let i=0;i<n;i++){let a=i/(n-1);e(.21+.6*a,t*(2.86-r*.3+.12*a),.0078*(1-.4*a),8,.0015,.0035)}}}}let h=(t,n,i,a=0,o=.0135)=>{for(let s of c){let c=-1,l=-1,u=-1;for(let d=0;d<=i;d++){let f=d/i,[p,m]=t(f),h=n*(.35+.65*Math.sin(Math.PI*(.1+.85*f))),g=r(p,s*m,o+.002),[_,v,y]=[r(p,s*(m-h),o-.003),g,r(p,s*(m+h),o-.003)].map(({p:t,n})=>e.vertex(t[0],t[1],t[2],n[0],n[1],n[2],0,0,$.glow,0,s));d&&(!a||d%a)&&(e.facing(c,_,v,l),e.facing(l,v,y,u)),c=_,l=v,u=y}}},g=t.plates>0?.0085:.003,_=e=>[.235+.72*e,1.2+.22*e*e];if(n.line===1&&h(_,.042,s?48:24,3,g),n.line>=2&&(h(_,.026+.012*n.line,s?48:20,0,g),h(e=>[.05+.13*e,m-.62+.12*Math.sin(e*3)],.032,14,0,n.helm?.0125:.0035),h(e=>[.075+.075*e,m+.27+.1*Math.sin(e*Math.PI)],.03,12,0,.0035)),n.line>=3)for(let e=0;e<7;e++){let t=.28+e*.088,n=_((t-.235)/.72)[1];h(r=>[t+.05*r,n-.5*r*(1-e*.05)],.022,6,0,g+.004),h(r=>[t+.05*r,n+.62*r*(1-e*.05)],.022,6,0,g+.004)}}(n,e,e.extra,s,h,t);for(let t=0;t<e.plates;t++){let r=t%2,i=Math.floor(t/2),a=Math.ceil(e.plates/2),o=.225+i/Math.max(a,5)*.56+r*.028,c=r?1.62:.78;for(let e of[1,-1]){let t=[];for(let r=0;r<=6;r++){let i=r/6,a=[];for(let t=0;t<=6;t++){let r=t/6*2-1,l=Math.sqrt(Math.max(0,1-r*r*.72*i**1.5)),u=o+.115*i*l,{p:d,n:f}=s(Math.min(.97,u),e*(c+r*.46*.5*(1-.25*i)),.0025+.0105*Math.sin(Math.PI*(.18+i*.72))*(1-.55*r*r)+i*.0055);a.push(n.vertex(d[0],d[1],d[2],f[0],f[1]-r*.25,f[2]-(i-.45)*.55,i,r*.5+.5,$.plate,0,e))}t.push(a)}for(let r=0;r<6;r++)for(let i=0;i<6;i++)e>0?n.quad(t[r][i],t[r][i+1],t[r+1][i+1],t[r+1][i]):n.quad(t[r][i],t[r+1][i],t[r+1][i+1],t[r][i+1])}}if(e.quills)for(let r=0;r<e.spines*t;r++){let i=.14+.68*((r+.5)/(e.spines*t)),a=r*2.39996+o.range(-.1,.1),{p:c,n:l}=s(i,a),u=Math.sin(Math.PI*v((i-.1)/.8,0,1))**.8,d=n.count;h(c,[l[0],l[1],l[2]-.35].map((e,t,n)=>e/Math.hypot(...n)),.012,.0045,$.horn,4,0,.055);for(let e=d;e<n.count;e++)n.grow[e*3]=n.grow[e*3]+Math.sin(a)*u*.11,n.grow[e*3+1]=n.grow[e*3+1]+Math.cos(a)*u*(Math.cos(a)<0?.17:.07)}else for(let t=0;t<e.spines;t++){let n=.2+t/Math.max(1,e.spines-1)*.62,r=.055*Math.sin(Math.PI*(.25+.6*(t/e.spines)))+.012;for(let e of[.42,-.42])h(s(n,e,-.002).p,[e*.75,.74,-.52].map(e=>e/1.06),r,.006,$.horn,6)}let b=(e,r,i,o,s,c)=>{let l=Math.round(H(5,14,t)),u=[];for(let t=0;t<=l;t++){let d=t/l,f=r(d),p=i*(1-d*.85),m=[];for(let t=0;t<=4;t++){let r=t/4*a;m.push(n.vertex(e[0]+f[0]+Math.cos(r)*p,e[1]+f[1]+Math.sin(r)*p,e[2]+f[2],Math.cos(r),Math.sin(r),0,d,t/4,o,c*d*d,s))}if(t)for(let e=0;e<4;e++)n.quad(u[e],u[e+1],m[e+1],m[e]);u=m}};if(e.legs){for(let t=0;t<e.barbels;t++){let e=t%2?1:-1,n=t>>1,r=s(.05,e*.8).p,i=.95-n*.28;b(r,t=>[e*(.05+n*.11)*t*2.2,(.3-n*.2)*Math.sin(t*1.9),t*i*(1-.35*t)*(n===2?-.2:.75)],.0048,$.feeler,e,.9)}for(let t=0;t<e.legs;t++)for(let e of[1,-1])b(s(.24+t*.055,e*2.3).p,n=>[e*(.12*Math.sin(n*2.4)),.035*Math.sin(n*3)-.2*n,(.11-t*.05)*n],.008,$.feeler,e,.12)}else for(let t=0;t<e.barbels;t++){let e=t%2?1:-1,n=t>>1,r=s(.03+n*.045,e*(2.3+n*.3),-.003).p,i=.34-n*.1;b(r,t=>[e*(.075+.03*n)*Math.sin(t*1.9),-.12*Math.sin(t*1.8)-.03*t,-t*t*i*.9-t*i*.1],.0065,$.feeler,e,1)}for(let t=0;t<(e.arms??0);t++){let e=t>=8,n=e?t===8?1.35:-1.35:(t+.5)/8*a,r=[Math.sin(n)*.03,Math.cos(n)*.03,.485],i=e?.62:.3+.05*Math.cos(n),o=e?.05:.075;b(r,t=>[Math.sin(n)*o*Math.sin(t*2.2),Math.cos(n)*o*Math.sin(t*2.2)-(e?.05*t*t:0),t*i],e?.0095:.02,$.feeler,n,.8),e&&b([r[0]+Math.sin(n)*o*.81,r[1]+Math.cos(n)*o*.81-.05,r[2]+i*.96],e=>[0,0,e*.13*(1-e*.1)],.02,$.feeler,n,.9)}if(e.lure){let[r,i]=e.lure,o=s(.17,0).p,c=r*.95,l=e=>[0,r*(1.15*Math.sin(e*1.9)-.67*e),c*e**1.35];b(o,l,.0075,$.feeler,0,.35);let u=l(1),d=Math.round(H(4,9,t)),f=[];for(let e=0;e<=d;e++){let t=e/d*Math.PI,r=[];for(let e=0;e<=d*2;e++){let s=e/(d*2)*a,c=[Math.sin(t)*Math.cos(s),Math.cos(t),Math.sin(t)*Math.sin(s)];r.push(n.vertex(o[0]+u[0]+c[0]*i,o[1]+u[1]+c[1]*i*1.2,o[2]+u[2]+c[2]*i,c[0],c[1],c[2],t,s,$.glow,.35,0))}if(e)for(let e=0;e<d*2;e++)n.facing(f[e],f[e+1],r[e+1],r[e]);f=r}for(let e=0;e<5;e++){let t=e/5*a;b([o[0]+u[0],o[1]+u[1],o[2]+u[2]],e=>[Math.cos(t)*i*(.6+2.4*e),Math.sin(t)*i*(.6+2.2*e)-i*e,i*1.5*e],.0035,$.feeler,e,.4)}}for(let t=0;t<e.lights;t++)for(let r of[1,-1]){let{p:i,n:o}=s(.24+t/Math.max(1,e.lights-1)*.68,r*2.02,5e-4),c=.0072*(1-.35*(t/e.lights)),l=n.vertex(i[0]+o[0]*c*.8,i[1]+o[1]*c*.8,i[2],o[0],o[1],o[2],0,t,$.glow,0,r),u=[],d=new U(o[0],o[1],o[2]).cross(new U(0,0,1)).normalize();for(let e=0;e<=10;e++){let s=e/10*a,l=Math.cos(s)*c,f=Math.sin(s)*c*1.5;u.push(n.vertex(i[0]+d.x*l,i[1]+d.y*l,i[2]+f,o[0]+d.x*Math.cos(s),o[1]+d.y*Math.cos(s),o[2]+Math.sin(s),1,t,$.glow,0,r))}for(let e=0;e<10;e++)n.index.push(l,u[e+1],u[e])}if(e.fluke){for(let e=0;e<n.count;e++)if(n.data[e*4]!==$.fin||n.data[e*4+2]!==0){for(let t of[n.pos,n.nor]){let n=t[e*3],r=t[e*3+1];t[e*3]=-r,t[e*3+1]=n}n.data[e*4+1]=0}}return n.done()}var f5={plain:0,bars:1,stripe:2,spots:3,net:4},p5=e=>new K().setRGB(...d((e[0]%360+360)%360,e[1],e[2]),hr),m5=`
attribute vec4 aData; attribute vec3 aGrow; attribute vec4 iA; attribute vec4 iB;
uniform vec2 uWave; uniform vec3 uJaw;
varying vec4 vData; varying vec2 vSkin; varying vec4 vLive; varying vec3 vBody;
vec2 spine(float s, vec4 a) {
  float env = 0.16 + 1.05 * s * s; float w = 6.2831 * uWave.y;
  float amp = uWave.x * a.y * env, ph = w * s - a.x;
  float b = a.z * 0.2;
  float x = amp * sin(ph) + b * (s - 0.35) * (s - 0.35) * sign(s - 0.35) * 1.6;
  float d = amp * w * cos(ph) + uWave.x * a.y * 2.1 * s * sin(ph) + b * 3.2 * abs(s - 0.35);
  return vec2(x, d);
}`,h5=`
vec3 fp = position + aGrow * iB.x; vec3 fn = objectNormal;
if (iB.x > 0.0) fn = normalize(fn + vec3(aGrow.x, aGrow.y, 0.0) * iB.x * 2.0);
float jawTurn = aData.w * iA.w * 0.62;
if (aData.w != 0.0) {
  float jc = cos(jawTurn), js = sin(jawTurn); vec2 q = vec2(fp.z - uJaw.y, fp.y - uJaw.z);
  q = vec2(q.x * jc + q.y * js, -q.x * js + q.y * jc);
  fp.z = q.x + uJaw.y; fp.y = q.y + uJaw.z;
  fn.yz = vec2(fn.y * jc - fn.z * js, fn.z * jc + fn.y * js);
}
float fs = 0.5 - fp.z;
if (aData.x > 0.5 && aData.x < 1.5) {
  if (abs(aData.z) > 0.5) {
    // Brustflossen rudern im Takt und legen sich bei Tempo an
    float beat = sin(iA.x * 0.62 + 0.8 - aData.y * 1.1) * (0.5 - 0.28 * min(iA.y, 1.4)) + iA.z * aData.z * 0.28;
    fp.y += beat * aData.y * 0.075; fp.z -= aData.y * min(iA.y, 1.5) * 0.022; fp.x *= 1.0 - 0.12 * min(iA.y, 1.5) * aData.y;
  } else fp.x += sin(iA.x * 1.3 - fs * 9.0 - aData.y * 2.0) * 0.011 * aData.y * (0.5 + iA.y);
}
if (aData.x > 6.5 || (aData.x > 4.5 && aData.x < 5.5 && aData.y > 0.0)) {
  float lag = aData.y; fp.x += sin(iA.x * 0.8 - lag * 3.4 + aData.z) * 0.045 * lag; fp.y += cos(iA.x * 0.63 - lag * 2.8 + aData.z * 2.0) * 0.032 * lag;
}
vec2 sp = spine(clamp(fs, 0.0, 1.35), iA);
float ang = atan(sp.y), ca = cos(ang), sa = sin(ang);
vData = aData; vSkin = uv; vLive = iB; vBody = fp;
objectNormal = vec3(fn.x * ca + fn.z * sa, fn.y, fn.z * ca - fn.x * sa);`,g5=`transformed = vec3(sp.x + fp.x * ca, fp.y, fp.z - fp.x * sa);`,_5=`
varying vec4 vData; varying vec2 vSkin; varying vec4 vLive; varying vec3 vBody;
uniform vec3 uBack; uniform vec3 uBelly; uniform vec3 uAccent; uniform vec4 uCoat; uniform vec4 uSkin; uniform float uGlowPower; uniform float uJaw2; uniform vec3 uTrim; uniform float uHorn; uniform float uHide;
// Wie bump, aber ohne Sprünge: An den Kanten der Schuppen blitzen sonst einzelne Bildpunkte auf.
vec3 bumpSoft(vec3 n, vec3 view, float h, float k) {
  vec3 dx = dFdx(view), dy = dFdy(view), r1 = cross(dy, n), r2 = cross(n, dx); float det = dot(dx, r1), len = max(abs(det), 1e-9);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * k; float steep = length(g) / len;
  // Ein Sprung innerhalb eines Bildpunkts ist eine Schuppenkante und keine Steigung.
  float jump = 1.0 - smoothstep(0.07, 0.18, abs(dFdx(h)) + abs(dFdy(h)));
  return normalize(n - g / len * jump / (1.0 + 0.3 * steep * steep));
}
float gHeight; float gGloss; float gMetal; float gThin; float gGlow; float gPain;
vec2 scaleField(vec2 uv, float n) {
  // Dachziegelartig versetzte Schuppen: x = Höhe, y = Zufall je Schuppe
  vec2 p = vec2(uv.x * n, uv.y * n * uSkin.w); float best = -1.0; float id = 0.0;
  for (int k = 0; k < 3; k++) {
    float row = floor(p.x) - float(k) + 1.0, shift = mod(row, 2.0) * 0.5;
    vec2 c = vec2(row, floor(p.y - shift) + 0.5 + shift); vec2 d = (p - c) * vec2(0.92, 1.0); d.x -= 0.18;
    float r = length(d); if (d.x > -1.1 && r < 0.74 && d.x > -0.2 - 0.6 * (1.0 - r)) { best = (1.0 - r * 0.9) * 0.6 + d.x * 0.5; id = fract(sin(dot(c, vec2(12.98, 78.23))) * 4375.5); break; }
  }
  return vec2(max(best, 0.0), id);
}`,e7=`
float kind = floor(vData.x + 0.5); float lat = abs(vSkin.y - 0.5) * 2.0; // 1 = Rücken, 0 = Bauch
vec4 nz = texture(uNoise, vec2(vBody.z * 1.7, vBody.y * 3.1 + vBody.x)); vec4 nf = texture(uNoise, vec2(vBody.z * 6.0, vBody.y * 9.0 + vBody.x * 4.0));
gHeight = 0.0; gGloss = 0.42; gMetal = 0.0; gThin = 0.0; gGlow = 0.0; gPain = 0.0; float alpha = 1.0;
vec3 skin = mix(uBelly, uBack, smoothstep(0.3, 0.78, lat + (nz.r - 0.5) * 0.22));
if (kind == 0.0) {
  float s = vSkin.x, m = 0.0;
  if (uCoat.x == 1.0) m = smoothstep(0.42, 0.56, 0.5 + 0.5 * sin(s * uCoat.y * 6.2831 + (nz.g - 0.5) * 2.6 + lat * 1.6)) * smoothstep(0.36, 0.62, lat) * smoothstep(0.08, 0.2, s);
  else if (uCoat.x == 2.0) m = exp(-pow((lat - 0.5 - 0.05 * sin(s * 5.0)) * 9.0, 2.0)) * smoothstep(0.02, 0.16, s) * 0.95;
  else if (uCoat.x == 3.0) { vec2 q = vec2(s * uCoat.y, lat * uCoat.y * 0.34 * uSkin.z), c = floor(q); float r = fract(sin(dot(c, vec2(41.3, 289.1))) * 4758.5); vec2 o = vec2(r, fract(r * 57.3)) * 0.5 + 0.25; m = smoothstep(0.36, 0.27, length(fract(q) - o) + (nf.g - 0.5) * 0.24) * smoothstep(0.12, 0.42, lat); }
  else if (uCoat.x == 4.0) { vec2 sf = scaleField(vSkin, uSkin.y); m = smoothstep(0.3, 0.1, sf.x) * 0.72; m = max(m, smoothstep(0.55, 0.62, nz.g + (0.17 - s)) * step(s, 0.2) * 0.8); }
  skin = mix(skin, uAccent, m * uCoat.z);
  vec2 sf = scaleField(vSkin, uSkin.y); float scaled = uSkin.x * smoothstep(0.12, 0.24, s);
  gHeight = sf.x * scaled; skin *= 1.0 + (sf.y - 0.5) * 0.3 * scaled; skin *= mix(1.0, 0.5 + 0.85 * sf.x, scaled * 0.85);
  gMetal = uCoat.w * 0.62 * (0.45 + 0.55 * scaled) * (1.0 - m * 0.45); gGloss = mix(0.46, 0.2, uCoat.w) + sf.y * 0.14 * scaled + (1.0 - scaled) * 0.06;
  skin *= 0.86 + nf.b * 0.28;
  // Kopf: gewachsene Knochenplatten mit feinen Rissen, dunkle Maullinie, Zügelstreifen durch das Auge
  float headK = smoothstep(0.24, 0.12, s); vec4 hr = texture(uRelief, vec2(s * 1.6, lat * 0.42)); skin *= mix(1.0, 0.5 + 0.85 * hr.b, headK * uSkin.x); gHeight += hr.b * headK * 0.7;
  skin = mix(skin, uAccent * 0.8, headK * smoothstep(0.62, 0.3, abs(lat - 0.78 - s * 0.3) * 6.0) * 0.55 * uSkin.x);
  float lip = abs(lat - 0.408); if (uJaw2 > 0.0 && s < uJaw2) skin *= mix(0.12, 1.0, smoothstep(0.004, 0.03, lip));
  // Kiemendeckel
  float gill = abs(length(vec2((s - 0.155) * 1.0, (lat - 0.42) * 0.12)) - 0.062); if (uHide < 0.5 && uCoat.w > 0.3 && s > 0.17) skin *= mix(0.42, 1.0, smoothstep(0.0, 0.0065, gill));
  if (uHide > 0.5) {
    vec4 w1 = texture(uRelief, vec2(s * 2.6, vSkin.y * 2.6)), w2 = texture(uRelief, vec2(s * 7.0, vSkin.y * 7.0));
    if (uHide < 1.5) { // Angler: schlaffe, warzige Haut mit hellen Sinnespunkten
      float wart = smoothstep(0.62, 0.9, w2.a), fold = 0.5 + 0.5 * sin(s * 60.0 + w1.b * 9.0 + lat * 4.0); gHeight = w1.b * 1.6 + wart * 0.8 + fold * 0.35; skin *= 0.45 + 1.1 * w1.b; skin = mix(skin, skin * 1.7 + vec3(0.02, 0.008, 0.004), wart * 0.6);
      vec2 dq = vec2(s * 26.0, lat * 9.0); float dr = fract(sin(dot(floor(dq), vec2(41.3, 289.1))) * 4758.5); skin = mix(skin, vec3(0.42, 0.36, 0.3), smoothstep(0.16, 0.08, length(fract(dq) - 0.5)) * step(0.72, dr) * 0.8); gGloss = 0.34 + 0.25 * w1.b;
    } else if (uHide < 2.5) { // Hai: feste Haut, fünf Kiemenspalten, scharfe Grenze zum hellen Bauch
      skin = mix(uBelly, uBack, smoothstep(0.5, 0.6, lat + (nz.r - 0.5) * 0.12)) * (0.9 + 0.2 * w2.b); gHeight = w2.b * 0.12; gGloss = 0.42;
      for (int k = 0; k < 5; k++) { float gs = abs(s - 0.185 - float(k) * 0.0165 - (lat - 0.5) * 0.03); skin *= mix(1.0, mix(0.22, 1.0, smoothstep(0.0008, 0.0038, gs)), smoothstep(0.34, 0.4, lat) * smoothstep(0.72, 0.66, lat)); }
    } else { // Pottwal: Kopf glatt und vernarbt, dahinter Längsrunzeln
      float back2 = smoothstep(0.26, 0.4, s); vec4 run = texture(uRelief, vec2(s * 1.4, vSkin.y * 9.0)); gHeight = mix(w1.b * 0.35, run.b * 1.7, back2); skin *= mix(0.82 + 0.3 * w1.b, 0.45 + 1.05 * run.b, back2); gGloss = 0.4;
      vec2 sq = vec2(s * 34.0, vSkin.y * 46.0) + nz.rg * 1.4; vec2 sc = floor(sq); float sr = fract(sin(dot(sc, vec2(12.98, 78.23))) * 4375.5); float ringS = abs(length((fract(sq) - 0.5) * vec2(1.0, 0.8)) - 0.2 * fract(sr * 7.0) - 0.08); // Narben von Saugnäpfen
      skin = mix(skin, uAccent, (smoothstep(0.07, 0.02, ringS) * step(0.86, sr) * 0.6 * nf.g + smoothstep(0.004, 0.0, abs(fract(s * 5.0 + vSkin.y * 3.0 + nz.r * 0.4) - 0.5) - 0.002) * 0.3) * (1.0 - back2 * 0.6)); skin = mix(skin, vec3(0.75), smoothstep(0.045, 0.01, abs(lat - 0.4) + (nf.g - 0.5) * 0.05) * smoothstep(0.17, 0.09, s) * 0.55);
    }
  }
} else if (kind == 1.0) {
  float rays = 0.5 + 0.5 * cos(vSkin.x * 6.2831 * (abs(vData.z) > 0.5 ? 11.0 : 17.0)); float v = vSkin.y;
  skin = mix(mix(uBack, uAccent, 0.35 + 0.65 * v), uBack * 0.5, rays * 0.5 * (1.0 - v * 0.5)); skin = mix(skin, uAccent * 1.15, smoothstep(0.78, 0.98, v) * 0.6);
  alpha = mix(1.0, 0.5 + 0.42 * rays, smoothstep(0.1, 0.55, v)); alpha *= 1.0 - smoothstep(0.86, 1.02, v + nf.r * 0.2 - 0.06) * 0.55; gHeight = rays * 0.35; gThin = 0.65 * v; gGloss = 0.36;
  if (uHide > 1.5) { skin = mix(uBack * 0.9, uBack * 0.55, v) * (0.92 + 0.1 * nf.r); alpha = 1.0; gHeight = 0.0; gThin = 0.0; }
  // Farbsaum ausgebauter Flossen: kräftiges Band am Rand, dahinter ein dunkler Streif
  float trim = abs(vData.z) < 0.00005 ? uTrim.x : uTrim.y;
  if (trim > 0.0) {
    float inner = 0.94 - 0.07 * trim, band = smoothstep(inner - 0.06, inner, v + (nf.g - 0.5) * 0.06), dark = smoothstep(inner - 0.26, inner - 0.08, v) * (1.0 - band);
    // Augenflecke zwischen den Strahlen, je Stufe eine Reihe mehr
    float cols = abs(vData.z) > 0.5 ? 5.5 : 8.5; vec2 oq = vec2(fract(vSkin.x * cols) - 0.5, (v - 0.36) * 7.0); oq.y -= clamp(floor(oq.y + 0.5), 0.0, trim - 1.0);
    float spot = smoothstep(0.36, 0.28, length(oq)) * step(1.5, trim);
    vec3 hue = uAccent * (0.5 + 0.35 * rays);
    skin = mix(skin, uBack * 0.18, max(dark * 0.8, spot * 0.75)); skin = mix(skin, hue, max(band * 0.94, spot * smoothstep(0.2, 0.12, length(oq))));
    alpha = max(alpha, max(band * (0.62 + 0.3 * rays), dark * 0.8)); alpha = max(alpha, spot * 0.92); gThin *= 1.0 - 0.75 * band; gGlow = band * 0.012 * trim;
  }
} else if (kind == 2.0) {
  float r = vSkin.x; float slit = r * mix(1.0, 1.9, abs(cos(vSkin.y * 6.2831)) * uCoat.w); float pupil = smoothstep(0.42, 0.37, slit), ring = smoothstep(0.06, 0.0, abs(r - 0.44));
  float iris = 0.6 + 0.6 * texture(uNoise, vec2(vSkin.y * 3.0, r * 0.6)).g; skin = mix(uAccent * 1.25, vec3(0.95, 0.72, 0.28), 0.35 + ring * 0.6) * iris;
  if (uHide > 1.5) { iris *= 0.12; pupil = max(pupil, smoothstep(0.66, 0.6, r)); }
  skin = mix(skin, uBack * 0.25, smoothstep(0.76, 0.86, r)); skin = mix(skin, vec3(0.004), pupil); gGloss = 0.045; gMetal = (1.0 - pupil) * 0.35 * step(r, 0.8);
} else if (kind == 3.0) { skin = mix(vec3(0.5, 0.075, 0.09), vec3(0.09, 0.006, 0.012), smoothstep(0.1, 0.95, vSkin.x)); gGloss = 0.24; gHeight = nf.r * 0.5; }
else if (kind == 4.0) {
  float rim = smoothstep(0.0, 0.16, min(1.0 - vSkin.x, min(vSkin.y, 1.0 - vSkin.y) * 1.5)); float grow = 0.5 + 0.5 * sin(vSkin.x * 26.0 + nf.r * 3.0); vec4 pr = texture(uRelief, vBody.zy * 1.3);
  skin = mix(mix(uBack, uBelly, 0.22), uAccent, 0.3 + 0.34 * vSkin.x); skin = mix(uBack * 0.2, skin, rim) * (0.55 + 0.75 * pr.b) * (0.94 + 0.08 * grow); gMetal = 0.78; gGloss = 0.24 + 0.2 * pr.b;
  if (uHorn > 0.5) { gMetal = 0.5; gGloss += 0.12; skin *= 0.82 + 0.3 * nf.r; }
  skin = mix(skin, vec3(0.86, 0.56, 0.2) * (0.8 + 0.4 * pr.b), min(1.0, uTrim.z * 0.45 + 0.1 * step(0.5, uTrim.z)) * (1.0 - smoothstep(0.06, 0.24, min(1.0 - vSkin.x, min(vSkin.y, 1.0 - vSkin.y) * 1.5)))); gHeight = grow * 0.08 + rim * 0.45 + pr.b * 0.6;
} else if (kind == 5.0) { skin = uAccent; gGlow = 0.85 + 0.45 * sin(vBody.z * 15.0 + uTime * 3.4); if (vData.y > 0.0) gGlow = 3.2 + 1.2 * sin(uTime * 2.1 + vLive.z * 40.0); gGloss = 0.3; }
else if (kind == 6.0) {
  skin = mix(uBelly * 0.7, vec3(0.92, 0.89, 0.8), 0.55 + 0.45 * vSkin.x); gGloss = 0.22;
  // Gewachsenes Horn: dunkler Ansatz, helle Spitze, feine Längsriefen
  if (uHorn > 0.5) { float grain = texture(uRelief, vec2(vSkin.x * 0.35, vSkin.y * 1.7)).b; skin = mix(vec3(0.1, 0.055, 0.035), skin * vec3(0.95, 0.86, 0.7), smoothstep(-0.05, 0.62, vSkin.x + (grain - 0.5) * 0.35)) * (0.7 + 0.45 * grain); gHeight = grain * 0.5; gGloss = 0.3; }
}
else { skin = mix(uBack, uAccent, 0.3 + 0.7 * vSkin.x); gGloss = 0.35; gThin = 0.3; }
// Bisswunde: Ort und Seite stecken im ganzen Teil von vLive.y, ihre Tiefe in dem von vLive.z.
float woundAt = (floor(abs(vLive.y)) + 0.5) / 32.0, woundDeep = floor(vLive.z) / 8.0; gPain = fract(abs(vLive.y));
if (woundDeep > 0.0 && kind == 0.0) {
  vec2 wq = vec2((vSkin.x - woundAt) * 1.0, (lat - 0.52) * 0.24 * uSkin.z); float side = smoothstep(-0.004, 0.004, vBody.x * sign(vLive.y));
  float wr = length(wq) / (0.03 + 0.035 * woundDeep) + (nf.g - 0.5) * 0.9 + (nz.r - 0.5) * 0.5, raw = smoothstep(1.0, 0.8, wr) * side, rimW = smoothstep(1.55, 1.0, wr) * side;
  // Reihe von Zahnspuren rund um das Loch
  float teeth = smoothstep(0.25, 0.75, sin(atan(wq.y, wq.x) * 11.0)) * smoothstep(0.28, 0.05, abs(length(wq) / (0.03 + 0.035 * woundDeep) - 1.25)) * side;
  skin = mix(skin, vec3(0.16, 0.012, 0.012), max(rimW * 0.55, teeth * 0.8)); skin = mix(skin, mix(vec3(0.42, 0.02, 0.022), vec3(0.62, 0.16, 0.12), nf.r * nf.r), raw); gHeight = mix(gHeight, nf.b * 1.3 - 0.6, raw); gGloss = mix(gGloss, 0.16, raw); gMetal *= 1.0 - raw; gThin = 0.0;
}
gPain *= gPain * (0.1 + 1.5 * exp(-pow((vSkin.x - woundAt) * 6.5, 2.0)) * step(kind, 0.5));
diffuseColor.rgb = skin * (0.86 + 0.28 * fract(vLive.z)); diffuseColor.a = alpha;
#ifndef ALPHA_TO_COVERAGE
if (alpha < 0.98 && alpha < texture(uNoise, gl_FragCoord.xy / 256.0).a) discard;
#endif
if (vLive.w < 1.0) {
  float gone = nz.r * 0.5 + nf.g * 0.3 + 0.2 * (0.5 - vBody.z) - vLive.w * 1.12;
  if (gone > 0.0) discard;
  gGlow = max(gGlow, smoothstep(-0.075, 0.0, gone) * 2.4);
}`;function t7(e,t,n,r,i,a){let o=d5(e,n),s=new np(new Float32Array(t*4),4).setUsage(ri),c=new np(new Float32Array(t*4),4).setUsage(ri);o.setAttribute(`iA`,s),o.setAttribute(`iB`,c);let l=e.jaw,u=e.profile,d=0;for(;d<u.length-2&&u[d+1][0]<l;)d++;let f=(l-u[d][0])/(u[d+1][0]-u[d][0]),p=u[d][1]+(u[d+1][1]-u[d][1])*f,m=u[d][3]+(u[d+1][3]-u[d][3])*f,h=0,g=0;for(let e of u)h=Math.max(h,e[2]),g=Math.max(g,e[1]);let _=Math.PI*(h+g)*.5,v=e.pattern===`net`?17:34,y={key:`fish`,uniforms:{uWave:{value:new J(...e.wave)},uJaw:{value:new U(l,.5-l,m+p/2*Math.cos(1.86))},uBack:{value:p5(e.back)},uBelly:{value:p5(e.belly)},uAccent:{value:p5(e.accent)},uCoat:{value:new eo(f5[e.pattern],e.bands,e.pattern===`bars`?.72:.9,e.sheen)},uSkin:{value:new eo(e.scales,v,_*2,_)},uGlowPower:{value:1},uJaw2:{value:l},uHorn:{value:+!!e.extra},uHide:{value:e.hide===`warts`?1:e.hide===`shark`?2:e.hide===`whale`?3:0},uTrim:{value:new U(...e.extra?.trim??[0,0],e.extra?.gilt??0)}},vertexHead:m5,vertexNormal:h5,vertex:g5,head:_5,color:e7,rough:`roughnessFactor = clamp(gGloss, 0.04, 1.0); metalnessFactor = gMetal;`,normal:`if (gHeight > 0.0 || kind != 2.0) normal = bumpSoft(normal, -vViewPosition, gHeight + nf.b * 0.12, 0.02 * uSkin.z * length(vViewPosition) / (length(vViewPosition) + 6.0));`,emissive:`vec3 vd = normalize(vViewPosition); float fres = pow(1.0 - clamp(dot(normal, vd), 0.0, 1.0), 3.0);
      vec3 film = 0.5 + 0.5 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + fres * 0.9 + vSkin.x * 0.7 + gHeight * 0.4));
      vec3 lightHere = skyBelow(vWorld);
      if (kind == 0.0 || kind == 4.0) totalEmissiveRadiance += film * fres * uCoat.w * 0.24 * lightHere;
      totalEmissiveRadiance += diffuseColor.rgb * gThin * 0.75 * sunBelow(vWorld) * lightHere;
      totalEmissiveRadiance += (uAccent * 1.6 + 0.14) * gGlow * uGlowPower;
      totalEmissiveRadiance += vec3(1.6, 0.24, 0.12) * gPain * (0.35 + 0.8 * fres);`},b=new up(o,_x(new oh({side:2,alphaToCoverage:a}),y),t);return b.instanceMatrix.setUsage(ri),b.frustumCulled=!1,b.count=0,b.castShadow=i,b.receiveShadow=!0,b.customDepthMaterial=e5(y),b.name=r,{mesh:b,a:s,b:c,plan:e}}var n7=`
varying vec4 vKind; varying vec3 vLocal; varying float vGlow; uniform float uAwake; uniform float uRage; uniform float uOpen; uniform float uHurt;
float gH; float gR; vec3 gE;
vec3 kraken(vec2 uv, float back) {
  vec4 a = texture(uNoise, uv * 0.5), b = texture(uNoise, uv * 1.7 + 0.3), c = texture(uNoise, uv * 5.0); float cells = smoothstep(0.42, 0.62, b.g + 0.16 * sin(uTime * 0.7 + a.r * 14.0) + uRage * 0.18);
  vec3 dark = mix(vec3(0.115, 0.011, 0.019), vec3(0.22, 0.02, 0.018), a.r), pale = mix(vec3(0.62, 0.21, 0.17), vec3(0.78, 0.42, 0.34), c.g);
  vec3 col = mix(pale, dark, clamp(cells * 0.85 + back * 0.35, 0.0, 1.0)); col = mix(col, vec3(0.75, 0.62, 0.6), uOpen * 0.55); gH = c.b * 0.5 + b.r * 0.6; return col * (0.8 + 0.4 * c.r);
}`,r7=`totalEmissiveRadiance += gE + vec3(1.3, 0.1, 0.05) * uHurt * 0.35;`,i7=13,a7=(e,t)=>t?.3+.2*(1-e)**3+.62*Math.exp(-(((e-.9)/.065)**2))*(1-u(.93,1,e)*.7)-.26*u(.95,1,e):(.98*(1-e)**.8+.07)*(1-u(.97,1,e)*.6),o7=class{group=new ec;head=new U;tip=new U;tipGlow=0;nodes=new Float32Array(14*i7*2*4);texture;body;u={uAwake:{value:0},uRage:{value:0},uOpen:{value:0},uHurt:{value:0},uPhase:{value:0},uFlap:{value:1},uGaze:{value:0}};e=new go(0,0,0,`YXZ`);constructor(e,t){this.texture=new tp(this.nodes,14,i7*2,tt,ue);let n={key:`kraken-body`,uniforms:this.u,vertexHead:`attribute vec4 aKind; varying vec4 vKind; varying vec3 vLocal; varying float vGlow; uniform float uPhase; uniform float uFlap;`,vertex:`vKind = aKind; vLocal = position; vGlow = 0.0;
        if (aKind.x < 0.5) { float s = clamp((-position.z - 1.0) / 21.0, 0.0, 1.0); float breathe = sin(uPhase) * 0.045 * sin(s * 3.14); transformed.xy *= 1.0 + breathe; }
        if (aKind.x > 0.5 && aKind.x < 1.5) transformed.y += sin(uPhase * 1.3 + aKind.z * 3.4) * aKind.y * aKind.y * 1.9 * uFlap;`,head:`${n7}
uniform float uGaze;`,color:`gE = vec3(0.0); vec3 col; gR = 0.32;
        if (vKind.x < 1.5) {
          vec2 uv = vKind.x < 0.5 ? vec2(vLocal.z * 0.16, vKind.y * 3.0) : vec2(vLocal.z * 0.16, vLocal.x * 0.16); col = kraken(uv, smoothstep(-0.5, 1.0, vKind.w));
          // Leuchtpunkte in Reihen, eine Welle läuft über sie hin
          vec2 g = vKind.x < 0.5 ? vec2(-vLocal.z * 0.62, vKind.y * 18.0) : vec2(-vLocal.z * 0.7, vLocal.x * 0.9), c = floor(g); float r = fract(sin(dot(c, vec2(12.98, 78.23))) * 4375.5); vec2 o = fract(g) - 0.5 - (vec2(r, fract(r * 57.0)) - 0.5) * 0.6; float dotk = smoothstep(0.17, 0.05, length(o * vec2(1.0, 1.25))) * step(0.52, r);
          float wave = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(c.x * 0.55 + uTime * (1.4 + 3.0 * uRage) + r * 1.5), 3.0); gE = mix(vec3(0.05, 0.75, 1.0), vec3(1.0, 0.24, 0.06), uRage) * dotk * wave * uAwake * (1.0 - uOpen * 0.9) * 1.7; col = mix(col, vec3(0.03), dotk * 0.7);
          if (vKind.x > 0.5) gR = 0.26;
        } else if (vKind.x < 2.5) { // Auge: vKind.y = Abstand von der Mitte
          float r = vKind.y; float a = vKind.z * 6.2831; float iris = 0.55 + 0.7 * texture(uNoise, vec2(vKind.z * 5.0, r * 0.5)).g; vec2 q = vec2(cos(a), sin(a)) * r - vec2(uGaze * 0.12, 0.0); float pupil = smoothstep(0.4, 0.35, length(q * vec2(1.0, 1.25)));
          col = mix(vec3(0.95, 0.62, 0.16) * iris, vec3(0.25, 0.06, 0.03), smoothstep(0.62, 0.9, r)); col = mix(col, vec3(0.002), pupil); gR = 0.05; gH = 0.0;
          gE = vec3(1.0, 0.5, 0.12) * iris * (1.0 - pupil) * smoothstep(0.75, 0.55, r) * 0.34 * uAwake + vec3(0.1, 0.8, 1.0) * smoothstep(0.05, 0.0, abs(r - 0.84)) * step(0.0, -sin(a)) * uAwake * 2.4;
        } else { col = mix(vec3(0.012, 0.01, 0.012), vec3(0.2, 0.12, 0.06), smoothstep(0.5, 1.0, vKind.y)); gR = 0.2; gH = 0.0; }
        diffuseColor.rgb = col;`,rough:`roughnessFactor = gR; metalnessFactor = 0.0;`,normal:`if (gH > 0.0) normal = bump(normal, -vViewPosition, gH, 0.05);`,emissive:`${r7} float fr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0); totalEmissiveRadiance += (diffuseColor.rgb * vec3(0.55, 0.2, 0.2) * 0.35 + vec3(0.1, 0.05, 0.1) * fr) * (0.15 + uAwake * 0.5);`};this.body=new _f(function(e){let t=[],n=[],r=[],i=[],o=(e,i,a)=>{let o=Math.hypot(i[0],i[1],i[2])||1;return t.push(e[0],e[1],e[2]),n.push(i[0]/o,i[1]/o,i[2]/o),r.push(a[0],a[1],a[2],a[3]),t.length/3-1},s=(e,r,a,o)=>{let s=(e,n)=>t[e*3+n],c=[0,1,2].map(t=>s(a,t)-s(e,t)),l=[0,1,2].map(e=>s(o,e)-s(r,e)),u=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]],d=0;for(let t of[e,r,a,o])for(let e=0;e<3;e++)d+=u[e]*n[t*3+e];d>=0?i.push(e,r,a,e,a,o):i.push(e,o,a,e,a,r)},c=[[2.9,1.3],[2.2,2],[1,2.35],[-.6,2.2],[-1.8,1.75],[-2.1,1.7],[-2.15,2.75],[-3.4,3.1],[-6.5,3.25],[-11,2.75],[-16,1.75],[-20,.75],[-22,.06]],l=e=>{let t=0;for(;t<c.length-2&&c[t+1][0]>e;)t++;let n=c[t],r=c[t+1],i=v((n[0]-e)/(n[0]-r[0]),0,1);return H(n[1],r[1],i*i*(3-2*i)*.5+i*.5)},u=[],d=Math.round(H(26,64,e)),f=Math.round(H(18,44,e));for(let e=0;e<=d;e++)u.push(H(2.9,-22,(e/d)**1.15));u.push(-2.1,-2.15),u.sort((e,t)=>t-e);let p=[];u.forEach((e,t)=>{let n=l(e),r=(l(e+.1)-l(e-.1))/.2,i=[];for(let t=0;t<=f;t++){let s=t/f*a,c=Math.cos(s),l=Math.sin(s),u=1+.012*Math.sin(s*9+e);i.push(o([c*n*u,l*n*.94*u,e],[c,l,v(-r,-1.4,1.4)],[0,t/f,0,l]))}if(t)for(let e=0;e<f;e++)s(p[e],p[e+1],i[e+1],i[e]);p=i});let m=Math.round(H(10,28,e)),h=Math.round(H(5,12,e));for(let e of[1,-1])for(let t of[1,-1]){let n=[];for(let r=0;r<=m;r++){let i=r/m,a=H(-10.5,-23.4,i),c=5.4*Math.sin(Math.PI*v(i*.93+.03,0,1))**.75,u=l(Math.max(a,-21.9))*.86,d=[];for(let n=0;n<=h;n++){let r=n/h;d.push(o([e*(u+c*r),.5+t*.32*(1-r**2)*(.4+.6*Math.sin(Math.PI*i)),a-r*r*1.1],[e*.15*r,t,0],[1,r,i,t]))}if(r)for(let e=0;e<h;e++)s(n[e],n[e+1],d[e+1],d[e]);n=d}}let g=Math.round(H(9,22,e));for(let e of[1,-1]){let t=new U(e,.12,.26).normalize(),n=new U(e*1.78,.25,.75),r=new U(0,1,0).cross(t).normalize().multiplyScalar(e),i=new U().crossVectors(t,r).multiplyScalar(e);for(let e of[!1,!0]){let c=[];for(let l=0;l<=g;l++){let u=l/g,d=[];for(let s=0;s<=g*2;s++){let c=s/(g*2)*a,l=Math.cos(c),f=Math.sin(c),p=e?u*a:u*1.45,m=e?1.16+.24*Math.cos(p):1.12*Math.sin(p),h=e?.24*Math.sin(p)+.2:.75*Math.cos(p),_=e?Math.cos(p):Math.sin(p),v=e?Math.sin(p):Math.cos(p),y=[0,1,2].map(e=>n.getComponent(e)+(r.getComponent(e)*l+i.getComponent(e)*f)*m+t.getComponent(e)*h),b=[0,1,2].map(e=>(r.getComponent(e)*l+i.getComponent(e)*f)*_+t.getComponent(e)*v);d.push(o(y,b,e?[0,s/(g*2)+.1,0,.6]:[2,u,s/(g*2),0]))}if(l)for(let e=0;e<g*2;e++)s(c[e],c[e+1],d[e+1],d[e]);c=d}}}for(let e of[0,1]){let t=[];for(let n=0;n<=8;n++){let r=n/8,i=(e?.62:.75)*(1-r)**.7,c=[],l=(e?.5:-.75)*r*r;for(let t=0;t<=12;t++){let n=t/12*a;c.push(o([Math.cos(n)*i*.8,Math.sin(n)*i+(e?-.28:.3)+l,2.6+r*(e?1:1.5)],[Math.cos(n),Math.sin(n),.5],[3,1-r,0,0]))}if(n)for(let e=0;e<12;e++)s(t[e],t[e+1],c[e+1],c[e]);t=c}}return s7(t,n,r,i)}(e),_x(new sh({side:2,clearcoat:.7,clearcoatRoughness:.22}),n)),this.body.customDepthMaterial=e5(n);let r={key:`kraken-arm`,uniforms:{...this.u,uNodes:{value:this.texture}},vertexHead:`attribute vec4 aKind; attribute vec4 aCurve; varying vec4 vKind; varying vec3 vLocal; varying float vGlow; varying float vPain; uniform highp sampler2D uNodes;
        // Catmull-Rom durch die Knoten: aCurve = Lage 0..1, Winkel, Radius, Arm
        void curve(float t, int row, out vec3 p, out vec3 d, out vec3 n, out vec2 w) {
          float f = t * ${13 .toFixed(1)}; int i = int(min(floor(f), ${12 .toFixed(1)})); float u = f - float(i);
          vec4 b = texelFetch(uNodes, ivec2(i, row), 0), c = texelFetch(uNodes, ivec2(i + 1, row), 0); vec3 a = i > 0 ? texelFetch(uNodes, ivec2(i - 1, row), 0).xyz : 2.0 * b.xyz - c.xyz, e = i < 12 ? texelFetch(uNodes, ivec2(i + 2, row), 0).xyz : 2.0 * c.xyz - b.xyz;
          vec3 m0 = (c.xyz - a) * 0.5, m1 = (e - b.xyz) * 0.5; float u2 = u * u, u3 = u2 * u;
          p = (2.0 * u3 - 3.0 * u2 + 1.0) * b.xyz + (u3 - 2.0 * u2 + u) * m0 + (3.0 * u2 - 2.0 * u3) * c.xyz + (u3 - u2) * m1;
          d = normalize((6.0 * u2 - 6.0 * u) * b.xyz + (3.0 * u2 - 4.0 * u + 1.0) * m0 + (6.0 * u - 6.0 * u2) * c.xyz + (3.0 * u2 - 2.0 * u) * m1 + vec3(1e-5));
          vec4 q = texelFetch(uNodes, ivec2(i, row + 1), 0), r = texelFetch(uNodes, ivec2(i + 1, row + 1), 0); n = mix(q.xyz, r.xyz, u); n = normalize(n - d * dot(n, d)); w = vec2(mix(b.w, c.w, u), mix(q.w, r.w, u));
        }`,vertexNormal:`vec3 cp, cd, cn; vec2 cw; curve(aCurve.x, int(aCurve.w + 0.5) * 2, cp, cd, cn, cw); vec3 cb = cross(cd, cn); float ca = cos(aCurve.y), cs = sin(aCurve.y);
        vec3 around = cn * ca + cb * cs; objectNormal = normalize(around * normal.x + cd * normal.y + cross(cd, around) * normal.z);`,vertex:`transformed = cp + around * aCurve.z * cw.x; vKind = aKind; vLocal = vec3(aCurve.x, aCurve.y, aCurve.w); vGlow = max(cw.y, 0.0); vPain = max(-cw.y, 0.0);`,head:`varying float vPain; ${n7}`,color:`gE = vec3(0.0); vec3 col; gR = 0.3; float t = vLocal.x, inside = -cos(vLocal.y); vec3 hot = mix(vec3(1.0, 0.36, 0.05), vec3(1.0, 0.72, 0.3), vGlow);
        if (vKind.x < 0.5) {
          col = kraken(vec2(t * 4.0 + vLocal.z * 0.37, vLocal.y * 0.22), smoothstep(0.4, -0.6, inside)); col = mix(col, vec3(0.7, 0.4, 0.36) * (0.8 + 0.3 * gH), smoothstep(0.35, 0.85, inside) * 0.75);
          vec2 g = vec2(t * 34.0, vLocal.y * 2.6), c = floor(g); float r = fract(sin(dot(c + vLocal.z, vec2(12.98, 78.23))) * 4375.5); float dotk = smoothstep(0.3, 0.12, length(fract(g) - 0.5)) * step(0.45, r) * step(inside, 0.3);
          float run = pow(0.5 + 0.5 * sin(t * 16.0 - uTime * (2.0 + 5.0 * vGlow) + vLocal.z), 4.0); gE = vec3(0.05, 0.7, 1.0) * dotk * (0.25 + 0.75 * run) * uAwake * 1.4 * (1.0 - vGlow) * (1.0 - uOpen);
          gE += hot * vGlow * (0.16 + 1.9 * dotk + 0.5 * run) * (0.35 + 0.65 * t);
        } else { col = mix(vec3(0.85, 0.66, 0.58), vec3(0.3, 0.07, 0.06), smoothstep(0.35, 0.0, vKind.y)); col = mix(col, vec3(0.88, 0.8, 0.66), step(1.5, vKind.x)); gR = vKind.x > 1.5 ? 0.18 : 0.26; gH = 0.0; gE = hot * vGlow * smoothstep(0.5, 1.0, vKind.y) * 0.9; }
        gE += vec3(1.5, 0.22, 0.12) * vPain * vPain * 0.9; col = mix(col, vec3(0.9, 0.5, 0.45), vPain * 0.5);
        diffuseColor.rgb = col;`,rough:`roughnessFactor = gR; metalnessFactor = 0.0;`,normal:`if (gH > 0.0) normal = bump(normal, -vViewPosition, gH, 0.035);`,emissive:`${r7} float fr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0); totalEmissiveRadiance += (diffuseColor.rgb * vec3(0.55, 0.2, 0.2) * 0.35 + vec3(0.1, 0.05, 0.1) * fr) * (0.15 + uAwake * 0.5);`},i=new _f(function(e){let t=[],n=[],r=[],i=[],o=[],s=(e,a,o,s,c,l,u)=>{let d=Math.hypot(c[0],c[1],c[2])||1;return t.push(0,0,0),n.push(c[0]/d,c[1]/d,c[2]/d),r.push(l,u,0,0),i.push(v(e,0,1),a,o,s),t.length/3-1},c=(e,t,n,r)=>o.push(e,t,n,e,n,r);for(let t=0;t<i7;t++){let n=t>=8&&t<10,r=Math.round(H(34,96,e)),i=Math.round(H(8,18,e)),l=n?43:25,u=[];for(let e=0;e<=r;e++){let o=e/r,d=a7(o,n),f=(a7(Math.min(1,o+.01),n)-a7(Math.max(0,o-.01),n))/(.02*l),p=[];for(let e=0;e<=i;e++){let n=e/i*a,r=1-.16*Math.max(0,-Math.cos(n))**2;p.push(s(o,n,d*r,t,[1,-f,0],0,o))}if(e)for(let e=0;e<i;e++)c(u[e],u[e+1],p[e+1],p[e]);u=p}let d=Math.round((n?26:44)*H(.5,1,e));for(let r=0;r<d;r++)for(let i of[1,-1]){let u=(r+(i>0?0:.5))/d,f=n?.8+.18*u:.05+.9*u**.92,p=a7(f,n)*.86,m=Math.max(.05,p*(n?.3:.34)*(1-.3*u)),h=Math.PI+i*.42,g=e>.6?10:7,_=[];for(let[e,n,r,i,o]of[[1,0,1,0,.3],[1.05,.55,.8,.6,.8],[.82,.75,.1,1,1],[.55,.5,-.8,.6,.5],[.05,.22,-.2,1,0]]){let u=[];for(let c=0;c<=g;c++){let d=c/g*a;u.push(s(f+Math.cos(d)*m*e/l,h+Math.sin(d)*m*e/Math.max(p,.12),p+m*n,t,[i,Math.cos(d)*r,Math.sin(d)*r],1,o))}if(_.length)for(let e=0;e<g;e++)c(_[e],_[e+1],u[e+1],u[e]);_=u}if(n&&r%3==1){let e=[0,1,2,3,4].map(e=>{let n=e/5*a;return s(f+Math.cos(n)*.1/l,h+i*.5+Math.sin(n)*.1/p,p,t,[.3,Math.cos(n),Math.sin(n)],2,.6)}),n=s(f-.5/l,h+i*.5,p+.55,t,[1,-.5,0],2,1);e.forEach((t,r)=>o.push(t,e[(r+1)%5],n))}}}let l=s7(t,n,r,o);return l.setAttribute(`aCurve`,new q(i,4)),l}(e),_x(new sh({side:2,clearcoat:.7,clearcoatRoughness:.22}),r));i.customDepthMaterial=e5(r);for(let e of[this.body,i])e.frustumCulled=!1,e.castShadow=t,e.receiveShadow=!0;this.group.add(this.body,i),this.group.visible=!1}update(e,t){let n=e.kraken,r=n.body,{s:i}=e;if(this.group.visible=r>=0,this.tipGlow=0,r<0)return;let a=H(i.ox[r],i.x[r],t),o=H(i.oy[r],i.y[r],t),s=H(i.oz[r],i.z[r],t);this.body.position.set(a,o,s),this.body.quaternion.setFromEuler(this.e.set(-i.pitch[r],i.yaw[r],0)),this.u.uAwake.value=n.awake,this.u.uRage.value=n.rage,this.u.uOpen.value=n.open,this.u.uHurt.value=i.hurt[r],this.u.uPhase.value=i.phase[r],this.u.uFlap.value=n.state===`ram`?.25:n.state===`stunned`||n.state===`dying`?.35:1,this.u.uGaze.value=v(n.gaze(),-1,1);let c=Math.cos(i.yaw[r]),l=Math.sin(i.yaw[r]),d=Math.cos(i.pitch[r]),f=Math.sin(i.pitch[r]),p=[l*d,f,c*d],m=[c,0,-l],h=[-l*f,d,-c*f];this.head.set(a+p[0]*1.5,o+p[1]*1.5+.5,s+p[2]*1.5),n.limbs.forEach((e,n)=>{let r=Math.cos(e.angle),a=Math.sin(e.angle),o=[0,1,2].map(e=>m[e]*r+h[e]*a),s=(n,r)=>H(e.o[n*3+r],e.p[n*3+r],t);for(let t=0;t<14;t++){let r=Math.max(0,t-1),a=Math.min(13,t+1),c=[0,1,2].map(e=>s(a,e)-s(r,e)),l=Math.hypot(c[0],c[1],c[2])||1,d=(o[0]*c[0]+o[1]*c[1]+o[2]*c[2])/l;for(let e=0;e<3;e++)o[e]=o[e]-c[e]/l*d;let f=Math.hypot(...o)||1;for(let e=0;e<3;e++)o[e]=o[e]/f;let p=(n*2*14+t)*4,m=p+56,h=t/13,g=H(1,Math.min(4,a7(h*u8,e.tentacle)/a7(h,e.tentacle)),u(1,u8,e.grow));this.nodes[p]=s(t,0),this.nodes[p+1]=s(t,1),this.nodes[p+2]=s(t,2),this.nodes[p+3]=g,this.nodes[m]=o[0],this.nodes[m+1]=o[1],this.nodes[m+2]=o[2],this.nodes[m+3]=e.body>=0&&i.hurt[e.body]>.02?-i.hurt[e.body]:e.glow}e.glow>this.tipGlow&&(this.tipGlow=e.glow,this.tip.set(s(11,0),s(11,1),s(11,2)))}),n.pieces.forEach((e,n)=>{let r=10+n,i=u(0,1.6,e.time),a=[.3,1,.2];for(let n=0;n<14;n++){let o=(n,r)=>H(e.o[n*3+r],e.p[n*3+r],t),s=Math.max(0,n-1),c=Math.min(13,n+1),l=[0,1,2].map(e=>o(c,e)-o(s,e)),d=Math.hypot(l[0],l[1],l[2])||1,f=(a[0]*l[0]+a[1]*l[1]+a[2]*l[2])/d;a=a.map((e,t)=>e-l[t]/d*f);let p=Math.hypot(...a)||1,m=(r*2*14+n)*4,h=m+56,g=n/13;a=a.map(e=>e/p),this.nodes[m]=o(n,0),this.nodes[m+1]=o(n,1),this.nodes[m+2]=o(n,2),this.nodes[m+3]=i*(a7(u8+g*(1-u8),!1)/a7(g,!1))*(.55+.45*u(0,.06,g)),this.nodes[h]=a[0],this.nodes[h+1]=a[1],this.nodes[h+2]=a[2],this.nodes[h+3]=0}}),this.texture.needsUpdate=!0}static index=r8;dispose(){this.texture.dispose()}};function s7(e,t,n,r){let i=new id;return i.setAttribute(`position`,new q(e,3)),i.setAttribute(`normal`,new q(t,3)),i.setAttribute(`aKind`,new q(n,4)),i.setIndex(r),i}var c7=[`branch`,`brain`,`table`,`tube`,`fan`,`anemone`,`grass`,`kelp`,`worm`,`glass`,`pen`],l7=class{p=[];n=[];t=[];uv=[];i=[];v(e,t,n,r,i,a=0,o=0){let s=Math.hypot(...t)||1;return this.p.push(...e),this.n.push(t[0]/s,t[1]/s,t[2]/s),this.t.push(n,r,i),this.uv.push(a,o),this.p.length/3-1}q(e,t,n,r){this.i.push(e,t,n,e,n,r)}t3(e,t,n){this.i.push(e,t,n)}tube(e,t,n,r,i,o,s=!0){let c=[];e.forEach((l,u)=>{let d=e[Math.max(0,u-1)],f=e[Math.min(e.length-1,u+1)],p=new U(f[0]-d[0],f[1]-d[1],f[2]-d[2]).normalize(),m=new U(+(Math.abs(p.y)>.9),Math.abs(p.y)>.9?0:1,0).cross(p).normalize(),h=p.clone().cross(m),g=[];for(let s=0;s<=n;s++){let c=s/n*a,d=Math.cos(c),f=Math.sin(c),p=[m.x*d+h.x*f,m.y*d+h.y*f,m.z*d+h.z*f];g.push(this.v([l[0]+p[0]*t[u],l[1]+p[1]*t[u],l[2]+p[2]*t[u]],p,r(u),i,o(u),s/n,u/(e.length-1)))}if(u)for(let e=0;e<n;e++)this.q(c[e],c[e+1],g[e+1],g[e]);if(c=g,s&&u===e.length-1){let e=this.v([l[0]+p.x*t[u]*.9,l[1]+p.y*t[u]*.9,l[2]+p.z*t[u]*.9],[p.x,p.y,p.z],r(u),i,o(u));for(let t=0;t<n;t++)this.t3(g[t],g[t+1],e)}})}done(){let e=new id;return e.setAttribute(`position`,new q(this.p,3)),e.setAttribute(`normal`,new q(this.n,3)),e.setAttribute(`aTint`,new q(this.t,3)),e.setAttribute(`uv`,new q(this.uv,2)),e.setIndex(this.i),e.computeBoundingSphere(),e}};function u7(e,t){let n=new l7,r=new i(e.length*977+e.charCodeAt(0));switch(e){case`branch`:{let e=(i,a,o,s,c)=>{let l=new U(r.range(-.25,.25),.28,r.range(-.25,.25)),u=[],d=[],f=t?2:3,p=i[1],m=new U(...i),h=a.clone();for(let e=0;e<=f;e++)u.push([m.x,m.y,m.z]),d.push(s*(1-e/f*.42)),h.addScaledVector(l,1/f).normalize(),m.addScaledVector(h,o/f);let g=c>=(t?1:2);if(n.tube(u,d,t?3:5,e=>v(p*.55+(g?.35:0)+e/f*.4,0,1),r.next(),()=>0),g)return;let _=c===0?3:2;for(let t=0;t<_;t++){let n=H(.45,1,t/Math.max(1,_-1)),i=Math.min(f-1,Math.floor(n*f)),a=u[i],l=u[i+1],d=n*f-i,p=h.clone().add(new U(r.range(-.85,.85),r.range(0,.35),r.range(-.85,.85))).normalize();e([H(a[0],l[0],d),H(a[1],l[1],d),H(a[2],l[2],d)],p,o*r.range(.55,.78),s*.66,c+1)}};for(let t=0;t<7;t++){let n=t/7*a+r.range(-.3,.3),i=t===0?.1:r.range(.45,.95);e([Math.cos(n)*.08,-.05,Math.sin(n)*.08],new U(Math.cos(n)*i,.75,Math.sin(n)*i).normalize(),r.range(.42,.62),.06,0)}break}case`brain`:{let e=t?8:20,r=[];for(let t=0;t<=e;t++){let i=t/e*Math.PI*.62,o=[];for(let r=0;r<=e*2;r++){let s=r/(e*2)*a,c=1+.07*Math.sin(s*3+1)*Math.sin(i*2.5)+.05*Math.cos(s*5+i*4),l=[Math.sin(i)*Math.cos(s),Math.cos(i)*1.1,Math.sin(i)*Math.sin(s)];o.push(n.v([l[0]*.62*c,l[1]*.44*c,l[2]*.62*c],l,1-i/2,.5,0,r/(e*2),t/e))}if(t)for(let i=0;i<e*2;i++)n.q(r[t-1][i],r[t-1][i+1],o[i+1],o[i]);r.push(o)}break}case`table`:{n.tube([[0,-.1,0],[.02,.16,0],[.05,.34,.02]],[.13,.075,.17],t?5:9,()=>.05,.4,()=>0,!1);let e=t?3:7,i=t?12:30;for(let[t,r,o,s]of[[.36,1,0,0],[.56,.62,.22,-.18]])for(let c of[1,-1]){let l=[];for(let u=0;u<=e;u++){let d=u/e,f=[];for(let e=0;e<=i;e++){let l=e/i*a,u=1+.13*Math.sin(l*3+2)+.08*Math.sin(l*7)+(d>.9?.05*Math.sin(l*19):0),p=d*.8*r*u,m=t+d*d*.085*r+.02*Math.sin(l*4)*d-(c<0?.045*(1-d*.75)+.008:0);f.push(n.v([o+Math.cos(l)*p,m,s+Math.sin(l)*p],[-Math.cos(l)*.2*d,c,-Math.sin(l)*.2*d],c>0?.35+d*.65:.12,.5,0,Math.cos(l)*p,Math.sin(l)*p))}if(u)for(let e=0;e<i;e++)c>0?n.q(l[e],l[e+1],f[e+1],f[e]):n.q(l[e],f[e],f[e+1],l[e+1]);l=f}}if(!t)for(let e=0;e<46;e++){let t=e*2.4,i=Math.sqrt(e/46)*.7,a=Math.cos(t)*i,o=Math.sin(t)*i,s=.37+i*i*.12;n.tube([[a,s,o],[a*1.05,s+.07,o*1.05]],[.021,.011],4,e=>.55+e*.45,r.next(),()=>0)}break}case`tube`:for(let e=0;e<6;e++){let i=e*2.4,a=e?.2+.03*e:0,o=r.range(.45,.95)*(e?.85:1),s=r.range(.1,.3),c=r.range(.085,.13),l=t?3:6,u=[],d=[],f=e=>[Math.cos(i)*(a+s*e*e),e*o-.05,Math.sin(i)*(a+s*e*e)];for(let e=0;e<=l;e++)u.push(f(e/l)),d.push(c*(.72+.4*Math.sin(e/l*2.3)));let p=f(1),m=d.at(-1);u.push([p[0],p[1]+.02,p[2]],[p[0],p[1],p[2]],[f(.75)[0],f(.75)[1],f(.75)[2]]),d.push(m*.88,m*.7,m*.55),n.tube(u,d,t?6:12,e=>e>l+1?0:e/(l+1),r.next(),()=>0,!1)}break;case`fan`:{let e=t?5:12,r=[];for(let t=0;t<=e;t++){let i=t/e,a=[];for(let t=0;t<=e;t++){let r=t/e*2-1,o=r*1.25,s=i*(1-.22*r*r)*1.25;a.push(n.v([Math.sin(o)*s,Math.cos(o)*s-.02,.1*Math.sin(r*2.6)*i+.06*i*i],[-.25*r,0,1],i,.5,.22*i*i,r,i))}if(t)for(let i=0;i<e;i++)n.q(r[t-1][i],r[t-1][i+1],a[i+1],a[i]);r.push(a)}break}case`anemone`:{n.tube([[0,-.08,0],[0,.12,0],[0,.22,0]],[.22,.2,.27],t?6:12,()=>0,.5,()=>0);let e=t?16:54;for(let i=0;i<e;i++){let a=i*2.39996,o=Math.sqrt((i+.5)/e),s=o*.24,c=r.range(.42,.62),l=o*1.05,u=t?2:5,d=[],f=[];for(let e=0;e<=u;e++){let n=e/u;d.push([Math.cos(a)*(s+l*c*n),.2+c*n*(1.05-.55*l*n),Math.sin(a)*(s+l*c*n)]),f.push((t?.036:.026)*(e===u?1.25:1-.35*n))}n.tube(d,f,t?3:5,e=>e/u,r.next(),e=>.55*(e/u)**1.4)}break}case`grass`:{let e=t?7:17;for(let i=0;i<e;i++){let e=r.range(0,a),i=r.range(0,.42),o=Math.cos(e)*i,s=Math.sin(e)*i,c=r.range(.55,1.15),l=r.range(.022,.04)*(t?1.9:1),u=r.range(0,a),d=r.range(.05,.3),f=r.next(),p=t?2:5,m=[];for(let e=0;e<=p;e++){let t=e/p,r=o+Math.cos(u)*d*t*t,i=s+Math.sin(u)*d*t*t,a=l*(1-t**3*.85),h=[Math.cos(u)*.8,.55,Math.sin(u)*.8],g=[-1,1].map(e=>n.v([r-Math.sin(u)*a*e,t*c,i+Math.cos(u)*a*e],h,t,f,t*t*.9,e,t));e&&n.q(m[0],m[1],g[1],g[0]),m=g}}break}case`kelp`:{let e=t?6:16,i=[],a=[];for(let t=0;t<=e;t++)i.push([Math.sin(t*.5)*.12,t/e*13,Math.cos(t*.7)*.12]),a.push(.055*(1-t/e*.6));n.tube(i,a,t?3:5,t=>t/e*.4,.3,t=>1.5*(t/e)**1.5);let o=t?16:40;for(let e=0;e<o;e++){let i=.08+e/o*.9,a=e*2.39996,s=i*13,c=r.range(1.1,1.8)*(1.15-i*.45),l=r.next(),u=t?2:5,d=1.5*i**1.5,f=[];for(let t=0;t<=u;t++){let r=t/u,o=c*r*.86,p=s+.45*Math.sin(r*2.5)-r*r*.55,m=.16*Math.sin(Math.PI*v(r*.88+.09,0,1))**.7,h=[-1,1].map(t=>n.v([Math.cos(a)*o-Math.sin(a)*m*t,p+Math.sin(r*11+e)*.03*t,Math.sin(a)*o+Math.cos(a)*m*t],[Math.cos(a)*.35,1,Math.sin(a)*.35],.35+i*.6,l,d+r*.28,t,r));t&&n.q(f[0],f[1],h[1],h[0]),f=h}}break}case`worm`:{let e=t?7:15;for(let i=0;i<e;i++){let o=i*2.4,s=Math.sqrt(i/e)*.34,c=r.range(.55,1.35),l=r.range(.1,.34),u=t?3:7,d=[],f=[],p=r.range(0,a),m=r.next(),h=e=>[Math.cos(o)*(s+l*e)+Math.sin(e*5+p)*.035,e*c-.05,Math.sin(o)*(s+l*e)+Math.cos(e*4+p)*.035];for(let e=0;e<=u;e++)d.push(h(e/u)),f.push(.036*(.82+e/u*.3));n.tube(d,f,t?4:7,e=>e/u*.5,m,e=>.1*(e/u)**2,!1);let g=h(1),_=t?3:6;for(let e=0;e<_;e++){let r=e/_*a,i=t?1:3,o=[];for(let e=0;e<=i;e++){let t=e/i,a=.012+.075*Math.sin(t*2.2),s=.034*Math.sin(Math.PI*(.25+.7*t)),c=g[1]-.02+.24*t,l=[-1,1].map(e=>n.v([g[0]+Math.cos(r)*a-Math.sin(r)*s*e,c,g[2]+Math.sin(r)*a+Math.cos(r)*s*e],[Math.cos(r),.4,Math.sin(r)],.7+.3*t,m,.1+t*.12,e,t));e&&n.q(o[0],o[1],l[1],l[0]),o=l}}}break}case`glass`:{let e=t?6:16,r=t?9:22;for(let[i,o,s]of t?[[0,0,1]]:[[0,0,1],[.34,.14,.6],[-.18,.3,.45]]){let t=[];for(let c=0;c<=e;c++){let l=c/e,u=(.07+.2*Math.sin(Math.PI*Math.min(1,l*.82+.06))**1.3+.05*l**6)*s,d=[];for(let e=0;e<=r;e++){let t=e/r*a,c=1+.06*Math.sin(t*5+l*6);d.push(n.v([i+Math.cos(t)*u*c,(l*1.15-.06)*s,o+Math.sin(t)*u*c],[Math.cos(t),.15,Math.sin(t)],l,.5,0,e/r,l))}if(c)for(let e=0;e<r;e++)n.q(t[e],t[e+1],d[e+1],d[e]);t=d}}break}case`pen`:{let e=t?4:9,i=e=>[.1*e*e,e*1.3-.05,.03*Math.sin(e*4)],a=[],o=[];for(let t=0;t<=e;t++)a.push(i(t/e)),o.push(.032*(1-t/e*.7));n.tube(a,o,t?3:6,t=>t/e*.4,.5,t=>.35*(t/e)**1.6);let s=t?7:17;for(let e=0;e<s;e++)for(let a of[1,-1]){let o=.3+e/s*.68,c=i(o),l=.3*Math.sin(Math.PI*(.2+e/s*.72)),u=t?1:3,d=r.next(),f=[];for(let e=0;e<=u;e++){let t=e/u,r=.05*(1-.35*t),i=[-1,1].map(e=>n.v([c[0]+a*l*t*.9,c[1]+l*t*.62+r*e,c[2]+l*.25*t*t],[0,.2,1],.45+.55*t,d,.35*o**1.6+.1*t,e,t));e&&n.q(f[0],f[1],i[1],i[0]),f=i}}}}return n.done()}var d7={branch:[`#e8b25a`,`#7f8fe6`,`#e58aa9`,`#9ccf6a`,`#efe0b8`],brain:[`#7fa850`,`#c79a4b`,`#5f9f87`,`#b8748a`,`#94a35a`],table:[`#b98a57`,`#7c9a6a`,`#8f7bc4`,`#c9a56f`,`#6f9aa8`],tube:[`#8d5bd0`,`#f0a02c`,`#d8558f`,`#e8c440`,`#5a78d8`],fan:[`#d63a6a`,`#e8762e`,`#9a45c4`,`#e0b23a`,`#c2304a`],anemone:[`#c9e08a`,`#e8a0c0`,`#8fd8c0`,`#e8d8a0`,`#b890e0`],grass:[`#4f9a3e`,`#7ab04a`,`#3f8a58`,`#93b850`,`#5fa06a`],kelp:[`#8a8a2c`,`#a8923a`,`#6f8a34`,`#94782c`,`#7f9440`],worm:[`#e0322a`,`#c81f2e`,`#ee4a2e`,`#b8182c`,`#d8402a`],glass:[`#d8ecec`,`#c4e2ea`,`#ece6d4`,`#cfe0f0`,`#e4f0e6`],pen:[`#e88a4a`,`#d8607a`,`#a878d8`,`#e0a860`,`#6fb8d8`]},f7={fan:1,anemone:1,grass:1,kelp:1,worm:1,pen:1},p7=e=>`
attribute vec3 aTint; attribute vec2 iLight; varying vec4 vTint; varying vec2 vPlant; varying vec3 vObj; varying float vRand;
uniform vec4 uPush;
${e?`#define SWAY`:``}`,m7=`
vTint = vec4(aTint.xy, iLight.x, iLight.y); vPlant = uv; vObj = position; vRand = fract(iLight.y * 7.31);
#ifdef SWAY
{
  mat3 basis = mat3(instanceMatrix); float size2 = max(dot(basis[1], basis[1]), 1e-4);
  vec3 root = instanceMatrix[3].xyz; vec3 wp = (instanceMatrix * vec4(position, 1.0)).xyz; float size = sqrt(size2);
  float t = uTime, w = aTint.z;
  vec3 push = vec3(sin(t * 0.8 + root.x * 0.13 + root.z * 0.1 - wp.y * 0.18) + 0.45 * sin(t * 1.7 + root.x * 0.4 + wp.y * 0.35), 0.0, 0.6 * cos(t * 0.65 + root.z * 0.15 - wp.y * 0.16)) * 0.32 * w * size;
  vec3 away = wp - uPush.xyz; float d = length(away); push += away / max(d, 0.2) * smoothstep(2.4, 0.3, d) * uPush.w * min(w * 2.0, 1.0);
  push.y -= dot(push, push) * 0.16 / size;
  transformed += transpose(basis) * push / size2;
}
#endif`,h7={branch:`c = mix(c * 0.4, c * 1.05, smoothstep(0.0, 0.75, h)); c = mix(c, vec3(0.86, 0.8, 0.7), smoothstep(0.78, 1.0, h) * 0.6); float po = texture(uNoise, vObj.xz * 3.0 + vObj.y * 2.0).b; H = po * 0.8; c *= 0.75 + po * 0.5; R = 0.62;`,brain:`vec3 on = normalize(vObj); vec2 mp = vec2(atan(on.z, on.x) * 1.6, on.y * 2.4); float me = texture(uNoise, vObj.xz * 1.5 + texture(uNoise, vObj.xy * 0.8).rg * 0.12).g; float mz = abs(fract(me * 9.0) - 0.5) * 2.0; H = smoothstep(0.1, 0.75, mz) * 0.9; c = mix(c * 0.38, c * 1.15, H); R = 0.5;`,table:`float po = texture(uNoise, vObj.xz * 4.0).b; H = po * 0.7; c = mix(c * 0.55, c, smoothstep(0.1, 0.5, h)); c = mix(c, vec3(0.8, 0.72, 0.56), smoothstep(0.86, 1.0, h) * 0.7) * (0.62 + 0.55 * po); R = 0.6;`,tube:`float ri = 0.5 + 0.5 * sin(vPlant.x * 75.0 + texture(uNoise, vPlant).r * 5.0); H = ri * 0.8; c = mix(c * 0.6, c * 1.1, ri * 0.4 + h * 0.6); c *= mix(0.2, 1.0, step(0.001, h)); R = 0.55; T = 0.28;`,fan:`float a1 = vPlant.x * 13.0 + sin(vPlant.y * 9.0 + vRand * 6.0) * 0.7 + (texture(uNoise, vPlant * 0.7 + vRand).r - 0.5) * 5.0, r1 = vPlant.y;
    float v1 = abs(fract(a1) - 0.5) * 2.0, v2 = abs(fract(a1 * 2.6 + r1 * 7.0 + texture(uNoise, vPlant * 1.6).g * 3.0) - 0.5) * 2.0, v3 = abs(fract(r1 * 23.0 + a1 * 1.4 + texture(uNoise, vPlant * 2.1).b * 3.0) - 0.5) * 2.0;
    float net = max(max(smoothstep(0.62 + r1 * 0.12, 0.92, v1), smoothstep(0.72, 0.95, v2) * smoothstep(0.1, 0.4, r1)), smoothstep(0.7, 0.96, v3) * smoothstep(0.2, 0.5, r1));
    net = max(net, smoothstep(0.1, 0.03, r1)); float edge = smoothstep(1.0, 0.93, r1 + texture(uNoise, vec2(vPlant.x * 0.9, vRand)).g * 0.14 - 0.04);
    A = smoothstep(0.12, 0.45, net) * edge; H = net; c = mix(c * 0.65, c * 1.2, net); R = 0.7; T = 0.55;`,anemone:`c = mix(c * 0.42, c, smoothstep(0.0, 0.7, h)); c = mix(c, mix(vec3(0.95, 0.5, 0.85), vec3(0.6, 1.0, 0.7), step(0.5, vRand)), smoothstep(0.86, 1.0, h) * 0.85); R = 0.32; T = 0.5;`,grass:`c = mix(c * 0.34, c * 1.12, h) * (0.8 + 0.4 * vTint.y); H = abs(vPlant.x) * 0.3; R = 0.48; T = 0.62;`,kelp:`float ve = texture(uNoise, vec2(vPlant.x * 0.3, vPlant.y * 1.3) + vTint.y).g; c = mix(c * 0.5, c * 1.15, ve) * (0.8 + 0.4 * vTint.y); H = ve + (1.0 - abs(vPlant.x)) * 0.25; R = 0.3; T = 0.85;`,worm:`float ring = 0.5 + 0.5 * sin(vPlant.y * 60.0); c = h < 0.55 ? mix(vec3(0.5, 0.47, 0.4), vec3(0.85, 0.83, 0.76), h * 1.6) * (0.8 + 0.2 * ring) : c * (0.6 + 0.7 * (h - 0.6)) ; H = h < 0.55 ? ring * 0.5 : 0.2; R = h < 0.55 ? 0.6 : 0.3; T = h < 0.55 ? 0.05 : 0.5;`,glass:`vec2 gq = vec2(vPlant.x * 26.0, vPlant.y * 30.0); vec2 ga = abs(fract(gq) - 0.5), gb = abs(fract(vec2(gq.x + gq.y, gq.x - gq.y) * 0.5) - 0.5); float net = max(max(smoothstep(0.3, 0.46, ga.x), smoothstep(0.3, 0.46, ga.y)), max(smoothstep(0.4, 0.48, gb.x), smoothstep(0.4, 0.48, gb.y)) * 0.8); A = max(net, smoothstep(0.94, 0.99, h)); H = net; c *= 0.55 + 0.6 * net; R = 0.18; T = 0.5;`,pen:`c = mix(c * 0.45, c * 1.15, smoothstep(0.4, 1.0, h)); float po = 0.5 + 0.5 * sin(vPlant.y * 26.0); H = po * 0.4 * step(0.45, h); R = 0.4; T = 0.55;`},g7={pen:`float wave = sin(uTime * 1.1 + vRand * 6.28 - vTint.x * 5.0); totalEmissiveRadiance += vec3(0.12, 0.75, 1.0) * smoothstep(0.55, 1.0, wave) * smoothstep(0.7, 1.0, vTint.x) * step(0.5, vRand) * 0.6 * (1.0 - daylight(vWorld.y));`,anemone:`totalEmissiveRadiance += diffuseColor.rgb * smoothstep(0.8, 1.0, vTint.x) * 0.16 * (1.0 - daylight(vWorld.y));`},_7=7,e9=210,t9=e=>(e.computeBoundingSphere(),e.boundingSphere.radius+e.boundingSphere.center.length()),n9={table:3,kelp:2.6,branch:1.3,grass:.75};function r9(e,t,n,r,i,a=0,o=0,s=e9){let c=new ec,l=[],u=[],d=new ao,f=new na,p=new U(0,1,0),m=new U,h=new na,g=new U,_=new U;c7.forEach((y,b)=>{let x=e.plants[b],S=!!f7[y];if(!x.length)return;let C=d7[y].map(e=>new K(e)),w={key:`plant-${y}`,uniforms:{uPal:{value:C},uPush:hx.uPush,uMine:hx.uMine},vertexHead:p7(S),vertex:m7,head:`uniform vec4 uPush; uniform float uMine; varying vec4 vTint; varying vec2 vPlant; varying vec3 vObj; varying float vRand; uniform vec3 uPal[5]; float gR; float gT; float gH;`,color:`float h = vTint.x; float pk = vTint.w * 4.999; int p0 = int(pk); vec3 c = mix(uPal[p0], uPal[(p0 + 1) % 5], 0.35 * fract(pk)); float R = 0.6, H = 0.0, T = 0.0, A = 1.0;
${h7[y]}
        diffuseColor.rgb = c; diffuseColor.a = A; gR = R; gT = T; gH = H;
        #ifndef ALPHA_TO_COVERAGE
        if (A < 0.5) discard;
        // Korallen zwischen Kamera und Körper lösen sich in feine Punkte auf, damit man sich nie aus den Augen verliert.
        vec3 toMe = uPush.xyz - cameraPosition, here = vWorld - cameraPosition;
        float reachMe = length(toMe), along = dot(here, toMe / reachMe), aside = length(here - toMe / reachMe * along);
        float veil = max(smoothstep(0.55, 0.1, (along - reachMe) / uMine) * smoothstep(0.95, 0.5, aside / uMine), smoothstep(1.7, 0.7, length(here)));
        if (veil * 0.97 > fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))))) discard;
        #endif`,rough:`roughnessFactor = gR;`,normal:`normal = bump(normal, -vViewPosition, gH, 0.022);`,emissive:`vec3 lit = skyBelow(vWorld) * vTint.z; totalEmissiveRadiance += diffuseColor.rgb * gT * sunBelow(vWorld) * lit * 0.85;
        ${y===`anemone`||y===`branch`||y===`brain`?`totalEmissiveRadiance += diffuseColor.rgb * diffuseColor.rgb * smoothstep(0.55, 1.0, vTint.x) * smoothstep(0.62, 0.95, vRand) * 0.5 * daylight(vWorld.y);`:``}
${g7[y]??``}`,ao:`vTint.z * mix(0.45, 1.0, vTint.x)`},T=_x(new oh({side:2,alphaToCoverage:i&&(y===`fan`||y===`glass`)}),w),E=e5(w),D=u7(y,!1),O=u7(y,!0),k=function(e,t){let n=new id,r=e.getAttribute(`position`).count,i=e.index.array,a=t.index.array;for(let r of Object.keys(e.attributes)){let i=e.getAttribute(r),a=t.getAttribute(r),o=new Float32Array(i.array.length+a.array.length);o.set(i.array),o.set(a.array,i.array.length),n.setAttribute(r,new ou(o,i.itemSize))}let o=new Uint16Array(i.length+a.length);o.set(i);for(let e=0;e<a.length;e++)o[i.length+e]=a[e]+r;return n.setIndex(new ou(o,1)),n}(D,O),A=D.index.count,j=O.index.count;u.push(T,E,k,O);let M=Array.from({length:49},()=>[]),N=Math.floor(x.length/10*t);for(let e=0;e<N;e++){let t=e*10,n=e=>v(Math.floor((e/s+.5)*_7),0,6);M[n(x[t+2]-o)*_7+n(x[t]-a)].push(t)}for(let e of M){if(!e.length)continue;let t=e.length,i=new Float32Array(t*2),a=new Float32Array(t*16),o=new al,s=0;e.forEach((e,t)=>{m.set(x[e+3],x[e+4],x[e+5]),y===`kelp`||y===`grass`||y===`pen`?m.lerp(p,.9).normalize():y===`branch`||y===`table`||y===`tube`||y===`worm`||y===`glass`?m.lerp(p,.5).normalize():y===`fan`&&m.lerp(p,.55).normalize(),f.setFromUnitVectors(p,m).multiply(h.setFromAxisAngle(p,x[e+7]));let n=x[e+6];g.set(x[e],x[e+1],x[e+2]),d.compose(g,f,_.set(n,n*(.88+.26*(x[e+8]*13%1)),n)),d.toArray(a,t*16),i[t*2]=x[e+9],i[t*2+1]=x[e+8],o.expandByPoint(g),s=Math.max(s,n)});let v=o.getBoundingSphere(new fu),b=t9(D)*s*1.14;v.radius+=b+.5;let S=(e,n)=>{let o=new id;for(let[t,n]of Object.entries(e.attributes))o.setAttribute(t,n);o.setIndex(e.index),o.setAttribute(`iLight`,new np(i.slice(),2).setUsage(ri));let s=new up(o,T,1);return s.instanceMatrix=new np(a.slice(),16).setUsage(ri),s.count=n?0:t,s.boundingSphere=v,s.castShadow=r&&y!==`grass`,s.receiveShadow=!0,s.customDepthMaterial=E,n&&(o.setDrawRange(0,A),s.onBeforeShadow=()=>o.setDrawRange(A,j),s.onAfterShadow=()=>o.setDrawRange(0,A)),c.add(s),u.push(s,o),s};l.push({hi:S(k,!0),lo:S(O,!1),matrix:a,light:i,n:t,near:n*(n9[y]??1),x:v.center.x,y:v.center.y,z:v.center.z,r:v.radius})}});let y=new U(1e9,0,0),b=(e,t)=>{let n=(t,n)=>{let r=t.count++;t.instanceMatrix.array.set(e.matrix.subarray(n*16,n*16+16),r*16);let i=t.geometry.getAttribute(`iLight`).array;i[r*2]=e.light[n*2],i[r*2+1]=e.light[n*2+1]};e.hi.count=e.lo.count=0;for(let r=0;r<e.n;r++){let i=r*16,a=e.matrix[i+12]-t.x,o=e.matrix[i+13]-t.y,s=e.matrix[i+14]-t.z;n(a*a+o*o+s*s<e.near*e.near?e.hi:e.lo,r)}for(let t of[e.hi,e.lo])t.instanceMatrix.needsUpdate=t.geometry.getAttribute(`iLight`).needsUpdate=!0};return{group:c,update:e=>{let t=e.distanceToSquared(y)>1;t&&y.copy(e);for(let n of l){if(t){let t=Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z);(!(t-n.r>n.near+1)||n.hi.count)&&b(n,e),n.lo.userData.far=t-n.r>96}n.hi.visible=n.hi.count>0,n.lo.visible=n.lo.count>0&&!n.lo.userData.far}},dispose:()=>u.forEach(e=>e.dispose())}}var i9=4,a9={value:Array.from({length:i9},()=>new U(0,999,0))};function o9(e,t){let n=new ec,r=_x(new oh,{key:`reef`,vertexHead:`attribute vec3 aInfo; varying vec3 vInfo; varying vec3 vUpN;`,vertex:`vInfo = aInfo; vUpN = normal;`,head:`varying vec3 vInfo; varying vec3 vUpN; vec3 gG; float gR; uniform vec3 uVents[${i9}];`,uniforms:{uVents:a9},color:`
      vec3 wn = normalize(vUpN); vec3 a = tri(vWorld, wn, 0.045), b = tri(vWorld, wn, 0.17), c = tri(vWorld, wn, 0.62); vec4 r1 = relief(vWorld, wn, 0.115), r2 = relief(vWorld, wn, 0.42);
      float rockness = smoothstep(0.32, 0.62, vInfo.x + (b.g - 0.5) * 0.7);
      // Sand mit Rippeln quer zur Strömung
      vec2 sp = vWorld.xz + (a.rg - 0.5) * 9.0; float ripple = sin(sp.x * 2.3 + sp.y * 1.1 + (b.r - 0.5) * 5.0); float grain = r2.w;
      vec3 sand = mix(vec3(0.36, 0.28, 0.18), vec3(0.62, 0.51, 0.35), 0.5 + 0.28 * ripple + (c.g - 0.5) * 0.5); sand *= 0.8 + 0.36 * grain; sand = mix(sand, vec3(0.2, 0.19, 0.1), smoothstep(0.58, 0.74, a.g) * 0.55);
      vec3 rock = mix(vec3(0.12, 0.1, 0.085), vec3(0.4, 0.33, 0.25), c.r * 0.7 + b.b * 0.4);
      float up = wn.y; float v = vInfo.z;
      rock = mix(rock, vec3(0.42, 0.13, 0.26), smoothstep(0.52, 0.64, b.r + (v - 0.5) * 0.5) * 0.82);            // Kalkrotalgen
      rock = mix(rock, vec3(0.24, 0.27, 0.075), smoothstep(0.5, 0.66, a.b + (c.g - 0.5) * 0.4 + up * 0.09) * 0.78); // Algenrasen
      rock = mix(rock, vec3(0.62, 0.23, 0.045), smoothstep(0.64, 0.7, b.b + (0.45 - up) * 0.1 + (v - 0.5) * 0.24) * 0.85); // Krustenschwämme
      rock = mix(rock, vec3(0.42, 0.34, 0.12), smoothstep(0.62, 0.72, b.g + (v - 0.55) * 0.3) * 0.7);
      float high = r1.w * 0.6 + r2.w * 0.4; rock *= 0.28 + 1.5 * smoothstep(0.2, 0.72, high);
      // In der Tiefe weicht das bunte Riff dunklem Basalt und hellem Schlick; um die Schlote wachsen gelbe Bakterienmatten.
      float deepK = smoothstep(-50.0, -84.0, vWorld.y);
      if (deepK > 0.0) {
        vec3 silt = mix(vec3(0.17, 0.155, 0.135), vec3(0.36, 0.335, 0.29), 0.5 + 0.22 * ripple * 0.5 + (c.g - 0.5) * 0.6) * (0.72 + 0.42 * grain); silt = mix(silt, vec3(0.1, 0.085, 0.07), smoothstep(0.55, 0.72, b.g) * 0.6);
        vec3 basalt = mix(vec3(0.035, 0.037, 0.043), vec3(0.17, 0.155, 0.145), c.r * 0.55 + b.b * 0.5) * (0.4 + 1.3 * smoothstep(0.2, 0.75, high)); basalt = mix(basalt, silt * 0.9, smoothstep(0.55, 0.95, up + (b.r - 0.5) * 0.7) * 0.75);
        basalt = mix(basalt, vec3(0.3, 0.12, 0.05), smoothstep(0.6, 0.72, a.r + (v - 0.5) * 0.3) * 0.5);
        float heat = 0.0; for (int i = 0; i < ${i9}; i++) { vec3 q = vWorld - uVents[i]; heat = max(heat, smoothstep(9.0, 1.5, length(q * vec3(1.0, 0.45, 1.0)) + (b.g - 0.5) * 9.0)); }
        basalt = mix(basalt, mix(vec3(0.72, 0.52, 0.2), vec3(0.8, 0.76, 0.62), c.b), heat * smoothstep(0.42, 0.6, c.g + heat * 0.18) * 0.85); silt = mix(silt, vec3(0.62, 0.5, 0.3), heat * smoothstep(0.5, 0.62, b.r) * 0.7);
        sand = mix(sand, silt, deepK); rock = mix(rock, basalt, deepK);
      }
      diffuseColor.rgb = mix(sand, rock, rockness);
      float rc = cos(sp.x * 2.3 + sp.y * 1.1 + (b.r - 0.5) * 5.0);
      gG = mix(vec3(2.3, 0.0, 1.1) * rc * 0.085 + r2.xyz * 0.12, r1.xyz * 1.15 + r2.xyz * 0.7, rockness); gR = mix(0.93, 0.95 - 0.3 * high, rockness);`,rough:`roughnessFactor = gR;`,normal:`normal = normalize(mat3(viewMatrix) * tilt(normalize(vUpN), gG));`,ao:`vInfo.y * vInfo.y * 0.4 + vInfo.y * 0.6`}),i=new ou(e.position,3),a=new ou(e.normal,3),o=new ou(e.info,3);for(let s of e.sectors){let e=new id;e.setAttribute(`position`,i),e.setAttribute(`normal`,a),e.setAttribute(`aInfo`,o),e.setIndex(new ou(s.index,1)),e.boundingSphere=new fu(new U(s.x,s.y,s.z),s.r);let c=new _f(e,r);c.castShadow=t,c.receiveShadow=!0,n.add(c)}return n}var s9=(e=!1,t=0)=>new no(4,4,{type:de,depthBuffer:e,samples:t,minFilter:te,magFilter:te,generateMipmaps:!1}),c9=class{scene=s9(!0);shaft=s9();shaft2=s9();half=s9();soft=s9();mips=Array.from({length:6},()=>s9());screen;q;w=1;h=1;shaftMat;shaftBlur;preDof;dofMat;down;up;final;inverse=new ao;noShadow;constructor(e,t){this.screen=e,this.q=t,this.noShadow=new sm(1,1),this.noShadow.compareFunction=515,this.noShadow.needsUpdate=!0,this.scene.depthTexture=new sm(4,4,le),this.scene.samples=t.samples;let n={value:this.scene.depthTexture};this.shaftMat=n5(`
      ${gx}
      uniform sampler2D uDepth; uniform mat4 uInv; uniform vec3 uCam; uniform float uSteps; uniform highp sampler2DShadow uShadow; uniform mat4 uShadowM; uniform float uHasShadow; uniform float uFrame; uniform float uDay;
      float lit(vec3 p) {
        if (uHasShadow < 0.5) return 1.0;
        vec4 s = uShadowM * vec4(p, 1.0); vec3 c = s.xyz / s.w;
        if (any(lessThan(c, vec3(0.01))) || any(greaterThan(c, vec3(0.99)))) return 1.0;
        return texture(uShadow, vec3(c.xy, c.z - 0.002));
      }
      void main() {
        float z = texture(uDepth, vUv).r; vec4 h = uInv * vec4(vec3(vUv, z) * 2.0 - 1.0, 1.0); vec3 end = h.xyz / h.w;
        vec3 v = end - uCam; float d = length(v); vec3 dir = v / d; float far = min(d, 52.0);
        if (dir.y > 0.0) far = min(far, -uCam.y / dir.y);
        float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 5.588 * mod(uFrame, 8.0), vec2(0.06711056, 0.00583715))));
        float sum = 0.0, n = uSteps;
        if (uDay > 0.02) for (float i = 0.0; i < n; i++) {
          float f = (i + j) / n, t = far * f * f; float dt = far * 2.0 * f / n; vec3 p = uCam + dir * t;
          float c = causticAt(p, 1.6); float k = exp(-t * 0.034) * exp(p.y * 0.036);
          c = max(c - 0.34, 0.0); sum += min(c * c * 1.9, 2.5) * k * dt * lit(p);
        }
        float s = max(dot(dir, uSun), 0.0); float phase = 0.3 + 1.0 * pow(s, 3.0) + 1.6 * pow(s, 24.0);
        vec3 glow = vec3(0.3, 0.78, 0.86) * sum * phase * 0.05;
        // Schein der Tiefenlichter im trüben Wasser: rund um jede Quelle geschlossen berechnet, der eigene Kegel abgetastet
        for (int i = 1; i < uLamps; i++) {
          vec3 o = uLamp[i].xyz - uCam; float b = dot(o, dir), h = sqrt(max(dot(o, o) - b * b, 0.05)), r = uLamp[i].w;
          if (h >= r) continue;
          float a = (atan((d - b) / h) + atan(b / h)) / h; float e = 1.0 - h / r;
          glow += uLampColor[i] * a * e * e * 0.014 * exp(-extinction() * length(o) * 1.2);
        }
        if (uLamps > 0) {
          float reach = min(d, 34.0); vec3 beam = vec3(0.0), to;
          for (float i = 0.0; i < 10.0; i++) { float t = reach * (i + j) / 10.0; vec3 p = uCam + dir * t; beam += lampAt(0, p, to) * (0.7 + 0.6 * texture(uNoise, p.xz * 0.05 + p.y * 0.04 + uTime * 0.004).g); }
          glow += beam * vec3(0.35, 0.8, 1.0) * reach / 10.0 * 0.00125;
        }
        outColor = vec4(glow, z);
      }`,{...hx,uDepth:n,uInv:{value:this.inverse},uCam:{value:new U},uSteps:{value:16},uShadow:{value:this.noShadow},uShadowM:{value:new ao},uHasShadow:{value:0},uFrame:{value:0},uDay:{value:1}}),this.shaftBlur=n5(`
      uniform sampler2D uTex; uniform vec2 uDir;
      void main() {
        vec4 c = texture(uTex, vUv); vec3 sum = c.rgb * 0.2; float w = 0.2;
        for (int i = 1; i <= 5; i++) { float g = exp(-float(i * i) * 0.09) * 0.2;
          for (int s = -1; s <= 1; s += 2) { vec4 q = texture(uTex, vUv + uDir * float(i * s)); float k = g * exp(-abs(q.a - c.a) * 260.0); sum += q.rgb * k; w += k; } }
        outColor = vec4(sum / w, c.a);
      }`,{uTex:{value:null},uDir:{value:new J}});let r={uDepth:n,uNear:{value:.1},uFar:{value:200},uFocus:{value:6},uBlur:{value:1}},i=`uniform sampler2D uDepth; uniform float uNear; uniform float uFar; uniform float uFocus; uniform float uBlur;
      float dist(vec2 uv) { float z = texture(uDepth, uv).r * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
      float coc(float d) { return clamp((d - uFocus * 2.4 - 14.0) / 52.0, 0.0, 1.0) * uBlur + clamp((uFocus * 0.42 - d) / (uFocus * 0.42), 0.0, 1.0) * 1.1 * uBlur; }`;this.preDof=n5(`${i}
uniform sampler2D uTex; void main() { outColor = vec4(min(texture(uTex, vUv).rgb, 24.0), coc(dist(vUv))); }`,{uTex:{value:this.scene.texture},...r}),this.dofMat=n5(`
      uniform sampler2D uTex; uniform vec2 uPx;
      void main() {
        vec4 c = texture(uTex, vUv); vec3 sum = c.rgb; float w = 1.0;
        for (int i = 1; i < 30; i++) { float r = sqrt(float(i) / 30.0), a = float(i) * 2.39996; vec2 o = vec2(cos(a), sin(a)) * r; vec4 q = texture(uTex, vUv + o * uPx * 7.5);
          float k = smoothstep(r - 0.22, r + 0.05, max(q.a, 0.0)); k = max(k, 0.0); sum += q.rgb * k; w += k; }
        outColor = vec4(sum / w, c.a);
      }`,{uTex:{value:this.half.texture},uPx:{value:new J}}),this.down=n5(`
      uniform sampler2D uTex; uniform vec2 uPx; uniform float uFirst;
      void main() {
        vec3 s = texture(uTex, vUv).rgb * 4.0; for (int i = 0; i < 4; i++) { vec2 o = vec2(i & 1, i >> 1) * 2.0 - 1.0; s += texture(uTex, vUv + o * uPx).rgb; } s /= 8.0;
        if (uFirst > 0.5) { s = min(s, 30.0); float l = max(s.r, max(s.g, s.b)); s *= smoothstep(0.62, 1.7, l); s /= 1.0 + l * 0.08; }
        outColor = vec4(s, 1.0);
      }`,{uTex:{value:null},uPx:{value:new J},uFirst:{value:0}}),this.up=n5(`
      uniform sampler2D uTex; uniform vec2 uPx; uniform float uGain;
      void main() {
        vec3 s = vec3(0.0); for (int i = 0; i < 4; i++) { vec2 o = vec2(i & 1, i >> 1) * 2.0 - 1.0; s += texture(uTex, vUv + o * uPx * 0.5).rgb * 2.0; }
        s += texture(uTex, vUv + vec2(uPx.x, 0)).rgb + texture(uTex, vUv - vec2(uPx.x, 0)).rgb + texture(uTex, vUv + vec2(0, uPx.y)).rgb + texture(uTex, vUv - vec2(0, uPx.y)).rgb;
        outColor = vec4(s / 12.0 * uGain, 1.0);
      }`,{uTex:{value:null},uPx:{value:new J},uGain:{value:1}}),this.up.blending=2,this.final=n5(`
      ${i}
      uniform sampler2D uTex; uniform sampler2D uSoft; uniform sampler2D uBloomTex; uniform sampler2D uShafts; uniform vec4 uFx; uniform vec4 uState; uniform float uTime; uniform vec2 uPx; uniform float uTunnel;
      vec3 daltonize(vec3 c, int mode) {
        mat3 sim = mode == 1 ? mat3(0.152, 0.115, -0.004, 1.053, 0.786, -0.048, -0.205, 0.099, 1.052)
                 : mode == 2 ? mat3(0.367, 0.280, -0.012, 0.861, 0.673, 0.043, -0.228, 0.047, 0.969)
                 : mat3(1.256, -0.078, 0.005, -0.077, 0.931, 0.691, -0.179, 0.148, 0.304);
        vec3 err = c - sim * c; if (mode == 3) return c + vec3(err.b * 0.7, err.b * 0.35, 0.0); return c + vec3(0.0, err.r * 0.7, err.r * 0.7);
      }
      vec3 film(vec3 x) { // Filmkurve nach Hable mit weicher Schulter
        x *= 1.55; vec3 a = (x * (0.22 * x + 0.03) + 0.002) / (x * (0.22 * x + 0.3) + 0.06) - 0.0333; float w = 7.5; float b = (w * (0.22 * w + 0.03) + 0.002) / (w * (0.22 * w + 0.3) + 0.06) - 0.0333; return max(a / b, 0.0);
      }
      void main() {
        vec2 q = vUv - 0.5; float r2 = dot(q, q);
        vec2 uv = vUv + vec2(sin(vUv.y * 9.0 + uTime * 0.9), cos(vUv.x * 8.0 - uTime * 0.8)) * 0.0007 * uFx.w;
        vec2 off = q * r2 * (0.0045 * uFx.w + uState.x * 0.012 + uTunnel * 0.03);
        vec3 c = vec3(texture(uTex, uv - off).r, texture(uTex, uv).g, texture(uTex, uv + off).b);
        if (uFx.y > 0.5) { vec4 s = texture(uSoft, uv); float k = smoothstep(0.03, 0.32, coc(dist(uv))); c = mix(c, s.rgb, k); }
        c += texture(uShafts, uv).rgb * uFx.z;
        c += texture(uBloomTex, uv).rgb * uFx.x;
        c *= 1.0 - 0.42 * smoothstep(0.1, 0.62, r2 * 1.35);
        c = mix(c, c * vec3(1.35, 0.42, 0.4) + vec3(0.3, 0.0, 0.0) * smoothstep(0.05, 0.45, r2), uState.x);
        c = film(c * uState.z * 1.12);
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(l), c, 1.2) * vec3(1.05, 0.99, 0.985);
        c = pow(max(c, 0.0), vec3(1.0 / 2.2));
        c = mix(c, c * c * (3.0 - 2.0 * c), 0.42);
        int mode = int(uState.w + 0.5); if (mode > 0) c = daltonize(c, mode);
        c += (fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584)) + uTime)) - 0.5) / 190.0;
        outColor = vec4(clamp(c, 0.0, 1.0) * uState.y, 1.0);
      }`,{uTex:{value:this.scene.texture},uSoft:{value:this.soft.texture},uBloomTex:{value:this.mips[0].texture},uShafts:{value:this.shaft.texture},uFx:{value:new eo},uState:{value:new eo},uTime:hx.uTime,uPx:{value:new J},uTunnel:{value:0},...r})}setQuality(e){e.samples!==this.scene.samples&&(this.scene.samples=e.samples,this.scene.dispose()),this.q=e,this.resize(this.w,this.h)}resize(e,t){this.w=Math.max(16,Math.round(e)),this.h=Math.max(16,Math.round(t));let n=(e,t)=>e.setSize(Math.max(2,Math.round(this.w/t)),Math.max(2,Math.round(this.h/t)));n(this.scene,1),n(this.shaft,2.5),n(this.shaft2,2.5),n(this.half,2),n(this.soft,2),this.mips.forEach((e,t)=>n(e,2**(t+1)))}render(e,t,n,r,i=null){let a=this.final.uniforms,o=(e,t)=>e.uniforms.uPx.value.set(1/t.width,1/t.height),s=e.autoClear;e.autoClear=!1;let c=this.q.shafts>0?1:Math.min(1,Math.max(0,(.9-r.day)*4));if(c>0){let i=this.shaftMat.uniforms,a=n.shadow.map?.depthTexture;this.inverse.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).invert(),i.uCam.value.copy(t.position),i.uSteps.value=this.q.shafts;let o=!!a&&a.compareFunction!==null&&n.castShadow;i.uShadow.value=o?a:this.noShadow,i.uHasShadow.value=+!!o,i.uShadowM.value.copy(n.shadow.matrix),i.uDay.value=r.day,i.uFrame.value++,this.screen.draw(e,this.shaftMat,this.shaft);let s=this.shaftBlur.uniforms;s.uTex.value=this.shaft.texture,s.uDir.value.set(1/this.shaft.width,0),this.screen.draw(e,this.shaftBlur,this.shaft2),s.uTex.value=this.shaft2.texture,s.uDir.value.set(0,1/this.shaft.height),this.screen.draw(e,this.shaftBlur,this.shaft)}let l=this.q.dof&&r.blur>.01;if(a.uNear.value=t.near,a.uFar.value=t.far,a.uFocus.value=r.focus,a.uBlur.value=r.blur,l&&(this.screen.draw(e,this.preDof,this.half),o(this.dofMat,this.half),this.screen.draw(e,this.dofMat,this.soft)),this.q.bloom>0){let t=this.scene;this.mips.forEach((n,r)=>{this.down.uniforms.uTex.value=t.texture,o(this.down,t),this.down.uniforms.uFirst.value=+(r===0),this.screen.draw(e,this.down,n),t=n});for(let t=this.mips.length-1;t>0;t--)this.up.uniforms.uTex.value=this.mips[t].texture,o(this.up,this.mips[t]),this.up.uniforms.uGain.value=.92,this.screen.draw(e,this.up,this.mips[t-1])}a.uFx.value.set(this.q.bloom*r.bloom*.2,+!!l,c,1),a.uState.value.set(r.hurt,r.fade,r.brightness,r.colorblind),a.uTunnel.value=r.tunnel,this.screen.draw(e,this.final,i),e.autoClear=s}dispose(){for(let e of[this.scene,this.shaft,this.shaft2,this.half,this.soft,...this.mips])e.dispose();for(let e of[this.shaftMat,this.shaftBlur,this.preDof,this.dofMat,this.down,this.up,this.final])e.dispose()}},l9={low:{scale:.65,samples:0,shafts:0,bloom:0,dof:!1,cell:1.4,plants:.45,near:11,shadow:0,detail:.6,caustic:256},medium:{scale:.85,samples:2,shafts:10,bloom:.8,dof:!1,cell:1.1,plants:.75,near:17,shadow:1024,detail:.8,caustic:256},high:{scale:1,samples:4,shafts:16,bloom:1,dof:!0,cell:.85,plants:1,near:22,shadow:2048,detail:1,caustic:512},ultra:{scale:1.25,samples:4,shafts:26,bloom:1,dof:!0,cell:.7,plants:1,near:36,shadow:4096,detail:1.25,caustic:1024}},u9=e(`krill`),d9=e(`morsel`),f9=e(`puffer`),p9=e(`moray`),m9=e(`glowkrill`),h9=e(`jelly`),g9=e(`angler`),_9=e(`viperfish`),eS=e(`whale`),tS=e(`lanternfish`),nS=e(`kraken`),rS=e(`krakenarm`),iS=-84,aS=900,oS=7.2,sS=34,cS={core:`#ffd79a`,eater:`#ff8f74`,armor:`#d9c6ff`,flagella:`#8ff0d0`,sensor:`#9fd2ff`},lS=class{points;pos=new Float32Array(aS*3);vel=new Float32Array(aS*3);look=new Float32Array(aS*4);size=new Float32Array(aS*2);life=new Float32Array(aS*4);next=0;constructor(e){let t=new id;t.setAttribute(`position`,new ou(this.pos,3).setUsage(ri)),t.setAttribute(`aLook`,new ou(this.look,4).setUsage(ri)),t.setAttribute(`aSize`,new ou(this.size,2).setUsage(ri)),this.points=new im(t,new ih({transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,blendEquation:100,uniforms:{...hx,uHeight:e},vertexShader:`uniform vec4 uLamp[6]; uniform vec3 uLampColor[6]; uniform int uLamps; attribute vec4 aLook; attribute vec2 aSize; uniform float uHeight; varying vec4 vLook; varying float vKind; varying float vFar; varying float vDay; void main() { vDay = 0.05 + 0.95 * exp(min(0.0, position.y + 50.0) * 0.05); for (int i = 0; i < uLamps; i++) { float q = distance(uLamp[i].xyz, position); vDay += max(0.0, 1.0 - q / uLamp[i].w) * dot(uLampColor[i], vec3(0.33)) * 0.16; } vDay = min(vDay, 1.2); vLook = aLook; vKind = aSize.y; vec4 m = viewMatrix * vec4(position, 1.0); vFar = -m.z; gl_Position = projectionMatrix * m; gl_PointSize = aSize.x * uHeight * projectionMatrix[1][1] / max(0.2, -m.z); }`,fragmentShader:`varying vec4 vLook; varying float vKind; varying float vFar; varying float vDay; uniform sampler2D uNoise; uniform float uTime;
        void main() {
          vec2 q = gl_PointCoord * 2.0 - 1.0; float r = length(q); if (r > 1.0) discard; vec3 c = vLook.rgb; float a = vLook.a, glow = 0.0;
          if (vKind > 1.5) { a *= smoothstep(1.0, 0.0, r); glow = 1.0; }
          else if (vKind > 0.5 && vKind < 1.5) { float rim = smoothstep(0.55, 0.97, r) * smoothstep(1.0, 0.93, r), spot = smoothstep(0.3, 0.0, length(q - vec2(-0.35, -0.4))); a *= rim * 0.7 + spot + 0.07; }
          else { float n = texture2D(uNoise, gl_PointCoord * 0.45 + vLook.xy * 3.0 + uTime * 0.01).r; a *= smoothstep(1.0, 0.15, r + (n - 0.5) * 0.9); }
          a *= exp(-vFar * 0.03) * smoothstep(0.25, 1.1, vFar); if (glow < 0.5) c *= vDay; gl_FragColor = vec4(c * a, a * (1.0 - glow));
        }`})),this.points.frustumCulled=!1,this.points.renderOrder=8}add(e,t,n,r,i,a,o,s,c,l,u,d=0,f=0){let p=this.next;this.next=(p+1)%aS,this.pos.set([e,t,n],p*3),this.vel.set([r,i,a],p*3),this.look.set([l[0],l[1],l[2],u],p*4),this.size.set([o,c],p*2),this.life.set([1e-4,s,d,f],p*4),this.base[p]=o,this.alpha[p]=u}base=new Float32Array(aS);alpha=new Float32Array(aS);update(e){let{pos:t,vel:n,life:r,look:i,size:a}=this,o=Math.exp(-1.7*e);for(let s=0;s<aS;s++){let c=s*4;if(r[c]<=0)continue;let l=(r[c]=r[c]+e)/r[c+1];if(l>=1||t[s*3+1]>-.05)r[c]=0,a[s*2]=0,i[c+3]=0;else{n[s*3]=n[s*3]*o,n[s*3+1]=n[s*3+1]*o+r[c+2]*e,n[s*3+2]=n[s*3+2]*o;for(let r=0;r<3;r++)t[s*3+r]=t[s*3+r]+n[s*3+r]*e;a[s*2]=this.base[s]*(1+r[c+3]*l),i[c+3]=this.alpha[s]*Math.min(1,l*9)*(1-l)**.8}}for(let e of[`position`,`aLook`,`aSize`])this.points.geometry.getAttribute(e).needsUpdate=!0}},uS=class{canvas;camera=new o_(58,1,.12,170);drawCalls=0;triangles=0;intro=oS;zoom=1;orbit=null;gl;scene=new cc;screen=new r5;post;caustics;sun=new l_(new K(1,.94,.82),4.6);dome=function(){let e=new _f(new hm(100,32,24),new ih({side:1,depthWrite:!1,toneMapped:!1,uniforms:hx,vertexShader:`varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position.z = gl_Position.w * 0.99999; }`,fragmentShader:`varying vec3 vDir;
${gx}
void main() { gl_FragColor = vec4(waterColor(normalize(vDir), cameraPosition.y), 1.0); }`}));return e.frustumCulled=!1,e.renderOrder=-10,e}();surface=function(){let e=new dm(230,96);e.rotateX(Math.PI/2);let t=new _f(e,new ih({side:2,toneMapped:!1,uniforms:hx,vertexShader:`varying vec3 vWorld; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec3 vWorld;
${gx}
      float wave(vec2 p) {
        float t = uTime;
        return texture2D(uNoise, p * 0.021 + vec2(t * 0.009, t * 0.006)).r * 1.5 + texture2D(uNoise, p * 0.052 - vec2(t * 0.012, -t * 0.008)).g * 0.65 + texture2D(uNoise, p * 0.13 + vec2(-t * 0.02, t * 0.017)).b * 0.22;
      }
      void main() {
        vec3 v = normalize(vWorld - cameraPosition); float d = length(vWorld - cameraPosition);
        vec2 e = vec2(0.35, 0.0); float h = wave(vWorld.xz), calm = 1.0 / (1.0 + d * 0.012);
        vec3 n = normalize(vec3((h - wave(vWorld.xz + e.xy)) * 2.6 * calm, -1.0, (h - wave(vWorld.xz + e.yx)) * 2.6 * calm));
        vec3 r = refract(v, n, 1.333);
        float win = dot(r, r) > 0.0 ? 1.0 : 0.0;
        float c = max(dot(-v, n), 0.0), f = win > 0.5 ? 0.03 + 0.97 * pow(1.0 - c, 5.0) : 1.0;
        vec3 below = waterColor(reflect(v, n), cameraPosition.y) * 0.95;
        vec3 sky = vec3(0.0);
        if (win > 0.5) {
          float s = max(dot(r, normalize(uSun * vec3(1.2, 1.0, 1.2))), 0.0);
          sky = mix(vec3(0.62, 0.86, 0.95), vec3(0.2, 0.5, 0.82), pow(max(r.y, 0.0), 0.6)) * 1.35 + vec3(1.0, 0.9, 0.7) * (pow(s, 24.0) * 2.2 + pow(s, 600.0) * 26.0);
          sky *= vec3(0.62, 0.95, 0.95);
        }
        vec3 col = mix(sky, below, f);
        col += vec3(0.25, 0.6, 0.55) * pow(causticAt(vWorld, 0.0), 2.0) * 0.05;
        gl_FragColor = vec4(throughWater(col, vWorld, cameraPosition), 1.0);
      }`}));return t.renderOrder=5,t}();puffs;height={value:720};adaptive=new f;fish=[];mates=null;me=null;myPlan=null;krill;morsels;cells=null;seeds=[];plants=[];rocks=[];jellies;boss;glowkrill;smoke=null;reef=null;wish=[];wishes=0;lampPower=0;ink=0;q;quality;settings;time=0;hurt=0;fade=0;dist=7;kick=0;punch=0;gnash=0;wounds=new Map;bites=0;shake=0;bubble=0;roll=0;startSize=1;aside=0;idle=0;blur=.6;frustum=new mp;ball=new fu;m4=new ao;quat=new na;euler=new go(0,0,0,`YXZ`);v=new U;s=new U;at=new U;dir=new U;constructor(e,t){this.settings=t,this.quality=t.quality,this.q=l9[t.quality],this.gl=new n8({antialias:!1,alpha:!1,stencil:!1,depth:!1,powerPreference:`high-performance`}),this.canvas=this.gl.domElement,this.canvas.className=`sea-canvas`,e.append(this.canvas);let n=this.gl;n.outputColorSpace=gr,n.toneMapping=0,n.shadowMap.enabled=this.q.shadow>0,n.shadowMap.type=1,n.info.autoReset=!1,hx.uNoise.value=i5(),hx.uRelief.value=a5(),this.caustics=new o5(this.q.caustic),this.caustics.update(n,this.screen),this.post=new c9(this.screen,this.q),this.scene.environment=function(e){let t=new cc;t.add(new _f(new hm(10,32,24),new ih({side:1,toneMapped:!1,uniforms:{uSun:hx.uSun},vertexShader:`varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vDir; uniform vec3 uSun; void main() {
      vec3 d = normalize(vDir); float u = d.y, s = max(dot(d, uSun), 0.0);
      vec3 c = mix(vec3(0.05, 0.12, 0.13), vec3(0.03, 0.2, 0.28), smoothstep(-0.7, 0.1, u));
      c = mix(c, vec3(0.5, 0.95, 1.0), pow(smoothstep(0.0, 1.0, u), 1.3)); c += vec3(1.0, 0.95, 0.8) * (pow(s, 30.0) * 5.0 + pow(s, 6.0) * 0.6);
      c += vec3(0.22, 0.2, 0.14) * smoothstep(-0.2, -0.9, u); gl_FragColor = vec4(c, 1.0); }`})));let n=new ev(e),r=n.fromScene(t,.01).texture;return n.dispose(),r}(n),this.scene.environmentIntensity=.85;let r=this.sun;r.castShadow=this.q.shadow>0,r.shadow.mapSize.set(this.q.shadow||1,this.q.shadow||1);let i=r.shadow.camera;i.left=i.bottom=-34,i.right=i.top=sS,i.near=1,i.far=110,r.shadow.bias=-6e-4,r.shadow.normalBias=.06,r.shadow.radius=2.4,this.puffs=new lS(this.height),this.scene.add(r,r.target,this.dome,this.surface,this.puffs.points,function(e,t){let n=new Float32Array(e*3);for(let e=0;e<n.length;e++)n[e]=Math.random()*30;let r=new id;r.setAttribute(`position`,new ou(n,3));let i=new im(r,new ih({transparent:!0,depthWrite:!1,toneMapped:!1,blending:2,uniforms:{...hx,uHeight:t},vertexShader:`uniform vec4 uLamp[6]; uniform vec3 uLampColor[6]; uniform int uLamps; uniform vec4 uBeam; uniform float uTime; uniform float uHeight; varying float vA; varying vec3 vC; void main() { vec3 w = position + vec3(sin(uTime * 0.13 + position.y), -uTime * 0.12, cos(uTime * 0.11 + position.x)) * 0.8; vec3 rel = mod(w - cameraPosition, 30.0) - 15.0; vec3 q = cameraPosition + rel; vec4 v = viewMatrix * vec4(q, 1.0); float d = length(rel); vA = smoothstep(15.0, 8.0, d) * smoothstep(0.4, 2.0, d) * step(q.y, -0.1); gl_Position = projectionMatrix * v; float s = 0.018 + 0.026 * fract(position.x * 7.3); gl_PointSize = max(1.2, s * uHeight * projectionMatrix[1][1] / max(0.3, -v.z)); vA *= 0.3 + 0.7 * fract(position.z * 5.1); vC = vec3(0.42, 0.72, 0.68) * exp(min(0.0, q.y + 50.0) * 0.05); for (int i = 0; i < uLamps; i++) { vec3 o = uLamp[i].xyz - q; float e = length(o), f = max(0.0, 1.0 - e / uLamp[i].w); f *= f / (1.0 + e * e * 0.05); if (i == 0) f *= 0.1 + smoothstep(uBeam.w, uBeam.w + 0.14, dot(-o / max(e, 0.01), uBeam.xyz)); vC += uLampColor[i] * f * 0.32; } }`,fragmentShader:`varying float vA; varying vec3 vC; void main() { float r = length(gl_PointCoord * 2.0 - 1.0); gl_FragColor = vec4(vC * smoothstep(1.0, 0.1, r) * vA * 0.42, 1.0); }`}));return i.frustumCulled=!1,i.renderOrder=7,i}(t.quality===`low`?500:1500,this.height));let a=new hm(.5,7,5);a.scale(.34,.38,1),this.krill=new up(a,this.glowing(`#ffe3a6`,.75),260),this.glowkrill=new up(a,this.glowing(`#5fd8ff`,1.5),260);let o=new pm(.5,2),c=o.getAttribute(`position`);for(let e=0;e<c.count;e++){let t=c.getX(e),n=c.getY(e),r=c.getZ(e),i=1+.22*Math.sin(t*9+n*4)*Math.cos(r*8-n*5);c.setXYZ(e,t*i,n*i*.8,r*i)}o.computeVertexNormals(),this.morsels=new up(o,this.glowing(`#ff6f5e`,.3),120),this.jellies=new s5(50,this.q.detail),this.boss=new o7(this.q.detail,this.q.shadow>0),this.scene.add(this.jellies.mesh,this.boss.group);for(let e of[this.krill,this.morsels,this.glowkrill])e.frustumCulled=!1,e.instanceMatrix.setUsage(ri),this.scene.add(e);s.forEach((e,t)=>{if(!e.plan)return void this.fish.push(null);let n=e.length[1]<1.5,r=t7(e.plan,Math.min(900,e.count*2+(e.count>1?6:1)),(n?.42:e.id===`whale`?1.5:1)*this.q.detail,e.id,this.q.shadow>0,this.q.samples>0);this.fish[t]=r,this.scene.add(r.mesh)})}glowing(e,t){let n=new K(e);return _x(new oh({color:n,emissive:n,emissiveIntensity:t,roughness:.35}),{key:`glow`})}get cell(){return this.q.cell}setReef(e,t,n){let r=this.q.shadow>0,o=this.q.samples>0;this.reef=n;let s=[o9(e,r),o9(t,r)];this.rocks=s.flatMap(e=>e.children),this.scene.add(...s,function(e,t){let n=[],r=[],o=[],s=[],c=new i(9),l=new U,u=new U,d=new U,f=new U,p=new U;for(let t of e){l.set(t.ax,t.ay,t.az),u.set(t.bx,t.by,t.bz),d.subVectors(u,l);let e=d.length(),i=t.kind===2,m=(i?14:5)+10,h=i?28:t.kind===1?16:10,g=n.length/3,_=c.next();d.divideScalar(e),f.set(0,1,0),Math.abs(d.y)>.9&&f.set(1,0,0),f.cross(d).normalize(),p.crossVectors(d,f);let y=e+t.r*2;for(let c=0;c<=m;c++){let u=c<=5,b=c>=m-5,x=u?(1-c/5)*Math.PI*.5:b?(1-(m-c)/5)*Math.PI*.5:0,S=u?-Math.sin(x)*t.r:b?e+Math.sin(x)*t.r:(c-5)/(m-10)*e,C=(S+t.r)/y,w=Math.max(0,-S,S-e),T=Math.sqrt(Math.max(4e-4,1-(w/t.r)**2)),E=Math.min(1,Math.abs(C-.5)*2),D=t.r*T*(t.kind===1?.82+.26*E**4:i?1:.8+.34*E**5+.05*Math.sin(S*3+_*20));for(let s=0;s<=h;s++){let c=s/h*a,u=Math.cos(c),m=Math.sin(c),g=i?1+.13*Math.sin(c*2+S*.5)+.08*Math.sin(c*5+S*1.1)-.24*Math.exp(-((Math.abs(u)-.9)**2)*30-(S-e*.25)**2*.5):1+.05*Math.sin(c*3+S*2+_*9),y=f.x*u+p.x*m,b=f.y*u+p.y*m,x=f.z*u+p.z*m,T=v(w>0?(S<0?-1:1)*w/t.r:0,-1,1);n.push(l.x+d.x*S+y*D*g,l.y+d.y*S+b*D*g,l.z+d.z*S+x*D*g);let E=Math.hypot(1,T*1.2);r.push((y+d.x*T*1.2)/E,(b+d.y*T*1.2)/E,(x+d.z*T*1.2)/E),o.push(C,_,t.kind)}if(c)for(let e=0;e<h;e++){let t=g+(c-1)*(h+1)+e,n=t+h+1;s.push(t,t+1,n+1,t,n+1,n)}}}let m=new id;m.setAttribute(`position`,new q(n,3)),m.setAttribute(`normal`,new q(r,3)),m.setAttribute(`aInfo`,new q(o,3)),m.setIndex(s),m.computeBoundingSphere();let h=new _f(m,_x(new oh({side:2}),{key:`bones`,vertexHead:`attribute vec3 aInfo; varying vec3 vInfo; varying vec3 vN2;`,vertex:`vInfo = aInfo; vN2 = normal;`,head:`varying vec3 vInfo; varying vec3 vN2; float gH;`,color:`vec3 wn = normalize(vN2); vec3 n1 = tri(vWorld, wn, 0.22), n2 = tri(vWorld, wn, 1.1); vec4 r2 = relief(vWorld, wn, 0.5);
      vec3 c = mix(vec3(0.34, 0.29, 0.21), vec3(0.78, 0.74, 0.62), 0.35 + 0.65 * r2.w) * (0.75 + 0.4 * n2.g); c = mix(c, vec3(0.16, 0.12, 0.09), smoothstep(0.55, 0.75, n1.r) * 0.75);
      c = mix(c, vec3(0.42, 0.39, 0.33) * (0.7 + 0.5 * n2.b), smoothstep(0.35, 0.95, wn.y + (n1.g - 0.5)) * 0.65); c = mix(c, vec3(0.75, 0.24, 0.12), smoothstep(0.66, 0.74, n1.b + (n2.r - 0.5) * 0.35) * 0.8); // Knochenwürmer
      diffuseColor.rgb = c; gH = r2.w * 0.8 + n2.b * 0.3;`,rough:`roughnessFactor = 0.72;`,normal:`normal = bump(normal, -vViewPosition, gH, 0.03);`}));return h.castShadow=t,h.receiveShadow=!0,h}(n.bones,r)),this.plants=[r9(e,this.q.plants,this.q.near,r,o),r9(t,this.q.plants,this.q.near,r,o,n.deep.x,n.deep.z,250)];for(let e of this.plants)this.scene.add(e.group);this.smoke=function(e,t,n){let r=Math.round(64*n),a=e.length*r,o=new Float32Array(a*3),s=new Float32Array(a*4),c=new i(5);e.forEach((e,t)=>{for(let n=0;n<r;n++){let i=t*r+n;o.set([e.x,e.y,e.z],i*3),s.set([n/r,c.next(),c.next(),e.r],i*4)}});let l=new id;l.setAttribute(`position`,new ou(o,3)),l.setAttribute(`aSeed`,new ou(s,4));let u=new im(l,new ih({transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,blendEquation:100,uniforms:{...hx,uHeight:t},vertexShader:`attribute vec4 aSeed; uniform float uTime; uniform float uHeight; varying vec3 vWorld; varying float vT; varying float vR; varying float vFar;
      void main() {
        float t = fract(aSeed.x + uTime * 0.05); float a = aSeed.y * 6.2831; vec3 p = position; float h = 19.0 * pow(t, 0.72);
        p.y += h; float w = 0.12 + h * 0.11; p.x += cos(a) * w * aSeed.z + sin(h * 0.42 - uTime * 0.7) * h * 0.075 + h * 0.09; p.z += sin(a) * w * aSeed.z + cos(h * 0.35 - uTime * 0.6) * h * 0.07;
        vT = t; vR = aSeed.y; vWorld = p; vec4 m = viewMatrix * vec4(p, 1.0); vFar = -m.z; gl_Position = projectionMatrix * m; gl_PointSize = min(700.0, (0.55 + h * 0.34) * uHeight * projectionMatrix[1][1] / max(0.4, -m.z));
      }`,fragmentShader:`varying vec3 vWorld; varying float vT; varying float vR; varying float vFar;
${gx}
      void main() {
        vec2 q = gl_PointCoord * 2.0 - 1.0; float r = length(q); if (r > 1.0) discard; float ca = cos(vR * 40.0 + uTime * 0.1), sa = sin(vR * 40.0 + uTime * 0.1); vec2 uv = mat2(ca, sa, -sa, ca) * q * 0.22 + vR * 7.0;
        float n = texture2D(uNoise, uv).r, f = texture2D(uNoise, uv * 2.3 + 0.4).g; float a = smoothstep(1.0, 0.25, r + (n - 0.5) * 1.3) * (0.4 + 0.6 * f) * smoothstep(0.0, 0.03, vT) * pow(1.0 - vT, 1.3) * 0.5; a *= smoothstep(0.6, 3.0, vFar);
        vec3 c = vec3(0.07, 0.068, 0.075) * (0.4 + f) * skyBelow(vWorld) * 3.0; vec3 to; for (int i = 0; i < uLamps; i++) c += vec3(0.2, 0.19, 0.2) * (0.35 + 0.9 * f) * lampAt(i, vWorld, to) * 0.4;
        c += vec3(1.0, 0.32, 0.06) * (exp(-vT * 26.0) * 4.0 + exp(-vT * 7.0) * 0.16) * (0.5 + f);
        vec3 cam = cameraPosition; gl_FragColor = vec4(throughWater(c, vWorld, cam) * a, a);
      }`}));return u.frustumCulled=!1,u.renderOrder=6,u}(n.vents,this.height,this.quality===`low`?.5:1),this.scene.add(this.smoke),n.vents.forEach((e,t)=>{t%3==0&&a9.value[t/3]?.set(e.x,e.y-3,e.z)})}shine(e,t,n,r,i,a){let o=this.camera.position,s=Math.hypot(e-o.x,t-o.y,n-o.z),c=r+62;if(s>c||a<=.01)return;let l=this.wish[this.wishes++]??={x:0,y:0,z:0,r:0,c:i,k:0,rank:0};l.x=e,l.y=t,l.z=n,l.r=r,l.c=i,l.k=a*u(c,c-26,s),l.rank=l.k*r/(10+s)}light(e,t,n,r,i){let a=u(-44,-78,n),o=this.wish.slice(0,this.wishes).sort((e,t)=>t.rank-e.rank),s=hx.uLamp.value,c=hx.uLampColor.value;this.wishes=0,this.lampPower=io(this.lampPower,e.dead>0?0:1,3,.016);let l=Math.cos(e.lookPitch),d=Math.sin(e.lookYaw)*l,f=Math.sin(e.lookPitch),p=Math.cos(e.lookYaw)*l,m=a*this.lampPower*e.stats.lamp;if(s[0].set(t-d*i*.1,n+i*.42-f*i*.1,r-p*i*.1,26+9*e.stats.lamp),c[0].set(1,.98,.92).multiplyScalar(4.6*m*(1-this.ink*.55)),hx.uBeam.value.set(d,f,p,.74),this.aside>.01){let e=this.camera.position,i=this.v.set(t,n,r).sub(e),a=i.length();s[0].set(e.x,e.y+a*.35,e.z,a*5+12),c[0].multiplyScalar(1+this.aside*3.5),i.y-=a*.35,i.normalize(),hx.uBeam.value.set(i.x,i.y,i.z,.74)}let h=Math.min(5,o.length);for(let e=0;e<h;e++){let t=o[e];s[e+1].set(t.x,t.y,t.z,t.r),c[e+1].set(...t.c).multiplyScalar(t.k)}if(o.length>=6){let e=o[4],t=o[5];c[5].multiplyScalar(v((e.rank/Math.max(1e-4,t.rank)-1)*5,0,1))}hx.uLamps.value=a>.01||h>0?h+1:0}setPlayer(e){for(let e of[this.me,this.mates])e&&(this.scene.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh.material.dispose(),e.mesh.dispose());this.myPlan=e,this.me=t7(e,1,1.15*this.q.detail,`me`,this.q.shadow>0,this.q.samples>0),this.mates=t7(e,6,.5*this.q.detail,`mates`,this.q.shadow>0,this.q.samples>0),this.scene.add(this.me.mesh,this.mates.mesh)}async warmUp(){await this.gl.compileAsync(this.scene,this.camera)}get introDone(){return this.intro>=oS}startIntro(e,t=0,n=90){this.startSize=v(n/(window.innerHeight*.36),.12,1),this.intro=0,this.fade=1,this.roll=t;let r=new up(new hm(1,24,18),new ih({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{...hx},vertexShader:`varying vec3 vN; varying vec3 vV; varying vec3 vC; varying vec3 vP; varying float vS; uniform float uTime; void main() { vP = position; vec3 p = position * (1.0 + 0.05 * sin(position.x * 5.0 + uTime * 2.0 + float(gl_InstanceID)) + 0.04 * sin(position.y * 6.0 - uTime * 1.6)); vec4 m = viewMatrix * modelMatrix * instanceMatrix * vec4(p, 1.0); vN = normalize(mat3(viewMatrix) * mat3(instanceMatrix) * normal); vV = -m.xyz; vC = instanceColor; vS = float(gl_InstanceID); gl_Position = projectionMatrix * m; }`,fragmentShader:`varying vec3 vN; varying vec3 vV; varying vec3 vC; varying vec3 vP; varying float vS; uniform sampler2D uNoise; uniform float uTime; uniform vec3 uSun;
        void main() {
          vec3 n = normalize(vN), v = normalize(vV); float f = pow(1.0 - max(dot(n, v), 0.0), 2.2); float g = texture2D(uNoise, vP.xz * 0.35 + vS * 0.17 + uTime * 0.012).g;
          float core = smoothstep(0.62, 0.4, length(cross(v, n)) + (g - 0.5) * 0.25); vec3 c = vC * (0.16 + 0.85 * f) + vC * vec3(1.0, 0.75, 0.6) * core * 0.75 + vC * g * 0.16;
          c += pow(max(dot(reflect(-v, n), normalize(mat3(viewMatrix) * uSun)), 0.0), 50.0) * 1.8; gl_FragColor = vec4(c, clamp(0.34 + f * 0.6 + core * 0.45, 0.0, 0.96)); }`}),Math.max(1,e.length)),i=1;for(let t of e)i=Math.max(i,Math.abs(t.x),Math.abs(t.y));let a={};this.seeds=e.map((t,n)=>{let o=a[t.type]=(a[t.type]??-1)+1,s=o%2?1:-1,c=o>>1,l={core:()=>new U(0,0,.12),eater:()=>new U(s*.04,-.02-c*.012,.45-c*.05),sensor:()=>new U(s*.06,.05+c*.02,.35-c*.04),armor:()=>new U(s*.07,.05-c%2*.08,.24-c*.1),flagella:()=>new U(0,s*.03,-.36-c*.09)}[t.type]();return r.setColorAt(n,new K(cS[t.type])),{from:new U(t.y/i*.6,0,t.x/i*.6),to:l,delay:n*7%e.length/Math.max(1,e.length),size:.115}}),r.frustumCulled=!1,r.renderOrder=9,this.cells=r,this.scene.add(r)}skipIntro(){this.intro<7.2&&(this.intro=Math.max(this.intro,6.6000000000000005))}stepIntro(e){this.intro=Math.min(oS,this.intro+e);let t=this.cells;if(!t)return 1;let n=this.intro,r=u(2.5,5.2,n),i=H(this.startSize,1,u(.3,2.3,n));return this.seeds.forEach((e,r)=>{let a=u(1+e.delay*.9,3.5+e.delay*.9,n),o=Math.sin(n*2+r)*.012*(1-a);this.v.lerpVectors(e.from,e.to,a),this.v.y+=Math.sin(a*Math.PI)*.1*(r%5/5-.35)+o;let s=e.size*(1-.35*a)*(1-u(3.4+e.delay*.6,4.9+e.delay*.6,n));this.m4.compose(this.v.multiplyScalar(i),this.quat.identity(),this.s.setScalar(Math.max(1e-4,s*i))),t.setMatrixAt(r,this.m4)}),t.instanceMatrix.needsUpdate=!0,this.me.mesh.getMatrixAt(0,t.matrix),t.matrixAutoUpdate=!1,t.matrixWorldNeedsUpdate=!0,n>5.8&&(this.scene.remove(t),t.geometry.dispose(),t.material.dispose(),t.dispose(),this.cells=null),r}applySettings(e){this.settings=e;let t=l9[e.quality],n=l9[this.quality];this.q={...n,scale:t.scale,shafts:t.shafts,bloom:t.bloom,dof:t.dof},this.resize()}resize(){let e=window.innerWidth,t=window.innerHeight,n=Math.min(1.5,window.devicePixelRatio||1)*this.q.scale*(this.settings.adaptive?this.adaptive.scale:1);this.gl.setSize(Math.round(e*n),Math.round(t*n),!1),this.canvas.style.width=`${e}px`,this.canvas.style.height=`${t}px`,this.post.setQuality(this.q),this.post.resize(e*n,t*n),this.height.value=t*n*.5,this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}get resolutionScale(){return this.q.scale*this.adaptive.scale}handleEvent(e){let t=(e,t)=>e+Math.random()*(t-e),n=this.puffs,r=this.settings.reducedMotion,i=(r,i,o,s,c,l,u,d=0,f=0)=>{for(let p=0;p<r;p++){let r=t(-1,1),p=t(0,a),m=Math.sqrt(1-r*r),h=i*t(.3,1);n.add(e.x+m*Math.cos(p)*o,e.y+r*o,e.z+m*Math.sin(p)*o,m*Math.cos(p)*h,r*h,m*Math.sin(p)*h,o*t(.6,1.3),s*t(.6,1.2),c,l,u,d,f)}},o=(e,t,n=.07)=>i(e,t,n,2.4,1,[.6,.92,.95],.8,4.2,.4);switch(e.type){case g.eat:s[e.a].kind===`resource`?i(3,1.2,.07,.45,2,[1,.75,.4],.35):(i(4,1.5,.35,1.3,0,[.45,.06,.07],.35,0,1.6),o(6,2.5));break;case g.bite:{let t=e.b?1.6:1,n=e.a===rS||e.a===nS?[.1,.17,.46]:[.36,.014,.018];i(Math.round(9*t),2.4*t,.42,2,0,n,.55,0,2.2),i(Math.round(12*t),5.5*t,.09,.9,0,n.map(e=>e*1.5),.95,-2.5),i(Math.round(7*t),7*t,.07,.28,2,[1,.8,.55],.9),o(Math.round(9*t),3.4),this.gnash=1,r||(this.punch=Math.max(this.punch,.65*t),this.shake=Math.max(this.shake,.42*t));break}case g.blocked:i(8,5,.08,.32,2,[.6,.85,1],.8),o(12,4),this.gnash=.5,r||(this.shake=Math.max(this.shake,.3));break;case g.kill:i(16,3.2,.6,2.6,0,[.5,.05,.06],.45,0,2.2),o(26,4.5,.09);break;case g.hurt:this.hurt=1,r||(this.shake=.75),o(14,4);break;case g.death:o(50,5,.1);break;case g.respawn:this.fade=0;break;case g.toxin:for(let r=0;r<46;r++){let r=t(0,a),i=t(-1,1),o=Math.sqrt(1-i*i),s=t(1,5.5)*(e.b||1);n.add(e.x,e.y,e.z,Math.cos(r)*o*s,i*s*.8,Math.sin(r)*o*s,t(.9,1.9),t(3.2,5.2),0,[.34,.42,.05],.2,0,.9)}break;case g.lunge:this.kick=1,o(16,3);break;case g.sprint:o(8,2);break;case g.puff:o(12,2.5);break;case g.dart:o(e.a===nS?60:18,e.a===nS?9:3.5,e.a===nS?.2:.07);break;case g.sting:i(16,2.4,.3,.7,2,[.75,.45,1],.7),this.hurt=.7;break;case g.ink:{let r=e.b>0;for(let i=0;i<(r?90:26);i++){let i=t(0,a),o=t(-1,1),s=Math.sqrt(1-o*o),c=t(1,r?16:4.5);n.add(e.x,e.y,e.z,Math.cos(i)*s*c,o*c*.7,Math.sin(i)*s*c,r?t(2.4,5.5):t(.6,1.4),r?t(5,9):t(2.4,4),0,[.012,.008,.02],r?.75:.6,0,1.3)}break}case g.cut:i(30,5,.7,3,0,[.1,.16,.42],.55,0,2.4),i(26,7,.4,1,2,[.3,.85,1],.9),o(30,5,.1),r||(this.shake=1);break;case g.stun:i(30,6,1.6,1.4,2,[.5,.9,1],.8);break;case g.crash:i(60,9,1.6,4.2,0,[.13,.115,.1],.5,.2,2.6),o(50,9,.16),r||(this.shake=1.5);break;case g.grab:this.hurt=.6,r||(this.shake=1),o(24,4);break;case g.struggle:o(10,3),r||(this.shake=Math.max(this.shake,.55));break;case g.free:o(40,6,.1),this.kick=1;break;case g.bossWake:i(40,12,3,5,0,[.11,.1,.09],.4,0,2),r||(this.shake=1.6);break;case g.bossDown:i(80,10,3,6,0,[.09,.14,.36],.5,0,2.4),i(90,14,3,2.6,2,[.35,.85,1],1),o(90,9,.16),r||(this.shake=1.8)}}place(e,t,n,r,i,a,o,s,c){this.quat.setFromEuler(this.euler.set(-o,a,s)),this.m4.compose(this.v.set(n,r,i),this.quat,this.s.setScalar(c)),e.mesh.setMatrixAt(t,this.m4)}render(e,t){let{alpha:n,dt:r}=t,i=e.s,o=this.settings;o.adaptive&&!t.photo&&this.adaptive.update(t.frameMs,t.frameMs/1e3)&&this.resize(),this.time+=r,t.side&&(this.time+=t.frameMs/1e3,this.idle+=t.frameMs*.0042),hx.uTime.value=this.time,this.aside=io(this.aside,t.side??0,6,t.frameMs/1e3);let s=(e,t,r)=>e[r]+(t[r]-e[r])*n,c=(e,t,r)=>e[r]+l(e[r],t[r])*n;if(e.impact.n!==this.bites){this.bites=e.impact.n;let{i:t}=e.impact,n=e.mouth,r=i.species[t];if(i.alive[t]&&r!==nS&&r!==rS){let e=Math.cos(i.pitch[t]),a=n[0]-i.x[t],o=n[1]-i.y[t],s=n[2]-i.z[t],c=(a*Math.sin(i.yaw[t])*e+o*Math.sin(i.pitch[t])+s*Math.cos(i.yaw[t])*e)/i.length[t];this.wounds.set(t,{at:Math.round(v((r===p9?.06:.5)-c,.06,.8)*31),side:a*Math.cos(i.yaw[t])-s*Math.sin(i.yaw[t])>=0?1:-1,sp:r})}}for(let e of this.fish)e&&(e.mesh.count=0);this.krill.count=this.morsels.count=this.glowkrill.count=0;let d=0,f=0;this.frustum.setFromProjectionMatrix(this.m4.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse));let p=this.camera.position.x,m=this.camera.position.y,h=this.camera.position.z,g=u(-34,-70,m);for(let e=1;e<900;e++){if(!i.alive[e])continue;let t=i.species[e],n=s(i.ox,i.x,e),o=s(i.oy,i.y,e),l=s(i.oz,i.z,e);if(t===nS||t===rS)continue;let u=Math.hypot(n-p,o-m,l-h);if(u>(t===eS?165:i.length[e]<.6?70:112))continue;if(t===h9){let t=i.length[e],r=v(i.vz[e]*.16,-.5,.5),s=v(-i.vx[e]*.16,-.5,.5);this.quat.setFromEuler(this.euler.set(r,e*2.4%a,s)),this.m4.compose(this.v.set(n,o,l),this.quat,this.s.setScalar(t)),d<50&&this.jellies.set(d++,this.m4,i.phase[e],i.vx[e],i.vz[e],e*.618%1);let c=e*.618%1;this.shine(n,o-t*.1,l,9+t*2,c>.8?[.25,.9,1]:c>.5?[.45,.42,1]:[1,.36,.6],g*(.7+.5*i.swell[e]));continue}if(t===u9||t===d9||t===m9){let r=t===u9?this.krill:t===d9?this.morsels:this.glowkrill,a=r.count;if(a>=r.instanceMatrix.count)continue;let s=t===d9?Math.min(1,i.timer[e]):1+.25*Math.sin(i.phase[e]);this.quat.setFromEuler(this.euler.set(t===d9?e:Math.sin(i.phase[e]*.3),i.yaw[e]+e,e*.7)),this.m4.compose(this.v.set(n,o,l),this.quat,this.s.setScalar(i.length[e]*s)),r.setMatrixAt(a,this.m4),r.count=a+1;continue}let _=this.fish[t],y=_.mesh.count;if(y>=_.a.count)continue;let b=c(i.oyaw,i.yaw,e),x=c(i.opitch,i.pitch,e),S=i.length[e],C=Math.hypot(i.vx[e],i.vy[e],i.vz[e]),w=t===p9?S*.44:0,T=Math.cos(x);if(t===g9||t===_9){let r=t===g9?.78:.66,a=S*(t===g9?.42:.17),s=Math.cos(b),c=Math.sin(b),u=Math.sin(x),d=t===g9?1.5+2.4*i.swell[e]:.8;this.shine(n+c*T*S*r-c*u*a,o+u*S*r+T*a,l+s*T*S*r-s*u*a,t===g9?19:11,t===g9?[.34,1,.72]:[.3,.95,1],d*g)}else t===tS&&!(f++&7)&&this.shine(n,o,l,8,[.25,.7,1],.75*g);if(this.ball.center.set(n,o,l),this.ball.radius=S+9,!this.frustum.intersectsSphere(this.ball))continue;this.place(_,y,n-Math.sin(b)*T*w,o-Math.sin(x)*w,l-Math.cos(b)*T*w,b,x,t===eS?-Math.PI/2:-i.bend[e]*.3,S),_.a.setXYZW(y,i.phase[e],v(.55+C/Math.max(1.2,S*2.2),.4,2),t===eS?0:i.bend[e],i.gape[e]),i.maxHp[e]>20&&i.hp[e]<i.maxHp[e]*.7&&u<45&&Math.random()<r*(2+6*(1-i.hp[e]/i.maxHp[e]))&&this.puffs.add(n,o,l,i.vx[e]*.2,i.vy[e]*.2,i.vz[e]*.2,.2+S*.02,1.9,0,[.34,.014,.018],.36,0,2);let E=this.wounds.get(e),D=i.hp[e]/(i.maxHp[e]||1);E&&(E.sp!==t||D>.995)&&this.wounds.delete(e),_.b.setXYZW(y,t===f9?i.swell[e]:0,(E?E.side*E.at:12)+(E?.side??1)*(.01+.98*Math.min(1,i.hurt[e])),.01+e*.618%1*.97+(E?Math.ceil((1-D)*8):0),1),_.mesh.count=y+1}for(let e of this.fish)e&&e.mesh.count&&(e.mesh.instanceMatrix.needsUpdate=e.a.needsUpdate=e.b.needsUpdate=!0);if(this.krill.instanceMatrix.needsUpdate=this.morsels.instanceMatrix.needsUpdate=this.glowkrill.instanceMatrix.needsUpdate=!0,this.jellies.flush(d),this.boss.update(e,n),this.boss.group.visible){let{head:t,tip:n,tipGlow:r}=this.boss,i=e.kraken;this.shine(t.x,t.y,t.z,40,i.rage>.5?[1,.34,.14]:[.42,.7,1],(1.2+3*i.awake+5*i.rage)*g),r>.05&&this.shine(n.x,n.y,n.z,24,[1,.42,.1],r*5*g)}this.reef&&g>0&&this.reef.vents.forEach((e,t)=>{t%3==0&&this.shine(e.x,e.y+1.6,e.z,32,[1,.34,.09],g*(6+.9*Math.sin(this.time*3.1+t)+.3*Math.sin(this.time*7.7+t*2)))});let _=s(i.ox,i.x,0),y=s(i.oy,i.y,0),b=s(i.oz,i.z,0),x=c(i.oyaw,i.yaw,0),S=c(i.opitch,i.pitch,0),C=i.length[0],w=Math.hypot(i.vx[0],i.vy[0],i.vz[0]),T=this.me,E=i.bend[0];this.gnash=Math.max(0,this.gnash-t.frameMs/1e3*2.6);let D=Math.sin(this.gnash*21)*this.gnash;this.place(T,0,_,y+Math.sin(this.time*.9)*.03,b,x+D*.17,S,-E*.42+D*.3,C),T.mesh.count=1;let O=this.stepIntro(r);T.a.setXYZW(0,i.phase[0]+this.idle,v(.5+w/9,.5,1.9)*(e.lunge>0?.6:1),E+D*.55,i.gape[0]),T.b.setXYZW(0,0,14.01+i.hurt[0]*.8,.5,Math.min(O,e.dead>0?v((e.dead-2)/1.2,0,1):1)),T.mesh.instanceMatrix.needsUpdate=T.a.needsUpdate=T.b.needsUpdate=!0;let k=this.mates;if(k.mesh.count=O<1?0:e.mates.length,e.mates.forEach((e,t)=>{this.place(k,t,H(e.ox,e.x,n),H(e.oy,e.y,n),H(e.oz,e.z,n),e.yaw,e.pitch,-e.bend*.3,C*.34),k.a.setXYZW(t,e.phase,v(.6+Math.hypot(e.vx,e.vy,e.vz)/6,.6,2),e.bend,.1),k.b.setXYZW(t,0,0,.35+t*.1,1)}),k.mesh.instanceMatrix.needsUpdate=k.a.needsUpdate=k.b.needsUpdate=!0,this.aimCamera(e,_,y,b,C,w,r,t.photo),this.light(e,_,y,b,C),this.ink=io(this.ink,u(0,1.6,e.ink),e.ink>0?2.6:1.1,Math.max(r,.001)),hx.uFog.value=H(1.12,.2,this.ink),this.bubble-=r*(.4+w*.12),this.bubble<=0&&r>0&&e.dead<=0){this.bubble=.5+Math.random();let e=Math.cos(S);this.puffs.add(_+Math.sin(x)*e*C*.42,y+Math.sin(S)*C*.42,b+Math.cos(x)*e*C*.42,0,.6,0,.035+Math.random()*.05,3,1,[.6,.92,.95],.7,3.6,.5)}this.puffs.update(r),hx.uPush.value.set(_,y,b,v(.3+w/12,.3,1.3)),hx.uMine.value=C;let A=this.sun,j=68/Math.max(1,this.q.shadow);this.dir.set(Math.sin(e.lookYaw),0,Math.cos(e.lookYaw)).multiplyScalar(sS*.55),this.at.set(_,y,b).add(this.dir);let M=j*8;this.at.set(Math.round(this.at.x/M)*M,Math.round(this.at.y/M)*M,Math.round(this.at.z/M)*M),A.target.position.copy(this.at),A.position.copy(this.at).addScaledVector(mx,55),this.dome.position.copy(this.camera.position),this.surface.position.set(this.camera.position.x,0,this.camera.position.z),this.surface.visible=this.camera.position.y>-96;let N=this.camera.position.y<iS;this.gl.shadowMap.autoUpdate=!N,this.smoke&&(this.smoke.visible=this.camera.position.y<-60);for(let e of this.plants)e.update(this.camera.position);for(let e of this.rocks){let t=e.geometry.boundingSphere;e.visible=t.center.distanceTo(this.camera.position)-t.radius<118}this.hurt=Math.max(0,this.hurt-r*1.7),this.fade=io(this.fade,e.dead>0&&e.dead<1?0:1,e.dead>0?6:2.6,Math.max(r,.001)),hx.uInvView.value.copy(this.camera.matrixWorld),this.gl.info.reset(),N||this.caustics.update(this.gl,this.screen),this.gl.setRenderTarget(this.post.scene),this.gl.clear(),this.gl.render(this.scene,this.camera),this.drawCalls=this.gl.info.render.calls,this.triangles=this.gl.info.render.triangles,this.blur=io(this.blur,t.photo?1:this.intro<7.2?.8:.34,3,.016),this.post.render(this.gl,this.camera,A,{hurt:this.hurt*.75,fade:this.fade,brightness:o.brightness,colorblind:o.colorblind,bloom:o.bloom,focus:this.camera.position.distanceTo(this.v.set(_,y,b)),blur:this.blur,tunnel:o.reducedMotion?0:this.kick,day:Math.exp(Math.min(0,this.camera.position.y+50)*.05)})}aimCamera(e,t,n,r,i,a,o,s){let c=this.camera,l=this.settings.reducedMotion,d=s?this.orbit:null,f=this.intro<7.2?u(1.9,oS,this.intro):1,p=d?d.yaw:e.lookYaw,m=d?d.pitch:H(-1.56,e.lookPitch-.15,f),h=Math.cos(m);this.dir.set(Math.sin(p)*h,Math.sin(m),Math.cos(p)*h);let g=d?d.dist:H(5.4*i**.55*1.05,(1.7+1.62*i**.8)*this.zoom,f);this.at.set(t,n+i*.4*f*(d?.3:1),r);let _=e.reef.reach(this.at.x,this.at.y,this.at.z,-this.dir.x,-this.dir.y,-this.dir.z,g+.4,.35)-.35,y=v(_,.7,g);if(this.dist=this.intro<.05?y:io(this.dist,y,y<this.dist?18:2.4,Math.max(o,.004)),c.position.copy(this.at).addScaledVector(this.dir,-this.dist),c.position.y=Math.min(c.position.y,-.35),this.shake=Math.max(0,this.shake-o*2.8),this.shake>0&&!l){let e=this.shake*this.shake*.09;c.position.x+=Math.sin(this.time*71)*e,c.position.y+=Math.cos(this.time*83)*e}c.up.set(0,1,0),m<-1.3&&c.up.set(Math.sin(p),.05,Math.cos(p)).normalize(),c.lookAt(this.v.copy(c.position).add(this.dir)),e.kraken.holding>=0&&!l&&c.rotateZ(Math.sin(this.time*5)*.05),this.aside>.01?c.setViewOffset(window.innerWidth,window.innerHeight,window.innerWidth*this.aside,0,window.innerWidth,window.innerHeight):c.view?.enabled&&c.clearViewOffset(),f<1&&this.roll&&c.rotateZ(this.roll*(1-u(1.2,4.2,this.intro))),!l&&!s&&c.rotateZ(e.s.bend[0]*.02*f),this.kick=io(this.kick,0,3.4,o),this.punch=io(this.punch,0,7,Math.max(o,.004));let b=58+(l?0:v((a-9)*.4,0,4.5)+this.kick*5-this.punch*7);Math.abs(c.fov-b)>.02&&(c.fov=b,c.updateProjectionMatrix()),c.updateMatrixWorld()}aimThrough(e,t,n,r,i,a){let o=this.camera.position,s=this.dist+13;this.v.set(e/window.innerWidth*2-1,1-t/window.innerHeight*2,.5).unproject(this.camera).sub(o).normalize().multiplyScalar(s).add(o);let c=this.v.x-n,l=this.v.y-r,u=this.v.z-i;a[0]=Math.atan2(c,u),a[1]=Math.atan2(l,Math.hypot(c,u))}toScreen(e,t,n,r){this.v.set(e,t,n).project(this.camera),r.x=(this.v.x*.5+.5)*window.innerWidth,r.y=(.5-this.v.y*.5)*window.innerHeight,r.z=this.v.z<1?1:-1}pan(e,t,n){let r=this.camera.matrixWorld.elements,i=this.camera.position,a=e-i.x,o=t-i.y,s=n-i.z,c=Math.hypot(a,o,s)||1;return v((a*r[0]+o*r[1]+s*r[2])/c*1.1,-1,1)}capture(){return new Promise(e=>this.canvas.toBlob(e,`image/png`))}get plan(){return this.myPlan}dispose(){for(let e of this.plants)e.dispose();this.boss.dispose(),this.scene.traverse(e=>{e.geometry?.dispose();for(let t of[e.material].flat())t?.dispose?.()}),this.caustics.target.dispose(),this.post.dispose(),hx.uNoise.value?.dispose(),hx.uRelief.value?.dispose(),this.scene.environment?.dispose(),this.sun.dispose(),this.gl.dispose(),this.canvas.remove()}};function dS(e,t,n){return new Promise((r,i)=>{let a=new Worker(new URL(new URL(`reefWorker-DosrRmov.js`,import.meta.url).href,``+import.meta.url),{type:`module`});a.onmessage=e=>{r(e.data),a.terminate()},a.onerror=e=>{i(Error(e.message||`reefWorker`)),a.terminate()},a.postMessage({seed:e,cell:t,region:n})})}var fS=class e{sim;renderer;constructor(e,t){this.sim=e,this.renderer=t}static async open(t){let n=new uS(t.host,t.settings);try{let r=new px({seed:t.seed,evolution:t.evolution,difficulty:t.difficulty,cells:t.cells,reef:new k(t.seed),...t.player?{player:t.player}:{}}),i=new e(r,n);return i.grow(),n.setReef(...await Promise.all([dS(t.seed,n.cell,`reef`),dS(t.seed,n.cell,`deep`)]),r.reef),n.resize(),await n.warmUp(),i}catch(e){throw n.dispose(),e}}grow(){let{evolution:e,cells:t}=this.sim;this.sim.refresh(),this.renderer.setPlayer(_({look:e.phenotype,cells:t,genes:e.genes,mutations:e.state.mutations,parts:e.state.sea.parts}))}dispose(){this.renderer.dispose()}};export{fS as Sea};