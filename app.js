(()=>{var _i=Math.PI/180,an=(i,t,e)=>Math.max(t,Math.min(e,i));function os(i,t){return{x:i.w*t.x+i.x*t.w+i.y*t.z-i.z*t.y,y:i.w*t.y-i.x*t.z+i.y*t.w+i.z*t.x,z:i.w*t.z+i.x*t.y-i.y*t.x+i.z*t.w,w:i.w*t.w-i.x*t.x-i.y*t.y-i.z*t.z}}function df(i){let t=Math.hypot(i.x,i.y,i.z,i.w);return t<1e-9?{x:0,y:0,z:0,w:1}:{x:i.x/t,y:i.y/t,z:i.z/t,w:i.w/t}}function mn(i){let t=i[0]*_i/2,e=i[1]*_i/2,n=i[2]*_i/2,s={x:Math.sin(t),y:0,z:0,w:Math.cos(t)},r={x:0,y:Math.sin(e),z:0,w:Math.cos(e)},a={x:0,y:0,z:Math.sin(n),w:Math.cos(n)};return os(os(a,r),s)}function pf(i,t,e){let n=t.x,s=t.y,r=t.z,a=t.w,o=i.x*n+i.y*s+i.z*r+i.w*a;if(o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o),o>.9995)return df({x:i.x+(n-i.x)*e,y:i.y+(s-i.y)*e,z:i.z+(r-i.z)*e,w:i.w+(a-i.w)*e});let l=Math.acos(Math.min(1,o)),c=Math.sin(l),h=Math.sin((1-e)*l)/c,f=Math.sin(e*l)/c;return{x:i.x*h+n*f,y:i.y*h+s*f,z:i.z*h+r*f,w:i.w*h+a*f}}function mc(i){let t=i.x*i.x,e=i.y*i.y,n=i.z*i.z,s=1-2*(e+n),r=2*(i.x*i.y-i.z*i.w),a=2*(i.x*i.y+i.z*i.w),o=1-2*(t+n),l=2*(i.x*i.z-i.y*i.w),c=2*(i.y*i.z+i.x*i.w),h=1-2*(t+e),f=Math.asin(an(-l,-1,1)),u=0,g=0;return Math.abs(l)<.99995?(u=Math.atan2(c,h),g=Math.atan2(a,s)):g=Math.atan2(-r,o),[u/_i,f/_i,g/_i]}function Ir(i,t,e){let n=mn(t);if(!i||i.length===0)return{q:n,euler:t,pos:[0,0,0]};let s=i[0],r=i[i.length-1];if(i.length===1||e<=s.frame)return{q:mn(s.euler),euler:s.euler,pos:s.position};if(e>=r.frame)return{q:mn(r.euler),euler:r.euler,pos:r.position};let a=0,o=i.length-1;for(;a+1<o;){let d=a+o>>1;i[d].frame<=e?a=d:o=d}let l=i[a],c=i[o];if(Math.abs(e-l.frame)<.001)return{q:mn(l.euler),euler:l.euler,pos:l.position};if(Math.abs(e-c.frame)<.001)return{q:mn(c.euler),euler:c.euler,pos:c.position};let h=Math.max(1,c.frame-l.frame),f=(e-l.frame)/h,u=f*f*(3-2*f),g=pf(mn(l.euler),mn(c.euler),u);return{q:g,euler:mc(g),pos:[l.position[0]+(c.position[0]-l.position[0])*u,l.position[1]+(c.position[1]-l.position[1])*u,l.position[2]+(c.position[2]-l.position[2])*u]}}function gc(i,t){if(!i||i.length===0)return 0;let e=i[0],n=i[i.length-1];if(i.length===1||t<=e.frame)return an(e.value,0,1);if(t>=n.frame)return an(n.value,0,1);let s=0,r=i.length-1;for(;s+1<r;){let h=s+r>>1;i[h].frame<=t?s=h:r=h}let a=i[s],o=i[r],l=Math.max(1,o.frame-a.frame),c=(t-a.frame)/l;return an(a.value+(o.value-a.value)*c,0,1)}function hu(i,t){if(!i||i.length===0)return null;if(i.length===1||t<=i[0].frame)return{...i[0].pose};let e=i[i.length-1];if(t>=e.frame)return{...e.pose};let n=0,s=i.length-1;for(;n+1<s;){let f=n+s>>1;i[f].frame<=t?n=f:s=f}let r=i[n].pose,a=i[s].pose,o=Math.max(1,i[s].frame-i[n].frame),l=(t-i[n].frame)/o,c=l*l*(3-2*l),h=(f,u)=>f+(u-f)*c;return{yaw:h(r.yaw,a.yaw),pitch:h(r.pitch,a.pitch),distance:h(r.distance,a.distance),targetY:h(r.targetY,a.targetY),fov:h(r.fov,a.fov)}}var Ge=["\u30BB\u30F3\u30BF\u30FC","\u4E0A\u534A\u8EAB","\u4E0A\u534A\u8EAB2","\u9996","\u982D","\u5DE6\u8155","\u53F3\u8155","\u5DE6\u3072\u3058","\u53F3\u3072\u3058","\u5DE6\u624B\u9996","\u53F3\u624B\u9996","\u5DE6\u8DB3","\u53F3\u8DB3","\u5DE6\u3072\u3056","\u53F3\u3072\u3056","\u5DE6\u8DB3\u9996","\u53F3\u8DB3\u9996","\u5DE6\u9AEA","\u53F3\u9AEA","\u3057\u3063\u307D1","\u3057\u3063\u307D2","\u3057\u3063\u307D3"],Ka={\u30BB\u30F3\u30BF\u30FC:"\u5168\u8EAB",\u4E0A\u534A\u8EAB:"\u8170",\u4E0A\u534A\u8EAB2:"\u80F8",\u9996:"\u9888",\u982D:"\u5934",\u5DE6\u8155:"\u5DE6\u4E0A\u81C2",\u53F3\u8155:"\u53F3\u4E0A\u81C2",\u5DE6\u3072\u3058:"\u5DE6\u524D\u81C2",\u53F3\u3072\u3058:"\u53F3\u524D\u81C2",\u5DE6\u624B\u9996:"\u5DE6\u624B",\u53F3\u624B\u9996:"\u53F3\u624B",\u5DE6\u8DB3:"\u5DE6\u5927\u817F",\u53F3\u8DB3:"\u53F3\u5927\u817F",\u5DE6\u3072\u3056:"\u5DE6\u5C0F\u817F",\u53F3\u3072\u3056:"\u53F3\u5C0F\u817F",\u5DE6\u8DB3\u9996:"\u5DE6\u811A",\u53F3\u8DB3\u9996:"\u53F3\u811A",\u5DE6\u9AEA:"\u5DE6\u53CC\u9A6C\u5C3E",\u53F3\u9AEA:"\u53F3\u53CC\u9A6C\u5C3E",\u3057\u3063\u307D1:"\u9CB8\u5C3E\xB7\u6839",\u3057\u3063\u307D2:"\u9CB8\u5C3E\xB7\u4E2D",\u3057\u3063\u307D3:"\u9CB8\u5C3E\xB7\u68A2"},zs={};Ge.forEach(i=>{zs[i]=[0,0,0]});zs.\u5DE6\u8155=[0,0,14];zs.\u53F3\u8155=[0,0,-14];var on=["\u307E\u3070\u305F\u304D","\u7B11\u3044","\u3042","\u6012\u308A","\u3073\u3063\u304F\u308A","\u7167\u308C"],Pr={\u307E\u3070\u305F\u304D:"\u7728\u773C",\u7B11\u3044:"\u5FAE\u7B11",\u3042:"\u5F20\u53E3",\u6012\u308A:"\u751F\u6C14",\u3073\u3063\u304F\u308A:"\u60CA\u8BB6",\u7167\u308C:"\u5BB3\u7F9E"},zn=30,yi={neon:{title:"\u9713\u8679\u591C",top:"#1D1847",bottom:"#7461E8",floor:2827360,pedestal:15789055,accent:9434367,gridColor:16777215,gridAlpha:.16,bright:!1,text:"#fff"},starry:{title:"\u661F\u591C",top:"#060A20",bottom:"#2A3272",floor:1054262,pedestal:15264511,accent:16769946,gridColor:16777215,gridAlpha:.1,bright:!1,text:"#fff"},ocean:{title:"\u6DF1\u6D77",top:"#031827",bottom:"#14708F",floor:666429,pedestal:13238260,accent:8191974,gridColor:16777215,gridAlpha:.12,bright:!1,text:"#fff"},sakura:{title:"\u6A31\u96FE",top:"#FFDDE9",bottom:"#FFF8F2",floor:15252688,pedestal:16777215,accent:16744366,gridColor:12155542,gridAlpha:.2,bright:!0,text:"#1F1B33"},mono:{title:"\u7D20\u767D",top:"#E6E3F0",bottom:"#FCFBFF",floor:14144485,pedestal:16777215,accent:8154354,gridColor:9209e3,gridAlpha:.22,bright:!0,text:"#1F1B33"}},ls={lumi:{title:"\u7EEE\u68A6",key:16773602,fill:13219583,rim:8842239,ambient:12825855},moon:{title:"\u6708\u767D",key:16777215,fill:12309503,rim:14149375,ambient:13096693},neon:{title:"\u8D5B\u535A",key:16736183,fill:5995775,rim:4584447,ambient:9076223},sunset:{title:"\u843D\u65E5",key:16757611,fill:16743326,rim:16767370,ambient:16758689},studio:{title:"\u5F71\u68DA",key:16777215,fill:15921407,rim:16777215,ambient:15131378}},ks={front:{title:"\u6B63\u9762",icon:"cam",yaw:8,pitch:4,distance:3.55,targetY:1,fov:36},bust:{title:"\u534A\u8EAB",icon:"person",yaw:14,pitch:2,distance:1.72,targetY:1.34,fov:32},side:{title:"\u4FA7\u9762",icon:"side",yaw:68,pitch:4,distance:3.6,targetY:1,fov:36},low:{title:"\u4EF0\u89C6",icon:"up",yaw:-16,pitch:-12,distance:3.3,targetY:1.02,fov:38},high:{title:"\u4FEF\u89C6",icon:"down",yaw:18,pitch:28,distance:3.8,targetY:.86,fov:34}};var $u=0,Qc=1,Yu=2;var _s=1,Zu=2,gr=3,ui=0,ln=1,En=2,Ri=0,xr=1,ha=2,jc=3,th=4,Ku=5;var ys=100,Ju=101,Qu=102,ju=103,t3=104,e3=200,n3=201,i3=202,s3=203,eh=204,nh=205,r3=206,a3=207,o3=208,l3=209,c3=210,h3=211,u3=212,f3=213,d3=214,Ro=0,Io=1,Po=2,nr=3,Lo=4,Fo=5,Do=6,No=7,ol=0,p3=1,m3=2,fi=0,ua=1,fa=2,da=3,Ms=4,pa=5,ma=6,ga=7,Wc="attached",g3="detached",ih=300,Ii=301,Zi=302,xa=303,va=304,Uo=1e3,Hn=1001,Oo=1002,we=1003,ll=1004;var sh=1005;var bn=1006,x3=1007;var Ss=1008;var An=1009,rh=1010,ah=1011,vr=1012,cl=1013,ei=1014,Ln=1015,cn=1016,hl=1017,ul=1018,bs=1020,oh=35902,lh=35899,ch=1021,hh=1022,Gn=1023,li=1026,di=1027,ws=1028,fl=1029,Ki=1030,dl=1031;var pl=1033,_a=33776,ya=33777,Ma=33778,Sa=33779,ml=35840,gl=35841,xl=35842,vl=35843,_l=36196,yl=37492,Ml=37496,Sl=37488,bl=37489,ba=37490,wl=37491,El=37808,Tl=37809,Al=37810,Cl=37811,Rl=37812,Il=37813,Pl=37814,Ll=37815,Fl=37816,Dl=37817,Nl=37818,Ul=37819,Ol=37820,Bl=37821,zl=36492,kl=36494,Hl=36495,Vl=36283,Gl=36284,wa=36285,Wl=36286;var zr=2300,Bo=2301,To=2302,Xc=2303,qc=2400,$c=2401,Yc=2402;var v3=3200;var Ea=0,_3=1,Pi="",Ye="srgb",kr="srgb-linear",Hr="linear",xe="srgb";var Ao=7680;var y3=519,M3=512,S3=513,b3=514,uh=515,w3=516,E3=517,fh=518,dh=519,T3=35044;var ph="300 es",Vn=2e3,ir=2001;function mf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var gf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gf.Float16Array=Float16Array);function xf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function A3(){let i=sr("canvas");return i.style.display="block",i}var uu={},rr=null;function mh(...i){let t="THREE."+i.shift();rr?rr("log",t,...i):console.log(t,...i)}function C3(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=C3(i);let t="THREE."+i.shift();if(rr)rr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=C3(i);let t="THREE."+i.shift();if(rr)rr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function oi(...i){let t=i.join(" ");t in uu||(uu[t]=!0,Wt(...i))}function R3(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var I3={[Ro]:Ro,[Po]:Do,[Lo]:Lo,[nr]:Fo,[Io]:Io,[Do]:Po,[No]:No,[Fo]:nr},ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xc=Math.PI/180,zo=180/Math.PI;function _r(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function vf(i,t){return(i%t+t)%t}function vc(i,t,e){return(1-e)*i+e*t}function Xl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function gh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _f(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],g=r[a+1],d=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==g||h!==d){let p=l*u+c*g+h*d+f*_;p<0&&(u=-u,g=-g,d=-d,_=-_,p=-p);let x=1-o;if(p<.9995){let y=Math.acos(p),v=Math.sin(y);x=Math.sin(x*y)/v,o=Math.sin(o*y)/v,l=l*x+u*o,c=c*x+g*o,h=h*x+d*o,f=f*x+_*o}else{l=l*x+u*o,c=c*x+g*o,h=h*x+d*o,f=f*x+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],g=r[a+2],d=r[a+3];return t[e]=o*d+h*f+l*g-c*u,t[e+1]=l*d+h*u+c*f-o*g,t[e+2]=c*d+h*g+o*u-l*f,t[e+3]=h*d-o*f-l*u-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),g=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*g*d,this._y=c*g*f-u*h*d,this._z=c*h*d+u*g*f,this._w=c*h*f-u*g*d;break;case"YXZ":this._x=u*h*f+c*g*d,this._y=c*g*f-u*h*d,this._z=c*h*d-u*g*f,this._w=c*h*f+u*g*d;break;case"ZXY":this._x=u*h*f-c*g*d,this._y=c*g*f+u*h*d,this._z=c*h*d+u*g*f,this._w=c*h*f-u*g*d;break;case"ZYX":this._x=u*h*f-c*g*d,this._y=c*g*f+u*h*d,this._z=c*h*d-u*g*f,this._w=c*h*f+u*g*d;break;case"YZX":this._x=u*h*f+c*g*d,this._y=c*g*f+u*h*d,this._z=c*h*d-u*g*f,this._w=c*h*f-u*g*d;break;case"XZY":this._x=u*h*f-c*g*d,this._y=c*g*f-u*h*d,this._z=c*h*d+u*g*f,this._w=c*h*f+u*g*d;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>f){let g=2*Math.sqrt(1+n-o-f);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>f){let g=2*Math.sqrt(1+o-n-f);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+f-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _c.copy(this).projectOnVector(t),this.sub(_c)}reflect(t){return this.sub(_c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_c=new G,fu=new en,Jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],g=n[5],d=n[8],_=s[0],p=s[3],x=s[6],y=s[1],v=s[4],M=s[7],E=s[2],S=s[5],m=s[8];return r[0]=a*_+o*y+l*E,r[3]=a*p+o*v+l*S,r[6]=a*x+o*M+l*m,r[1]=c*_+h*y+f*E,r[4]=c*p+h*v+f*S,r[7]=c*x+h*M+f*m,r[2]=u*_+g*y+d*E,r[5]=u*p+g*v+d*S,r[8]=u*x+g*M+d*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,g=c*r-a*l,d=e*f+n*u+s*g;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=g*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yc.makeScale(t,e)),this}rotate(t){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yc.makeRotation(-t)),this}translate(t,e){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yc=new Jt,du=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mf(){let i={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?Hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kr]:{primaries:t,whitePoint:n,transfer:Hr,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}var re=Mf();function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hs,ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hs===void 0&&(Hs=sr("canvas")),Hs.width=t.width,Hs.height=t.height;let s=Hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ti(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ti(e[n]/255)*255):e[n]=Ti(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sf=0,ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=_r(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Mc(s[a].image)):r.push(Mc(s[a]))}else r=Mc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var bf=0,Sc=new G,vn=class i extends ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=bn,a=Ss,o=Gn,l=An,c=i.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=_r(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sc).x}get height(){return this.source.getSize(Sc).y}get depth(){return this.source.getSize(Sc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Uo:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case Oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Uo:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case Oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=ih;vn.DEFAULT_ANISOTROPY=1;var de=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],g=l[5],d=l[9],_=l[2],p=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(d-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(d+p)<.1&&Math.abs(c+g+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(g+1)/2,E=(x+1)/2,S=(h+u)/4,m=(f+_)/4,b=(d+p)/4;return v>M&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=m/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=m/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-d)*(p-d)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-d)/y,this.y=(f-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+g+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ho=class extends ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends Ho{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vr=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var me=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,u,g,d,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,g,d,_,p)}set(t,e,n,s,r,a,o,l,c,h,f,u,g,d,_,p){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=g,x[7]=d,x[11]=_,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),a=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,g=a*f,d=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=g+d*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=d+g*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,g=l*f,d=c*h,_=c*f;e[0]=u+_*o,e[4]=d*o-g,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=g*o-d,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,g=l*f,d=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=d+g*o,e[1]=g+d*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,g=a*f,d=o*h,_=o*f;e[0]=l*h,e[4]=d*c-g,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=g*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,g=a*c,d=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=d*f+g,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*f+d,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,g=a*c,d=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=g*f-d,e[2]=d*f-g,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wf,t,Ef)}lookAt(t,e,n){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),ki.crossVectors(n,Rn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),ki.crossVectors(n,Rn)),ki.normalize(),Ja.crossVectors(Rn,ki),s[0]=ki.x,s[4]=Ja.x,s[8]=Rn.x,s[1]=ki.y,s[5]=Ja.y,s[9]=Rn.y,s[2]=ki.z,s[6]=Ja.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],g=n[13],d=n[2],_=n[6],p=n[10],x=n[14],y=n[3],v=n[7],M=n[11],E=n[15],S=s[0],m=s[4],b=s[8],R=s[12],C=s[1],P=s[5],L=s[9],F=s[13],D=s[2],U=s[6],V=s[10],B=s[14],W=s[3],k=s[7],$=s[11],nt=s[15];return r[0]=a*S+o*C+l*D+c*W,r[4]=a*m+o*P+l*U+c*k,r[8]=a*b+o*L+l*V+c*$,r[12]=a*R+o*F+l*B+c*nt,r[1]=h*S+f*C+u*D+g*W,r[5]=h*m+f*P+u*U+g*k,r[9]=h*b+f*L+u*V+g*$,r[13]=h*R+f*F+u*B+g*nt,r[2]=d*S+_*C+p*D+x*W,r[6]=d*m+_*P+p*U+x*k,r[10]=d*b+_*L+p*V+x*$,r[14]=d*R+_*F+p*B+x*nt,r[3]=y*S+v*C+M*D+E*W,r[7]=y*m+v*P+M*U+E*k,r[11]=y*b+v*L+M*V+E*$,r[15]=y*R+v*F+M*B+E*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],g=t[14],d=t[3],_=t[7],p=t[11],x=t[15],y=l*g-c*u,v=o*g-c*f,M=o*u-l*f,E=a*g-c*h,S=a*u-l*h,m=a*f-o*h;return e*(_*y-p*v+x*M)-n*(d*y-p*E+x*S)+s*(d*v-_*E+x*m)-r*(d*M-_*S+p*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],g=t[11],d=t[12],_=t[13],p=t[14],x=t[15],y=e*o-n*a,v=e*l-s*a,M=e*c-r*a,E=n*l-s*o,S=n*c-r*o,m=s*c-r*l,b=h*_-f*d,R=h*p-u*d,C=h*x-g*d,P=f*p-u*_,L=f*x-g*_,F=u*x-g*p,D=y*F-v*L+M*P+E*C-S*R+m*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return t[0]=(o*F-l*L+c*P)*U,t[1]=(s*L-n*F-r*P)*U,t[2]=(_*m-p*S+x*E)*U,t[3]=(u*S-f*m-g*E)*U,t[4]=(l*C-a*F-c*R)*U,t[5]=(e*F-s*C+r*R)*U,t[6]=(p*M-d*m-x*v)*U,t[7]=(h*m-u*M+g*v)*U,t[8]=(a*L-o*C+c*b)*U,t[9]=(n*C-e*L-r*b)*U,t[10]=(d*S-_*M+x*y)*U,t[11]=(f*M-h*S-g*y)*U,t[12]=(o*R-a*P-l*b)*U,t[13]=(e*P-n*R+s*b)*U,t[14]=(_*v-d*E-p*y)*U,t[15]=(h*E-f*v+u*y)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,g=r*h,d=r*f,_=a*h,p=a*f,x=o*f,y=l*c,v=l*h,M=l*f,E=n.x,S=n.y,m=n.z;return s[0]=(1-(_+x))*E,s[1]=(g+M)*E,s[2]=(d-v)*E,s[3]=0,s[4]=(g-M)*S,s[5]=(1-(u+x))*S,s[6]=(p+y)*S,s[7]=0,s[8]=(d+v)*m,s[9]=(p-y)*m,s[10]=(1-(u+_))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Vs.set(s[0],s[1],s[2]).length(),o=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$n.copy(this);let c=1/a,h=1/o,f=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,e.setFromRotationMatrix($n),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Vn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),d,_;if(l)d=r/(a-r),_=a*r/(a-r);else if(o===Vn)d=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ir)d=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Vn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s),d,_;if(l)d=1/(a-r),_=a/(a-r);else if(o===Vn)d=-2/(a-r),_=-(a+r)/(a-r);else if(o===ir)d=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vs=new G,$n=new me,wf=new G(0,0,0),Ef=new G(1,1,1),ki=new G,Ja=new G,Rn=new G,mu=new me,gu=new en,Qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gu.setFromEuler(this),this.setFromQuaternion(gu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tf=0,xu=new G,Gs=new en,Mi=new me,Qa=new G,Lr=new G,Af=new G,Cf=new en,vu=new G(1,0,0),_u=new G(0,1,0),yu=new G(0,0,1),Mu={type:"added"},Rf={type:"removed"},Ws={type:"childadded",child:null},bc={type:"childremoved",child:null},wc=!0,Ec=!0,wn=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Qn,n=new en,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Jt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=wc,this.matrixWorldAutoUpdate=Ec,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(vu,t)}rotateY(t){return this.rotateOnAxis(_u,t)}rotateZ(t){return this.rotateOnAxis(yu,t)}translateOnAxis(t,e){return xu.copy(t).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vu,t)}translateY(t){return this.translateOnAxis(_u,t)}translateZ(t){return this.translateOnAxis(yu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qa.copy(t):Qa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Lr,Qa,this.up):Mi.lookAt(Qa,Lr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Mi),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rf),bc.child=t,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,Af),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Cf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),g=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ec}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ec=t}};wn.DEFAULT_UP=new G(0,1,0);var Ze=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},If={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),x=this._getHandJoint(c,_);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),g=.02,d=.005;c.inputState.pinching&&u>g+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=g-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(If)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},P3={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},cs={h:0,s:0,l:0};function Tc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=vf(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Tc(a,r,t+1/3),this.g=Tc(a,r,t),this.b=Tc(a,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let n=P3[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return re.workingToColorSpace(xn.copy(this),t),Math.round(he(xn.r*255,0,255))*65536+Math.round(he(xn.g*255,0,255))*256+Math.round(he(xn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=Ye){re.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(cs),Yn.s===0&&(Yn.h=cs.h),cs.s===0&&(cs.h=Yn.h);let n=vc(Yn.h,cs.h,e),s=vc(Yn.s,cs.s,e),r=vc(Yn.l,cs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new qt;qt.NAMES=P3;var Wr=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zn=new G,Si=new G,Ac=new G,bi=new G,Xs=new G,qs=new G,Su=new G,Cc=new G,Rc=new G,Ic=new G,Pc=new de,Lc=new de,Fc=new de,Xr=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Zn.subVectors(t,e),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Zn.subVectors(s,e),Si.subVectors(n,e),Ac.subVectors(t,e);let a=Zn.dot(Zn),o=Zn.dot(Si),l=Zn.dot(Ac),c=Si.dot(Si),h=Si.dot(Ac),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,g=(c*l-o*h)*u,d=(a*h-o*l)*u;return r.set(1-g-d,d,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(a,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Pc.setScalar(0),Lc.setScalar(0),Fc.setScalar(0),Pc.fromBufferAttribute(t,e),Lc.fromBufferAttribute(t,n),Fc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Pc,r.x),a.addScaledVector(Lc,r.y),a.addScaledVector(Fc,r.z),a}static isFrontFacing(t,e,n,s){return Zn.subVectors(n,e),Si.subVectors(t,e),Zn.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Zn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,n),qs.subVectors(r,n),Cc.subVectors(t,n);let l=Xs.dot(Cc),c=qs.dot(Cc);if(l<=0&&c<=0)return e.copy(n);Rc.subVectors(t,s);let h=Xs.dot(Rc),f=qs.dot(Rc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Xs,a);Ic.subVectors(t,r);let g=Xs.dot(Ic),d=qs.dot(Ic);if(d>=0&&g<=d)return e.copy(r);let _=g*c-l*d;if(_<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(qs,o);let p=h*d-g*f;if(p<=0&&f-h>=0&&g-d>=0)return Su.subVectors(r,s),o=(f-h)/(f-h+(g-d)),e.copy(s).addScaledVector(Su,o);let x=1/(p+_+u);return a=_*x,o=u*x,e.copy(n).addScaledVector(Xs,a).addScaledVector(qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Fr),to.subVectors(this.max,Fr),$s.subVectors(t.a,Fr),Ys.subVectors(t.b,Fr),Zs.subVectors(t.c,Fr),!Dc(Pf,$s,Ys,Zs,to)))return!1;Hi.subVectors(Ys,$s),Vi.subVectors(Zs,Ys),hs.subVectors($s,Zs);let e=[0,-Hi.z,Hi.y,0,-Vi.z,Vi.y,0,-hs.z,hs.y,Hi.z,0,-Hi.x,Vi.z,0,-Vi.x,hs.z,0,-hs.x,-Hi.y,Hi.x,0,-Vi.y,Vi.x,0,-hs.y,hs.x,0];return Dc(e,$s,Ys,Zs,to)?(eo.crossVectors(Hi,Vi),e=[eo.x,eo.y,eo.z],Dc(e,$s,Ys,Zs,to)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new G,new G,new G,new G,new G,new G,new G,new G],Kn=new G,ja=new jn,$s=new G,Ys=new G,Zs=new G,Hi=new G,Vi=new G,hs=new G,Fr=new G,to=new G,eo=new G,us=new G,Pf=[1,0,0,0,1,0,0,0,1];function Dc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){us.fromArray(i,r);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=t.dot(us),c=e.dot(us),h=n.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var We=new G,no=new kt,Lf=0,Sn=class extends ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=T3,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=t!==void 0?gh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)no.fromBufferAttribute(this,e),no.applyMatrix3(t),this.setXY(e,no.x,no.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_f(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yf(t,this.array)}};var ps=class extends Sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qr=class extends Sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends Sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ff=new jn,Dr=new G,Nc=new G,ti=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ff.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);let e=Dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(Nc)),this.expandByPoint(Dr.copy(t.center).sub(Nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Df=0,kn=new me,Uc=new wn,Ks=new G,In=new jn,Nr=new jn,ri=new G,io=new G,so=new G,Ve=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mf(t)?qr:ps)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return Uc.lookAt(t),Uc.updateMatrix(),this.applyMatrix4(Uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(io.addVectors(this.boundingBox.min,In.min),so.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(io),this.boundingBox.expandByPoint(so)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(io.addVectors(In.min,Nr.min),so.addVectors(In.max,Nr.max),In.expandByPoint(io),In.expandByPoint(so)):(In.expandByPoint(Nr.min),In.expandByPoint(Nr.max))}In.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ri.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ri));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ri.fromBufferAttribute(o,c),l&&(Ks.fromBufferAttribute(t,c),ri.add(Ks)),s=Math.max(s,n.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new G,l[R]=new G;let h=new G,f=new G,u=new G,g=new kt,d=new kt,_=new kt,p=new G,x=new G;function y(R,C,P){c[R]=c[C]=c[P]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,P),g.fromBufferAttribute(r,R),d.fromBufferAttribute(r,C),_.fromBufferAttribute(r,P),f.sub(h),u.sub(h),d.sub(g),_.sub(g);let L=1/(d.x*_.y-_.x*d.y);isFinite(L)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(u,-d.y).multiplyScalar(L),x.copy(u).multiplyScalar(d.x).addScaledVector(f,-_.x).multiplyScalar(L),o[R].add(p),o[C].add(p),o[P].add(p),l[R].add(x),l[C].add(x),l[P].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,C=v.length;R<C;++R){let P=v[R],L=P.start,F=P.count;for(let D=L,U=Math.min(t.count,L+F);D<U;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new G,E=new G,S=new G,m=new G;function b(R){S.fromBufferAttribute(s,R),m.copy(S);let C=o[R];M.copy(C),M.sub(S.multiplyScalar(S.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(m.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(m,M).normalize()),E.crossVectors(m,C);let L=E.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,L)}for(let R=0,C=n.count;R<C;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,f=new G;if(t)for(let u=0,g=t.count;u<g;u+=3){let d=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ri.fromBufferAttribute(t,e),ri.normalize(),t.setXYZ(e,ri.x,ri.y,ri.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),g=0,d=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?g=l[_]*o.data.stride+o.offset:g=l[_]*h;for(let x=0;x<h;x++)u[d++]=c[g++]}return new Sn(u,h,f)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],g=t(u,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let g=c[f];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,g=f.length;u<g;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Oc=new G,Nf=new G,Uf=new Jt,Jn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Oc.subVectors(n,e).cross(Nf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Oc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Uf.getNormalMatrix(t),s=this.coplanarPoint(Oc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Of=0,hi=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=xr,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eh,this.blendDst=nh,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=y3,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ei=new G,Bc=new G,ro=new G,ao=new G,lr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Bc.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),ao.copy(this.origin).sub(Bc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ro),o=ao.dot(this.direction),l=-ao.dot(ro),c=ao.lengthSq(),h=Math.abs(1-a*a),f,u,g,d;if(h>0)if(f=a*l-o,u=a*o-l,d=r*h,f>=0)if(u>=-d)if(u<=d){let _=1/h;f*=_,u*=_,g=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),g=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),g=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),g=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),g=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),g=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Bc).addScaledVector(ro,u),g}intersectSphere(t,e){if(t.radius<0)return null;Ei.subVectors(t.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,g=t.z-a.z,d=e.x-a.x,_=e.y-a.y,p=e.z-a.z,x=n.x-a.x,y=n.y-a.y,v=n.z-a.z,M=Math.abs(l),E=Math.abs(c),S=Math.abs(h),m,b,R,C,P,L,F,D,U,V,B,W;if(M>=E&&M>=S?(R=l,L=f,U=d,W=x,l>=0?(m=c,b=h,C=u,P=g,F=_,D=p,V=y,B=v):(m=h,b=c,C=g,P=u,F=p,D=_,V=v,B=y)):E>=S?(R=c,L=u,U=_,W=y,c>=0?(m=h,b=l,C=g,P=f,F=p,D=d,V=v,B=x):(m=l,b=h,C=f,P=g,F=d,D=p,V=x,B=v)):(R=h,L=g,U=p,W=v,h>=0?(m=l,b=c,C=f,P=u,F=d,D=_,V=x,B=y):(m=c,b=l,C=u,P=f,F=_,D=d,V=y,B=x)),R===0)return null;let k=m/R,$=b/R,nt=1/R,at=C-k*L,Tt=P-$*L,K=F-k*U,O=D-$*U,J=V-k*W,j=B-$*W,Q=J*O-j*K,ut=at*j-Tt*J,Ot=K*Tt-O*at;if(s){if(Q<0||ut<0||Ot<0)return null}else if((Q<0||ut<0||Ot<0)&&(Q>0||ut>0||Ot>0))return null;let gt=Q+ut+Ot;if(gt===0)return null;let Bt=nt*(Q*L+ut*U+Ot*W);return(gt>0?Bt<0:Bt>0)?null:this.at(Bt/gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class extends hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bu=new me,fs=new lr,oo=new ti,wu=new G,lo=new G,co=new G,ho=new G,Eu=new G,Tu=new G,Au=new G,uo=new kt,fo=new kt,po=new kt,zc=new de,mo=new de,Cu=new G,go=new G,Fe=class extends wn{constructor(t=new Ve,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){mo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(zc.fromBufferAttribute(a[c],e),o?mo.addScaledVector(zc,f):mo.addScaledVector(zc.sub(n),f))}n.add(mo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(oo.containsPoint(fs.origin)===!1&&(fs.intersectSphere(oo,wu)===null||fs.origin.distanceToSquared(wu)>(t.far-t.near)**2))&&(bu.copy(r).invert(),fs.copy(t.ray).applyMatrix4(bu),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,_=u.length;d<_;d++){let p=u[d],x=a[p.materialIndex],y=Math.max(p.start,g.start),v=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let M=y,E=v;M<E;M+=3){let S=o.getX(M),m=o.getX(M+1),b=o.getX(M+2);s=xo(this,x,t,n,c,h,f,S,m,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,g.start),_=Math.min(o.count,g.start+g.count);for(let p=d,x=_;p<x;p+=3){let y=o.getX(p),v=o.getX(p+1),M=o.getX(p+2);s=xo(this,a,t,n,c,h,f,y,v,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,_=u.length;d<_;d++){let p=u[d],x=a[p.materialIndex],y=Math.max(p.start,g.start),v=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let M=y,E=v;M<E;M+=3){let S=M,m=M+1,b=M+2;s=xo(this,x,t,n,c,h,f,S,m,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,g.start),_=Math.min(l.count,g.start+g.count);for(let p=d,x=_;p<x;p+=3){let y=p,v=p+1,M=p+2;s=xo(this,a,t,n,c,h,f,y,v,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Bf(i,t,e,n,s,r,a,o){let l;if(t.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ui,o),l===null)return null;go.copy(o),go.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(go);return c<e.near||c>e.far?null:{distance:c,point:go.clone(),object:i}}function xo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,lo),i.getVertexAttribute("position",l,co),i.getVertexAttribute("position",c,ho);let h=Bf(i,t,e,n,lo,co,ho,Cu);if(h){let f=new G;Xr.getBarycoord(Cu,lo,co,ho,f),s&&(i.getVertexAttribute("uv",o,uo),i.getVertexAttribute("uv",l,fo),i.getVertexAttribute("uv",c,po),h.uv=new kt().addScaledVector(uo,f.x).addScaledVector(fo,f.y).addScaledVector(po,f.z)),r&&(i.getVertexAttribute("uv1",o,uo),i.getVertexAttribute("uv1",l,fo),i.getVertexAttribute("uv1",c,po),h.uv1=new kt().addScaledVector(uo,f.x).addScaledVector(fo,f.y).addScaledVector(po,f.z)),a&&(i.getVertexAttribute("normal",o,Eu),i.getVertexAttribute("normal",l,Tu),i.getVertexAttribute("normal",c,Au),h.normal=new G().addScaledVector(Eu,f.x).addScaledVector(Tu,f.y).addScaledVector(Au,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};Xr.getNormal(lo,co,ho,u.normal),h.face=u,h.barycoord=f}return h}var Ur=new de,Ru=new de,Iu=new de,Pu=new de,Or=new de,vo=new G,kc=new ti,Lu=new me,Hc=new lr,$r=class extends Fe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wc,this.bindMatrix=new me,this.bindMatrixInverse=new me,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new jn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,vo),this.boundingBox.expandByPoint(vo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,vo),this.boundingSphere.expandByPoint(vo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kc.copy(this.boundingSphere),kc.applyMatrix4(s),t.ray.intersectsSphere(kc)!==!1&&(Lu.copy(s).invert(),Hc.copy(t.ray).applyMatrix4(Lu),!(this.boundingBox!==null&&Hc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Hc)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Or.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Or),n.x=Or.x,n.y=Or.y,n.z=Or.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new de,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Wc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===g3?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Ru.fromBufferAttribute(s.attributes.skinIndex,t),Iu.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Ur.copy(e),e.set(0,0,0,0)):(Ur.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ur.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Iu.getComponent(r);if(a!==0){let o=Ru.getComponent(r);Pu.copy(Ur).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(Pu,a)}}return e.isVector4&&(e.w=Ur.w),e.applyMatrix4(this.bindMatrixInverse)}},cr=class extends wn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ai=class extends vn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=we,h=we,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fu=new me,zf=new me,Yr=class i{constructor(t=[],e=[]){this.uuid=_r(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new me)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new me;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:zf;Fu.multiplyMatrices(o,e[r]),Fu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ai(e,t,t,Gn,Ln);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Wt("Skeleton: No bone found with UUID:",r),a=new cr),this.bones.push(a),this.boneInverses.push(new me().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}};var ds=new ti,kf=new kt(.5,.5),_o=new G,Wi=class{constructor(t=new Jn,e=new Jn,n=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],g=r[7],d=r[8],_=r[9],p=r[10],x=r[11],y=r[12],v=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,g-h,x-d,E-y).normalize(),s[1].setComponents(c+a,g+h,x+d,E+y).normalize(),s[2].setComponents(c+o,g+f,x+_,E+v).normalize(),s[3].setComponents(c-o,g-f,x-_,E-v).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,g-u,x-p,E-M).normalize();else if(s[4].setComponents(c-l,g-u,x-p,E-M).normalize(),e===Vn)s[5].setComponents(c+l,g+u,x+p,E+M).normalize();else if(e===ir)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(t){ds.center.set(0,0,0);let e=kf.distanceTo(t.center);return ds.radius=.7071067811865476+e,ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_o.x=s.normal.x>0?t.max.x:t.min.x,_o.y=s.normal.y>0?t.max.y:t.min.y,_o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Du=new me,Go=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Du.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Wi),n[s].setFromProjectionMatrix(Du,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Wi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var hr=class extends hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Wo=new G,Xo=new G,Nu=new me,Br=new lr,yo=new ti,Vc=new G,Uu=new G,qo=class extends wn{constructor(t=new Ve,e=new hr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Wo.fromBufferAttribute(e,s-1),Xo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Wo.distanceTo(Xo);t.setAttribute("lineDistance",new oe(n,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(s),yo.radius+=r,t.ray.intersectsSphere(yo)===!1)return;Nu.copy(s).invert(),Br.copy(t.ray).applyMatrix4(Nu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let g=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let _=g,p=d-1;_<p;_+=c){let x=h.getX(_),y=h.getX(_+1),v=Mo(this,t,Br,l,x,y,_);v&&e.push(v)}if(this.isLineLoop){let _=h.getX(d-1),p=h.getX(g),x=Mo(this,t,Br,l,_,p,d-1);x&&e.push(x)}}else{let g=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let _=g,p=d-1;_<p;_+=c){let x=Mo(this,t,Br,l,_,_+1,_);x&&e.push(x)}if(this.isLineLoop){let _=Mo(this,t,Br,l,d-1,g,d-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Mo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Wo.fromBufferAttribute(o,s),Xo.fromBufferAttribute(o,r),e.distanceSqToSegment(Wo,Xo,Vc,Uu)>n)return;Vc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Vc);if(!(c<t.near||c>t.far))return{distance:c,point:Uu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ou=new G,Bu=new G,Zr=class extends qo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ou.fromBufferAttribute(e,s),Bu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ou.distanceTo(Bu);t.setAttribute("lineDistance",new oe(n,1))}else Wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Kr=class extends vn{constructor(t=[],e=Ii,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jr=class extends vn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends vn{constructor(t,e,n=ei,s,r,a,o=we,l=we,c,h=li,f=1){if(h!==li&&h!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qr=class extends Ci{constructor(t,e=ei,n=Ii,s,r,a=we,o=we,l,c=li){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},jr=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ur=class i extends Ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,g=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(f,2));function d(_,p,x,y,v,M,E,S,m,b,R){let C=M/m,P=E/b,L=M/2,F=E/2,D=S/2,U=m+1,V=b+1,B=0,W=0,k=new G;for(let $=0;$<V;$++){let nt=$*P-F;for(let at=0;at<U;at++){let Tt=at*C-L;k[_]=Tt*y,k[p]=nt*v,k[x]=D,c.push(k.x,k.y,k.z),k[_]=0,k[p]=0,k[x]=S>0?1:-1,h.push(k.x,k.y,k.z),f.push(at/m),f.push(1-$/b),B+=1}}for(let $=0;$<b;$++)for(let nt=0;nt<m;nt++){let at=u+nt+U*$,Tt=u+nt+U*($+1),K=u+(nt+1)+U*($+1),O=u+(nt+1)+U*$;l.push(at,Tt,O),l.push(Tt,K,O),W+=6}o.addGroup(g,W,R),g+=W,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ta=class i extends Ve{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,g=2*f+u,d=n*2+r,_=s+1,p=new G,x=new G;for(let y=0;y<=d;y++){let v=0,M=0,E=0,S=0;if(y<=n){let R=y/n,C=R*Math.PI/2;M=-h-t*Math.cos(C),E=t*Math.sin(C),S=-t*Math.cos(C),v=R*f}else if(y<=n+r){let R=(y-n)/r;M=-h+R*e,E=t,S=0,v=f+R*u}else{let R=(y-n-r)/n,C=R*Math.PI/2;M=h+t*Math.sin(C),E=t*Math.cos(C),S=t*Math.sin(C),v=f+u+R*f}let m=Math.max(0,Math.min(1,v/g)),b=0;y===0?b=-.5/s:y===d&&(b=.5/s);for(let R=0;R<=s;R++){let C=R/s,P=C*Math.PI*2,L=Math.sin(P),F=Math.cos(P);x.x=-E*F,x.y=M,x.z=E*L,o.push(x.x,x.y,x.z),p.set(-E*F,S,E*L),p.normalize(),l.push(p.x,p.y,p.z),c.push(C+b,m)}if(y>0){let R=(y-1)*_;for(let C=0;C<s;C++){let P=R+C,L=R+C+1,F=y*_+C,D=y*_+C+1;a.push(P,L,F),a.push(L,D,F)}}}this.setIndex(a),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ea=class i extends Ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new G,h=new kt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let g=n+f/e*s;c.x=t*Math.cos(g),c.y=t*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},na=class i extends Ve{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],g=[],d=0,_=[],p=n/2,x=0;y(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(g,2));function y(){let M=new G,E=new G,S=0,m=(e-t)/n;for(let b=0;b<=r;b++){let R=[],C=b/r,P=C*(e-t)+t;for(let L=0;L<=s;L++){let F=L/s,D=F*l+o,U=Math.sin(D),V=Math.cos(D);E.x=P*U,E.y=-C*n+p,E.z=P*V,f.push(E.x,E.y,E.z),M.set(U,m,V).normalize(),u.push(M.x,M.y,M.z),g.push(F,1-C),R.push(d++)}_.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let C=_[R][b],P=_[R+1][b],L=_[R+1][b+1],F=_[R][b+1];(t>0||R!==0)&&(h.push(C,P,F),S+=3),(e>0||R!==r-1)&&(h.push(P,L,F),S+=3)}c.addGroup(x,S,0),x+=S}function v(M){let E=d,S=new kt,m=new G,b=0,R=M===!0?t:e,C=M===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,p*C,0),u.push(0,C,0),g.push(.5,.5),d++;let P=d;for(let L=0;L<=s;L++){let D=L/s*l+o,U=Math.cos(D),V=Math.sin(D);m.x=R*V,m.y=p*C,m.z=R*U,f.push(m.x,m.y,m.z),u.push(0,C,0),S.x=U*.5+.5,S.y=V*.5*C+.5,g.push(S.x,S.y),d++}for(let L=0;L<s;L++){let F=E+L,D=P+L;M===!0?h.push(D,D+1,F):h.push(D+1,D,F),b+=3}c.addGroup(x,b,M===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ia=class i extends Ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,g=[],d=[],_=[],p=[];for(let x=0;x<h;x++){let y=x*u-a;for(let v=0;v<c;v++){let M=v*f-r;d.push(M,-y,0),_.push(0,0,1),p.push(v/o),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<o;y++){let v=y+c*x,M=y+c*(x+1),E=y+1+c*(x+1),S=y+1+c*x;g.push(v,M,S),g.push(M,E,S)}this.setIndex(g),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Xi=class i extends Ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new G,u=new G,g=[],d=[],_=[],p=[];for(let x=0;x<=n;x++){let y=[],v=x/n,M=a+v*o,E=t*Math.cos(M),S=Math.sqrt(t*t-E*E),m=0;x===0&&a===0?m=.5/e:x===n&&l===Math.PI&&(m=-.5/e);for(let b=0;b<=e;b++){let R=b/e,C=s+R*r;f.x=-S*Math.cos(C),f.y=E,f.z=S*Math.sin(C),d.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),p.push(R+m,1-v),y.push(c++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<e;y++){let v=h[x][y+1],M=h[x][y],E=h[x+1][y],S=h[x+1][y+1];(x!==0||a>0)&&g.push(v,M,S),(x!==n-1||l<Math.PI)&&g.push(M,E,S)}this.setIndex(g),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ms=class i extends Ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new G,g=new G,d=new G;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let x=0;x<=s;x++){let y=x/s*r;g.x=(t+e*Math.cos(p))*Math.cos(y),g.y=(t+e*Math.cos(p))*Math.sin(y),g.z=e*Math.sin(p),c.push(g.x,g.y,g.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),d.subVectors(g,u).normalize(),h.push(d.x,d.y,d.z),f.push(x/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let x=(s+1)*_+p-1,y=(s+1)*(_-1)+p-1,v=(s+1)*(_-1)+p,M=(s+1)*_+p;l.push(x,y,M),l.push(y,v,M)}this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(zu(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(zu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let s in n)t[s]=n[s]}return t}function zu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var Li={clone:Es,merge:_n},Vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vf,this.fragmentShader=Gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=Hf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new de().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fr=class extends sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var gs=class extends hi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new qt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ea,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var dr=class extends hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ea,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=ol,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$o=class extends hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=v3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yo=class extends hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Js(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function So(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var qi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zo=class extends qi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qc,endingEnd:qc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $c:r=t,o=2*e-n;break;case Yc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $c:a=t,l=2*n-e;break;case Yc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,g=this._weightNext,d=(n-e)/(s-e),_=d*d,p=_*d,x=-u*p+2*u*_-u*d,y=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*d+1,v=(-1-g)*p+(1.5+g)*_+.5*d,M=g*p-g*_;for(let E=0;E!==o;++E)r[E]=x*a[h+E]+y*a[c+E]+v*a[l+E]+M*a[f+E];return r}},Ko=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Jo=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qo=class extends qi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-e)/(s-e),_=1-d;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*d;return r}let u=o*2,g=t-1;for(let d=0;d!==o;++d){let _=a[c+d],p=a[l+d],x=g*u+d*2,y=f[x],v=f[x+1],M=t*u+d*2,E=h[M],S=h[M+1],m=Xf(n,e,y,E,s);r[d]=L3(m,_,v,S,p)}return r}};function L3(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Wf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Xf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=L3(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Wf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Js(e,this.TimeBufferType),this.values=Js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Js(t.times,Array),values:Js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),So(t.settings)&&(n.settings={inTangents:Js(t.settings.inTangents,Array),outTangents:Js(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case zr:e=this.InterpolantFactoryMethodDiscrete;break;case Bo:e=this.InterpolantFactoryMethodLinear;break;case To:e=this.InterpolantFactoryMethodSmooth;break;case Xc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return To;case this.InterpolantFactoryMethodBezier:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;So(this.settings)&&(ku(this.settings.inTangents,t),ku(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;So(this.settings)&&(Hu(this.settings.inTangents,t),Hu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&xf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===To,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,g=f+n;for(let d=0;d!==n;++d){let _=e[f+d];if(_!==e[u+d]||_!==e[g+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let g=0;g!==n;++g)e[u+g]=e[f+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,So(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ku(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Hu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Bo;var $i=class extends Pn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=zr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};jo.prototype.ValueTypeName="color";var tl=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="number";var el=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)en.slerpFlat(r,0,a,c-o,a,c,l);return r}},sa=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new el(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Pn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=zr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};nl.prototype.ValueTypeName="vector";var Co={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Vu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Vu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Vu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var il=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let g=c[f],d=c[f+1];if(g.global&&(g.lastIndex=0),g.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},F3=new il,pr=class{constructor(t){this.manager=t!==void 0?t:F3,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};pr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qs=new WeakMap,sl=class extends pr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Co.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Qs.get(a);f===void 0&&(f=[],Qs.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=sr("img");function l(){h(),e&&e(this);let f=Qs.get(this)||[];for(let u=0;u<f.length;u++){let g=f[u];g.onLoad&&g.onLoad(this)}Qs.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Co.remove(`image:${t}`);let u=Qs.get(this)||[];for(let g=0;g<u.length;g++){let d=u[g];d.onError&&d.onError(f)}Qs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Co.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ra=class extends pr{constructor(t){super(t)}load(t,e,n,s){let r=new vn,a=new sl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},aa=class extends wn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Gc=new me,Gu=new G,Wu=new G,rl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gu),Wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Gc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ir||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bo=new G,wo=new en,ai=new G,oa=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(bo,wo,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,wo,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(bo,wo,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,wo,ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Gi=new G,Xu=new kt,qu=new kt,Mn=class extends oa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zo*2*Math.atan(Math.tan(xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Xu,qu),e.subVectors(qu,Xu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var xs=class extends oa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zc=class extends rl{constructor(){super(new xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vs=class extends aa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new Zc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},la=class extends aa{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var js=-90,tr=1,mr=class extends wn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(js,tr,t,e);s.layers=this.layers,this.add(s);let r=new Mn(js,tr,t,e);r.layers=this.layers,this.add(r);let a=new Mn(js,tr,t,e);a.layers=this.layers,this.add(a);let o=new Mn(js,tr,t,e);o.layers=this.layers,this.add(o);let l=new Mn(js,tr,t,e);l.layers=this.layers,this.add(l);let c=new Mn(js,tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,g),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},al=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ca=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=qf.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function qf(){this._document.hidden===!1&&this.reset()}var vh="\\[\\]\\.:\\/",$f=new RegExp("["+vh+"]","g"),_h="[^"+vh+"]",Yf="[^"+vh.replace("\\.","")+"]",Zf=/((?:WC+[\/:])*)/.source.replace("WC",_h),Kf=/(WCOD+)?/.source.replace("WCOD",Yf),Jf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),Qf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),jf=new RegExp("^"+Zf+Kf+Jf+Qf+"$"),td=["material","materials","bones","map"],Eo=["__proto__","constructor","prototype"],Kc=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($f,"")}static parseTrackName(t){let e=jf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);td.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Eo.includes(n)||Eo.includes(e.objectIndex)||Eo.includes(s)||Eo.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Kc;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J6=new Float32Array(1);var Jc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function yh(i,t,e,n){let s=ed(n);switch(e){case ch:return i*t;case ws:return i*t/s.components*s.byteLength;case fl:return i*t/s.components*s.byteLength;case Ki:return i*t*2/s.components*s.byteLength;case dl:return i*t*2/s.components*s.byteLength;case hh:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case pl:return i*t*4/s.components*s.byteLength;case _a:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:case vl:return Math.max(i,16)*Math.max(t,8)/4;case ml:case xl:return Math.max(i,8)*Math.max(t,8)/2;case _l:case yl:case Sl:case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ml:case ba:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zl:case kl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vl:case Gl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wa:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ed(i){switch(i){case An:case rh:return{byteLength:1,components:1};case vr:case ah:case cn:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case ei:case cl:case Ln:return{byteLength:4,components:1};case oh:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function e0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function id(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let g=0;for(let d=1;d<u.length;d++){let _=u[g],p=u[d];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++g,u[g]=p)}u.length=g+1;for(let d=0,_=u.length;d<_;d++){let p=u[d];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rd=`#ifdef USE_ALPHAHASH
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
#endif`,ad=`#ifdef USE_ALPHAMAP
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
#endif`,ud=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fd=`#ifdef USE_BATCHING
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
#endif`,dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xd=`#ifdef USE_IRIDESCENCE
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
#endif`,vd=`#ifdef USE_BUMPMAP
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
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ed=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Td=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,Cd=`vec3 transformedNormal = objectNormal;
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
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Od=`#ifdef USE_ENVMAP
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wd=`#ifdef USE_GRADIENTMAP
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
}`,Xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zd=`#ifdef USE_ANISOTROPY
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
#endif`,Kd=`ToonMaterial material;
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
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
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
#endif`,ep=`uniform sampler2D dfgLUT;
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
}`,np=`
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dp=`#if defined( USE_POINTS_UV )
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
#endif`,pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xp=`#if defined( USE_MORPHCOLORS )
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
#endif`,vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`#ifdef USE_MORPHTARGETS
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
#endif`,yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tp=`#ifdef USE_NORMALMAP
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
#endif`,Ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vp=`float getShadowMask() {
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
}`,Gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,Xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,$p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s2=`uniform sampler2D t2D;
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
}`,r2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a2=`uniform float backgroundBlurriness;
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
}`,o2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c2=`#include <common>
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
}`,h2=`#if DEPTH_PACKING == 3200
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
}`,u2=`#define DISTANCE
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
}`,f2=`#define DISTANCE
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
}`,d2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m2=`uniform float scale;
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
}`,g2=`uniform vec3 diffuse;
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
}`,x2=`#include <common>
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
}`,v2=`uniform vec3 diffuse;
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
}`,_2=`#define LAMBERT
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
}`,y2=`#define LAMBERT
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
}`,M2=`#define MATCAP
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
}`,S2=`#define MATCAP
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
}`,b2=`#define NORMAL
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
}`,w2=`#define NORMAL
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
}`,E2=`#define PHONG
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
}`,T2=`#define PHONG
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
}`,A2=`#define STANDARD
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
}`,C2=`#define STANDARD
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
}`,R2=`#define TOON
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
}`,I2=`#define TOON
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
}`,P2=`uniform float size;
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
}`,L2=`uniform vec3 diffuse;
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
}`,F2=`#include <common>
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
}`,D2=`uniform vec3 color;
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
}`,N2=`uniform float rotation;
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
}`,U2=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:sd,alphahash_pars_fragment:rd,alphamap_fragment:ad,alphamap_pars_fragment:od,alphatest_fragment:ld,alphatest_pars_fragment:cd,aomap_fragment:hd,aomap_pars_fragment:ud,batching_pars_vertex:fd,batching_vertex:dd,begin_vertex:pd,beginnormal_vertex:md,bsdfs:gd,iridescence_fragment:xd,bumpmap_pars_fragment:vd,clipping_planes_fragment:_d,clipping_planes_pars_fragment:yd,clipping_planes_pars_vertex:Md,clipping_planes_vertex:Sd,color_fragment:bd,color_pars_fragment:wd,color_pars_vertex:Ed,color_vertex:Td,common:Ad,defaultnormal_vertex:Cd,displacementmap_pars_vertex:Rd,displacementmap_vertex:Id,emissivemap_fragment:Pd,emissivemap_pars_fragment:Ld,colorspace_fragment:Fd,colorspace_pars_fragment:Dd,envmap_fragment:Nd,envmap_common_pars_fragment:Ud,envmap_pars_fragment:Od,envmap_pars_vertex:Bd,envmap_physical_pars_fragment:Zd,envmap_vertex:zd,fog_vertex:kd,fog_pars_vertex:Hd,fog_fragment:Vd,fog_pars_fragment:Gd,gradientmap_pars_fragment:Wd,lightmap_pars_fragment:Xd,lights_lambert_fragment:qd,lights_lambert_pars_fragment:$d,lights_pars_begin:Yd,lights_toon_fragment:Kd,lights_toon_pars_fragment:Jd,lights_phong_fragment:Qd,lights_phong_pars_fragment:jd,lights_physical_fragment:tp,lights_physical_pars_fragment:ep,lights_fragment_begin:np,lights_fragment_maps:ip,lights_fragment_end:sp,lightprobes_pars_fragment:rp,logdepthbuf_fragment:ap,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:lp,logdepthbuf_vertex:cp,map_fragment:hp,map_pars_fragment:up,map_particle_fragment:fp,map_particle_pars_fragment:dp,metalnessmap_fragment:pp,metalnessmap_pars_fragment:mp,morphinstance_vertex:gp,morphcolor_vertex:xp,morphnormal_vertex:vp,morphtarget_pars_vertex:_p,morphtarget_vertex:yp,normal_fragment_begin:Mp,normal_fragment_maps:Sp,normal_pars_fragment:bp,normal_pars_vertex:wp,normal_vertex:Ep,normalmap_pars_fragment:Tp,clearcoat_normal_fragment_begin:Ap,clearcoat_normal_fragment_maps:Cp,clearcoat_pars_fragment:Rp,iridescence_pars_fragment:Ip,opaque_fragment:Pp,packing:Lp,premultiplied_alpha_fragment:Fp,project_vertex:Dp,dithering_fragment:Np,dithering_pars_fragment:Up,roughnessmap_fragment:Op,roughnessmap_pars_fragment:Bp,shadowmap_pars_fragment:zp,shadowmap_pars_vertex:kp,shadowmap_vertex:Hp,shadowmask_pars_fragment:Vp,skinbase_vertex:Gp,skinning_pars_vertex:Wp,skinning_vertex:Xp,skinnormal_vertex:qp,specularmap_fragment:$p,specularmap_pars_fragment:Yp,tonemapping_fragment:Zp,tonemapping_pars_fragment:Kp,transmission_fragment:Jp,transmission_pars_fragment:Qp,uv_pars_fragment:jp,uv_pars_vertex:t2,uv_vertex:e2,worldpos_vertex:n2,background_vert:i2,background_frag:s2,backgroundCube_vert:r2,backgroundCube_frag:a2,cube_vert:o2,cube_frag:l2,depth_vert:c2,depth_frag:h2,distance_vert:u2,distance_frag:f2,equirect_vert:d2,equirect_frag:p2,linedashed_vert:m2,linedashed_frag:g2,meshbasic_vert:x2,meshbasic_frag:v2,meshlambert_vert:_2,meshlambert_frag:y2,meshmatcap_vert:M2,meshmatcap_frag:S2,meshnormal_vert:b2,meshnormal_frag:w2,meshphong_vert:E2,meshphong_frag:T2,meshphysical_vert:A2,meshphysical_frag:C2,meshtoon_vert:R2,meshtoon_frag:I2,points_vert:P2,points_frag:L2,shadow_vert:F2,shadow_frag:D2,sprite_vert:N2,sprite_frag:U2},Ca=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ur(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Ri});r.uniforms.tEquirect.value=e;let a=new Fe(s,r),o=e.minFilter;return e.minFilter===Ss&&(e.minFilter=bn),new mr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Yl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new mr(1,10,null),this._boxMesh=new Fe(new ur(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ii||t.mapping===Zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=N3(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=D3(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=N3(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=D3(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zl(i,t,e){return new Ca(i,{minFilter:Ss,generateMipmaps:t,type:cn,colorSpace:kr,depthBuffer:e})}function Mr(i,t,e){return new sn({name:i,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:ln,blending:Ri,depthTest:!1,depthWrite:!1})}function D3(i){return Mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function N3(i){return Mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var O2=256,U3=256,B2=512,bh=class{constructor(t){this._cubeMapGenerator=new Yl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Xl(6/r),16),O2),o=Math.min(2*a,U3),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Zl(a,!1,!1),n.texture.minFilter=bn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=z2());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ii||t.mapping===Zi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Xl(s),U3),B2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function z2(){return Mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},mi={basic:{uniforms:_n([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:_n([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:_n([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:_n([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:_n([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new qt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:_n([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:_n([At.points,At.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:_n([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:_n([At.common,At.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:_n([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:_n([At.sprite,At.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:_n([At.common,At.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:_n([At.lights,At.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};mi.physical={uniforms:_n([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var ql={r:0,b:0,g:0},k2=new me,n0=new Jt;n0.set(-1,0,0,0,1,0,0,0,1);function H2(i,t,e,n,s,r){let a=new qt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,g=new WeakMap,d=null;function _(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let m=S.mapping;(m===Ii||m===Zi||m===xa||m===va)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(E):S=t.get(S)}return S}function p(E){let S=E.background,m=g.get(E);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},g.set(E,m));let b=E.backgroundBlurriness;if(m.texture!==S||m.version!==S.pmremVersion||m.blurriness!==b){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;d===null&&(d=new bh(i)),m.renderTarget=d.fromTexture(S,b,m.renderTarget),m.texture!==S&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),S.addEventListener("dispose",m.onTextureDispose),m.texture=S),m.version=S.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function x(E){let S=!1,m=_(E);m===null?v(a,o):m&&m.isColor&&(v(m,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,S){let m=_(S);m&&m.isCubeTexture?(c===void 0&&(c=new Fe(new ur(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Es(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(k2.makeRotationFromEuler(S.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(n0),c.material.toneMapped=re.getTransfer(m.colorSpace)!==xe,(h!==m||f!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,f=m.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Fe(new ia(2,2),new sn({name:"BackgroundMaterial",uniforms:Es(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=re.getTransfer(m.colorSpace)!==xe,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||f!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,f=m.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function v(E,S){E.getRGB(ql,xh(i)),e.buffers.color.setClear(ql.r,ql.g,ql.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,v(a,o)},render:x,addToRenderList:y,dispose:M}}function V2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(P,L,F,D,U){let V=!1,B=f(P,D,F,L);r!==B&&(r=B,c(r.object)),V=g(P,D,F,U),V&&d(P,D,F,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(P,L,F,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function f(P,L,F,D){let U=D.wireframe===!0,V=n[L.id];V===void 0&&(V={},n[L.id]=V);let B=P.isInstancedMesh===!0?P.id:0,W=V[B];W===void 0&&(W={},V[B]=W);let k=W[F.id];k===void 0&&(k={},W[F.id]=k);let $=k[U];return $===void 0&&($=u(l()),k[U]=$),$}function u(P){let L=[],F=[],D=[];for(let U=0;U<e;U++)L[U]=0,F[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:D,object:P,attributes:{},index:null}}function g(P,L,F,D){let U=r.attributes,V=L.attributes,B=0,W=F.getAttributes();for(let k in W)if(W[k].location>=0){let nt=U[k],at=V[k];if(at===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(at=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(at=P.instanceColor)),nt===void 0||nt.attribute!==at||at&&nt.data!==at.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function d(P,L,F,D){let U={},V=L.attributes,B=0,W=F.getAttributes();for(let k in W)if(W[k].location>=0){let nt=V[k];nt===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(nt=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(nt=P.instanceColor));let at={};at.attribute=nt,nt&&nt.data&&(at.data=nt.data),U[k]=at,B++}r.attributes=U,r.attributesNum=B,r.index=D}function _(){let P=r.newAttributes;for(let L=0,F=P.length;L<F;L++)P[L]=0}function p(P){x(P,0)}function x(P,L){let F=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;F[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),U[P]!==L&&(i.vertexAttribDivisor(P,L),U[P]=L)}function y(){let P=r.newAttributes,L=r.enabledAttributes;for(let F=0,D=L.length;F<D;F++)L[F]!==P[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function v(P,L,F,D,U,V,B){B===!0?i.vertexAttribIPointer(P,L,F,U,V):i.vertexAttribPointer(P,L,F,D,U,V)}function M(P,L,F,D){_();let U=D.attributes,V=F.getAttributes(),B=L.defaultAttributeValues;for(let W in V){let k=V[W];if(k.location>=0){let $=U[W];if($===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),$!==void 0){let nt=$.normalized,at=$.itemSize,Tt=t.get($);if(Tt===void 0)continue;let K=Tt.buffer,O=Tt.type,J=Tt.bytesPerElement,j=O===i.INT||O===i.UNSIGNED_INT||$.gpuType===cl;if($.isInterleavedBufferAttribute){let Q=$.data,ut=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,Ot=$.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let gt=0;gt<k.locationSize;gt++)x(k.location+gt,Q.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let gt=0;gt<k.locationSize;gt++)p(k.location+gt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let gt=0;gt<k.locationSize;gt++)v(k.location+gt,at/k.locationSize,O,nt,ut*J,(Ot+at/k.locationSize*gt)*J,j)}else{if($.isInstancedBufferAttribute){for(let Q=0;Q<k.locationSize;Q++)x(k.location+Q,$.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Q=0;Q<k.locationSize;Q++)p(k.location+Q);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Q=0;Q<k.locationSize;Q++)v(k.location+Q,at/k.locationSize,O,nt,at*J,at/k.locationSize*Q*J,j)}}else if(B!==void 0){let nt=B[W];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(k.location,nt);break;case 3:i.vertexAttrib3fv(k.location,nt);break;case 4:i.vertexAttrib4fv(k.location,nt);break;default:i.vertexAttrib1fv(k.location,nt)}}}}y()}function E(){R();for(let P in n){let L=n[P];for(let F in L){let D=L[F];for(let U in D){let V=D[U];for(let B in V)h(V[B].object),delete V[B];delete D[U]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let L=n[P.id];for(let F in L){let D=L[F];for(let U in D){let V=D[U];for(let B in V)h(V[B].object),delete V[B];delete D[U]}}delete n[P.id]}function m(P){for(let L in n){let F=n[L];for(let D in F){let U=F[D];if(U[P.id]===void 0)continue;let V=U[P.id];for(let B in V)h(V[B].object),delete V[B];delete U[P.id]}}}function b(P){for(let L in n){let F=n[L],D=P.isInstancedMesh===!0?P.id:0,U=F[D];if(U!==void 0){for(let V in U){let B=U[V];for(let W in B)h(B[W].object),delete B[W];delete U[V]}delete F[D],Object.keys(F).length===0&&delete n[L]}}}function R(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function G2(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function W2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Gn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let b=m===cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==An&&m!==Ln&&!b&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,maxSamples:E,samples:S}}function X2(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Jn,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let g=f.length!==0||u||n!==0||s;return s=u,n=f.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,g){let d=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,x=i.get(f);if(!s||d===null||d.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,v=y*4,M=x.clippingState||null;l.value=M,M=h(d,u,v,g);for(let E=0;E!==v;++E)M[E]=e[E];x.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,g,d){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=l.value,d!==!0||p===null){let x=g+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<x)&&(p=new Float32Array(x));for(let v=0,M=g;v!==_;++v,M+=4)a.copy(f[v]).applyMatrix4(y,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var O3=256,q2=3,$2=20,i0=256,s0=16,Y2=3,Z2=new G,K2=new qt,Kl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Z2}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,d=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(K2));let p=new mr(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=d,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(O3,Xl(t))}_fromTexture(t,e){t.mapping===Ii||t.mapping===Zi?this._setSize(t.image.length===0?O3:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Zl(t,!1,!1),n=Math.log2(t)-q2;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=J2(),this._integrationMaterial=Q2());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/s0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Y2)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(i0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=j2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function J2(){return Mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${i0}u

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
	`)}function Q2(){return Mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:s0}},`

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
	`)}function j2(){return Mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$2}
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
	`)}function t5(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===xa||g===va)if(t.has(u)){let d=t.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let _=new Ca(d.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,d=g===xa||g===va,_=g===Ii||g===Zi;if(d||_){let p=e.get(u),x=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Kl(i)),p=d?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return d&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Kl(i)),p=d?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,g){return g===xa?u.mapping=Ii:g===va&&(u.mapping=Zi),u}function l(u){let g=0,d=6;for(let _=0;_<d;_++)u[_]!==void 0&&g++;return g===d}function c(u){let g=u.target;g.removeEventListener("dispose",c);let d=t.get(g);d!==void 0&&(t.delete(g),d.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let d=e.get(g);d!==void 0&&(e.delete(g),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function e5(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&oi("WebGLRenderer: "+n+" extension not supported."),s}}}function n5(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let _=r.get(d);_&&(t.remove(_),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(d){let _=d.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function f(d){let _=d.index,p=d.attributes.position,x=0;if(p===void 0)return;let y=_!==null?_.count:p.count-1,v=p.count>=65535?qr:ps,M=new v(Math.ceil(y/3)*6,1),E=M.array;if(_!==null){let m=_.array;x=_.version;for(let b=0,R=0;b<y;b+=3){let C=m[b+0],P=m[b+1],L=m[b+2];E[R++]=C,E[R++]=P,E[R++]=P,E[R++]=L,E[R++]=L,E[R++]=C}}else{x=p.version;for(let m=0,b=0;m<y;m+=3){let R=m+0,C=m+1,P=m+2;E[b++]=R,E[b++]=C,E[b++]=C,E[b++]=P,E[b++]=P,E[b++]=R}}M.version=x;let S=r.get(d);S&&t.remove(S),r.set(d,M)}function u(d){let _=r.get(d);if(_){let p=d.index;p!==null&&_.version<p.version&&f(d)}else f(d);return r.get(d)}function g(){for(let d in s){let _=s[d].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function i5(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,f*a,g),e.update(u,n,g))}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let _=0;for(let p=0;p<g;p++)_+=u[p];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function s5(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function r5(i,t,e){let n=new WeakMap,s=new de;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let R=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;g===!0&&(v=1),d===!0&&(v=2),_===!0&&(v=3);let M=o.attributes.position.count*v,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*E*4*f),m=new Vr(S,M,E,f);m.type=Ln,m.needsUpdate=!0;let b=v*4;for(let C=0;C<f;C++){let P=p[C],L=x[C],F=y[C],D=M*E*4*C;for(let U=0;U<P.count;U++){let V=U*b;g===!0&&(s.fromBufferAttribute(P,U),S[D+V+0]=s.x,S[D+V+1]=s.y,S[D+V+2]=s.z,S[D+V+3]=0),d===!0&&(s.fromBufferAttribute(L,U),S[D+V+4]=s.x,S[D+V+5]=s.y,S[D+V+6]=s.z,S[D+V+7]=0),_===!0&&(s.fromBufferAttribute(F,U),S[D+V+8]=s.x,S[D+V+9]=s.y,S[D+V+10]=s.z,S[D+V+11]=F.itemSize===4?s.w:1)}}u={count:f,texture:m,size:new kt(M,E)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let _=0;_<c.length;_++)g+=c[_];let d=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function a5(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var o5={[ua]:"LINEAR_TONE_MAPPING",[fa]:"REINHARD_TONE_MAPPING",[da]:"CINEON_TONE_MAPPING",[Ms]:"ACES_FILMIC_TONE_MAPPING",[ma]:"AGX_TONE_MAPPING",[ga]:"NEUTRAL_TONE_MAPPING",[pa]:"CUSTOM_TONE_MAPPING"};function l5(i,t,e,n,s,r){let a=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ve;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));let f=new fr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Fe(h,f),g=new xs(-1,1,1,-1,0,1),d=null,_=null,p=!1,x,y=null,v=[],M=!1,E=performance.now();this.setSize=function(S,m){a.setSize(S,m),o!==null&&o.setSize(S,m),l!==null&&l.setSize(S,m);for(let b=0;b<v.length;b++){let R=v[b];R.setSize&&R.setSize(S,m)}},this.setEffects=function(S){v=S,M=v.length>0&&v[0].isRenderPass===!0;let m=a.width,b=a.height;v.length>0&&o===null&&(o=new Ke(m,b,{type:cn,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(m,b,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&v.some(C=>C.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Ci(m,b),r===!0&&(c.format=di,c.type=bs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let C=0;C<v.length;C++){let P=v[C];P.setSize&&P.setSize(m,b),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,m){if(p||S.toneMapping===fi&&v.length===0)return!1;if(y=m,m!==null){let b=m.width,R=m.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return M===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=fi,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=x,p=!0;let m=performance.now(),b=(m-E)/1e3;E=m;let R=a,C=o;for(let P=0;P<v.length;P++){let L=v[P];L.enabled!==!1&&(L.render(S,C,R,b),L.needsSwap!==!1&&(R=C,C=C===o?l:o))}if(d!==S.outputColorSpace||_!==S.toneMapping){d=S.outputColorSpace,_=S.toneMapping,f.defines={},re.getTransfer(d)===xe&&(f.defines.SRGB_TRANSFER="");let P=o5[_];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(y),S.render(u,g),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var r0=new vn,a0=new Ci(1,1),o0=new Qr(1),l0=new Vr,c0=new Vo,h0=new Kr,B3=[],z3=[],k3=new Float32Array(16),H3=new Float32Array(9),V3=new Float32Array(4);function Sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=B3[s];if(r===void 0&&(r=new Float32Array(s),B3[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ql(i,t){let e=z3[t];e===void 0&&(e=new Int32Array(t),z3[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function c5(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function h5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function u5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function f5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function d5(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,n))return;V3.set(n),i.uniformMatrix2fv(this.addr,!1,V3),Qe(e,n)}}function p5(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,n))return;H3.set(n),i.uniformMatrix3fv(this.addr,!1,H3),Qe(e,n)}}function m5(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Je(e,n))return;k3.set(n),i.uniformMatrix4fv(this.addr,!1,k3),Qe(e,n)}}function g5(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function x5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function v5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function _5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function y5(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function M5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function S5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function b5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function jl(i){return i.version===0&&(i.compareFunction=dh,i.needsUpdate=!0),i}function w5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jl(a0):r=r0,e.setTexture2D(t||r,s)}function E5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||c0,s)}function T5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jl(o0):r=h0,e.setTextureCube(t||r,s)}function A5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||l0,s)}function C5(i){switch(i){case 5126:return c5;case 35664:return h5;case 35665:return u5;case 35666:return f5;case 35674:return d5;case 35675:return p5;case 35676:return m5;case 5124:case 35670:return g5;case 35667:case 35671:return x5;case 35668:case 35672:return v5;case 35669:case 35673:return _5;case 5125:return y5;case 36294:return M5;case 36295:return S5;case 36296:return b5;case 35678:case 36198:case 36298:case 36306:case 35682:return w5;case 35679:case 36299:case 36307:return E5;case 35680:case 36300:case 36308:case 36293:return T5;case 36289:case 36303:case 36311:case 36292:return A5}}function R5(i,t){i.uniform1fv(this.addr,t)}function I5(i,t){let e=Sr(t,this.size,2);i.uniform2fv(this.addr,e)}function P5(i,t){let e=Sr(t,this.size,3);i.uniform3fv(this.addr,e)}function L5(i,t){let e=Sr(t,this.size,4);i.uniform4fv(this.addr,e)}function F5(i,t){let e=Sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function D5(i,t){let e=Sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function N5(i,t){let e=Sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function U5(i,t){i.uniform1iv(this.addr,t)}function O5(i,t){i.uniform2iv(this.addr,t)}function B5(i,t){i.uniform3iv(this.addr,t)}function z5(i,t){i.uniform4iv(this.addr,t)}function k5(i,t){i.uniform1uiv(this.addr,t)}function H5(i,t){i.uniform2uiv(this.addr,t)}function V5(i,t){i.uniform3uiv(this.addr,t)}function G5(i,t){i.uniform4uiv(this.addr,t)}function W5(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=jl(a0):a=r0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function X5(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||c0,r[a])}function q5(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=jl(o0):a=h0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function $5(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||l0,r[a])}function Y5(i){switch(i){case 5126:return R5;case 35664:return I5;case 35665:return P5;case 35666:return L5;case 35674:return F5;case 35675:return D5;case 35676:return N5;case 5124:case 35670:return U5;case 35667:case 35671:return O5;case 35668:case 35672:return B5;case 35669:case 35673:return z5;case 5125:return k5;case 36294:return H5;case 36295:return V5;case 36296:return G5;case 35678:case 36198:case 36298:case 36306:case 35682:return W5;case 35679:case 36299:case 36307:return X5;case 35680:case 36300:case 36308:case 36293:return q5;case 36289:case 36303:case 36311:case 36292:return $5}}var wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=C5(e.type)}},Eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y5(e.type)}},Th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Mh=/(\w+)(\])?(\[|\.)?/g;function G3(i,t){i.seq.push(t),i.map[t.id]=t}function Z5(i,t,e){let n=i.name,s=n.length;for(Mh.lastIndex=0;;){let r=Mh.exec(n),a=Mh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){G3(e,c===void 0?new wh(o,i,t):new Eh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Th(o),G3(e,f)),e=f}}}var yr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Z5(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function W3(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var K5=37297,J5=0;function Q5(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var X3=new Jt;function j5(i){re._getMatrix(X3,re.workingColorSpace,i);let t=`mat3( ${X3.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case Hr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function q3(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Q5(i.getShaderSource(t),o)}else return r}function t1(i,t){let e=j5(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var e1={[ua]:"Linear",[fa]:"Reinhard",[da]:"Cineon",[Ms]:"ACESFilmic",[ma]:"AgX",[ga]:"Neutral",[pa]:"Custom"};function n1(i,t){let e=e1[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $l=new G;function i1(){re.getLuminanceCoefficients($l);let i=$l.x.toFixed(4),t=$l.y.toFixed(4),e=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function r1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function a1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Aa(i){return i!==""}function $3(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Y3(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(o1,l1)}function l1(i,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ah(e)}var c1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Z3(i){return i.replace(c1,h1)}function h1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function K3(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var u1={[_s]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function f1(i){return u1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var d1={[Zi]:"ENVMAP_MODE_REFRACTION"};function p1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":d1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var m1={[ol]:"ENVMAP_BLENDING_MULTIPLY",[p3]:"ENVMAP_BLENDING_MIX",[m3]:"ENVMAP_BLENDING_ADD"};function g1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":m1[i.combine]||"ENVMAP_BLENDING_NONE"}function x1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=f1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=p1(e),f=g1(e),u=s1(e),g=r1(r),d=s.createProgram(),_,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Aa).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Aa).join(`
`),p.length>0&&(p+=`
`)):(_=[K3(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),p=[K3(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?ne.tonemapping_pars_fragment:"",e.toneMapping!==fi?n1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,t1("linearToOutputTexel",e.outputColorSpace),i1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),a=Ah(a),a=$3(a,e),a=Y3(a,e),o=Ah(o),o=$3(o,e),o=Y3(o,e),a=Z3(a),o=Z3(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=x+_+a,v=x+p+o,M=W3(s,s.VERTEX_SHADER,y),E=W3(s,s.FRAGMENT_SHADER,v);s.attachShader(d,M),s.attachShader(d,E),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function S(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(d)||"",L=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(E)||"",D=P.trim(),U=L.trim(),V=F.trim(),B=!0,W=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,M,E);else{let k=q3(s,M,"vertex"),$=q3(s,E,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+k+`
`+$)}else D!==""?Wt("WebGLProgram: Program Info Log:",D):(U===""||V==="")&&(W=!1);W&&(C.diagnostics={runnable:B,programLog:D,vertexShader:{log:U,prefix:_},fragmentShader:{log:V,prefix:p}})}s.deleteShader(M),s.deleteShader(E),m=new yr(s,d),b=a1(s,d)}let m;this.getUniforms=function(){return m===void 0&&S(this),m};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(d,K5)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J5++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=E,this}var v1=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Rh(t),e.set(t,n)),n}},Rh=class{constructor(t){this.id=v1++,this.code=t,this.usedTimes=0}};function _1(i){return i===Ki||i===ba||i===wa}function y1(i,t,e,n,s,r){let a=new Gr,o=new Ch,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}function d(m,b,R,C,P,L){let F=C.fog,D=P.geometry,U=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,B=t.get(m.envMap||U,V),W=u[m.type],k=n.precision;m.precision!==null&&(k=n.getMaxPrecision(m.precision),k!==m.precision&&Wt("WebGLProgram.getParameters:",m.precision,"not supported, using",k,"instead."));let $=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,nt=$!==void 0?$.length:0,at=0;D.morphAttributes.position!==void 0&&(at=1),D.morphAttributes.normal!==void 0&&(at=2),D.morphAttributes.color!==void 0&&(at=3);let Tt,K,O,J;if(W){let St=mi[W];Tt=St.vertexShader,K=St.fragmentShader}else{Tt=m.vertexShader,K=m.fragmentShader;let St=o.getVertexShaderStage(m),Pt=o.getFragmentShaderStage(m);o.update(m,St,Pt),O=St.id,J=Pt.id}let j=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),ut=P.isInstancedMesh===!0,Ot=P.isBatchedMesh===!0,gt=!!m.map,Bt=!!m.matcap,yt=!!B,xt=yt&&B.isPMREMTexture===!0,Gt=!!m.aoMap,zt=!!m.lightMap,Me=!!m.bumpMap&&m.wireframe===!1,Qt=!!m.normalMap,Ce=!!m.displacementMap,Se=!!m.emissiveMap,Oe=!!m.metalnessMap,Be=!!m.roughnessMap,ze=m.anisotropy>0,H=m.clearcoat>0,qe=m.diffuseRoughness>0,be=m.dispersion>0,Te=m.retroreflectivity>0,vt=m.iridescence>0,ke=m.sheen>0,Xt=m.transmission>0,Yt=ze&&!!m.anisotropyMap,I=H&&!!m.clearcoatMap,T=H&&!!m.clearcoatNormalMap,X=H&&!!m.clearcoatRoughnessMap,lt=qe&&!!m.diffuseRoughnessMap,rt=vt&&!!m.iridescenceMap,dt=vt&&!!m.iridescenceThicknessMap,_t=ke&&!!m.sheenColorMap,it=ke&&!!m.sheenRoughnessMap,st=!!m.specularMap,pt=!!m.specularColorMap,Rt=!!m.specularIntensityMap,N=Xt&&!!m.transmissionMap,et=Xt&&!!m.thicknessMap,ct=!!m.gradientMap,ft=!!m.alphaMap,Mt=m.alphaTest>0,Et=!!m.alphaHash,Ht=!!m.extensions,ot=fi;m.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ot=i.toneMapping);let jt=xt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Nt={shaderID:W,shaderType:m.type,shaderName:m.name,vertexShader:Tt,fragmentShader:K,defines:m.defines,customVertexShaderID:O,customFragmentShaderID:J,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:k,batching:Ot,batchingColor:Ot&&P._colorsTexture!==null,instancing:ut,instancingColor:ut&&P.instanceColor!==null,instancingMorph:ut&&P.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:gt,matcap:Bt,envMap:yt,envMapMode:yt&&B.mapping,envMapPMREM:xt,envMapMaxLod:xt?jt.length-1:null,envMapSize:xt?jt[0].width:null,aoMap:Gt,lightMap:zt,bumpMap:Me,normalMap:Qt,displacementMap:Ce,emissiveMap:Se,normalMapObjectSpace:Qt&&m.normalMapType===_3,normalMapTangentSpace:Qt&&m.normalMapType===Ea,packedNormalMap:Qt&&m.normalMapType===Ea&&_1(m.normalMap.format),metalnessMap:Oe,roughnessMap:Be,anisotropy:ze,anisotropyMap:Yt,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:qe,diffuseRoughnessMap:lt,dispersion:be,retroreflection:Te,iridescence:vt,iridescenceMap:rt,iridescenceThicknessMap:dt,sheen:ke,sheenColorMap:_t,sheenRoughnessMap:it,specularMap:st,specularColorMap:pt,specularIntensityMap:Rt,transmission:Xt,transmissionMap:N,thicknessMap:et,gradientMap:ct,opaque:m.transparent===!1&&m.blending===xr&&m.alphaToCoverage===!1,alphaMap:ft,alphaTest:Mt,alphaHash:Et,combine:m.combine,mapUv:gt&&g(m.map.channel),aoMapUv:Gt&&g(m.aoMap.channel),lightMapUv:zt&&g(m.lightMap.channel),bumpMapUv:Me&&g(m.bumpMap.channel),normalMapUv:Qt&&g(m.normalMap.channel),displacementMapUv:Ce&&g(m.displacementMap.channel),emissiveMapUv:Se&&g(m.emissiveMap.channel),metalnessMapUv:Oe&&g(m.metalnessMap.channel),roughnessMapUv:Be&&g(m.roughnessMap.channel),anisotropyMapUv:Yt&&g(m.anisotropyMap.channel),clearcoatMapUv:I&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:T&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:it&&g(m.sheenRoughnessMap.channel),specularMapUv:st&&g(m.specularMap.channel),specularColorMapUv:pt&&g(m.specularColorMap.channel),specularIntensityMapUv:Rt&&g(m.specularIntensityMap.channel),transmissionMapUv:N&&g(m.transmissionMap.channel),thicknessMapUv:et&&g(m.thicknessMap.channel),alphaMapUv:ft&&g(m.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Qt||ze),vertexNormals:!!D.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(gt||ft),fog:!!F,useFog:m.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||D.attributes.normal===void 0&&Qt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Q,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:at,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:gt&&m.map.isVideoTexture===!0&&re.getTransfer(m.map.colorSpace)===xe,decodeVideoTextureEmissive:Se&&m.emissiveMap.isVideoTexture===!0&&re.getTransfer(m.emissiveMap.colorSpace)===xe,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===En,flipSided:m.side===ln,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ht&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&m.extensions.multiDraw===!0||Ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function _(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let R in m.defines)b.push(R),b.push(m.defines[R]);return m.isRawShaderMaterial===!1&&(p(b,m),x(b,m)),b.push(m.customProgramCacheKey),b.join()}function p(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function x(m,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function y(m){let b=u[m.type],R;if(b){let C=mi[b];R=Li.clone(C.uniforms)}else R=m.uniforms;return R}function v(m,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new x1(i,b,m,s),c.push(R),h.set(b,R)),R}function M(m){if(--m.usedTimes===0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function E(m){o.remove(m)}function S(){o.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:y,acquireProgram:v,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:S}}function M1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function S1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function J3(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Q3(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,d,_,p,x){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:g,material:d,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:x},i[t]=y):(y.id=u.id,y.object=u,y.geometry=g,y.material=d,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=p,y.group=x),t++,y}function l(u,g,d,_,p,x,y){y.reversedDepth===!0&&(p=-p);let v=o(u,g,d,_,p,x);d.transmission>0?n.push(v):d.transparent===!0?s.push(v):e.push(v)}function c(u,g,d,_,p,x){let y=o(u,g,d,_,p,x);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,g){e.length>1&&e.sort(u||S1),n.length>1&&n.sort(g||J3),s.length>1&&s.sort(g||J3)}function f(){for(let u=t,g=i.length;u<g;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function b1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Q3,i.set(n,[a])):s>=r.length?(a=new Q3,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function w1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new qt};break;case"SpotLight":e={position:new G,direction:new G,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function E1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var T1=0;function A1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function C1(i){let t=new w1,e=E1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new me,a=new me;function o(c){let h=0,f=0,u=0,g=0,d=0,_=0,p=0,x=0,y=0,v=0,M=0,E=0,S=0,m=0,b=0,R=0;c.sort(A1);for(let P=0,L=c.length;P<L;P++){let F=c[P],D=F.color,U=F.intensity,V=F.distance,B=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Ki?B=F.shadow.map.texture:B=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=D.r*U,f+=D.g*U,u+=D.b*U;else if(F.isSunLight){let W=t.get(F);if(W.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let k=F.shadow,$=e.get(F);$.shadowIntensity=k.intensity,$.shadowBias=k.bias,$.shadowNormalBias=k.normalBias,$.shadowRadius=k.radius,$.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[d]=$,n.sunShadowMap[d]=B;let nt=k.getViewportCount();for(let at=0;at<nt;at++)n.sunShadowMatrix[_+at]=k.getMatrix(at),n.sunShadowCascade[_+at]=k._cascadeData[at];_+=nt,d++}n.sun[g]=W,g++}else if(F.isDirectionalLight){let W=t.get(F);if(W.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let k=F.shadow,$=e.get(F);$.shadowIntensity=k.intensity,$.shadowBias=k.bias,$.shadowNormalBias=k.normalBias,$.shadowRadius=k.radius,$.shadowMapSize=k.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=F.shadow.matrix,E++}n.directional[p]=W,p++}else if(F.isSpotLight){let W=t.get(F);W.position.setFromMatrixPosition(F.matrixWorld),W.color.copy(D).multiplyScalar(U),W.distance=V,W.coneCos=Math.cos(F.angle),W.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),W.decay=F.decay,n.spot[y]=W;let k=F.shadow;if(F.map&&(n.spotLightMap[b]=F.map,b++,k.updateMatrices(F),F.castShadow&&R++),n.spotLightMatrix[y]=k.matrix,F.castShadow){let $=e.get(F);$.shadowIntensity=k.intensity,$.shadowBias=k.bias,$.shadowNormalBias=k.normalBias,$.shadowRadius=k.radius,$.shadowMapSize=k.mapSize,n.spotShadow[y]=$,n.spotShadowMap[y]=B,m++}y++}else if(F.isRectAreaLight){let W=t.get(F);W.color.copy(D).multiplyScalar(U),W.halfWidth.set(F.width*.5,0,0),W.halfHeight.set(0,F.height*.5,0),n.rectArea[v]=W,v++}else if(F.isPointLight){let W=t.get(F);if(W.color.copy(F.color).multiplyScalar(F.intensity),W.distance=F.distance,W.decay=F.decay,F.castShadow){let k=F.shadow,$=e.get(F);$.shadowIntensity=k.intensity,$.shadowBias=k.bias,$.shadowNormalBias=k.normalBias,$.shadowRadius=k.radius,$.shadowMapSize=k.mapSize,$.shadowCameraNear=k.camera.near,$.shadowCameraFar=k.camera.far,n.pointShadow[x]=$,n.pointShadowMap[x]=B,n.pointShadowMatrix[x]=F.shadow.matrix,S++}n.point[x]=W,x++}else if(F.isHemisphereLight){let W=t.get(F);W.skyColor.copy(F.color).multiplyScalar(U),W.groundColor.copy(F.groundColor).multiplyScalar(U),n.hemi[M]=W,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.sunLength!==g||C.directionalLength!==p||C.pointLength!==x||C.spotLength!==y||C.rectAreaLength!==v||C.hemiLength!==M||C.numSunShadows!==d||C.numDirectionalShadows!==E||C.numPointShadows!==S||C.numSpotShadows!==m||C.numSpotMaps!==b)&&(n.sun.length=g,n.directional.length=p,n.spot.length=y,n.rectArea.length=v,n.point.length=x,n.hemi.length=M,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,C.sunLength=g,C.directionalLength=p,C.pointLength=x,C.spotLength=y,C.rectAreaLength=v,C.hemiLength=M,C.numSunShadows=d,C.numDirectionalShadows=E,C.numPointShadows=S,C.numSpotShadows=m,C.numSpotMaps=b,n.version=T1++)}function l(c,h){let f=0,u=0,g=0,d=0,_=0,p=0,x=h.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let M=c[y];if(M.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(x),f++}else if(M.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),u++}else if(M.isSpotLight){let E=n.spot[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),d++}else if(M.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let E=n.point[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(x),g++}else if(M.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(x),p++}}}return{setup:o,setupView:l,state:n}}function j3(i){let t=new C1(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function R1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new j3(i),t.set(s,[o])):r>=a.length?(o=new j3(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var I1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P1=`uniform sampler2D shadow_pass;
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
}`,L1=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],F1=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],t0=new me,Ta=new G,Sh=new G;function D1(i,t,e){let n=new Wi,s=new kt,r=new kt,a=new de,o=new $o,l=new Yo,c={},h=e.maxTextureSize,f={[ui]:ln,[ln]:ui,[En]:En},u=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:I1,fragmentShader:P1}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let d=new Ve;d.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Fe(d,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_s;let x=this.type;this.render=function(S,m,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Zu&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_s);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ri),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=x!==this.type;F&&m.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=S.length;D<U;D++){let V=S[D],B=V.shadow;if(B===void 0){Wt("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let W=B.getFrameExtents();s.multiply(W),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,B.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=k,B.map===null||F===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===gr){if(V.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ke(s.x,s.y,{format:Ki,type:cn,minFilter:bn,magFilter:bn,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new Ci(s.x,s.y,Ln),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=li,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=we,B.map.depthTexture.magFilter=we}else V.isPointLight?(B.map=new Ca(s.x),B.map.depthTexture=new Qr(s.x,ei)):(B.map=new Ke(s.x,s.y),B.map.depthTexture=new Ci(s.x,s.y,ei)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=li,this.type===_s?(B.map.depthTexture.compareFunction=k?fh:uh,B.map.depthTexture.minFilter=bn,B.map.depthTexture.magFilter=bn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=we,B.map.depthTexture.magFilter=we);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let $=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,b);let nt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let at=0;at<$;at++){let Tt=B.getCamera(at);if(V.isPointLight){let K=B.camera,O=B.matrix,J=V.distance||K.far;J!==K.far&&(K.far=J,K.updateProjectionMatrix()),Ta.setFromMatrixPosition(V.matrixWorld),K.position.copy(Ta),Sh.copy(K.position),Sh.add(L1[at]),K.up.copy(F1[at]),K.lookAt(Sh),K.updateMatrixWorld(),O.makeTranslation(-Ta.x,-Ta.y,-Ta.z),t0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),B._frustum.setFromProjectionMatrix(t0,K.coordinateSystem,K.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,at),i.clear();else{at===0&&(i.setRenderTarget(B.map),i.clear());let K=B.getViewport(at);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),L.viewport(a)}n=B.getFrustum(at),M(m,b,Tt,V,nt,this.type)}B.isPointLightShadow!==!0&&this.type===gr&&y(B,b),B.needsUpdate=!1}x=this.type,p.needsUpdate=!1,i.setRenderTarget(R,C,P)};function y(S,m){let b=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ke(s.x,s.y,{format:Ki,type:cn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(m,null,b,u,_,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(m,null,b,g,_,null)}function v(S,m,b,R){let C=null,P=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)C=P;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let L=C.uuid,F=m.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let U=D[F];U===void 0&&(U=C.clone(),D[F]=U,m.addEventListener("dispose",E)),C=U}if(C.visible=m.visible,C.wireframe=m.wireframe,R===gr?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:f[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let L=i.properties.get(C);L.light=b}return C}function M(S,m,b,R,C,P){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===gr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let D=t.update(S),U=S.material;if(Array.isArray(U)){let V=D.groups;for(let B=0,W=V.length;B<W;B++){let k=V[B],$=U[k.materialIndex];if($&&$.visible){let nt=v(S,$,R,P);S.onBeforeShadow(i,S,m,b,D,nt,k),i.renderBufferDirect(b,null,D,nt,S,k),S.onAfterShadow(i,S,m,b,D,nt,k)}}}else if(U.visible){let V=v(S,U,R,P);S.onBeforeShadow(i,S,m,b,D,V,null),i.renderBufferDirect(b,null,D,V,S,null),S.onAfterShadow(i,S,m,b,D,V,null)}}let F=S.children;for(let D=0,U=F.length;D<U;D++)M(F[D],m,b,R,C,P)}function E(S){S.target.removeEventListener("dispose",E);for(let b in c){let R=c[b],C=S.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function N1(i,t){function e(){let N=!1,et=new de,ct=null,ft=new de(0,0,0,0);return{setMask:function(Mt){ct!==Mt&&!N&&(i.colorMask(Mt,Mt,Mt,Mt),ct=Mt)},setLocked:function(Mt){N=Mt},setClear:function(Mt,Et,Ht,ot,jt){jt===!0&&(Mt*=ot,Et*=ot,Ht*=ot),et.set(Mt,Et,Ht,ot),ft.equals(et)===!1&&(i.clearColor(Mt,Et,Ht,ot),ft.copy(et))},reset:function(){N=!1,ct=null,ft.set(-1,0,0,0)}}}function n(){let N=!1,et=!1,ct=null,ft=null,Mt=null;return{setReversed:function(Et){if(et!==Et){let Ht=t.get("EXT_clip_control");Et?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),et=Et;let ot=Mt;Mt=null,this.setClear(ot)}},getReversed:function(){return et},setTest:function(Et){Et?Q(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(Et){ct!==Et&&!N&&(i.depthMask(Et),ct=Et)},setFunc:function(Et){if(et&&(Et=I3[Et]),ft!==Et){switch(Et){case Ro:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Po:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case Lo:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Do:i.depthFunc(i.GREATER);break;case No:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=Et}},setLocked:function(Et){N=Et},setClear:function(Et){Mt!==Et&&(Mt=Et,et&&(Et=1-Et),i.clearDepth(Et))},reset:function(){N=!1,ct=null,ft=null,Mt=null,et=!1}}}function s(){let N=!1,et=null,ct=null,ft=null,Mt=null,Et=null,Ht=null,ot=null,jt=null;return{setTest:function(Nt){N||(Nt?Q(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(Nt){et!==Nt&&!N&&(i.stencilMask(Nt),et=Nt)},setFunc:function(Nt,St,Pt){(ct!==Nt||ft!==St||Mt!==Pt)&&(i.stencilFunc(Nt,St,Pt),ct=Nt,ft=St,Mt=Pt)},setOp:function(Nt,St,Pt){(Et!==Nt||Ht!==St||ot!==Pt)&&(i.stencilOp(Nt,St,Pt),Et=Nt,Ht=St,ot=Pt)},setLocked:function(Nt){N=Nt},setClear:function(Nt){jt!==Nt&&(i.clearStencil(Nt),jt=Nt)},reset:function(){N=!1,et=null,ct=null,ft=null,Mt=null,Et=null,Ht=null,ot=null,jt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},g=new WeakMap,d=[],_=null,p=!1,x=null,y=null,v=null,M=null,E=null,S=null,m=null,b=new qt(0,0,0),R=0,C=!1,P=null,L=null,F=null,D=null,U=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,W=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=W>=2);let $=null,nt={},at=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),K=new de().fromArray(at),O=new de().fromArray(Tt);function J(N,et,ct,ft){let Mt=new Uint8Array(4),Et=i.createTexture();i.bindTexture(N,Et),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<ct;Ht++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(et+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return Et}let j={};j[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(nr),Qt(!1),Ce(Qc),Q(i.CULL_FACE),zt(Ri);function Q(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ut(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ot(N,et){return N===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===et&&u[i.READ_FRAMEBUFFER]===et?!1:(i.bindFramebuffer(i.FRAMEBUFFER,et),u[i.DRAW_FRAMEBUFFER]=et,u[i.READ_FRAMEBUFFER]=et,!0):u[N]===et?!1:(i.bindFramebuffer(N,et),u[N]=et,!0)}function gt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),u[N]||null}function Bt(N,et){let ct=d,ft=!1;if(N){ct=g.get(et),ct===void 0&&(ct=[],g.set(et,ct));let Mt=N.textures;if(ct.length!==Mt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,Ht=Mt.length;Et<Ht;Et++)ct[Et]=i.COLOR_ATTACHMENT0+Et;ct.length=Mt.length,ft=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,ft=!0);ft&&i.drawBuffers(ct)}function yt(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let xt={[ys]:i.FUNC_ADD,[Ju]:i.FUNC_SUBTRACT,[Qu]:i.FUNC_REVERSE_SUBTRACT};xt[ju]=i.MIN,xt[t3]=i.MAX;let Gt={[e3]:i.ZERO,[n3]:i.ONE,[i3]:i.SRC_COLOR,[eh]:i.SRC_ALPHA,[c3]:i.SRC_ALPHA_SATURATE,[o3]:i.DST_COLOR,[r3]:i.DST_ALPHA,[s3]:i.ONE_MINUS_SRC_COLOR,[nh]:i.ONE_MINUS_SRC_ALPHA,[l3]:i.ONE_MINUS_DST_COLOR,[a3]:i.ONE_MINUS_DST_ALPHA,[h3]:i.CONSTANT_COLOR,[u3]:i.ONE_MINUS_CONSTANT_COLOR,[f3]:i.CONSTANT_ALPHA,[d3]:i.ONE_MINUS_CONSTANT_ALPHA};function zt(N,et,ct,ft,Mt,Et,Ht,ot,jt,Nt){if(N===Ri){p===!0&&(ut(i.BLEND),p=!1);return}if(p===!1&&(Q(i.BLEND),p=!0),N!==Ku){if(N!==x||Nt!==C){if((y!==ys||E!==ys)&&(i.blendEquation(i.FUNC_ADD),y=ys,E=ys),Nt)switch(N){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ha:i.blendFunc(i.ONE,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case th:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",N);break}else switch(N){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ha:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jc:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case th:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",N);break}v=null,M=null,S=null,m=null,b.set(0,0,0),R=0,x=N,C=Nt}return}Mt=Mt||et,Et=Et||ct,Ht=Ht||ft,(et!==y||Mt!==E)&&(i.blendEquationSeparate(xt[et],xt[Mt]),y=et,E=Mt),(ct!==v||ft!==M||Et!==S||Ht!==m)&&(i.blendFuncSeparate(Gt[ct],Gt[ft],Gt[Et],Gt[Ht]),v=ct,M=ft,S=Et,m=Ht),(ot.equals(b)===!1||jt!==R)&&(i.blendColor(ot.r,ot.g,ot.b,jt),b.copy(ot),R=jt),x=N,C=!1}function Me(N,et){N.side===En?ut(i.CULL_FACE):Q(i.CULL_FACE);let ct=N.side===ln;et&&(ct=!ct),Qt(ct),N.blending===xr&&N.transparent===!1?zt(Ri):zt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ft=N.stencilWrite;o.setTest(ft),ft&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Oe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(N){P!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),P=N)}function Ce(N){N!==$u?(Q(i.CULL_FACE),N!==L&&(N===Qc?i.cullFace(i.BACK):N===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),L=N}function Se(N){N!==F&&(B&&i.lineWidth(N),F=N)}function Oe(N,et,ct){N?(Q(i.POLYGON_OFFSET_FILL),(D!==et||U!==ct)&&(D=et,U=ct,a.getReversed()&&(et=-et,ct=-ct),i.polygonOffset(et,ct))):ut(i.POLYGON_OFFSET_FILL)}function Be(N){N?Q(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function ze(N){N===void 0&&(N=i.TEXTURE0+V-1),$!==N&&(i.activeTexture(N),$=N)}function H(N,et,ct){ct===void 0&&($===null?ct=i.TEXTURE0+V-1:ct=$);let ft=nt[ct];ft===void 0&&(ft={type:void 0,texture:void 0},nt[ct]=ft),(ft.type!==N||ft.texture!==et)&&($!==ct&&(i.activeTexture(ct),$=ct),i.bindTexture(N,et||j[N]),ft.type=N,ft.texture=et)}function qe(){let N=nt[$];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(N){Zt("WebGLState:",N)}}function Te(){try{i.compressedTexImage3D(...arguments)}catch(N){Zt("WebGLState:",N)}}function vt(){try{i.texSubImage2D(...arguments)}catch(N){Zt("WebGLState:",N)}}function ke(){try{i.texSubImage3D(...arguments)}catch(N){Zt("WebGLState:",N)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Zt("WebGLState:",N)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Zt("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){Zt("WebGLState:",N)}}function T(){try{i.texStorage3D(...arguments)}catch(N){Zt("WebGLState:",N)}}function X(){try{i.texImage2D(...arguments)}catch(N){Zt("WebGLState:",N)}}function lt(){try{i.texImage3D(...arguments)}catch(N){Zt("WebGLState:",N)}}function rt(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function dt(N,et){f[N]!==et&&(i.pixelStorei(N,et),f[N]=et)}function _t(N){K.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),K.copy(N))}function it(N){O.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),O.copy(N))}function st(N,et){let ct=c.get(et);ct===void 0&&(ct=new WeakMap,c.set(et,ct));let ft=ct.get(N);ft===void 0&&(ft=i.getUniformBlockIndex(et,N.name),i.uniformBlockBinding(et,ft,ft),ct.set(N,ft))}function pt(N,et,ct){let Mt=c.get(et).get(N);l[Mt]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,ct),l[Mt]=ct)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},$=null,nt={},u={},l={},g=new WeakMap,d=[],_=null,p=!1,x=null,y=null,v=null,M=null,E=null,S=null,m=null,b=new qt(0,0,0),R=0,C=!1,P=null,L=null,F=null,D=null,U=null,K.set(0,0,i.canvas.width,i.canvas.height),O.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:ut,bindFramebuffer:Ot,getBoundFramebuffer:gt,drawBuffers:Bt,useProgram:yt,setBlending:zt,setMaterial:Me,setFlipSided:Qt,setCullFace:Ce,setLineWidth:Se,setPolygonOffset:Oe,setScissorTest:Be,activeTexture:ze,bindTexture:H,unbindTexture:qe,compressedTexImage2D:be,compressedTexImage3D:Te,texImage2D:X,texImage3D:lt,pixelStorei:dt,getParameter:rt,updateUBOMapping:st,uniformBlockBinding:pt,texStorage2D:I,texStorage3D:T,texSubImage2D:vt,texSubImage3D:ke,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Yt,scissor:_t,viewport:it,reset:Rt}}function U1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,f=new Set,u,g=new WeakMap,d=new Set,_=new FinalizationRegistry(I=>d.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,T){return p?new OffscreenCanvas(I,T):sr("canvas")}function y(I,T,X){let lt=1,rt=Yt(I);if((rt.width>X||rt.height>X)&&(lt=X/Math.max(rt.width,rt.height)),lt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let dt=Math.floor(lt*rt.width),_t=Math.floor(lt*rt.height);u===void 0&&(u=x(dt,_t));let it=T?x(dt,_t):u;return it.width=dt,it.height=_t,it.getContext("2d").drawImage(I,0,0,dt,_t),Wt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+dt+"x"+_t+")."),it}else return"data"in I&&Wt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),I;return I}function v(I){return I.type===Ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,T,X,lt,rt,dt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let _t;lt&&(_t=t.get("EXT_texture_norm16"),_t||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=T;if(T===i.RED&&(X===i.FLOAT&&(it=i.R32F),X===i.HALF_FLOAT&&(it=i.R16F),X===i.UNSIGNED_BYTE&&(it=i.R8),X===i.UNSIGNED_SHORT&&_t&&(it=_t.R16_EXT),X===i.SHORT&&_t&&(it=_t.R16_SNORM_EXT)),T===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.R8UI),X===i.UNSIGNED_SHORT&&(it=i.R16UI),X===i.UNSIGNED_INT&&(it=i.R32UI),X===i.BYTE&&(it=i.R8I),X===i.SHORT&&(it=i.R16I),X===i.INT&&(it=i.R32I)),T===i.RG&&(X===i.FLOAT&&(it=i.RG32F),X===i.HALF_FLOAT&&(it=i.RG16F),X===i.UNSIGNED_BYTE&&(it=i.RG8),X===i.UNSIGNED_SHORT&&_t&&(it=_t.RG16_EXT),X===i.SHORT&&_t&&(it=_t.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RG8UI),X===i.UNSIGNED_SHORT&&(it=i.RG16UI),X===i.UNSIGNED_INT&&(it=i.RG32UI),X===i.BYTE&&(it=i.RG8I),X===i.SHORT&&(it=i.RG16I),X===i.INT&&(it=i.RG32I)),T===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGB8UI),X===i.UNSIGNED_SHORT&&(it=i.RGB16UI),X===i.UNSIGNED_INT&&(it=i.RGB32UI),X===i.BYTE&&(it=i.RGB8I),X===i.SHORT&&(it=i.RGB16I),X===i.INT&&(it=i.RGB32I)),T===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),X===i.UNSIGNED_INT&&(it=i.RGBA32UI),X===i.BYTE&&(it=i.RGBA8I),X===i.SHORT&&(it=i.RGBA16I),X===i.INT&&(it=i.RGBA32I)),T===i.RGB&&(X===i.UNSIGNED_SHORT&&_t&&(it=_t.RGB16_EXT),X===i.SHORT&&_t&&(it=_t.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),T===i.RGBA){let st=dt?Hr:re.getTransfer(rt);X===i.FLOAT&&(it=i.RGBA32F),X===i.HALF_FLOAT&&(it=i.RGBA16F),X===i.UNSIGNED_BYTE&&(it=st===xe?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&_t&&(it=_t.RGBA16_EXT),X===i.SHORT&&_t&&(it=_t.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function m(I,T){let X;return I?T===null||T===ei||T===bs?X=i.DEPTH24_STENCIL8:T===Ln?X=i.DEPTH32F_STENCIL8:T===vr&&(X=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ei||T===bs?X=i.DEPTH_COMPONENT24:T===Ln?X=i.DEPTH_COMPONENT32F:T===vr&&(X=i.DEPTH_COMPONENT16),X}function b(I,T){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==we&&I.minFilter!==bn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){let T=new WeakRef(I);n.get(I).__ref=T,d.add(T),_.register(I,T,T)}function C(I){let T=n.get(I).__ref;T!==void 0&&(d.delete(T),_.unregister(T))}function P(I){F(I.target)}function L(I){D(I.target)}function F(I){I.removeEventListener("dispose",P),C(I),V(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function D(I){I.removeEventListener("dispose",L),C(I),W(I)}function U(){for(let I of d){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):F(T))}d.clear(),f.clear()}function V(I){let T=n.get(I);if(T.__webglInit===void 0)return;let X=I.source,lt=g.get(X);if(lt){let rt=lt[T.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&B(I),Object.keys(lt).length===0&&g.delete(X)}n.remove(I)}function B(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let X=I.source,lt=g.get(X);delete lt[T.__cacheKey],a.memory.textures--}function W(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=I.depthTexture;if(X&&X.renderTarget===I&&F(X),I.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(T.__webglFramebuffer[rt]))for(let dt=0;dt<T.__webglFramebuffer[rt].length;dt++)i.deleteFramebuffer(T.__webglFramebuffer[rt][dt]);else i.deleteFramebuffer(T.__webglFramebuffer[rt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[rt])}else{if(Array.isArray(T.__webglFramebuffer))for(let rt=0;rt<T.__webglFramebuffer.length;rt++)i.deleteFramebuffer(T.__webglFramebuffer[rt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let rt=0;rt<T.__webglColorRenderbuffer.length;rt++)T.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[rt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let lt=I.textures;for(let rt=0,dt=lt.length;rt<dt;rt++){let _t=n.get(lt[rt]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),a.memory.textures--),n.remove(lt[rt])}n.remove(I)}let k=0;function $(){k=0}function nt(){return k}function at(I){k=I}function Tt(){let I=k;return I>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,I}function K(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function O(I,T){let X=n.get(I);if(I.isVideoTexture&&ke(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let lt=I.image;if(lt===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(X,I,T);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+T)}function J(I,T){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){zt(X,I,T);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+T)}function j(I,T){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){zt(X,I,T);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+T)}function Q(I,T){let X=n.get(I);if(I.version>0&&X.__version!==I.version){Me(X,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+T)}let ut={[Uo]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[Oo]:i.MIRRORED_REPEAT},Ot={[we]:i.NEAREST,[ll]:i.NEAREST_MIPMAP_NEAREST,[sh]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[x3]:i.LINEAR_MIPMAP_NEAREST,[Ss]:i.LINEAR_MIPMAP_LINEAR},gt={[M3]:i.NEVER,[dh]:i.ALWAYS,[S3]:i.LESS,[uh]:i.LEQUAL,[b3]:i.EQUAL,[fh]:i.GEQUAL,[w3]:i.GREATER,[E3]:i.NOTEQUAL};function Bt(I,T){let X=T.magFilter,lt=T.minFilter;if(T.type===Ln&&T.format!==li&&T.format!==di&&t.has("OES_texture_float_linear")===!1&&((X!==we||lt!==we&&lt!==ll)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=we,lt=lt!==we&&lt!==bn&&T.mipmaps.length>0?ll:we),i.texParameteri(I,i.TEXTURE_WRAP_S,ut[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ut[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ut[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ot[X]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ot[lt]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,gt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===we||T.minFilter!==sh&&T.minFilter!==Ss||T.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function yt(I,T){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",P),R(T));let lt=T.source,rt=g.get(lt);rt===void 0&&(rt={},g.set(lt,rt));let dt=K(T);if(dt!==I.__cacheKey){rt[dt]===void 0&&(rt[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),rt[dt].usedTimes++;let _t=rt[I.__cacheKey];_t!==void 0&&(rt[I.__cacheKey].usedTimes--,_t.usedTimes===0&&B(T)),I.__cacheKey=dt,I.__webglTexture=rt[dt].texture}return X}function xt(I,T,X){return Math.floor(Math.floor(I/X)/T)}function Gt(I,T,X,lt){let dt=I.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,X,lt,T.data);else{dt.sort((Rt,N)=>Rt.start-N.start);let _t=0;for(let Rt=1;Rt<dt.length;Rt++){let N=dt[_t],et=dt[Rt],ct=N.start+N.count,ft=xt(et.start,T.width,4),Mt=xt(N.start,T.width,4);et.start<=ct+1&&ft===Mt&&xt(et.start+et.count-1,T.width,4)===ft?N.count=Math.max(N.count,et.start+et.count-N.start):(++_t,dt[_t]=et)}dt.length=_t+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Rt=0,N=dt.length;Rt<N;Rt++){let et=dt[Rt],ct=Math.floor(et.start/4),ft=Math.ceil(et.count/4),Mt=ct%T.width,Et=Math.floor(ct/T.width),Ht=ft,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(i.TEXTURE_2D,0,Mt,Et,Ht,ot,X,lt,T.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function zt(I,T,X){let lt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(lt=i.TEXTURE_3D);let rt=yt(I,T),dt=T.source;e.bindTexture(lt,I.__webglTexture,i.TEXTURE0+X);let _t=n.get(dt);if(dt.version!==_t.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ot=re.getPrimaries(re.workingColorSpace),jt=T.colorSpace===Pi?null:re.getPrimaries(T.colorSpace),Nt=T.colorSpace===Pi||ot===jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let st=y(T.image,!1,s.maxTextureSize);st=Xt(T,st);let pt=r.convert(T.format,T.colorSpace),Rt=r.convert(T.type),N=S(T.internalFormat,pt,Rt,T.normalized,T.colorSpace,T.isVideoTexture);Bt(lt,T);let et,ct=T.mipmaps,ft=T.isVideoTexture!==!0,Mt=_t.__version===void 0||rt===!0,Et=dt.dataReady,Ht=b(T,st);if(T.isDepthTexture)N=m(T.format===di,T.type),Mt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,N,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,N,st.width,st.height,0,pt,Rt,null));else if(T.isDataTexture)if(ct.length>0){ft&&Mt&&e.texStorage2D(i.TEXTURE_2D,Ht,N,ct[0].width,ct[0].height);for(let ot=0,jt=ct.length;ot<jt;ot++)et=ct[ot],ft?Et&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,et.width,et.height,pt,Rt,et.data):e.texImage2D(i.TEXTURE_2D,ot,N,et.width,et.height,0,pt,Rt,et.data);T.generateMipmaps=!1}else ft?(Mt&&e.texStorage2D(i.TEXTURE_2D,Ht,N,st.width,st.height),Et&&Gt(T,st,pt,Rt)):e.texImage2D(i.TEXTURE_2D,0,N,st.width,st.height,0,pt,Rt,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ft&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,N,ct[0].width,ct[0].height,st.depth);for(let ot=0,jt=ct.length;ot<jt;ot++)if(et=ct[ot],T.format!==Gn)if(pt!==null)if(ft){if(Et)if(T.layerUpdates.size>0){let Nt=yh(et.width,et.height,T.format,T.type);for(let St of T.layerUpdates){let Pt=et.data.subarray(St*Nt/et.data.BYTES_PER_ELEMENT,(St+1)*Nt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,St,et.width,et.height,1,pt,Pt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,et.width,et.height,st.depth,pt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,N,et.width,et.height,st.depth,0,et.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,et.width,et.height,st.depth,pt,Rt,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,N,et.width,et.height,st.depth,0,pt,Rt,et.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ft&&Mt&&e.texStorage2D(i.TEXTURE_2D,Ht,N,ct[0].width,ct[0].height);for(let ot=0,jt=ct.length;ot<jt;ot++)et=ct[ot],T.format!==Gn?pt!==null?ft?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,et.width,et.height,pt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,N,et.width,et.height,0,et.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Et&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,et.width,et.height,pt,Rt,et.data):e.texImage2D(i.TEXTURE_2D,ot,N,et.width,et.height,0,pt,Rt,et.data)}else if(T.isDataArrayTexture)if(ft){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,N,st.width,st.height,st.depth),Et)if(T.layerUpdates.size>0){let ot=yh(st.width,st.height,T.format,T.type);for(let jt of T.layerUpdates){let Nt=st.data.subarray(jt*ot/st.data.BYTES_PER_ELEMENT,(jt+1)*ot/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,st.width,st.height,1,pt,Rt,Nt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,pt,Rt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,st.width,st.height,st.depth,0,pt,Rt,st.data);else if(T.isData3DTexture)ft?(Mt&&e.texStorage3D(i.TEXTURE_3D,Ht,N,st.width,st.height,st.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,pt,Rt,st.data)):e.texImage3D(i.TEXTURE_3D,0,N,st.width,st.height,st.depth,0,pt,Rt,st.data);else if(T.isFramebufferTexture){if(Mt)if(ft)e.texStorage2D(i.TEXTURE_2D,Ht,N,st.width,st.height);else{let ot=st.width,jt=st.height;for(let Nt=0;Nt<Ht;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,N,ot,jt,0,pt,Rt,null),ot>>=1,jt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==ot){ot.appendChild(st),f.add(T),ot.onpaint=Pt=>{let Re=Pt.changedElements;for(let rn of f)Re.includes(rn.image)&&(rn.needsUpdate=!0)},ot.requestPaint();return}let jt;try{jt=ot.getElementImageDefaultSize(st)}catch(Pt){if(Pt.name!=="InvalidStateError")throw Pt;ot.requestPaint();return}let Nt=Math.ceil(jt.width),St=Math.ceil(jt.height);if(Nt===0||St===0)return;(Mt||I.__width!==Nt||I.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Nt,I.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,st,{width:Nt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(ft&&Mt){let ot=Yt(ct[0]);e.texStorage2D(i.TEXTURE_2D,Ht,N,ot.width,ot.height)}for(let ot=0,jt=ct.length;ot<jt;ot++)et=ct[ot],ft?Et&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,pt,Rt,et):e.texImage2D(i.TEXTURE_2D,ot,N,pt,Rt,et);T.generateMipmaps=!1}else if(ft){if(Mt){let ot=Yt(st);e.texStorage2D(i.TEXTURE_2D,Ht,N,ot.width,ot.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Rt,st)}else e.texImage2D(i.TEXTURE_2D,0,N,pt,Rt,st);v(T)&&T.mipmapsAutoUpdate===!0&&M(lt),_t.__version=dt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Me(I,T,X){if(T.image.length!==6)return;let lt=yt(I,T),rt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let dt=n.get(rt);if(rt.version!==dt.__version||lt===!0){e.activeTexture(i.TEXTURE0+X);let _t=re.getPrimaries(re.workingColorSpace),it=T.colorSpace===Pi?null:re.getPrimaries(T.colorSpace),st=T.colorSpace===Pi||_t===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let pt=T.isCompressedTexture||T.image[0].isCompressedTexture,Rt=T.image[0]&&T.image[0].isDataTexture,N=[];for(let St=0;St<6;St++)!pt&&!Rt?N[St]=y(T.image[St],!0,s.maxCubemapSize):N[St]=Rt?T.image[St].image:T.image[St],N[St]=Xt(T,N[St]);let et=N[0],ct=r.convert(T.format,T.colorSpace),ft=r.convert(T.type),Mt=S(T.internalFormat,ct,ft,T.normalized,T.colorSpace),Et=T.isVideoTexture!==!0,Ht=dt.__version===void 0||lt===!0,ot=rt.dataReady,jt=b(T,et);Bt(i.TEXTURE_CUBE_MAP,T);let Nt;if(T.isDepthTexture){if(Mt=m(T.format===di,T.type),Ht)if(Et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,et.width,et.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,et.width,et.height,0,ct,ft,null)}else if(pt){Et&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,Mt,et.width,et.height);for(let St=0;St<6;St++){Nt=N[St].mipmaps;for(let Pt=0;Pt<Nt.length;Pt++){let Re=Nt[Pt];T.format!==Gn?ct!==null?Et?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pt,0,0,Re.width,Re.height,ct,Re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pt,Mt,Re.width,Re.height,0,Re.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pt,0,0,Re.width,Re.height,ct,ft,Re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pt,Mt,Re.width,Re.height,0,ct,ft,Re.data)}}}else{if(Nt=T.mipmaps,Et&&Ht){Nt.length>0&&jt++;let St=Yt(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,Mt,St.width,St.height)}for(let St=0;St<6;St++)if(Rt){Et?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,N[St].width,N[St].height,ct,ft,N[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,N[St].width,N[St].height,0,ct,ft,N[St].data);for(let Pt=0;Pt<Nt.length;Pt++){let rn=Nt[Pt].image[St].image;Et?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pt+1,0,0,rn.width,rn.height,ct,ft,rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pt+1,Mt,rn.width,rn.height,0,ct,ft,rn.data)}}else{Et?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ct,ft,N[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,ct,ft,N[St]);for(let Pt=0;Pt<Nt.length;Pt++){let Re=Nt[Pt];Et?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pt+1,0,0,ct,ft,Re.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Pt+1,Mt,ct,ft,Re.image[St])}}}v(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),dt.__version=rt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Qt(I,T,X,lt,rt,dt){let _t=r.convert(X.format,X.colorSpace),it=r.convert(X.type),st=S(X.internalFormat,_t,it,X.normalized,X.colorSpace),pt=n.get(T),Rt=n.get(X);if(Rt.__renderTarget=T,!pt.__hasExternalTextures){let N=Math.max(1,T.width>>dt),et=Math.max(1,T.height>>dt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,dt,st,N,et,T.depth,0,_t,it,null):e.texImage2D(rt,dt,st,N,et,0,_t,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),vt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,rt,Rt.__webglTexture,0,Te(T)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,rt,Rt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(I,T,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let lt=T.depthTexture,rt=lt&&lt.isDepthTexture?lt.type:null,dt=m(T.stencilBuffer,rt),_t=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(T),dt,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(T),dt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,dt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,I)}else{let lt=T.textures;for(let rt=0;rt<lt.length;rt++){let dt=lt[rt],_t=r.convert(dt.format,dt.colorSpace),it=r.convert(dt.type),st=S(dt.internalFormat,_t,it,dt.normalized,dt.colorSpace);vt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(T),st,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(T),st,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,st,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(I,T,X){let lt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(T.depthTexture);rt.__renderTarget=T;let dt=lt?T.depthTexture.image[0]:T.depthTexture.image;(!rt.__webglTexture||dt.width!==T.width||dt.height!==T.height)&&(dt.width=T.width,dt.height=T.height,T.depthTexture.needsUpdate=!0),lt?Q(T.depthTexture,0):O(T.depthTexture,0);let _t=rt.__webglTexture,it=Te(T),st=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,pt=T.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===li)vt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,st,_t,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,pt,st,_t,0);else if(T.depthTexture.format===di)vt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,st,_t,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,pt,st,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Oe(I){let T=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let lt=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),lt){let rt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,lt.removeEventListener("dispose",rt)};lt.addEventListener("dispose",rt),T.__depthDisposeCallback=rt}T.__boundDepthTexture=lt}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let lt=0;lt<6;lt++)Se(T.__webglFramebuffer[lt],I,lt);else I.texture.mipmaps.length>0?Se(T.__webglFramebuffer[0],I,0):Se(T.__webglFramebuffer,I,0);else if(X){T.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[lt]),T.__webglDepthbuffer[lt]===void 0)T.__webglDepthbuffer[lt]=i.createRenderbuffer(),Ce(T.__webglDepthbuffer[lt],I,!1);else{let rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,dt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ce(T.__webglDepthbuffer,I,!1);else{let rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(I,T,X){let lt=n.get(I);T!==void 0&&Qt(lt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Oe(I)}function ze(I){let T=I.texture,X=n.get(I),lt=n.get(T);I.addEventListener("dispose",L),R(I);let rt=I.textures,dt=I.isWebGLCubeRenderTarget===!0,_t=rt.length>1;if(_t||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=T.version,a.memory.textures++),dt){X.__webglFramebuffer=[];for(let it=0;it<6;it++)if(T.mipmaps.length>0){X.__webglFramebuffer[it]=[];for(let st=0;st<T.mipmaps.length;st++)X.__webglFramebuffer[it][st]=i.createFramebuffer()}else X.__webglFramebuffer[it]=i.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let it=0;it<T.mipmaps.length;it++)X.__webglFramebuffer[it]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(_t)for(let it=0,st=rt.length;it<st;it++){let pt=n.get(rt[it]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&vt(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let it=0;it<rt.length;it++){let st=rt[it];X.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[it]);let pt=r.convert(st.format,st.colorSpace),Rt=r.convert(st.type),N=S(st.internalFormat,pt,Rt,st.normalized,st.colorSpace,I.isXRRenderTarget===!0),et=Te(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,X.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,T);for(let it=0;it<6;it++)if(T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)Qt(X.__webglFramebuffer[it][st],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else Qt(X.__webglFramebuffer[it],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);v(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let it=0,st=rt.length;it<st;it++){let pt=rt[it],Rt=n.get(pt),N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Rt.__webglTexture),Bt(N,pt),Qt(X.__webglFramebuffer,I,pt,i.COLOR_ATTACHMENT0+it,N,0),v(pt)&&M(N)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(it=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,lt.__webglTexture),Bt(it,T),T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)Qt(X.__webglFramebuffer[st],I,T,i.COLOR_ATTACHMENT0,it,st);else Qt(X.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,it,0);v(T)?M(it):T.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Oe(I)}function H(I){let T=I.textures;for(let X=0,lt=T.length;X<lt;X++){let rt=T[X];if(v(rt)&&rt.mipmapsAutoUpdate===!0){let dt=E(I),_t=n.get(rt).__webglTexture;e.bindTexture(dt,_t),M(dt),e.unbindTexture()}}}let qe=[];function be(I){if(I.samples>0){if(vt(I)===!1){let T=I.textures,X=I.width,lt=I.height,rt=i.COLOR_BUFFER_BIT,dt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(I),it=T.length>1;if(it)for(let pt=0;pt<T.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let pt=0;pt<T.length;pt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[pt]);let Rt=n.get(T[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,X,lt,0,0,X,lt,rt,i.NEAREST),l===!0&&(qe.length=0,qe.push(i.COLOR_ATTACHMENT0+pt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&qe.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let pt=0;pt<T.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[pt]);let Rt=n.get(T[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Te(I){return Math.min(s.maxSamples,I.samples)}function vt(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ke(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Xt(I,T){let X=I.colorSpace,lt=I.format,rt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==kr&&X!==Pi&&(re.getTransfer(X)===xe?(lt!==Gn||rt!==An)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",X)),T}function Yt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Tt,this.resetTextureUnits=$,this.getTextureUnits=nt,this.setTextureUnits=at,this.setTexture2D=O,this.setTexture2DArray=J,this.setTexture3D=j,this.setTextureCube=Q,this.rebindTextures=Be,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=Qt,this.useMultisampledRTT=vt,this.dispose=U}function O1(i,t){function e(n,s=Pi){let r,a=re.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rh)return i.BYTE;if(n===ah)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===cl)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===cn)return i.HALF_FLOAT;if(n===ch)return i.ALPHA;if(n===hh)return i.RGB;if(n===Gn)return i.RGBA;if(n===li)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===ws)return i.RED;if(n===fl)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===dl)return i.RG_INTEGER;if(n===pl)return i.RGBA_INTEGER;if(n===_a||n===ya||n===Ma||n===Sa)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ml||n===gl||n===xl||n===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===yl||n===Ml||n===Sl||n===bl||n===ba||n===wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===yl)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ml)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sl)return r.COMPRESSED_R11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ba)return r.COMPRESSED_RG11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===El||n===Tl||n===Al||n===Cl||n===Rl||n===Il||n===Pl||n===Ll||n===Fl||n===Dl||n===Nl||n===Ul||n===Ol||n===Bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Al)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ll)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ul)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ol)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zl||n===kl||n===Hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zl)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Gl||n===wa||n===Wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var B1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z1=`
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

}`,Ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new sn({vertexShader:B1,fragmentShader:z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new ia(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends ci{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,g=null,d=null,_=typeof XRWebGLBinding<"u",p=new Ih,x={},y=e.getContextAttributes(),v=null,M=null,E=[],S=[],m=new kt,b=null,R=null,C=new Mn;C.viewport=new de;let P=new Mn;P.viewport=new de;let L=[C,P],F=new al,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let O=E[K];return O===void 0&&(O=new or,E[K]=O),O.getTargetRaySpace()},this.getControllerGrip=function(K){let O=E[K];return O===void 0&&(O=new or,E[K]=O),O.getGripSpace()},this.getHand=function(K){let O=E[K];return O===void 0&&(O=new or,E[K]=O),O.getHandSpace()};function V(K){let O=S.indexOf(K.inputSource);if(O===-1)return;let J=E[O];J!==void 0&&(J.update(K.inputSource,K.frame,c||a),J.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",W);for(let K=0;K<E.length;K++){let O=S[K];O!==null&&(S[K]=null,E[K].disconnect(O))}D=null,U=null,p.reset();for(let K in x)delete x[K];if(t.setRenderTarget(v),g=null,u=null,f=null,s=null,M=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(m.width,m.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,j=null,Q=null;y.depth&&(Q=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=y.stencil?di:li,j=y.stencil?bs:ei);let ut={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Ke(u.textureWidth,u.textureHeight,{format:Gn,type:An,depthTexture:new Ci(u.textureWidth,u.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let J={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new Ke(g.framebufferWidth,g.framebufferHeight,{format:Gn,type:An,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function W(K){for(let O=0;O<K.removed.length;O++){let J=K.removed[O],j=S.indexOf(J);j>=0&&(S[j]=null,E[j].disconnect(J))}for(let O=0;O<K.added.length;O++){let J=K.added[O],j=S.indexOf(J);if(j===-1){for(let ut=0;ut<E.length;ut++)if(ut>=S.length){S.push(J),j=ut;break}else if(S[ut]===null){S[ut]=J,j=ut;break}if(j===-1)break}let Q=E[j];Q&&Q.connect(J)}}function k(K,O){O===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(O.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let O=K.near,J=K.far;p.texture!==null&&(p.depthNear>0&&(O=p.depthNear),p.depthFar>0&&(J=p.depthFar)),F.near=P.near=C.near=O,F.far=P.far=C.far=J,(D!==F.near||U!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),D=F.near,U=F.far),F.layers.mask=K.layers.mask|6,C.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;let j=K.parent,Q=F.cameras;k(F,j);for(let ut=0;ut<Q.length;ut++)k(Q[ut],j);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),$(K,F,j)};function $(K,O,J){J===null?K.matrix.copy(O.matrixWorld):(K.matrix.copy(J.matrixWorld),K.matrix.invert(),K.matrix.multiply(O.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(O.projectionMatrix),K.projectionMatrixInverse.copy(O.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=zo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(K){return x[K]};let nt=null;function at(K,O){if(h=O.getViewerPose(c||a),d=O,h!==null){let J=h.views;g!==null&&(t.setRenderTargetFramebuffer(M,g.framebuffer),t.setRenderTarget(M));let j=!1;J.length!==F.cameras.length&&(F.cameras.length=0,j=!0);for(let gt=0;gt<J.length;gt++){let Bt=J[gt],yt=null;if(g!==null)yt=g.getViewport(Bt);else{let Gt=f.getViewSubImage(u,Bt);yt=Gt.viewport,gt===0&&(t.setRenderTargetTextures(M,Gt.colorTexture,Gt.depthStencilTexture),t.setRenderTarget(M))}let xt=L[gt];xt===void 0&&(xt=new Mn,xt.layers.enable(gt),xt.viewport=new de,L[gt]=xt),xt.matrix.fromArray(Bt.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(Bt.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(yt.x,yt.y,yt.width,yt.height),gt===0&&(F.matrix.copy(xt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),j===!0&&F.cameras.push(xt)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let gt=f.getDepthInformation(J[0]);gt&&gt.isValid&&gt.texture&&p.init(gt,s.renderState)}if(Q&&Q.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let gt=0;gt<J.length;gt++){let Bt=J[gt].camera;if(Bt){let yt=x[Bt];yt||(yt=new jr,x[Bt]=yt);let xt=f.getCameraImage(Bt);yt.sourceTexture=xt}}}}for(let J=0;J<E.length;J++){let j=S[J],Q=E[J];j!==null&&Q!==void 0&&Q.update(j,O,c||a)}nt&&nt(K,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),d=null}let Tt=new e0;Tt.setAnimationLoop(at),this.setAnimationLoop=function(K){nt=K},this.dispose=function(){}}},k1=new me,u0=new Jt;u0.set(-1,0,0,0,1,0,0,0,1);function H1(i,t){function e(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,xh(i)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,y,v,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),f(p,x)):x.isMeshPhongMaterial?(r(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),u(p,x),x.isMeshPhysicalMaterial&&g(p,x,M)):x.isMeshMatcapMaterial?(r(p,x),d(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),_(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(a(p,x),x.isLineDashedMaterial&&o(p,x)):x.isPointsMaterial?l(p,x,y,v):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,e(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===ln&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,e(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===ln&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,e(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,e(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let y=t.get(x),v=y.envMap,M=y.envMapRotation;v&&(p.envMap.value=v,p.envMapRotation.value.setFromMatrix4(k1.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(u0),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,p.aoMapTransform))}function a(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform))}function o(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,y,v){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*y,p.scale.value=v*.5,x.map&&(p.map.value=x.map,e(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function f(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function u(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function g(p,x,y){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ln&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,x){x.matcap&&(p.matcap.value=x.matcap)}function _(p,x){let y=t.get(x).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V1(i,t,e,n){let s={},r={};function a(y,v){let M=v.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,v){let M=s[y.id];M===void 0&&(d(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",p));let E=v.program;n.updateUBOMapping(y,E);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let v=i.createBuffer(),M=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(y){let v=s[y.id],M=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,m=M.length;S<m;S++){let b=M[S];if(Array.isArray(b))for(let R=0,C=b.length;R<C;R++)h(b[R],S,R,E);else h(b,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,v,M,E){if(u(y,v,M,E)===!0){let S=y.__offset,m=y.value;if(Array.isArray(m)){let b=0;for(let R=0;R<m.length;R++){let C=m[R],P=_(C,!0);f(C,y.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function f(y,v,M){typeof y=="number"||typeof y=="boolean"?v[M]=y:y.isMatrix3?(v[M]=y.elements[0],v[M+1]=y.elements[1],v[M+2]=y.elements[2],v[M+3]=0,v[M+4]=y.elements[3],v[M+5]=y.elements[4],v[M+6]=y.elements[5],v[M+7]=0,v[M+8]=y.elements[6],v[M+9]=y.elements[7],v[M+10]=y.elements[8],v[M+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-M),M):y.toArray(v,M)}function u(y,v,M,E){let S=y.value,m=v+"_"+M;if(Array.isArray(S)){E[m]===void 0&&(E[m]=[]);let b=E[m],R=!1;for(let C=0;C<S.length;C++)g(S[C],b,C)===!0&&(R=!0);return R}return g(S,E,m)}function g(y,v,M){if(v[M]===void 0)return typeof y=="number"||typeof y=="boolean"?v[M]=y:ArrayBuffer.isView(y)?v[M]=y.slice():v[M]=y.clone(),!0;{let E=v[M];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return v[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function d(y){let v=y.uniforms,M=0,E=16;for(let m=0,b=v.length;m<b;m++){let R=Array.isArray(v[m])?v[m]:[v[m]];for(let C=0,P=R.length;C<P;C++){let L=R[C],F=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(v[m])||Array.isArray(L.value),U=M;for(let B=0,W=F.length;B<W;B++){let k=F[B],$=_(k,D),nt=M%E,at=nt%$.boundary,Tt=nt+at;M+=at,Tt!==0&&E-Tt<$.storage&&(M+=E-Tt),B===0&&(U=M),M+=$.storage}let V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((M-U)/Float32Array.BYTES_PER_ELEMENT),L.__offset=U}}let S=M%E;return S>0&&(M+=E-S),y.__size=M,y.__cache={},this}function _(y,v){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){let v=y.target;v.removeEventListener("dispose",p),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:x}}var G1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function W1(){return pi===null&&(pi=new Ai(G1,16,16,Ki,cn),pi.name="DFG_LUT",pi.minFilter=bn,pi.magFilter=bn,pi.wrapS=Hn,pi.wrapT=Hn,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var Jl=class{constructor(t={}){let{canvas:e=A3(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:g=An}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let _=g,p=new Set([pl,dl,fl]),x=new Set([An,ei,vr,bs,hl,ul]),y=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,m=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,L=null,F=null,D=null,U=null;this._outputColorSpace=Ye;let V=0,B=0,W=null,k=-1,$=null,nt=new de,at=new de,Tt=null,K=new qt(0),O=0,J=e.width,j=e.height,Q=1,ut=null,Ot=null,gt=new de(0,0,J,j),Bt=new de(0,0,J,j),yt=!1,xt=new Wi,Gt=new Go,zt=!1,Me=!1,Qt=new me,Ce=new G,Se=new de,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function ze(){return W===null?Q:1}let H=n;function qe(A,z){return e.getContext(A,z)}let be,Te,vt,ke,Xt,Yt,I,T,X,lt,rt,dt,_t,it,st,pt,Rt,N,et,ct,ft,Mt,Et;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",St,!1),H===null){let z="webgl2";if(H=qe(z,A),H===null)throw qe(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(A){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Zt("WebGLRenderer: "+A.message),A}function Ht(){be=new e5(H),be.init(),ft=new O1(H,be),Te=new W2(H,be,t,ft),vt=new N1(H,be),Te.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),F=H.createFramebuffer(),D=H.createFramebuffer(),U=H.createFramebuffer(),ke=new s5(H),Xt=new M1,Yt=new U1(H,be,vt,Xt,Te,ft,ke),I=new t5(C),T=new id(H),Mt=new V2(H,T),X=new n5(H,T,ke,Mt),lt=new a5(H,X,T,Mt,ke),N=new r5(H,Te,Yt),st=new X2(Xt),rt=new y1(C,I,be,Te,Mt,st),dt=new H1(C,Xt),_t=new b1,it=new R1(be),Rt=new H2(C,I,vt,lt,d,l),pt=new D1(C,lt,Te),Et=new V1(H,ke,Te,vt),et=new G2(H,be,ke),ct=new i5(H,be,ke),ke.programs=rt.programs,C.capabilities=Te,C.extensions=be,C.properties=Xt,C.renderLists=_t,C.shadowMap=pt,C.state=vt,C.info=ke}_!==An&&(R=new l5(_,e.width,e.height,o,s,r));let ot=new Ph(C,H);this.xr=ot,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let A=be.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=be.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(A){A===void 0||A===Q||(Q=A,this.setSize(J,j,!1))},this.getSize=function(A){return A.set(J,j)},this.setSize=function(A,z,Z=!0){if(ot.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}J=A,j=z,e.width=Math.floor(A*Q),e.height=Math.floor(z*Q),Z===!0&&(e.style.width=A+"px",e.style.height=z+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(J*Q,j*Q).floor()},this.setDrawingBufferSize=function(A,z,Z){J=A,j=z,Q=Z,e.width=Math.floor(A*Z),e.height=Math.floor(z*Z),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(_===An){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(nt)},this.getViewport=function(A){return A.copy(gt)},this.setViewport=function(A,z,Z,q){A.isVector4?gt.set(A.x,A.y,A.z,A.w):gt.set(A,z,Z,q),vt.viewport(nt.copy(gt).multiplyScalar(ze()).round())},this.getScissor=function(A){return A.copy(Bt)},this.setScissor=function(A,z,Z,q){A.isVector4?Bt.set(A.x,A.y,A.z,A.w):Bt.set(A,z,Z,q),vt.scissor(at.copy(Bt).multiplyScalar(ze()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(A){vt.setScissorTest(yt=A)},this.setOpaqueSort=function(A){ut=A},this.setTransparentSort=function(A){Ot=A},this.getClearColor=function(A){return A.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,Z=!0){let q=0;if(A){let Y=!1;if(W!==null){let mt=W.texture.format;Y=p.has(mt)}if(Y){let mt=W.texture.type,Ft=x.has(mt),wt=Rt.getClearColor(),Ct=Rt.getClearAlpha(),Vt=wt.r,Kt=wt.g,ce=wt.b;Ft?(y[0]=Vt,y[1]=Kt,y[2]=ce,y[3]=Ct,H.clearBufferuiv(H.COLOR,0,y)):(v[0]=Vt,v[1]=Kt,v[2]=ce,v[3]=Ct,H.clearBufferiv(H.COLOR,0,v))}else q|=H.COLOR_BUFFER_BIT}z&&(q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),R!==null&&R.dispose(),Rt.dispose(),_t.dispose(),it.dispose(),Yt.dispose(),Xt.dispose(),I.dispose(),lt.dispose(),X.dispose(),Mt.dispose(),Et.dispose(),rt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Cr),ot.removeEventListener("sessionend",Rr),vi.stop()};function jt(A){A.preventDefault(),mh("WebGLRenderer: Context Lost."),P=!0}function Nt(){mh("WebGLRenderer: Context Restored."),P=!1;let A=ke.autoReset,z=pt.enabled,Z=pt.autoUpdate,q=pt.needsUpdate,Y=pt.type;Ht(),ke.autoReset=A,pt.enabled=z,pt.autoUpdate=Z,pt.needsUpdate=q,pt.type=Y}function St(A){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Pt(A){let z=A.target;z.removeEventListener("dispose",Pt),Re(z)}function Re(A){rn(A),Xt.remove(A)}function rn(A){let z=Xt.get(A).programs;z!==void 0&&(z.forEach(function(Z){rt.releaseProgram(Z)}),(A.isShaderMaterial||A.isNodeMaterial)&&rt.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,Z,q,Y,mt){z===null&&(z=Oe);let Ft=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,wt=Lt(A,z,Z,q,Y);vt.setMaterial(q,Ft);let Ct=Z.index,Vt=1;if(q.wireframe===!0){if(Ct=X.getWireframeAttribute(Z),Ct===void 0)return;Vt=2}let Kt=Z.drawRange,ce=Z.attributes.position,Ut=Kt.start*Vt,se=(Kt.start+Kt.count)*Vt;mt!==null&&(Ut=Math.max(Ut,mt.start*Vt),se=Math.min(se,(mt.start+mt.count)*Vt)),Ct!==null?(Ut=Math.max(Ut,0),se=Math.min(se,Ct.count)):ce!=null&&(Ut=Math.max(Ut,0),se=Math.min(se,ce.count));let He=se-Ut;if(He<0||He===1/0)return;Mt.setup(Y,q,wt,Z,Ct);let Ie,Ae=et;if(Ct!==null&&(Ie=T.get(Ct),Ae=ct,Ae.setIndex(Ie)),Y.isMesh)q.wireframe===!0?(vt.setLineWidth(q.wireframeLinewidth*ze()),Ae.setMode(H.LINES)):Ae.setMode(H.TRIANGLES);else if(Y.isLine){let dn=q.linewidth;dn===void 0&&(dn=1),vt.setLineWidth(dn*ze()),Y.isLineSegments?Ae.setMode(H.LINES):Y.isLineLoop?Ae.setMode(H.LINE_LOOP):Ae.setMode(H.LINE_STRIP)}else Y.isPoints?Ae.setMode(H.POINTS):Y.isSprite&&Ae.setMode(H.TRIANGLES);if(Y.isBatchedMesh)if(be.get("WEBGL_multi_draw"))Ae.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let dn=Y._multiDrawStarts,Dt=Y._multiDrawCounts,yn=Y._multiDrawCount,_e=Ct?T.get(Ct).bytesPerElement:1,rs=Xt.get(q).currentProgram.getUniforms();for(let pn=0;pn<yn;pn++)rs.setValue(H,"_gl_DrawID",pn),Ae.render(dn[pn]/_e,Dt[pn])}else if(Y.isInstancedMesh)Ae.renderInstances(Ut,He,Y.count);else if(Z.isInstancedBufferGeometry){let dn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Dt=Math.min(Z.instanceCount,dn);Ae.renderInstances(Ut,He,Dt)}else Ae.render(Ut,He)};function xi(A,z,Z,q){L!==null&&A.isNodeMaterial&&L.setObject(q,A),zt===!0&&st.setState(A,Z,!1),A.transparent===!0&&A.side===En&&A.forceSinglePass===!1?(A.side=ln,A.needsUpdate=!0,ss(A,z,q),A.side=ui,A.needsUpdate=!0,ss(A,z,q),A.side=En):ss(A,z,q)}this.compile=function(A,z,Z=null){Z===null&&(Z=A),L!==null&&L.renderStart(A,z,Z),S=it.get(Z),S.init(z),b.push(S),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),A!==Z&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),Me=this.localClippingEnabled,zt=st.init(this.clippingPlanes,Me),zt===!0&&st.setGlobalState(this.clippingPlanes,z),L!==null&&pt.render(S.state.shadowsArray,Z,z);let q=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let mt=Y.material;if(mt)if(Array.isArray(mt))for(let Ft=0;Ft<mt.length;Ft++){let wt=mt[Ft];xi(wt,Z,z,Y),q.add(wt)}else xi(mt,Z,z,Y),q.add(mt)}),S=b.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(A,z,Z=null){let q=this.compile(A,z,Z);return new Promise(Y=>{function mt(){if(q.forEach(function(Ft){let Ct=Xt.get(Ft).currentProgram;(Ct===void 0||Ct.isReady())&&q.delete(Ft)}),q.size===0){Y(A);return}setTimeout(mt,10)}be.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Us=null;function pc(A){Us&&Us(A)}function Cr(){vi.stop()}function Rr(){vi.start()}let vi=new e0;vi.setAnimationLoop(pc),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(A){Us=A,ot.setAnimationLoop(A),A===null?vi.stop():vi.start()},ot.addEventListener("sessionstart",Cr),ot.addEventListener("sessionend",Rr),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(A,z);let Z=ot.enabled===!0&&ot.isPresenting===!0,q=R!==null&&(W===null||Z)&&R.begin(C,W);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(z),z=ot.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,z,W),S=it.get(A,b.length),S.init(z),S.state.textureUnits=Yt.getTextureUnits(),b.push(S),Qt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Gt.setFromArrayCamera(z):xt.setFromProjectionMatrix(Qt,Vn,z.reversedDepth),Me=this.localClippingEnabled,zt=st.init(this.clippingPlanes,Me),E=_t.get(A,m.length),E.init(),m.push(E),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Ft=C.xr.getDepthSensingMesh();Ft!==null&&Os(Ft,z,-1/0,C.sortObjects)}Os(A,z,0,C.sortObjects),E.finish(),L!==null&&L.updateLights(S.state.lightsArray),C.sortObjects===!0&&E.sort(ut,Ot),Be=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Be&&Rt.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),zt===!0&&st.beginShadows();let Y=S.state.shadowsArray;if(pt.render(Y,A,z),zt===!0&&st.endShadows(),(q&&R.hasRenderPass())===!1){let Ft=E.opaque,wt=E.transmissive;if(S.setupLights(),z.isArrayCamera){let Ct=z.cameras;if(wt.length>0)for(let Vt=0,Kt=Ct.length;Vt<Kt;Vt++){let ce=Ct[Vt];qa(Ft,wt,A,ce)}Be&&Rt.render(A);for(let Vt=0,Kt=Ct.length;Vt<Kt;Vt++){let ce=Ct[Vt];Xa(E,A,ce,ce.viewport)}}else wt.length>0&&qa(Ft,wt,A,z),Be&&Rt.render(A),Xa(E,A,z)}W!==null&&B===0&&(Yt.updateMultisampleRenderTarget(W),Yt.updateRenderTargetMipmap(W)),q&&R.end(C),A.isScene===!0&&A.onAfterRender(C,A,z),Mt.resetDefaultState(),k=-1,$=null,b.pop(),b.length>0?(S=b[b.length-1],Yt.setTextureUnits(S.state.textureUnits),zt===!0&&st.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,L!==null&&L.renderEnd()};function Os(A,z,Z,q){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Ft=z.isArrayCamera?Gt:xt;if(!A.frustumCulled||A.intersectsFrustum(Ft)){q&&Se.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Qt);let wt=lt.update(A),Ct=A.material;Ct.visible&&E.push(A,wt,Ct,Z,Se.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let Ft=z.isArrayCamera?Gt:xt;if(!A.frustumCulled||A.intersectsFrustum(Ft)){let wt=lt.update(A),Ct=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Se.copy(A.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Se.copy(wt.boundingSphere.center)),Se.applyMatrix4(A.matrixWorld).applyMatrix4(Qt)),Array.isArray(Ct)){let Vt=wt.groups;for(let Kt=0,ce=Vt.length;Kt<ce;Kt++){let Ut=Vt[Kt],se=Ct[Ut.materialIndex];se&&se.visible&&E.push(A,wt,se,Z,Se.z,Ut,z)}}else Ct.visible&&E.push(A,wt,Ct,Z,Se.z,null,z)}}}let mt=A.children;for(let Ft=0,wt=mt.length;Ft<wt;Ft++)Os(mt[Ft],z,Z,q)}function Xa(A,z,Z,q){let{opaque:Y,transmissive:mt,transparent:Ft}=A;S.setupLightsView(Z),zt===!0&&st.setGlobalState(C.clippingPlanes,Z),q&&vt.viewport(nt.copy(q)),Y.length>0&&is(Y,z,Z),mt.length>0&&is(mt,z,Z),Ft.length>0&&is(Ft,z,Z),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function qa(A,z,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let Ut=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new Ke(1,1,{generateMipmaps:!0,type:Ut?cn:An,minFilter:Ss,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let mt=S.state.transmissionRenderTarget[q.id],Ft=q.viewport||nt;mt.setSize(Ft.z*C.transmissionResolutionScale,Ft.w*C.transmissionResolutionScale);let wt=C.getRenderTarget(),Ct=C.getActiveCubeFace(),Vt=C.getActiveMipmapLevel();C.setRenderTarget(mt),C.getClearColor(K),O=C.getClearAlpha(),O<1&&C.setClearColor(16777215,.5),C.clear(),Be&&Rt.render(Z);let Kt=C.toneMapping;C.toneMapping=fi;let ce=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),zt===!0&&st.setGlobalState(C.clippingPlanes,q),is(A,Z,q),Yt.updateMultisampleRenderTarget(mt),Yt.updateRenderTargetMipmap(mt),be.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let se=0,He=z.length;se<He;se++){let Ie=z[se],{object:Ae,geometry:dn,material:Dt,group:yn}=Ie;if(Dt.side===En&&Ae.layers.test(q.layers)){let _e=Dt.side;Dt.side=ln,Dt.needsUpdate=!0,$a(Ae,Z,q,dn,Dt,yn),Dt.side=_e,Dt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Yt.updateMultisampleRenderTarget(mt),Yt.updateRenderTargetMipmap(mt))}C.setRenderTarget(wt,Ct,Vt),C.setClearColor(K,O),ce!==void 0&&(q.viewport=ce),C.toneMapping=Kt}function is(A,z,Z){let q=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,mt=A.length;Y<mt;Y++){let Ft=A[Y],{object:wt,geometry:Ct,group:Vt}=Ft,Kt=Ft.material;Kt.allowOverride===!0&&q!==null&&(Kt=q),wt.layers.test(Z.layers)&&$a(wt,z,Z,Ct,Kt,Vt)}}function $a(A,z,Z,q,Y,mt){L!==null&&Y.isNodeMaterial&&L.setObject(A,Y),A.onBeforeRender(C,z,Z,q,Y,mt),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(C,z,Z,q,A,mt),Y.transparent===!0&&Y.side===En&&Y.forceSinglePass===!1?(Y.side=ln,Y.needsUpdate=!0,C.renderBufferDirect(Z,z,q,Y,A,mt),Y.side=ui,Y.needsUpdate=!0,C.renderBufferDirect(Z,z,q,Y,A,mt),Y.side=En):C.renderBufferDirect(Z,z,q,Y,A,mt),A.onAfterRender(C,z,Z,q,Y,mt)}function Ya(A){let z=0;for(let Z of A)Z.texture!==null&&z++;return z}function ss(A,z,Z){z.isScene!==!0&&(z=Oe);let q=Xt.get(A),Y=S.state.lights,mt=S.state.shadowsArray,Ft=Y.state.version,wt=rt.getParameters(A,Y.state,mt,z,Z,S.state.lightProbeGridArray),Ct=rt.getProgramCacheKey(wt),Vt=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let Kt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=I.get(A.envMap||q.environment,Kt),q.envMapRotation=q.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Vt===void 0&&(A.addEventListener("dispose",Pt),Vt=new Map,q.programs=Vt,q.programVariants=new Map);let ce=Vt.get(Ct);if(ce!==void 0){if(q.currentProgram===ce&&q.lightsStateVersion===Ft)return bt(A,wt),ce}else wt.uniforms=rt.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,Z,wt),A.onBeforeCompile(wt,C),ce=rt.acquireProgram(wt,Ct),Vt.set(Ct,ce),q.uniforms=wt.uniforms;let Ut=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ut.clippingPlanes=st.uniform),bt(A,wt),q.needsLights=fe(A),q.lightsStateVersion=Ft,q.needsLights&&(Ut.ambientLightColor.value=Y.state.ambient,Ut.sunLights.value=Y.state.sun,Ut.sunLightShadows.value=Y.state.sunShadow,Ut.directionalLights.value=Y.state.directional,Ut.directionalLightShadows.value=Y.state.directionalShadow,Ut.spotLights.value=Y.state.spot,Ut.spotLightShadows.value=Y.state.spotShadow,Ut.rectAreaLights.value=Y.state.rectArea,Ut.ltc_1.value=Y.state.rectAreaLTC1,Ut.ltc_2.value=Y.state.rectAreaLTC2,Ut.pointLights.value=Y.state.point,Ut.pointLightShadows.value=Y.state.pointShadow,Ut.hemisphereLights.value=Y.state.hemi,Ut.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ut.sunShadowCascade.value=Y.state.sunShadowCascade,Ut.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ut.spotLightMatrix.value=Y.state.spotLightMatrix,Ut.spotLightMap.value=Y.state.spotLightMap,Ut.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=Ya(S.state.lightProbeGridArray),q.currentProgram=ce,q.uniformsList=null,ce}function tt(A,z,Z,q,Y){let mt=Xt.get(A),Ft=mt.currentProgram.id+","+q+","+Y,wt=mt.programVariants.get(Ft);return wt===void 0?(wt=ss(A,z,Z),mt.programVariants.set(Ft,wt)):(mt.currentProgram=wt,mt.uniformsList=null,mt.outputColorSpace=q,mt.toneMapping=Y),wt}function ht(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=yr.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function bt(A,z){let Z=Xt.get(A);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function Lt(A,z,Z,q,Y){z.isScene!==!0&&(z=Oe),Yt.resetTextureUnits();let mt=z.fog,Ft=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,wt=W===null?C.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:re.workingColorSpace,Ct=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Vt=I.get(q.envMap||Ft,Ct),Kt=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ce=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ut=!!Z.morphAttributes.position,se=!!Z.morphAttributes.normal,He=!!Z.morphAttributes.color,Ie=fi;q.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ie=C.toneMapping);let Ae=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,dn=Ae!==void 0?Ae.length:0,Dt=Xt.get(q),yn=S.state.lights;if(zt===!0&&(Me===!0||A!==$)){let Pe=A===$&&q.id===k;st.setState(q,A,Pe)}let _e=!1,rs=!1;q.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==yn.state.version||Y.isBatchedMesh&&Dt.batching===!1||!Y.isBatchedMesh&&Dt.batching===!0||Y.isBatchedMesh&&Dt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Dt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Dt.instancing===!1||!Y.isInstancedMesh&&Dt.instancing===!0||Y.isSkinnedMesh&&Dt.skinning===!1||!Y.isSkinnedMesh&&Dt.skinning===!0||Y.isInstancedMesh&&Dt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Dt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Dt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Dt.instancingMorph===!1&&Y.morphTexture!==null||Dt.envMap!==Vt||q.fog===!0&&Dt.fog!==mt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==st.numPlanes||Dt.numIntersection!==st.numIntersection)||Dt.vertexAlphas!==Kt||Dt.vertexTangents!==ce||Dt.morphTargets!==Ut||Dt.morphNormals!==se||Dt.morphColors!==He||Dt.morphTargetsCount!==dn||Dt.numLightProbeGrids!==Ya(S.state.lightProbeGridArray)?_e=!0:(Dt.outputColorSpace!==wt||Dt.toneMapping!==Ie)&&(rs=!0):(_e=!0,Dt.__version=q.version);let pn=Dt.currentProgram;(_e===!0||rs===!0)&&(pn=rs===!0?tt(q,z,Y,wt,Ie):ss(q,z,Y),L&&q.isNodeMaterial&&L.onUpdateProgram(q,pn,Dt));let Za=!1,zi=!1,as=!1,pe=pn.getUniforms(),tn=Dt.uniforms;if(vt.useProgram(pn.program)&&(Za=!0,zi=!0,as=!0),q.id!==k&&(k=q.id,zi=!0),Za||$!==A){vt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),pe.setValue(H,"projectionMatrix",A.projectionMatrix),pe.setValue(H,"viewMatrix",A.matrixWorldInverse);let $e=pe.map.cameraPosition;$e!==void 0&&$e.setValue(H,Ce.setFromMatrixPosition(A.matrixWorld)),Te.logarithmicDepthBuffer&&pe.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&pe.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,zi=!0,as=!0)}if(Dt.needsLights&&(yn.state.sunShadowMap.length>0&&pe.setValue(H,"sunShadowMap",yn.state.sunShadowMap,Yt),yn.state.directionalShadowMap.length>0&&pe.setValue(H,"directionalShadowMap",yn.state.directionalShadowMap,Yt),yn.state.spotShadowMap.length>0&&pe.setValue(H,"spotShadowMap",yn.state.spotShadowMap,Yt),yn.state.pointShadowMap.length>0&&pe.setValue(H,"pointShadowMap",yn.state.pointShadowMap,Yt)),Y.isSkinnedMesh){pe.setOptional(H,Y,"bindMatrix"),pe.setOptional(H,Y,"bindMatrixInverse");let Pe=Y.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),pe.setValue(H,"boneTexture",Pe.boneTexture,Yt))}Y.isBatchedMesh&&(pe.setOptional(H,Y,"batchingTexture"),pe.setValue(H,"batchingTexture",Y._matricesTexture,Yt),pe.setOptional(H,Y,"batchingIdTexture"),pe.setValue(H,"batchingIdTexture",Y._indirectTexture,Yt),pe.setOptional(H,Y,"batchingColorTexture"),Y._colorsTexture!==null&&pe.setValue(H,"batchingColorTexture",Y._colorsTexture,Yt));let qn=Z.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&N.update(Y,Z,pn),(zi||Dt.receiveShadow!==Y.receiveShadow)&&(Dt.receiveShadow=Y.receiveShadow,pe.setValue(H,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(tn.envMapIntensity.value=z.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=W1()),zi){if(pe.setValue(H,"toneMappingExposure",C.toneMappingExposure),Dt.needsLights&&te(tn,as),mt&&q.fog===!0&&dt.refreshFogUniforms(tn,mt),dt.refreshMaterialUniforms(tn,q,Q,j,S.state.transmissionRenderTarget[A.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Pe=M,$e=0;for(let si of S.state.lightProbeGridArray)si.texture!==null&&(Pe.textures[$e]=si.texture,Pe.min[$e]=si.boundingBox.min,Pe.max[$e]=si.boundingBox.max,Pe.resolution[$e]=si.resolution,Pe.intensity[$e]=si.intensity,$e++);for(let si in Pe)Pe[si].length=$e;tn.probesSH.value=Pe.textures,tn.probesMin.value=Pe.min,tn.probesMax.value=Pe.max,tn.probesResolution.value=Pe.resolution,tn.probesIntensity.value=Pe.intensity}yr.upload(H,ht(Dt),tn,Yt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(yr.upload(H,ht(Dt),tn,Yt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&pe.setValue(H,"center",Y.center),pe.setValue(H,"modelViewMatrix",Y.modelViewMatrix),pe.setValue(H,"normalMatrix",Y.normalMatrix),pe.setValue(H,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Pe=q.uniformsGroups;for(let $e=0,si=Pe.length;$e<si;$e++){let cu=Pe[$e];Et.update(cu,pn),Et.bind(cu,pn)}}return pn}function te(A,z){A.ambientLightColor.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function fe(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(A,z,Z){let q=Xt.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Xt.get(A.texture).__webglTexture=z,Xt.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let Z=Xt.get(A);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,Z=0){W=A,V=z,B=Z;let q=null,Y=!1,mt=!1;if(A){let wt=Xt.get(A);if(wt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(H.FRAMEBUFFER,wt.__webglFramebuffer),nt.copy(A.viewport),at.copy(A.scissor),Tt=A.scissorTest,vt.viewport(nt),vt.scissor(at),vt.setScissorTest(Tt),k=-1;return}else if(wt.__webglFramebuffer===void 0)Yt.setupRenderTarget(A);else if(wt.__hasExternalTextures)Yt.rebindTextures(A,Xt.get(A.texture).__webglTexture,Xt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Kt=A.depthTexture;if(wt.__boundDepthTexture!==Kt){if(Kt!==null&&Xt.has(Kt)&&(A.width!==Kt.image.width||A.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(A)}}let Ct=A.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(mt=!0);let Vt=Xt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Vt[z])?q=Vt[z][Z]:q=Vt[z],Y=!0):A.samples>0&&Yt.useMultisampledRTT(A)===!1?q=Xt.get(A).__webglMultisampledFramebuffer:Array.isArray(Vt)?q=Vt[Z]:q=Vt,nt.copy(A.viewport),at.copy(A.scissor),Tt=A.scissorTest}else nt.copy(gt).multiplyScalar(Q).round(),at.copy(Bt).multiplyScalar(Q).round(),Tt=yt;if(Z!==0&&(q=F),vt.bindFramebuffer(H.FRAMEBUFFER,q)&&vt.drawBuffers(A,q),vt.viewport(nt),vt.scissor(at),vt.setScissorTest(Tt),Y){let wt=Xt.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,wt.__webglTexture,Z)}else if(mt){let wt=z;for(let Ct=0;Ct<A.textures.length;Ct++){let Vt=Xt.get(A.textures[Ct]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ct,Vt.__webglTexture,Z,wt)}}else if(A!==null&&Z!==0){let wt=Xt.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,wt.__webglTexture,Z)}k=-1};function Bs(A){let z=Xt.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=Te.textureFormatReadable(A.format),z.__typeReadable=Te.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,Z,q,Y,mt,Ft,wt=0){if(!(A&&A.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ct=Ct[Ft]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Vt=vt.getBoundFramebuffer(H.READ_FRAMEBUFFER);vt.bindFramebuffer(H.READ_FRAMEBUFFER,Ct);try{let Kt=A.textures[wt],ce=Kt.format,Ut=Kt.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+wt);let se=Bs(Kt);if(se.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-q&&Z>=0&&Z<=A.height-Y&&H.readPixels(z,Z,q,Y,ft.convert(ce),ft.convert(Ut),mt)}finally{vt.bindFramebuffer(H.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(A,z,Z,q,Y,mt,Ft,wt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ct=Ct[Ft]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(z>=0&&z<=A.width-q&&Z>=0&&Z<=A.height-Y){let Vt=vt.getBoundFramebuffer(H.READ_FRAMEBUFFER);vt.bindFramebuffer(H.READ_FRAMEBUFFER,Ct);let Kt=A.textures[wt],ce=Kt.format,Ut=Kt.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+wt);let se=Bs(Kt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,He),H.bufferData(H.PIXEL_PACK_BUFFER,mt.byteLength,H.STREAM_READ),H.readPixels(z,Z,q,Y,ft.convert(ce),ft.convert(Ut),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(H.READ_FRAMEBUFFER,Vt);let Ie=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await R3(H,Ie,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,He),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,mt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(He),H.deleteSync(Ie),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,Z=0){let q=Math.pow(2,-Z),Y=Math.floor(A.image.width*q),mt=Math.floor(A.image.height*q),Ft=z!==null?z.x:0,wt=z!==null?z.y:0;Yt.setTexture2D(A,0),vt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,Z,0,0,Ft,wt,Y,mt),vt.unbindTexture()},this.copyTextureToTexture=function(A,z,Z=null,q=null,Y=0,mt=0){let Ft,wt,Ct,Vt,Kt,ce,Ut,se,He,Ie=A.isCompressedTexture?A.mipmaps[mt]:A.image;if(Z!==null)Ft=Z.max.x-Z.min.x,wt=Z.max.y-Z.min.y,Ct=Z.isBox3?Z.max.z-Z.min.z:1,Vt=Z.min.x,Kt=Z.min.y,ce=Z.isBox3?Z.min.z:0;else{let pe=Math.pow(2,-Y);Ft=Math.floor(A.width*pe),wt=Math.floor(A.height*pe),A.isDataArrayTexture?Ct=Ie.depth:A.isData3DTexture?Ct=Math.floor(Ie.depth*pe):Ct=1,Vt=0,Kt=0,ce=0}q!==null?(Ut=q.x,se=q.y,He=q.z):(Ut=0,se=0,He=0);let Ae=ft.convert(z.format),dn=ft.convert(z.type),Dt;z.isData3DTexture?(Yt.setTexture3D(z,0),Dt=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Yt.setTexture2DArray(z,0),Dt=H.TEXTURE_2D_ARRAY):(Yt.setTexture2D(z,0),Dt=H.TEXTURE_2D),vt.activeTexture(H.TEXTURE0),vt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),vt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),vt.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let yn=vt.getParameter(H.UNPACK_ROW_LENGTH),_e=vt.getParameter(H.UNPACK_IMAGE_HEIGHT),rs=vt.getParameter(H.UNPACK_SKIP_PIXELS),pn=vt.getParameter(H.UNPACK_SKIP_ROWS),Za=vt.getParameter(H.UNPACK_SKIP_IMAGES);vt.pixelStorei(H.UNPACK_ROW_LENGTH,Ie.width),vt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ie.height),vt.pixelStorei(H.UNPACK_SKIP_PIXELS,Vt),vt.pixelStorei(H.UNPACK_SKIP_ROWS,Kt),vt.pixelStorei(H.UNPACK_SKIP_IMAGES,ce);let zi=A.isDataArrayTexture||A.isData3DTexture,as=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let pe=Xt.get(A),tn=Xt.get(z),qn=Xt.get(pe.__renderTarget),Pe=Xt.get(tn.__renderTarget);vt.bindFramebuffer(H.READ_FRAMEBUFFER,qn.__webglFramebuffer),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let $e=0;$e<Ct;$e++)zi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xt.get(A).__webglTexture,Y,ce+$e),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xt.get(z).__webglTexture,mt,He+$e)),H.blitFramebuffer(Vt,Kt,Vt+Ft,Kt+wt,Ut,se,Ut+Ft,se+wt,H.DEPTH_BUFFER_BIT,H.NEAREST);vt.bindFramebuffer(H.READ_FRAMEBUFFER,null),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Xt.has(A)){let pe=Xt.get(A),tn=Xt.get(z);vt.bindFramebuffer(H.READ_FRAMEBUFFER,D),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,U);for(let qn=0;qn<Ct;qn++)zi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,pe.__webglTexture,Y,ce+qn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pe.__webglTexture,Y),as?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,tn.__webglTexture,mt,He+qn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,tn.__webglTexture,mt),Y!==0?H.blitFramebuffer(Vt,Kt,Vt+Ft,Kt+wt,Ut,se,Ut+Ft,se+wt,H.COLOR_BUFFER_BIT,H.NEAREST):as?H.copyTexSubImage3D(Dt,mt,Ut,se,He+qn,Vt,Kt,Ft,wt):H.copyTexSubImage2D(Dt,mt,Ut,se,Vt,Kt,Ft,wt);vt.bindFramebuffer(H.READ_FRAMEBUFFER,null),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else as?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(Dt,mt,Ut,se,He,Ft,wt,Ct,Ae,dn,Ie.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(Dt,mt,Ut,se,He,Ie.width,Ie.height,Ct,Ae,Ie.data):H.texSubImage3D(Dt,mt,Ut,se,He,Ft,wt,Ct,Ae,dn,Ie):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,mt,Ut,se,Ft,wt,Ae,dn,Ie.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,mt,Ut,se,Ie.width,Ie.height,Ae,Ie.data):H.texSubImage2D(H.TEXTURE_2D,mt,Ut,se,Ft,wt,Ae,dn,Ie);vt.pixelStorei(H.UNPACK_ROW_LENGTH,yn),vt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,_e),vt.pixelStorei(H.UNPACK_SKIP_PIXELS,rs),vt.pixelStorei(H.UNPACK_SKIP_ROWS,pn),vt.pixelStorei(H.UNPACK_SKIP_IMAGES,Za),mt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&H.generateMipmap(Dt),vt.unbindTexture()},this.initRenderTarget=function(A){Xt.get(A).__webglFramebuffer===void 0&&Yt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Yt.setTextureCube(A,0):A.isData3DTexture?Yt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Yt.setTexture2DArray(A,0):Yt.setTexture2D(A,0),vt.unbindTexture()},this.resetState=function(){V=0,B=0,W=null,vt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var br={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Fn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},X1=new xs(-1,1,1,-1,0,1),Fh=class extends Ve{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}},q1=new Fh,Ji=class{constructor(t){this._mesh=new Fe(q1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,X1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var tc=class extends Fn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof sn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Li.clone(t.uniforms),this.material=new sn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ji(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ra=class extends Fn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ec=class extends Fn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var nc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new kt);this._width=n.width,this._height=n.height,e=new Ke(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:cn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new tc(br),this.copyPass.material.blending=Ri,this.timer=new ca}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ra!==void 0&&(a instanceof Ra?n=!0:a instanceof ec&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new kt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ic=class extends Fn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new qt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var f0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qt(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var wr=class i extends Fn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new kt(t.x,t.y):new kt(256,256),this.clearColor=new qt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ke(r,a,{type:cn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Ke(r,a,{type:cn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Ke(r,a,{type:cn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=f0;this.highPassUniforms=Li.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new sn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new kt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Li.clone(br.uniforms),this.blendMaterial=new sn({uniforms:this.copyUniforms,vertexShader:br.vertexShader,fragmentShader:br.fragmentShader,premultipliedAlpha:!0,blending:ha,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qt,this._oldClearAlpha=1,this._basic=new nn,this._fsQuad=new Ji(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new kt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new sn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new kt(.5,.5)},direction:{value:new kt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new sn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};wr.BlurDirectionX=new kt(1,0);wr.BlurDirectionY=new kt(0,1);var Ia={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var sc=class extends Fn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Li.clone(Ia.uniforms),this.material=new fr({name:Ia.name,uniforms:this.uniforms,vertexShader:Ia.vertexShader,fragmentShader:Ia.fragmentShader}),this._fsQuad=new Ji(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},re.getTransfer(this._outputColorSpace)===xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ua?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===da?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ms?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ga?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===pa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var $1=["FABRIC","SKIN","FACE","HAIR","EYE","METAL"];var Y1=[["METAL",/metal|chrome|gold|silver|jewel|ornament|buckle|金属|金屬|メタル|金具|饰品|飾り/],["HAIR",/hair|bangs|髪|髮|头发|頭髮|刘海|前髮|发丝|发尾|ツインテ/],["EYE",/iris|pupil|eye(?!brow|lash)|瞳|眼睛|虹彩|黒目|白目/],["FACE",/face|cheek|顔|顏|脸|臉|頬|鼻|面部/],["SKIN",/skin|body|肌|皮肤|皮膚|身体|身體|素体/]];function d0(i,t){let e=`${i||""} ${t||""}`.toLowerCase();for(let[n,s]of Y1)if(s.test(e))return n;return"FABRIC"}var De=(i,t,e,n,s,r)=>({bands:i,soft:t,shift:e,spec:n,shade:s,rim:r}),rc=[{id:"mmd",title:"MMD \u6807\u51C6",hint:"\u4F7F\u7528\u6A21\u578B\u539F\u6709\u7684\u6750\u8D28\u4E0E Toon \u8D34\u56FE"},{id:"ag",title:"\u6DF1\u7A7A\u4E4B\u773C",hint:"\u67D4\u548C\u80A4\u8272\u3001\u6696\u8272\u53D1\u5149\u8FB9\u7F18\u548C\u7EC6\u4EAE\u91D1\u5C5E",ramps:{FABRIC:De(1,.12,.1,.12,11249102,.08),SKIN:De(1,.32,.2,.02,15906478,.03),FACE:De(1,.4,.36,0,16764096,0),HAIR:De(2,.14,.08,.56,9599911,.2),EYE:De(1,.2,.48,.22,15784698,0),METAL:De(2,.04,-.08,1.6,6444920,.22)}},{id:"wuwa",title:"\u9E23\u6F6E",hint:"\u67D4\u548C\u9762\u5149\u4E0E\u51B7\u8272\u8863\u6599\uFF0C\u53D1\u4E1D\u660E\u6697\u5206\u754C\u66F4\u6E05\u6670",ramps:{FABRIC:De(2,.14,.04,.16,8756152,.12),SKIN:De(1,.48,.16,.05,15183254,.05),FACE:De(1,.66,.31,0,16303803,0),HAIR:De(1,.035,.04,.72,7964835,.26),EYE:De(1,.24,.5,.32,15004159,0),METAL:De(2,.02,-.12,1.9,5531268,.36)}},{id:"zzz",title:"\u7EDD\u533A\u96F6",hint:"\u786C\u8FB9\u9634\u5F71\u3001\u4E09\u8272\u9636\u8863\u6599\u548C\u9AD8\u5BF9\u6BD4\u91D1\u5C5E",ramps:{FABRIC:De(2,.02,-.12,.24,7827602,.04),SKIN:De(1,.02,-.12,.02,14072237,0),FACE:De(1,.06,.09,0,16095378,0),HAIR:De(1,.02,-.08,.22,11053224,.06),EYE:De(2,.02,.01,.12,9535918,0),METAL:De(2,.01,-.16,2,4472914,.14)}},{id:"hsr",title:"\u661F\u7A79\u94C1\u9053",hint:"\u6D45\u6696\u80A4\u8272\u3001\u7C89\u8272\u53D1\u5F71\u548C\u7D2B\u7070\u8863\u6599",ramps:{FABRIC:De(1,.08,.06,.15,10847149,.09),SKIN:De(1,.09,.2,.04,16767949,.02),FACE:De(1,.52,.3,0,16765386,0),HAIR:De(2,.06,.1,.94,14061486,.16),EYE:De(1,.36,.62,.15,16773114,0),METAL:De(2,.03,-.02,1.7,7701421,.33)}}],Er=Object.fromEntries(rc.map(i=>[i.id,i])),X7=Object.fromEntries($1.map((i,t)=>[i,t])),Ts={uCelOn:{value:0},uCelLightDir:{value:new G(.4,.8,.45).normalize()},uCelLightTint:{value:new G(.6,.6,.6)},uCelRimColor:{value:new qt(1,1,1)}},Z1=`
uniform float uCelOn;
uniform vec4 uCel;
uniform vec3 uShadeColor;
uniform vec3 uCelLightDir;
uniform vec3 uCelLightTint;
uniform vec3 uCelRimColor;
uniform float uCelRim;
uniform vec3 uCelDiffuse;
uniform vec3 uCelAmbient;
uniform vec3 uCelSpecular;
uniform float uCelShininess;

float celStep(float x) {
  float t = clamp(x, 0.0, 1.0) * uCel.x;
  float f = min(floor(t), uCel.x - 1.0);
  float w = clamp(max(uCel.y * 0.5, fwidth(t) * 0.75), 0.0, 0.5);
  return (f + smoothstep(0.5 - w, 0.5 + w, t - f)) / uCel.x;
}

vec3 lumiCel(vec3 albedo, vec3 N, vec3 V, float vis) {
  vec3 base = albedo * clamp(uCelDiffuse * uCelLightTint + uCelAmbient, 0.0, 1.0);
  float ndl = dot(N, uCelLightDir);
  float lit = min(ndl * 0.5 + 0.5 + uCel.z * 0.5, vis);
  float q = celStep(lit);
  vec3 col = base * mix(uShadeColor, vec3(1.0), q);
  if (uCel.w > 0.0 && uCelShininess > 0.0) {
    vec3 H = normalize(uCelLightDir + V);
    float sp = pow(max(dot(N, H), 0.0), max(uCelShininess, 8.0));
    float e = max(fwidth(sp), 0.02);
    col += smoothstep(0.5 - e, 0.5 + e, sp) * max(uCelSpecular, vec3(0.25)) * uCel.w * q;
  }
  if (uCelRim > 0.0) {
    float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0) * clamp(ndl + 0.6, 0.0, 1.0);
    rim = smoothstep(0.26, 0.32, rim);
    col += rim * uCelRim * uCelRimColor;
  }
  return col;
}
`,K1=`
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	if (uCelOn > 0.5) {
		outgoingLight = lumiCel(diffuseColor.rgb, geometryNormal, normalize(vViewPosition), getShadowMask());
	}
`;function p0(i){let t=i.diffuse||[1,1,1,1],e=i.ambient||[.5,.5,.5],n=i.specular||[0,0,0];return{uCel:{value:new de(0,0,0,0)},uShadeColor:{value:new qt(1,1,1)},uCelRim:{value:0},uCelDiffuse:{value:new G(t[0],t[1],t[2])},uCelAmbient:{value:new G(e[0],e[1],e[2])},uCelSpecular:{value:new G(n[0],n[1],n[2])},uCelShininess:{value:Number(i.shininess)||0}}}function m0(i,t){return i.onBeforeCompile=e=>{Object.assign(e.uniforms,Ts,t),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${Z1}`).replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;",K1).replace("void main() {",`#include <shadowmask_pars_fragment>
void main() {`)},i.customProgramCacheKey=()=>"lumi-cel-v1",i.needsUpdate=!0,i}function g0(i,t){if(!t){i.uCel.value.set(0,0,0,0),i.uCelRim.value=0;return}i.uCel.value.set(t.bands,t.soft,t.shift,t.spec),i.uShadeColor.value.setHex(t.shade),i.uCelRim.value=t.rim}var x0=new Map;function oc(i,t){let e=x0.get(i);return e||(e=t(),x0.set(i,e)),e}function hn(i=1,t=20,e=14){return oc(`s|${i}|${t}|${e}`,()=>new Xi(i,t,e))}function Xe(i,t){return oc(`c|${i}|${t}`,()=>new ta(i,Math.max(.002,t-2*i),6,16))}function ac(i,t,e,n=40){return oc(`cy|${i}|${t}|${e}|${n}`,()=>new na(i,t,e,n))}function As(i,t){return oc(`t|${i}|${t}`,()=>{let e=new ms(i,t,12,44);return e.rotateX(Math.PI/2),e})}function J1(i,t,e,n,s){let r=n*2,a=[],o=[];for(let c=0;c<=r;c++){let h=c/r*Math.PI*2,f=c%2===1,u=i*(f?1.012:1),g=t+(f?s:0),d=f?.008:0;a.push(u*Math.cos(h),0,u*Math.sin(h)),a.push(g*Math.cos(h),-e+d,g*Math.sin(h))}for(let c=0;c<r;c++){let h=c*2,f=c*2+1,u=(c+1)*2,g=(c+1)*2+1;o.push(h,f,u,u,f,g)}let l=new Ve;return l.setAttribute("position",new oe(a,3)),l.setIndex(o),l.computeVertexNormals(),l}function v0(i){let t=new Jl({canvas:i,antialias:!0,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=_s,t.outputColorSpace=Ye,t.toneMapping=Ms,t.toneMappingExposure=1,t.setClearColor(1906759,1);let e=new Wr,n=new Mn(36,1,.05,120),s=document.createElement("canvas");s.width=4,s.height=256;let r=s.getContext("2d"),a=new Jr(s);a.colorSpace=Ye,e.background=a;let o=(()=>{let tt=new Uint8Array([64,142,208,255]),ht=new Ai(tt,tt.length,1,ws);return ht.minFilter=we,ht.magFilter=we,ht.generateMipmaps=!1,ht.needsUpdate=!0,ht})(),l=new Map,c=(tt,ht=0,bt={})=>{let Lt=`t|${tt}|${ht}|${bt.side||0}`;return l.has(Lt)||l.set(Lt,new gs({color:tt,emissive:ht,gradientMap:o,...bt})),l.get(Lt)},h=(tt,ht={})=>new nn({color:tt,...ht}),f=new nn({color:2366525,side:ln}),u=[];function g(tt,ht=1.055){let bt=new Fe(tt.geometry,f);return bt.scale.setScalar(ht),bt.castShadow=!1,tt.add(bt),u.push(bt),bt}function d(tt,ht,bt,Lt={}){let te=new Fe(ht,bt);if(te.position.set(...Lt.pos||[0,0,0]),Lt.euler){let fe=mn(Lt.euler);te.quaternion.set(fe.x,fe.y,fe.z,fe.w)}return te.scale.set(...Lt.scale||[1,1,1]),te.castShadow=Lt.shadow!==!1,tt.add(te),Lt.outline!==!1&&g(te,Lt.outlineScale||1.055),te}function _(tt,ht,bt,Lt={}){return d(tt,hn(1,20,14),bt,{...Lt,scale:ht})}let p=c(16771292,4991780),x=c(16513791,3355199),y=c(2896506,921904,{side:En}),v=c(16513791,2828858,{side:En}),M=c(1778005,461342),E=c(9431029,1454653),S=c(7310834,1448773),m=c(4873417,1119279),b=c(5135556,1316927),R=c(6283496,1789528),C=c(16758861,3809792),P=c(8840436,1193796),L=c(5881834,994882),F=c(3967968,795200),D=c(15267583,2236976),U=new Ze;e.add(U);let V=new Ze;U.add(V);let B=new Ze;U.add(B);let W={},k={},$={};function nt(tt,ht,bt,Lt=[0,0,0]){let te=new Ze;te.position.set(...bt);let fe=mn(Lt);return te.quaternion.set(fe.x,fe.y,fe.z,fe.w),ht.add(te),W[tt]=te,k[tt]=Lt.slice(),$[tt]=bt.slice(),te}let at=nt("\u30BB\u30F3\u30BF\u30FC",V,[0,0,0]);_(at,[.118,.1,.1],p,{pos:[0,.585,0],outline:!0}),d(at,As(.118,.018),M,{pos:[0,.705,0],scale:[1,1,.9],outline:!1});let Tt=new Ze;Tt.position.set(0,.705,0),at.add(Tt),d(Tt,J1(.112,.27,.215,18,.022),y,{scale:[1,1,.92]}),d(Tt,ac(.085,.232,.238,44),v,{pos:[0,-.119,0],scale:[1,1,.92],outline:!1}),d(Tt,As(.266,.01),R,{pos:[0,-.208,0],scale:[1,1,.92],outline:!1});let K=nt("\u4E0A\u534A\u8EAB",at,[0,.7,0]);d(K,Xe(.105,.3),x,{pos:[0,.1,0],scale:[1,1,.84],outlineScale:1.045});let O=nt("\u4E0A\u534A\u8EAB2",K,[0,.13,0]);d(O,ac(.052,.178,.085,44),y,{pos:[0,.094,0],scale:[1,1,.86],outlineScale:1.04}),d(O,As(.17,.009),D,{pos:[0,.054,0],scale:[1,1,.86],outline:!1});let J=h(16758861);_(O,[.028,.026,.02],J,{pos:[0,.018,.1],outline:!0}),_(O,[.05,.032,.018],J,{pos:[-.052,.022,.09],euler:[0,20,-16],outline:!0}),_(O,[.05,.032,.018],J,{pos:[.052,.022,.09],euler:[0,-20,16],outline:!0}),d(O,Xe(.013,.1),C,{pos:[-.03,-.035,.098],euler:[12,0,18],outlineScale:1.1}),d(O,Xe(.013,.1),C,{pos:[.03,-.035,.098],euler:[12,0,-18],outlineScale:1.1});let j=nt("\u9996",O,[0,.115,0]);d(j,ac(.036,.036,.09,24),p,{pos:[0,.03,0],outlineScale:1.08});let Q=nt("\u982D",j,[0,.06,0]),ut=new Ze;ut.position.set(0,.225,0),Q.add(ut);for(let tt of[-1,1]){let ht=tt>0,bt=nt(ht?"\u5DE6\u8DB3":"\u53F3\u8DB3",at,[tt*.078,.585,0]);d(bt,Xe(.06,.29),p,{pos:[0,-.125,0],outlineScale:1.07});let Lt=nt(ht?"\u5DE6\u3072\u3056":"\u53F3\u3072\u3056",bt,[0,-.25,0]);d(Lt,Xe(.057,.28),x,{pos:[0,-.1,0],outlineScale:1.07}),d(Lt,As(.06,.012),R,{pos:[0,-.012,0],outline:!1});let te=nt(ht?"\u5DE6\u8DB3\u9996":"\u53F3\u8DB3\u9996",Lt,[0,-.235,0]);d(te,Xe(.05,.165),M,{pos:[0,-.035,.035],euler:[90,0,0],outlineScale:1.07}),d(te,hn(.018,12,10),c(16765806,4862464),{pos:[0,0,.075],outline:!1})}for(let tt of[-1,1]){let ht=tt>0,bt=ht?14:-14,Lt=nt(ht?"\u5DE6\u8155":"\u53F3\u8155",O,[tt*.155,.055,0],[0,0,bt]);d(Lt,Xe(.046,.21),p,{pos:[0,-.105,0],outlineScale:1.08}),d(Lt,hn(.092,24,16),x,{pos:[0,0,0],scale:[1.02,.92,1.02]}),d(Lt,As(.066,.014),c(2896506,658730),{pos:[0,-.075,0],outline:!1});let te=nt(ht?"\u5DE6\u3072\u3058":"\u53F3\u3072\u3058",Lt,[0,-.18,0]);d(te,Xe(.043,.19),b,{pos:[0,-.085,0],outlineScale:1.08}),d(te,As(.05,.012),R,{pos:[0,-.015,0],outline:!1}),d(te,As(.042,.011),D,{pos:[0,-.165,0],outline:!1});let fe=nt(ht?"\u5DE6\u624B\u9996":"\u53F3\u624B\u9996",te,[0,-.175,0]);d(fe,hn(.052,18,14),p,{pos:[0,-.025,.005],scale:[.92,1.05,.82],outlineScale:1.09}),d(fe,hn(.02,12,10),p,{pos:[-tt*.038,-.02,.03],outlineScale:1.1})}d(ut,hn(.235,44,32),p,{scale:[1,.96,.94],outlineScale:1.035});for(let tt of[-1,1])d(ut,hn(.048,20,14),p,{pos:[tt*.226,-.012,0],scale:[.55,1,.75],outlineScale:1.06});let Ot=[],gt=h(2833038),Bt=h(7333631),yt=h(16777215),xt=h(1778005),Gt=h(4873417),zt=[];for(let tt of[-1,1]){let ht=new Ze;ht.position.set(tt*.082,.008,.2),ut.add(ht),_(ht,[.055,.074,.012],gt,{outline:!1,shadow:!1}),_(ht,[.042,.062,.01],Bt,{pos:[0,-.008,.009],outline:!1,shadow:!1}),_(ht,[.02,.034,.009],gt,{pos:[0,-.004,.017],outline:!1,shadow:!1}),_(ht,[.017,.019,.008],yt,{pos:[-.018,.032,.022],outline:!1,shadow:!1}),_(ht,[.008,.009,.007],yt,{pos:[.021,-.026,.022],outline:!1,shadow:!1}),Ot.push(ht),d(ut,Xe(.0095,.128),xt,{pos:[tt*.086,.094,.202],euler:[0,0,tt>0?-78:78],scale:[1,1,.45],outline:!1,shadow:!1});let bt=d(ut,Xe(.007,.066),Gt,{pos:[tt*.086,.13,.2],euler:[0,0,tt>0?76:-76],scale:[1,1,.45],outline:!1,shadow:!1});zt.push({mesh:bt,sign:tt,base:tt>0?76:-76})}let Me=[];for(let tt of[-1,1]){let ht=new nn({color:16743592,transparent:!0,opacity:.2,depthWrite:!1});Me.push(ht);let bt=new Fe(hn(1,16,12),ht);bt.position.set(tt*.132,-.048,.192),bt.scale.set(.048,.026,.008),ut.add(bt)}let Qt=h(9318745),Ce=h(16748456),Se=tt=>{let ht=new Ze;return ht.position.set(0,-.088,.212),ut.add(ht),tt(ht),ht},Oe=Se(tt=>{_(tt,[.027,.008,.01],Qt,{outline:!1,shadow:!1})}),Be=Se(tt=>{_(tt,[.056,.022,.01],Qt,{pos:[0,.006,0],outline:!1,shadow:!1}),_(tt,[.03,.01,.008],Ce,{pos:[0,-.004,.006],outline:!1,shadow:!1})}),ze=Se(tt=>{_(tt,[.034,.048,.01],Qt,{pos:[0,-.006,0],outline:!1,shadow:!1}),_(tt,[.023,.022,.008],Ce,{pos:[0,-.03,.006],outline:!1,shadow:!1})}),H=Se(tt=>{_(tt,[.022,.03,.01],Qt,{outline:!1,shadow:!1})});Be.visible=!1,ze.visible=!1,H.visible=!1,d(ut,hn(.252,44,32),E,{pos:[0,.035,-.048],scale:[1.02,1,1],outlineScale:1.035}),[-.15,-.075,0,.075,.15].forEach((tt,ht)=>{let bt=ht===2,Lt=bt?.148:.158-Math.abs(tt)*.18,te=.186-Math.abs(tt)*.26,fe=-tt*120;d(ut,Xe(.04,bt?.185:.155),ht%2===0?E:S,{pos:[tt,Lt,te],euler:[6,0,fe],scale:[1,1,.62],outlineScale:1.08})});for(let tt of[-1,1])d(ut,Xe(.042,.3),S,{pos:[tt*.214,-.055,.045],euler:[0,0,tt*7],scale:[1,1,.72],outlineScale:1.08});d(ut,Xe(.018,.15),E,{pos:[.025,.3,.01],euler:[10,0,-34],outlineScale:1.1}),d(ut,Xe(.013,.1),S,{pos:[-.02,.3,.005],euler:[8,0,24],outlineScale:1.1});for(let tt of[-1,1]){let ht=tt>0,bt=nt(ht?"\u5DE6\u9AEA":"\u53F3\u9AEA",ut,[tt*.196,.165,-.04]);d(bt,hn(.055,20,14),C,{scale:[1,.82,1],outlineScale:1.08}),d(bt,hn(.026,14,10),R,{pos:[tt*.04,.01,.035],outline:!1}),d(bt,Xe(.068,.31),E,{pos:[tt*.05,-.13,0],euler:[0,0,tt*22],outlineScale:1.06}),d(bt,Xe(.06,.31),S,{pos:[tt*.14,-.345,0],euler:[0,0,tt*6],outlineScale:1.06}),d(bt,Xe(.05,.29),m,{pos:[tt*.188,-.565,0],euler:[0,0,tt*-6],outlineScale:1.06}),d(bt,hn(.052,20,14),m,{pos:[tt*.198,-.712,0],scale:[.72,1.25,.72],outlineScale:1.07})}d(ut,hn(.052,20,14),c(6283496,1393999),{pos:[.176,.178,.128],scale:[.9,.52,.28],euler:[0,-20,22],outlineScale:1.08}),d(ut,hn(.036,20,14),c(12121855,1987936),{pos:[.208,.198,.118],scale:[.9,.55,.28],euler:[0,-20,-30],outlineScale:1.08});let qe=nt("\u3057\u3063\u307D1",at,[0,.645,-.115],[26,0,0]);d(qe,Xe(.056,.27),P,{pos:[0,0,-.105],euler:[-90,0,0],outlineScale:1.07});let be=nt("\u3057\u3063\u307D2",qe,[0,0,-.205],[-28,0,0]);d(be,Xe(.046,.23),L,{pos:[0,0,-.085],euler:[-90,0,0],outlineScale:1.08});let Te=nt("\u3057\u3063\u307D3",be,[0,0,-.165],[-22,0,0]);d(Te,Xe(.034,.14),F,{pos:[0,0,-.045],euler:[-90,0,0],outlineScale:1.09});for(let tt of[-1,1])d(Te,hn(.06,20,14),F,{pos:[tt*.058,0,-.095],euler:[0,tt*-22,0],scale:[1.45,.24,.85],outlineScale:1.12});let vt=new nn({color:16761421,depthTest:!1,transparent:!0}),ke=new nn({color:16777215,depthTest:!1,transparent:!0}),Xt=[];for(let tt of Ge){if(!W[tt])continue;let ht=new Fe(hn(.024,12,10),vt);ht.renderOrder=60,ht.visible=!1,ht.userData.bone=tt,ht.userData.mats=[vt,ke],W[tt].add(ht),Xt.push(ht)}let Yt=Xt,I=Yt,T=u,X=null;function lt(tt){let ht=tt.\u307E\u3070\u305F\u304D||0,bt=tt.\u7B11\u3044||0,Lt=tt.\u3042||0,te=tt.\u6012\u308A||0,fe=tt.\u3073\u3063\u304F\u308A||0,Bs=tt.\u7167\u308C||0,A=Math.max(.05,(1-.93*ht)*(1-.28*bt)*(1+.1*fe));for(let Z of Ot)Z.scale.set(1,A,1);for(let Z of zt){let q=Z.base+Z.sign*18*te-Z.sign*6*fe,Y=.13+.022*fe-.012*te;Z.mesh.position.set(Z.sign*.086,Y,.2);let mt=mn([0,0,q]);Z.mesh.quaternion.set(mt.x,mt.y,mt.z,mt.w)}let z=Math.min(1,.1+.62*Bs+.2*bt);for(let Z of Me)Z.opacity=z;if(Oe.visible=Be.visible=ze.visible=H.visible=!1,fe>.45){H.visible=!0;let Z=.8+.5*fe;H.scale.set(Z,Z,1)}else Lt>.22?(ze.visible=!0,ze.scale.set(.8+.45*Lt,.55+.9*Lt,1)):bt>.3?(Be.visible=!0,Be.scale.set(.75+.45*bt,.55+.9*bt,1)):(Oe.visible=!0,Oe.scale.set(.9+.2*bt,1,1))}let rt=new dr({color:2827360}),dt=new Fe(new ea(16,64),rt);dt.rotation.x=-Math.PI/2,dt.receiveShadow=!0,e.add(dt);let _t=new dr({color:15789055,emissive:1709616}),it=new Fe(ac(1.26,1.26,.05,72),_t);it.position.y=-.005,it.receiveShadow=!0,e.add(it);let st=new nn({color:9434367}),pt=new Fe(new ms(1.26,.016,10,100).rotateX(Math.PI/2),st);pt.position.y=.022,e.add(pt);let Rt=new nn({color:16777215,transparent:!0,opacity:.4}),N=new Fe(new ms(.86,.008,8,80).rotateX(Math.PI/2),Rt);N.position.y=.023,e.add(N);let et=new hr({color:16777215,transparent:!0,opacity:.16,depthWrite:!1}),ct=[],ft=(tt,ht,bt,Lt)=>{ct.push(tt,.009,ht,bt,.009,Lt)};for(let tt of[1.55,1.85,2.15,2.45,2.75,3.1])for(let bt=0;bt<64;bt++){let Lt=bt/64*Math.PI*2,te=(bt+1)/64*Math.PI*2;ft(tt*Math.cos(Lt),tt*Math.sin(Lt),tt*Math.cos(te),tt*Math.sin(te))}for(let tt=0;tt<16;tt++){let ht=tt/16*Math.PI*2;ft(1.32*Math.cos(ht),1.32*Math.sin(ht),3.15*Math.cos(ht),3.15*Math.sin(ht))}let Mt=new Ve;Mt.setAttribute("position",new oe(ct,3));let Et=new Zr(Mt,et);e.add(Et);let Ht=new Ze;e.add(Ht);let ot=[],jt=[],Nt=hn(1,8,8);for(let tt=0;tt<26;tt++){let ht=tt%3===0?9434367:15985919,bt=new nn({color:ht,transparent:!0,opacity:.62,depthWrite:!1}),Lt=new Fe(new Xi(1,8,8),bt),te=.01+Math.random()*.016;Lt.scale.setScalar(te),Lt.renderOrder=5,Ht.add(Lt),ot.push(Lt),jt.push({x:Math.random()*4-2,z:Math.random()*3.2-2.8,speed:.1+Math.random()*.16,phase:Math.random()*6.28,sway:.12+Math.random()*.3})}let St=new la(12825855,.62);e.add(St);let Pt=new vs(16773602,1.35);Pt.position.set(2.2,3.4,3),Pt.castShadow=!0,Pt.shadow.mapSize.set(1024,1024),Pt.shadow.camera.left=-2.4,Pt.shadow.camera.right=2.4,Pt.shadow.camera.top=3.2,Pt.shadow.camera.bottom=-.4,Pt.shadow.camera.near=.5,Pt.shadow.camera.far=12,Pt.shadow.bias=-8e-4,Pt.shadow.normalBias=.02,Pt.shadow.radius=5,e.add(Pt),e.add(Pt.target);let Re=new vs(13219583,.35);Re.position.set(-3,1.6,2.4),e.add(Re);let rn=new vs(8842239,.8);rn.position.set(-1.4,2.2,-3),e.add(rn);let xi=new nc(t);xi.addPass(new ic(e,n));let Us=new wr(new kt(1,1),.44,.55,.92);xi.addPass(Us),xi.addPass(new sc);function pc(tt,ht){if(tt<=0||ht<=0)return;let bt=Math.min(window.devicePixelRatio||1,2);t.setPixelRatio(bt),t.setSize(tt,ht,!1),xi.setPixelRatio(bt),xi.setSize(tt,ht),n.aspect=tt/ht,n.updateProjectionMatrix()}function Cr(tt){let ht=yi[tt]||yi.neon,bt=r.createLinearGradient(0,0,0,256);bt.addColorStop(0,ht.top),bt.addColorStop(1,ht.bottom),r.fillStyle=bt,r.fillRect(0,0,4,256),a.needsUpdate=!0,rt.color.setHex(ht.floor),_t.color.setHex(ht.pedestal),_t.emissive.setHex(ht.bright?2894394:1709616),st.color.setHex(ht.accent),Rt.color.setHex(ht.bright?5917296:16777215),Rt.opacity=ht.bright?.34:.4,et.color.setHex(ht.gridColor),et.opacity=ht.gridAlpha}let Rr=new G,vi=new en;function Os(tt){let ht=ls[tt.lightStyle]||ls.lumi,bt=(yi[tt.stageStyle]||yi.neon).bright,Lt=tt.lightIntensity,te=tt.ambient;Pt.color.setHex(ht.key),Re.color.setHex(ht.fill),rn.color.setHex(ht.rim),St.color.setHex(ht.ambient),bt?(St.intensity=.92*te,Pt.intensity=1.05*Lt,Re.intensity=.4*Lt,rn.intensity=.4*Lt):(St.intensity=.62*te,Pt.intensity=1.35*Lt,Re.intensity=.35*Lt,rn.intensity=.8*Lt),Us.strength=tt.bloom*(bt?.42:1),t.toneMappingExposure=Math.max(.3,1+tt.exposure),i.style.filter=`saturate(${tt.saturation})`,Et.visible=tt.showGrid,Ht.visible=tt.showParticles,Rr.copy(Pt.position).normalize().applyQuaternion(vi.copy(n.quaternion).invert()),Ts.uCelLightDir.value.copy(Rr);let fe=Math.min(1.5,Pt.intensity);Ts.uCelLightTint.value.set(Pt.color.r*fe*.6,Pt.color.g*fe*.6,Pt.color.b*fe*.6),Ts.uCelRimColor.value.copy(Pt.color)}function Xa(tt){if(!Ht.visible)return;let ht=3.4;for(let bt=0;bt<ot.length;bt++){let Lt=jt[bt],te=((Lt.speed*tt+Lt.phase*.3)%ht+ht)%ht,fe=Lt.x+Math.sin(tt*.45+Lt.phase)*Lt.sway,Bs=Lt.z+Math.cos(tt*.38+Lt.phase*1.3)*Lt.sway*.7;ot[bt].position.set(fe,te,Bs);let A=Math.sin(Math.min(1,Math.max(0,te/ht))*Math.PI);ot[bt].material.opacity=.18+.68*A}}function qa(tt){for(let ht of T)ht.visible=tt}function is(tt,ht){for(let bt of I){bt.visible=tt;let Lt=bt.userData.bone===ht,te=bt.userData.mats||[vt,ke];bt.material=Lt?te[1]:te[0];let fe=Lt?1.7:1;bt.scale.set(fe,fe,fe)}}function $a(tt){for(X=tt||null;B.children.length;)B.remove(B.children[0]);X&&B.add(X.root),V.visible=!X,I=X?X.markers||[]:Yt,T=X?X.outlineMeshes||[]:u,is(!1,null)}function Ya(tt){let ht=tt.yaw*_i,bt=tt.pitch*_i,Lt=Math.sin(ht)*Math.cos(bt)*tt.distance,te=tt.targetY+Math.sin(bt)*tt.distance,fe=Math.cos(ht)*Math.cos(bt)*tt.distance;n.position.set(Lt,te,fe),n.lookAt(0,tt.targetY,0),Math.abs(n.fov-tt.fov)>.001&&(n.fov=tt.fov,n.updateProjectionMatrix())}function ss(){xi.render()}return Cr("neon"),Os({lightStyle:"lumi",stageStyle:"neon",lightIntensity:1,ambient:1,bloom:.42,exposure:0,saturation:1.06,showGrid:!0,showParticles:!0}),lt({}),{renderer:t,scene:e,camera:n,canvas:i,rigRoot:U,joints:W,restEulers:k,restOffsets:$,applyMorphs:lt,applyStage:Cr,applyLights:Os,updateParticles:Xa,setOutline:qa,setMarkers:is,setActiveHandle:$a,getActiveHandle:()=>X,setCameraPose:Ya,setSize:pc,render:ss,markers:Yt,outlineCount:u.length}}function Uh(){}Uh.prototype.s2u=function(i){for(var t=this.s2uTable,e="",n=0;n<i.length;){var s=i[n++];if(!(s>=0&&s<=126||s>=161&&s<=223)&&n<i.length&&(s=s<<8|i[n++]),t[s]===void 0)return console.error("unknown char code "+s+"."),e;e+=String.fromCharCode(t[s])}return e};Uh.prototype.s2uTable={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,10:10,11:11,12:12,13:13,14:14,15:15,16:16,17:17,18:18,19:19,20:20,21:21,22:22,23:23,24:24,25:25,26:26,27:27,28:28,29:29,30:30,31:31,32:32,33:33,34:34,35:35,36:36,37:37,38:38,39:39,40:40,41:41,42:42,43:43,44:44,45:45,46:46,47:47,48:48,49:49,50:50,51:51,52:52,53:53,54:54,55:55,56:56,57:57,58:58,59:59,60:60,61:61,62:62,63:63,64:64,65:65,66:66,67:67,68:68,69:69,70:70,71:71,72:72,73:73,74:74,75:75,76:76,77:77,78:78,79:79,80:80,81:81,82:82,83:83,84:84,85:85,86:86,87:87,88:88,89:89,90:90,91:91,92:92,93:93,94:94,95:95,96:96,97:97,98:98,99:99,100:100,101:101,102:102,103:103,104:104,105:105,106:106,107:107,108:108,109:109,110:110,111:111,112:112,113:113,114:114,115:115,116:116,117:117,118:118,119:119,120:120,121:121,122:122,123:123,124:124,125:125,126:126,161:65377,162:65378,163:65379,164:65380,165:65381,166:65382,167:65383,168:65384,169:65385,170:65386,171:65387,172:65388,173:65389,174:65390,175:65391,176:65392,177:65393,178:65394,179:65395,180:65396,181:65397,182:65398,183:65399,184:65400,185:65401,186:65402,187:65403,188:65404,189:65405,190:65406,191:65407,192:65408,193:65409,194:65410,195:65411,196:65412,197:65413,198:65414,199:65415,200:65416,201:65417,202:65418,203:65419,204:65420,205:65421,206:65422,207:65423,208:65424,209:65425,210:65426,211:65427,212:65428,213:65429,214:65430,215:65431,216:65432,217:65433,218:65434,219:65435,220:65436,221:65437,222:65438,223:65439,33088:12288,33089:12289,33090:12290,33091:65292,33092:65294,33093:12539,33094:65306,33095:65307,33096:65311,33097:65281,33098:12443,33099:12444,33100:180,33101:65344,33102:168,33103:65342,33104:65507,33105:65343,33106:12541,33107:12542,33108:12445,33109:12446,33110:12291,33111:20189,33112:12293,33113:12294,33114:12295,33115:12540,33116:8213,33117:8208,33118:65295,33119:65340,33120:65374,33121:8741,33122:65372,33123:8230,33124:8229,33125:8216,33126:8217,33127:8220,33128:8221,33129:65288,33130:65289,33131:12308,33132:12309,33133:65339,33134:65341,33135:65371,33136:65373,33137:12296,33138:12297,33139:12298,33140:12299,33141:12300,33142:12301,33143:12302,33144:12303,33145:12304,33146:12305,33147:65291,33148:65293,33149:177,33150:215,33152:247,33153:65309,33154:8800,33155:65308,33156:65310,33157:8806,33158:8807,33159:8734,33160:8756,33161:9794,33162:9792,33163:176,33164:8242,33165:8243,33166:8451,33167:65509,33168:65284,33169:65504,33170:65505,33171:65285,33172:65283,33173:65286,33174:65290,33175:65312,33176:167,33177:9734,33178:9733,33179:9675,33180:9679,33181:9678,33182:9671,33183:9670,33184:9633,33185:9632,33186:9651,33187:9650,33188:9661,33189:9660,33190:8251,33191:12306,33192:8594,33193:8592,33194:8593,33195:8595,33196:12307,33208:8712,33209:8715,33210:8838,33211:8839,33212:8834,33213:8835,33214:8746,33215:8745,33224:8743,33225:8744,33226:65506,33227:8658,33228:8660,33229:8704,33230:8707,33242:8736,33243:8869,33244:8978,33245:8706,33246:8711,33247:8801,33248:8786,33249:8810,33250:8811,33251:8730,33252:8765,33253:8733,33254:8757,33255:8747,33256:8748,33264:8491,33265:8240,33266:9839,33267:9837,33268:9834,33269:8224,33270:8225,33271:182,33276:9711,33359:65296,33360:65297,33361:65298,33362:65299,33363:65300,33364:65301,33365:65302,33366:65303,33367:65304,33368:65305,33376:65313,33377:65314,33378:65315,33379:65316,33380:65317,33381:65318,33382:65319,33383:65320,33384:65321,33385:65322,33386:65323,33387:65324,33388:65325,33389:65326,33390:65327,33391:65328,33392:65329,33393:65330,33394:65331,33395:65332,33396:65333,33397:65334,33398:65335,33399:65336,33400:65337,33401:65338,33409:65345,33410:65346,33411:65347,33412:65348,33413:65349,33414:65350,33415:65351,33416:65352,33417:65353,33418:65354,33419:65355,33420:65356,33421:65357,33422:65358,33423:65359,33424:65360,33425:65361,33426:65362,33427:65363,33428:65364,33429:65365,33430:65366,33431:65367,33432:65368,33433:65369,33434:65370,33439:12353,33440:12354,33441:12355,33442:12356,33443:12357,33444:12358,33445:12359,33446:12360,33447:12361,33448:12362,33449:12363,33450:12364,33451:12365,33452:12366,33453:12367,33454:12368,33455:12369,33456:12370,33457:12371,33458:12372,33459:12373,33460:12374,33461:12375,33462:12376,33463:12377,33464:12378,33465:12379,33466:12380,33467:12381,33468:12382,33469:12383,33470:12384,33471:12385,33472:12386,33473:12387,33474:12388,33475:12389,33476:12390,33477:12391,33478:12392,33479:12393,33480:12394,33481:12395,33482:12396,33483:12397,33484:12398,33485:12399,33486:12400,33487:12401,33488:12402,33489:12403,33490:12404,33491:12405,33492:12406,33493:12407,33494:12408,33495:12409,33496:12410,33497:12411,33498:12412,33499:12413,33500:12414,33501:12415,33502:12416,33503:12417,33504:12418,33505:12419,33506:12420,33507:12421,33508:12422,33509:12423,33510:12424,33511:12425,33512:12426,33513:12427,33514:12428,33515:12429,33516:12430,33517:12431,33518:12432,33519:12433,33520:12434,33521:12435,33600:12449,33601:12450,33602:12451,33603:12452,33604:12453,33605:12454,33606:12455,33607:12456,33608:12457,33609:12458,33610:12459,33611:12460,33612:12461,33613:12462,33614:12463,33615:12464,33616:12465,33617:12466,33618:12467,33619:12468,33620:12469,33621:12470,33622:12471,33623:12472,33624:12473,33625:12474,33626:12475,33627:12476,33628:12477,33629:12478,33630:12479,33631:12480,33632:12481,33633:12482,33634:12483,33635:12484,33636:12485,33637:12486,33638:12487,33639:12488,33640:12489,33641:12490,33642:12491,33643:12492,33644:12493,33645:12494,33646:12495,33647:12496,33648:12497,33649:12498,33650:12499,33651:12500,33652:12501,33653:12502,33654:12503,33655:12504,33656:12505,33657:12506,33658:12507,33659:12508,33660:12509,33661:12510,33662:12511,33664:12512,33665:12513,33666:12514,33667:12515,33668:12516,33669:12517,33670:12518,33671:12519,33672:12520,33673:12521,33674:12522,33675:12523,33676:12524,33677:12525,33678:12526,33679:12527,33680:12528,33681:12529,33682:12530,33683:12531,33684:12532,33685:12533,33686:12534,33695:913,33696:914,33697:915,33698:916,33699:917,33700:918,33701:919,33702:920,33703:921,33704:922,33705:923,33706:924,33707:925,33708:926,33709:927,33710:928,33711:929,33712:931,33713:932,33714:933,33715:934,33716:935,33717:936,33718:937,33727:945,33728:946,33729:947,33730:948,33731:949,33732:950,33733:951,33734:952,33735:953,33736:954,33737:955,33738:956,33739:957,33740:958,33741:959,33742:960,33743:961,33744:963,33745:964,33746:965,33747:966,33748:967,33749:968,33750:969,33856:1040,33857:1041,33858:1042,33859:1043,33860:1044,33861:1045,33862:1025,33863:1046,33864:1047,33865:1048,33866:1049,33867:1050,33868:1051,33869:1052,33870:1053,33871:1054,33872:1055,33873:1056,33874:1057,33875:1058,33876:1059,33877:1060,33878:1061,33879:1062,33880:1063,33881:1064,33882:1065,33883:1066,33884:1067,33885:1068,33886:1069,33887:1070,33888:1071,33904:1072,33905:1073,33906:1074,33907:1075,33908:1076,33909:1077,33910:1105,33911:1078,33912:1079,33913:1080,33914:1081,33915:1082,33916:1083,33917:1084,33918:1085,33920:1086,33921:1087,33922:1088,33923:1089,33924:1090,33925:1091,33926:1092,33927:1093,33928:1094,33929:1095,33930:1096,33931:1097,33932:1098,33933:1099,33934:1100,33935:1101,33936:1102,33937:1103,33951:9472,33952:9474,33953:9484,33954:9488,33955:9496,33956:9492,33957:9500,33958:9516,33959:9508,33960:9524,33961:9532,33962:9473,33963:9475,33964:9487,33965:9491,33966:9499,33967:9495,33968:9507,33969:9523,33970:9515,33971:9531,33972:9547,33973:9504,33974:9519,33975:9512,33976:9527,33977:9535,33978:9501,33979:9520,33980:9509,33981:9528,33982:9538,34624:9312,34625:9313,34626:9314,34627:9315,34628:9316,34629:9317,34630:9318,34631:9319,34632:9320,34633:9321,34634:9322,34635:9323,34636:9324,34637:9325,34638:9326,34639:9327,34640:9328,34641:9329,34642:9330,34643:9331,34644:8544,34645:8545,34646:8546,34647:8547,34648:8548,34649:8549,34650:8550,34651:8551,34652:8552,34653:8553,34655:13129,34656:13076,34657:13090,34658:13133,34659:13080,34660:13095,34661:13059,34662:13110,34663:13137,34664:13143,34665:13069,34666:13094,34667:13091,34668:13099,34669:13130,34670:13115,34671:13212,34672:13213,34673:13214,34674:13198,34675:13199,34676:13252,34677:13217,34686:13179,34688:12317,34689:12319,34690:8470,34691:13261,34692:8481,34693:12964,34694:12965,34695:12966,34696:12967,34697:12968,34698:12849,34699:12850,34700:12857,34701:13182,34702:13181,34703:13180,34704:8786,34705:8801,34706:8747,34707:8750,34708:8721,34709:8730,34710:8869,34711:8736,34712:8735,34713:8895,34714:8757,34715:8745,34716:8746,34975:20124,34976:21782,34977:23043,34978:38463,34979:21696,34980:24859,34981:25384,34982:23030,34983:36898,34984:33909,34985:33564,34986:31312,34987:24746,34988:25569,34989:28197,34990:26093,34991:33894,34992:33446,34993:39925,34994:26771,34995:22311,34996:26017,34997:25201,34998:23451,34999:22992,35e3:34427,35001:39156,35002:32098,35003:32190,35004:39822,35005:25110,35006:31903,35007:34999,35008:23433,35009:24245,35010:25353,35011:26263,35012:26696,35013:38343,35014:38797,35015:26447,35016:20197,35017:20234,35018:20301,35019:20381,35020:20553,35021:22258,35022:22839,35023:22996,35024:23041,35025:23561,35026:24799,35027:24847,35028:24944,35029:26131,35030:26885,35031:28858,35032:30031,35033:30064,35034:31227,35035:32173,35036:32239,35037:32963,35038:33806,35039:34915,35040:35586,35041:36949,35042:36986,35043:21307,35044:20117,35045:20133,35046:22495,35047:32946,35048:37057,35049:30959,35050:19968,35051:22769,35052:28322,35053:36920,35054:31282,35055:33576,35056:33419,35057:39983,35058:20801,35059:21360,35060:21693,35061:21729,35062:22240,35063:23035,35064:24341,35065:39154,35066:28139,35067:32996,35068:34093,35136:38498,35137:38512,35138:38560,35139:38907,35140:21515,35141:21491,35142:23431,35143:28879,35144:32701,35145:36802,35146:38632,35147:21359,35148:40284,35149:31418,35150:19985,35151:30867,35152:33276,35153:28198,35154:22040,35155:21764,35156:27421,35157:34074,35158:39995,35159:23013,35160:21417,35161:28006,35162:29916,35163:38287,35164:22082,35165:20113,35166:36939,35167:38642,35168:33615,35169:39180,35170:21473,35171:21942,35172:23344,35173:24433,35174:26144,35175:26355,35176:26628,35177:27704,35178:27891,35179:27945,35180:29787,35181:30408,35182:31310,35183:38964,35184:33521,35185:34907,35186:35424,35187:37613,35188:28082,35189:30123,35190:30410,35191:39365,35192:24742,35193:35585,35194:36234,35195:38322,35196:27022,35197:21421,35198:20870,35200:22290,35201:22576,35202:22852,35203:23476,35204:24310,35205:24616,35206:25513,35207:25588,35208:27839,35209:28436,35210:28814,35211:28948,35212:29017,35213:29141,35214:29503,35215:32257,35216:33398,35217:33489,35218:34199,35219:36960,35220:37467,35221:40219,35222:22633,35223:26044,35224:27738,35225:29989,35226:20985,35227:22830,35228:22885,35229:24448,35230:24540,35231:25276,35232:26106,35233:27178,35234:27431,35235:27572,35236:29579,35237:32705,35238:35158,35239:40236,35240:40206,35241:40644,35242:23713,35243:27798,35244:33659,35245:20740,35246:23627,35247:25014,35248:33222,35249:26742,35250:29281,35251:20057,35252:20474,35253:21368,35254:24681,35255:28201,35256:31311,35257:38899,35258:19979,35259:21270,35260:20206,35261:20309,35262:20285,35263:20385,35264:20339,35265:21152,35266:21487,35267:22025,35268:22799,35269:23233,35270:23478,35271:23521,35272:31185,35273:26247,35274:26524,35275:26550,35276:27468,35277:27827,35278:28779,35279:29634,35280:31117,35281:31166,35282:31292,35283:31623,35284:33457,35285:33499,35286:33540,35287:33655,35288:33775,35289:33747,35290:34662,35291:35506,35292:22057,35293:36008,35294:36838,35295:36942,35296:38686,35297:34442,35298:20420,35299:23784,35300:25105,35301:29273,35302:30011,35303:33253,35304:33469,35305:34558,35306:36032,35307:38597,35308:39187,35309:39381,35310:20171,35311:20250,35312:35299,35313:22238,35314:22602,35315:22730,35316:24315,35317:24555,35318:24618,35319:24724,35320:24674,35321:25040,35322:25106,35323:25296,35324:25913,35392:39745,35393:26214,35394:26800,35395:28023,35396:28784,35397:30028,35398:30342,35399:32117,35400:33445,35401:34809,35402:38283,35403:38542,35404:35997,35405:20977,35406:21182,35407:22806,35408:21683,35409:23475,35410:23830,35411:24936,35412:27010,35413:28079,35414:30861,35415:33995,35416:34903,35417:35442,35418:37799,35419:39608,35420:28012,35421:39336,35422:34521,35423:22435,35424:26623,35425:34510,35426:37390,35427:21123,35428:22151,35429:21508,35430:24275,35431:25313,35432:25785,35433:26684,35434:26680,35435:27579,35436:29554,35437:30906,35438:31339,35439:35226,35440:35282,35441:36203,35442:36611,35443:37101,35444:38307,35445:38548,35446:38761,35447:23398,35448:23731,35449:27005,35450:38989,35451:38990,35452:25499,35453:31520,35454:27179,35456:27263,35457:26806,35458:39949,35459:28511,35460:21106,35461:21917,35462:24688,35463:25324,35464:27963,35465:28167,35466:28369,35467:33883,35468:35088,35469:36676,35470:19988,35471:39993,35472:21494,35473:26907,35474:27194,35475:38788,35476:26666,35477:20828,35478:31427,35479:33970,35480:37340,35481:37772,35482:22107,35483:40232,35484:26658,35485:33541,35486:33841,35487:31909,35488:21e3,35489:33477,35490:29926,35491:20094,35492:20355,35493:20896,35494:23506,35495:21002,35496:21208,35497:21223,35498:24059,35499:21914,35500:22570,35501:23014,35502:23436,35503:23448,35504:23515,35505:24178,35506:24185,35507:24739,35508:24863,35509:24931,35510:25022,35511:25563,35512:25954,35513:26577,35514:26707,35515:26874,35516:27454,35517:27475,35518:27735,35519:28450,35520:28567,35521:28485,35522:29872,35523:29976,35524:30435,35525:30475,35526:31487,35527:31649,35528:31777,35529:32233,35530:32566,35531:32752,35532:32925,35533:33382,35534:33694,35535:35251,35536:35532,35537:36011,35538:36996,35539:37969,35540:38291,35541:38289,35542:38306,35543:38501,35544:38867,35545:39208,35546:33304,35547:20024,35548:21547,35549:23736,35550:24012,35551:29609,35552:30284,35553:30524,35554:23721,35555:32747,35556:36107,35557:38593,35558:38929,35559:38996,35560:39e3,35561:20225,35562:20238,35563:21361,35564:21916,35565:22120,35566:22522,35567:22855,35568:23305,35569:23492,35570:23696,35571:24076,35572:24190,35573:24524,35574:25582,35575:26426,35576:26071,35577:26082,35578:26399,35579:26827,35580:26820,35648:27231,35649:24112,35650:27589,35651:27671,35652:27773,35653:30079,35654:31048,35655:23395,35656:31232,35657:32e3,35658:24509,35659:35215,35660:35352,35661:36020,35662:36215,35663:36556,35664:36637,35665:39138,35666:39438,35667:39740,35668:20096,35669:20605,35670:20736,35671:22931,35672:23452,35673:25135,35674:25216,35675:25836,35676:27450,35677:29344,35678:30097,35679:31047,35680:32681,35681:34811,35682:35516,35683:35696,35684:25516,35685:33738,35686:38816,35687:21513,35688:21507,35689:21931,35690:26708,35691:27224,35692:35440,35693:30759,35694:26485,35695:40653,35696:21364,35697:23458,35698:33050,35699:34384,35700:36870,35701:19992,35702:20037,35703:20167,35704:20241,35705:21450,35706:21560,35707:23470,35708:24339,35709:24613,35710:25937,35712:26429,35713:27714,35714:27762,35715:27875,35716:28792,35717:29699,35718:31350,35719:31406,35720:31496,35721:32026,35722:31998,35723:32102,35724:26087,35725:29275,35726:21435,35727:23621,35728:24040,35729:25298,35730:25312,35731:25369,35732:28192,35733:34394,35734:35377,35735:36317,35736:37624,35737:28417,35738:31142,35739:39770,35740:20136,35741:20139,35742:20140,35743:20379,35744:20384,35745:20689,35746:20807,35747:31478,35748:20849,35749:20982,35750:21332,35751:21281,35752:21375,35753:21483,35754:21932,35755:22659,35756:23777,35757:24375,35758:24394,35759:24623,35760:24656,35761:24685,35762:25375,35763:25945,35764:27211,35765:27841,35766:29378,35767:29421,35768:30703,35769:33016,35770:33029,35771:33288,35772:34126,35773:37111,35774:37857,35775:38911,35776:39255,35777:39514,35778:20208,35779:20957,35780:23597,35781:26241,35782:26989,35783:23616,35784:26354,35785:26997,35786:29577,35787:26704,35788:31873,35789:20677,35790:21220,35791:22343,35792:24062,35793:37670,35794:26020,35795:27427,35796:27453,35797:29748,35798:31105,35799:31165,35800:31563,35801:32202,35802:33465,35803:33740,35804:34943,35805:35167,35806:35641,35807:36817,35808:37329,35809:21535,35810:37504,35811:20061,35812:20534,35813:21477,35814:21306,35815:29399,35816:29590,35817:30697,35818:33510,35819:36527,35820:39366,35821:39368,35822:39378,35823:20855,35824:24858,35825:34398,35826:21936,35827:31354,35828:20598,35829:23507,35830:36935,35831:38533,35832:20018,35833:27355,35834:37351,35835:23633,35836:23624,35904:25496,35905:31391,35906:27795,35907:38772,35908:36705,35909:31402,35910:29066,35911:38536,35912:31874,35913:26647,35914:32368,35915:26705,35916:37740,35917:21234,35918:21531,35919:34219,35920:35347,35921:32676,35922:36557,35923:37089,35924:21350,35925:34952,35926:31041,35927:20418,35928:20670,35929:21009,35930:20804,35931:21843,35932:22317,35933:29674,35934:22411,35935:22865,35936:24418,35937:24452,35938:24693,35939:24950,35940:24935,35941:25001,35942:25522,35943:25658,35944:25964,35945:26223,35946:26690,35947:28179,35948:30054,35949:31293,35950:31995,35951:32076,35952:32153,35953:32331,35954:32619,35955:33550,35956:33610,35957:34509,35958:35336,35959:35427,35960:35686,35961:36605,35962:38938,35963:40335,35964:33464,35965:36814,35966:39912,35968:21127,35969:25119,35970:25731,35971:28608,35972:38553,35973:26689,35974:20625,35975:27424,35976:27770,35977:28500,35978:31348,35979:32080,35980:34880,35981:35363,35982:26376,35983:20214,35984:20537,35985:20518,35986:20581,35987:20860,35988:21048,35989:21091,35990:21927,35991:22287,35992:22533,35993:23244,35994:24314,35995:25010,35996:25080,35997:25331,35998:25458,35999:26908,36e3:27177,36001:29309,36002:29356,36003:29486,36004:30740,36005:30831,36006:32121,36007:30476,36008:32937,36009:35211,36010:35609,36011:36066,36012:36562,36013:36963,36014:37749,36015:38522,36016:38997,36017:39443,36018:40568,36019:20803,36020:21407,36021:21427,36022:24187,36023:24358,36024:28187,36025:28304,36026:29572,36027:29694,36028:32067,36029:33335,36030:35328,36031:35578,36032:38480,36033:20046,36034:20491,36035:21476,36036:21628,36037:22266,36038:22993,36039:23396,36040:24049,36041:24235,36042:24359,36043:25144,36044:25925,36045:26543,36046:28246,36047:29392,36048:31946,36049:34996,36050:32929,36051:32993,36052:33776,36053:34382,36054:35463,36055:36328,36056:37431,36057:38599,36058:39015,36059:40723,36060:20116,36061:20114,36062:20237,36063:21320,36064:21577,36065:21566,36066:23087,36067:24460,36068:24481,36069:24735,36070:26791,36071:27278,36072:29786,36073:30849,36074:35486,36075:35492,36076:35703,36077:37264,36078:20062,36079:39881,36080:20132,36081:20348,36082:20399,36083:20505,36084:20502,36085:20809,36086:20844,36087:21151,36088:21177,36089:21246,36090:21402,36091:21475,36092:21521,36160:21518,36161:21897,36162:22353,36163:22434,36164:22909,36165:23380,36166:23389,36167:23439,36168:24037,36169:24039,36170:24055,36171:24184,36172:24195,36173:24218,36174:24247,36175:24344,36176:24658,36177:24908,36178:25239,36179:25304,36180:25511,36181:25915,36182:26114,36183:26179,36184:26356,36185:26477,36186:26657,36187:26775,36188:27083,36189:27743,36190:27946,36191:28009,36192:28207,36193:28317,36194:30002,36195:30343,36196:30828,36197:31295,36198:31968,36199:32005,36200:32024,36201:32094,36202:32177,36203:32789,36204:32771,36205:32943,36206:32945,36207:33108,36208:33167,36209:33322,36210:33618,36211:34892,36212:34913,36213:35611,36214:36002,36215:36092,36216:37066,36217:37237,36218:37489,36219:30783,36220:37628,36221:38308,36222:38477,36224:38917,36225:39321,36226:39640,36227:40251,36228:21083,36229:21163,36230:21495,36231:21512,36232:22741,36233:25335,36234:28640,36235:35946,36236:36703,36237:40633,36238:20811,36239:21051,36240:21578,36241:22269,36242:31296,36243:37239,36244:40288,36245:40658,36246:29508,36247:28425,36248:33136,36249:29969,36250:24573,36251:24794,36252:39592,36253:29403,36254:36796,36255:27492,36256:38915,36257:20170,36258:22256,36259:22372,36260:22718,36261:23130,36262:24680,36263:25031,36264:26127,36265:26118,36266:26681,36267:26801,36268:28151,36269:30165,36270:32058,36271:33390,36272:39746,36273:20123,36274:20304,36275:21449,36276:21766,36277:23919,36278:24038,36279:24046,36280:26619,36281:27801,36282:29811,36283:30722,36284:35408,36285:37782,36286:35039,36287:22352,36288:24231,36289:25387,36290:20661,36291:20652,36292:20877,36293:26368,36294:21705,36295:22622,36296:22971,36297:23472,36298:24425,36299:25165,36300:25505,36301:26685,36302:27507,36303:28168,36304:28797,36305:37319,36306:29312,36307:30741,36308:30758,36309:31085,36310:25998,36311:32048,36312:33756,36313:35009,36314:36617,36315:38555,36316:21092,36317:22312,36318:26448,36319:32618,36320:36001,36321:20916,36322:22338,36323:38442,36324:22586,36325:27018,36326:32948,36327:21682,36328:23822,36329:22524,36330:30869,36331:40442,36332:20316,36333:21066,36334:21643,36335:25662,36336:26152,36337:26388,36338:26613,36339:31364,36340:31574,36341:32034,36342:37679,36343:26716,36344:39853,36345:31545,36346:21273,36347:20874,36348:21047,36416:23519,36417:25334,36418:25774,36419:25830,36420:26413,36421:27578,36422:34217,36423:38609,36424:30352,36425:39894,36426:25420,36427:37638,36428:39851,36429:30399,36430:26194,36431:19977,36432:20632,36433:21442,36434:23665,36435:24808,36436:25746,36437:25955,36438:26719,36439:29158,36440:29642,36441:29987,36442:31639,36443:32386,36444:34453,36445:35715,36446:36059,36447:37240,36448:39184,36449:26028,36450:26283,36451:27531,36452:20181,36453:20180,36454:20282,36455:20351,36456:21050,36457:21496,36458:21490,36459:21987,36460:22235,36461:22763,36462:22987,36463:22985,36464:23039,36465:23376,36466:23629,36467:24066,36468:24107,36469:24535,36470:24605,36471:25351,36472:25903,36473:23388,36474:26031,36475:26045,36476:26088,36477:26525,36478:27490,36480:27515,36481:27663,36482:29509,36483:31049,36484:31169,36485:31992,36486:32025,36487:32043,36488:32930,36489:33026,36490:33267,36491:35222,36492:35422,36493:35433,36494:35430,36495:35468,36496:35566,36497:36039,36498:36060,36499:38604,36500:39164,36501:27503,36502:20107,36503:20284,36504:20365,36505:20816,36506:23383,36507:23546,36508:24904,36509:25345,36510:26178,36511:27425,36512:28363,36513:27835,36514:29246,36515:29885,36516:30164,36517:30913,36518:31034,36519:32780,36520:32819,36521:33258,36522:33940,36523:36766,36524:27728,36525:40575,36526:24335,36527:35672,36528:40235,36529:31482,36530:36600,36531:23437,36532:38635,36533:19971,36534:21489,36535:22519,36536:22833,36537:23241,36538:23460,36539:24713,36540:28287,36541:28422,36542:30142,36543:36074,36544:23455,36545:34048,36546:31712,36547:20594,36548:26612,36549:33437,36550:23649,36551:34122,36552:32286,36553:33294,36554:20889,36555:23556,36556:25448,36557:36198,36558:26012,36559:29038,36560:31038,36561:32023,36562:32773,36563:35613,36564:36554,36565:36974,36566:34503,36567:37034,36568:20511,36569:21242,36570:23610,36571:26451,36572:28796,36573:29237,36574:37196,36575:37320,36576:37675,36577:33509,36578:23490,36579:24369,36580:24825,36581:20027,36582:21462,36583:23432,36584:25163,36585:26417,36586:27530,36587:29417,36588:29664,36589:31278,36590:33131,36591:36259,36592:37202,36593:39318,36594:20754,36595:21463,36596:21610,36597:23551,36598:25480,36599:27193,36600:32172,36601:38656,36602:22234,36603:21454,36604:21608,36672:23447,36673:23601,36674:24030,36675:20462,36676:24833,36677:25342,36678:27954,36679:31168,36680:31179,36681:32066,36682:32333,36683:32722,36684:33261,36685:33311,36686:33936,36687:34886,36688:35186,36689:35728,36690:36468,36691:36655,36692:36913,36693:37195,36694:37228,36695:38598,36696:37276,36697:20160,36698:20303,36699:20805,36700:21313,36701:24467,36702:25102,36703:26580,36704:27713,36705:28171,36706:29539,36707:32294,36708:37325,36709:37507,36710:21460,36711:22809,36712:23487,36713:28113,36714:31069,36715:32302,36716:31899,36717:22654,36718:29087,36719:20986,36720:34899,36721:36848,36722:20426,36723:23803,36724:26149,36725:30636,36726:31459,36727:33308,36728:39423,36729:20934,36730:24490,36731:26092,36732:26991,36733:27529,36734:28147,36736:28310,36737:28516,36738:30462,36739:32020,36740:24033,36741:36981,36742:37255,36743:38918,36744:20966,36745:21021,36746:25152,36747:26257,36748:26329,36749:28186,36750:24246,36751:32210,36752:32626,36753:26360,36754:34223,36755:34295,36756:35576,36757:21161,36758:21465,36759:22899,36760:24207,36761:24464,36762:24661,36763:37604,36764:38500,36765:20663,36766:20767,36767:21213,36768:21280,36769:21319,36770:21484,36771:21736,36772:21830,36773:21809,36774:22039,36775:22888,36776:22974,36777:23100,36778:23477,36779:23558,36780:23567,36781:23569,36782:23578,36783:24196,36784:24202,36785:24288,36786:24432,36787:25215,36788:25220,36789:25307,36790:25484,36791:25463,36792:26119,36793:26124,36794:26157,36795:26230,36796:26494,36797:26786,36798:27167,36799:27189,36800:27836,36801:28040,36802:28169,36803:28248,36804:28988,36805:28966,36806:29031,36807:30151,36808:30465,36809:30813,36810:30977,36811:31077,36812:31216,36813:31456,36814:31505,36815:31911,36816:32057,36817:32918,36818:33750,36819:33931,36820:34121,36821:34909,36822:35059,36823:35359,36824:35388,36825:35412,36826:35443,36827:35937,36828:36062,36829:37284,36830:37478,36831:37758,36832:37912,36833:38556,36834:38808,36835:19978,36836:19976,36837:19998,36838:20055,36839:20887,36840:21104,36841:22478,36842:22580,36843:22732,36844:23330,36845:24120,36846:24773,36847:25854,36848:26465,36849:26454,36850:27972,36851:29366,36852:30067,36853:31331,36854:33976,36855:35698,36856:37304,36857:37664,36858:22065,36859:22516,36860:39166,36928:25325,36929:26893,36930:27542,36931:29165,36932:32340,36933:32887,36934:33394,36935:35302,36936:39135,36937:34645,36938:36785,36939:23611,36940:20280,36941:20449,36942:20405,36943:21767,36944:23072,36945:23517,36946:23529,36947:24515,36948:24910,36949:25391,36950:26032,36951:26187,36952:26862,36953:27035,36954:28024,36955:28145,36956:30003,36957:30137,36958:30495,36959:31070,36960:31206,36961:32051,36962:33251,36963:33455,36964:34218,36965:35242,36966:35386,36967:36523,36968:36763,36969:36914,36970:37341,36971:38663,36972:20154,36973:20161,36974:20995,36975:22645,36976:22764,36977:23563,36978:29978,36979:23613,36980:33102,36981:35338,36982:36805,36983:38499,36984:38765,36985:31525,36986:35535,36987:38920,36988:37218,36989:22259,36990:21416,36992:36887,36993:21561,36994:22402,36995:24101,36996:25512,36997:27700,36998:28810,36999:30561,37e3:31883,37001:32736,37002:34928,37003:36930,37004:37204,37005:37648,37006:37656,37007:38543,37008:29790,37009:39620,37010:23815,37011:23913,37012:25968,37013:26530,37014:36264,37015:38619,37016:25454,37017:26441,37018:26905,37019:33733,37020:38935,37021:38592,37022:35070,37023:28548,37024:25722,37025:23544,37026:19990,37027:28716,37028:30045,37029:26159,37030:20932,37031:21046,37032:21218,37033:22995,37034:24449,37035:24615,37036:25104,37037:25919,37038:25972,37039:26143,37040:26228,37041:26866,37042:26646,37043:27491,37044:28165,37045:29298,37046:29983,37047:30427,37048:31934,37049:32854,37050:22768,37051:35069,37052:35199,37053:35488,37054:35475,37055:35531,37056:36893,37057:37266,37058:38738,37059:38745,37060:25993,37061:31246,37062:33030,37063:38587,37064:24109,37065:24796,37066:25114,37067:26021,37068:26132,37069:26512,37070:30707,37071:31309,37072:31821,37073:32318,37074:33034,37075:36012,37076:36196,37077:36321,37078:36447,37079:30889,37080:20999,37081:25305,37082:25509,37083:25666,37084:25240,37085:35373,37086:31363,37087:31680,37088:35500,37089:38634,37090:32118,37091:33292,37092:34633,37093:20185,37094:20808,37095:21315,37096:21344,37097:23459,37098:23554,37099:23574,37100:24029,37101:25126,37102:25159,37103:25776,37104:26643,37105:26676,37106:27849,37107:27973,37108:27927,37109:26579,37110:28508,37111:29006,37112:29053,37113:26059,37114:31359,37115:31661,37116:32218,37184:32330,37185:32680,37186:33146,37187:33307,37188:33337,37189:34214,37190:35438,37191:36046,37192:36341,37193:36984,37194:36983,37195:37549,37196:37521,37197:38275,37198:39854,37199:21069,37200:21892,37201:28472,37202:28982,37203:20840,37204:31109,37205:32341,37206:33203,37207:31950,37208:22092,37209:22609,37210:23720,37211:25514,37212:26366,37213:26365,37214:26970,37215:29401,37216:30095,37217:30094,37218:30990,37219:31062,37220:31199,37221:31895,37222:32032,37223:32068,37224:34311,37225:35380,37226:38459,37227:36961,37228:40736,37229:20711,37230:21109,37231:21452,37232:21474,37233:20489,37234:21930,37235:22766,37236:22863,37237:29245,37238:23435,37239:23652,37240:21277,37241:24803,37242:24819,37243:25436,37244:25475,37245:25407,37246:25531,37248:25805,37249:26089,37250:26361,37251:24035,37252:27085,37253:27133,37254:28437,37255:29157,37256:20105,37257:30185,37258:30456,37259:31379,37260:31967,37261:32207,37262:32156,37263:32865,37264:33609,37265:33624,37266:33900,37267:33980,37268:34299,37269:35013,37270:36208,37271:36865,37272:36973,37273:37783,37274:38684,37275:39442,37276:20687,37277:22679,37278:24974,37279:33235,37280:34101,37281:36104,37282:36896,37283:20419,37284:20596,37285:21063,37286:21363,37287:24687,37288:25417,37289:26463,37290:28204,37291:36275,37292:36895,37293:20439,37294:23646,37295:36042,37296:26063,37297:32154,37298:21330,37299:34966,37300:20854,37301:25539,37302:23384,37303:23403,37304:23562,37305:25613,37306:26449,37307:36956,37308:20182,37309:22810,37310:22826,37311:27760,37312:35409,37313:21822,37314:22549,37315:22949,37316:24816,37317:25171,37318:26561,37319:33333,37320:26965,37321:38464,37322:39364,37323:39464,37324:20307,37325:22534,37326:23550,37327:32784,37328:23729,37329:24111,37330:24453,37331:24608,37332:24907,37333:25140,37334:26367,37335:27888,37336:28382,37337:32974,37338:33151,37339:33492,37340:34955,37341:36024,37342:36864,37343:36910,37344:38538,37345:40667,37346:39899,37347:20195,37348:21488,37349:22823,37350:31532,37351:37261,37352:38988,37353:40441,37354:28381,37355:28711,37356:21331,37357:21828,37358:23429,37359:25176,37360:25246,37361:25299,37362:27810,37363:28655,37364:29730,37365:35351,37366:37944,37367:28609,37368:35582,37369:33592,37370:20967,37371:34552,37372:21482,37440:21481,37441:20294,37442:36948,37443:36784,37444:22890,37445:33073,37446:24061,37447:31466,37448:36799,37449:26842,37450:35895,37451:29432,37452:40008,37453:27197,37454:35504,37455:20025,37456:21336,37457:22022,37458:22374,37459:25285,37460:25506,37461:26086,37462:27470,37463:28129,37464:28251,37465:28845,37466:30701,37467:31471,37468:31658,37469:32187,37470:32829,37471:32966,37472:34507,37473:35477,37474:37723,37475:22243,37476:22727,37477:24382,37478:26029,37479:26262,37480:27264,37481:27573,37482:30007,37483:35527,37484:20516,37485:30693,37486:22320,37487:24347,37488:24677,37489:26234,37490:27744,37491:30196,37492:31258,37493:32622,37494:33268,37495:34584,37496:36933,37497:39347,37498:31689,37499:30044,37500:31481,37501:31569,37502:33988,37504:36880,37505:31209,37506:31378,37507:33590,37508:23265,37509:30528,37510:20013,37511:20210,37512:23449,37513:24544,37514:25277,37515:26172,37516:26609,37517:27880,37518:34411,37519:34935,37520:35387,37521:37198,37522:37619,37523:39376,37524:27159,37525:28710,37526:29482,37527:33511,37528:33879,37529:36015,37530:19969,37531:20806,37532:20939,37533:21899,37534:23541,37535:24086,37536:24115,37537:24193,37538:24340,37539:24373,37540:24427,37541:24500,37542:25074,37543:25361,37544:26274,37545:26397,37546:28526,37547:29266,37548:30010,37549:30522,37550:32884,37551:33081,37552:33144,37553:34678,37554:35519,37555:35548,37556:36229,37557:36339,37558:37530,37559:38263,37560:38914,37561:40165,37562:21189,37563:25431,37564:30452,37565:26389,37566:27784,37567:29645,37568:36035,37569:37806,37570:38515,37571:27941,37572:22684,37573:26894,37574:27084,37575:36861,37576:37786,37577:30171,37578:36890,37579:22618,37580:26626,37581:25524,37582:27131,37583:20291,37584:28460,37585:26584,37586:36795,37587:34086,37588:32180,37589:37716,37590:26943,37591:28528,37592:22378,37593:22775,37594:23340,37595:32044,37596:29226,37597:21514,37598:37347,37599:40372,37600:20141,37601:20302,37602:20572,37603:20597,37604:21059,37605:35998,37606:21576,37607:22564,37608:23450,37609:24093,37610:24213,37611:24237,37612:24311,37613:24351,37614:24716,37615:25269,37616:25402,37617:25552,37618:26799,37619:27712,37620:30855,37621:31118,37622:31243,37623:32224,37624:33351,37625:35330,37626:35558,37627:36420,37628:36883,37696:37048,37697:37165,37698:37336,37699:40718,37700:27877,37701:25688,37702:25826,37703:25973,37704:28404,37705:30340,37706:31515,37707:36969,37708:37841,37709:28346,37710:21746,37711:24505,37712:25764,37713:36685,37714:36845,37715:37444,37716:20856,37717:22635,37718:22825,37719:23637,37720:24215,37721:28155,37722:32399,37723:29980,37724:36028,37725:36578,37726:39003,37727:28857,37728:20253,37729:27583,37730:28593,37731:3e4,37732:38651,37733:20814,37734:21520,37735:22581,37736:22615,37737:22956,37738:23648,37739:24466,37740:26007,37741:26460,37742:28193,37743:30331,37744:33759,37745:36077,37746:36884,37747:37117,37748:37709,37749:30757,37750:30778,37751:21162,37752:24230,37753:22303,37754:22900,37755:24594,37756:20498,37757:20826,37758:20908,37760:20941,37761:20992,37762:21776,37763:22612,37764:22616,37765:22871,37766:23445,37767:23798,37768:23947,37769:24764,37770:25237,37771:25645,37772:26481,37773:26691,37774:26812,37775:26847,37776:30423,37777:28120,37778:28271,37779:28059,37780:28783,37781:29128,37782:24403,37783:30168,37784:31095,37785:31561,37786:31572,37787:31570,37788:31958,37789:32113,37790:21040,37791:33891,37792:34153,37793:34276,37794:35342,37795:35588,37796:35910,37797:36367,37798:36867,37799:36879,37800:37913,37801:38518,37802:38957,37803:39472,37804:38360,37805:20685,37806:21205,37807:21516,37808:22530,37809:23566,37810:24999,37811:25758,37812:27934,37813:30643,37814:31461,37815:33012,37816:33796,37817:36947,37818:37509,37819:23776,37820:40199,37821:21311,37822:24471,37823:24499,37824:28060,37825:29305,37826:30563,37827:31167,37828:31716,37829:27602,37830:29420,37831:35501,37832:26627,37833:27233,37834:20984,37835:31361,37836:26932,37837:23626,37838:40182,37839:33515,37840:23493,37841:37193,37842:28702,37843:22136,37844:23663,37845:24775,37846:25958,37847:27788,37848:35930,37849:36929,37850:38931,37851:21585,37852:26311,37853:37389,37854:22856,37855:37027,37856:20869,37857:20045,37858:20970,37859:34201,37860:35598,37861:28760,37862:25466,37863:37707,37864:26978,37865:39348,37866:32260,37867:30071,37868:21335,37869:26976,37870:36575,37871:38627,37872:27741,37873:20108,37874:23612,37875:24336,37876:36841,37877:21250,37878:36049,37879:32905,37880:34425,37881:24319,37882:26085,37883:20083,37884:20837,37952:22914,37953:23615,37954:38894,37955:20219,37956:22922,37957:24525,37958:35469,37959:28641,37960:31152,37961:31074,37962:23527,37963:33905,37964:29483,37965:29105,37966:24180,37967:24565,37968:25467,37969:25754,37970:29123,37971:31896,37972:20035,37973:24316,37974:20043,37975:22492,37976:22178,37977:24745,37978:28611,37979:32013,37980:33021,37981:33075,37982:33215,37983:36786,37984:35223,37985:34468,37986:24052,37987:25226,37988:25773,37989:35207,37990:26487,37991:27874,37992:27966,37993:29750,37994:30772,37995:23110,37996:32629,37997:33453,37998:39340,37999:20467,38e3:24259,38001:25309,38002:25490,38003:25943,38004:26479,38005:30403,38006:29260,38007:32972,38008:32954,38009:36649,38010:37197,38011:20493,38012:22521,38013:23186,38014:26757,38016:26995,38017:29028,38018:29437,38019:36023,38020:22770,38021:36064,38022:38506,38023:36889,38024:34687,38025:31204,38026:30695,38027:33833,38028:20271,38029:21093,38030:21338,38031:25293,38032:26575,38033:27850,38034:30333,38035:31636,38036:31893,38037:33334,38038:34180,38039:36843,38040:26333,38041:28448,38042:29190,38043:32283,38044:33707,38045:39361,38046:40614,38047:20989,38048:31665,38049:30834,38050:31672,38051:32903,38052:31560,38053:27368,38054:24161,38055:32908,38056:30033,38057:30048,38058:20843,38059:37474,38060:28300,38061:30330,38062:37271,38063:39658,38064:20240,38065:32624,38066:25244,38067:31567,38068:38309,38069:40169,38070:22138,38071:22617,38072:34532,38073:38588,38074:20276,38075:21028,38076:21322,38077:21453,38078:21467,38079:24070,38080:25644,38081:26001,38082:26495,38083:27710,38084:27726,38085:29256,38086:29359,38087:29677,38088:30036,38089:32321,38090:33324,38091:34281,38092:36009,38093:31684,38094:37318,38095:29033,38096:38930,38097:39151,38098:25405,38099:26217,38100:30058,38101:30436,38102:30928,38103:34115,38104:34542,38105:21290,38106:21329,38107:21542,38108:22915,38109:24199,38110:24444,38111:24754,38112:25161,38113:25209,38114:25259,38115:26e3,38116:27604,38117:27852,38118:30130,38119:30382,38120:30865,38121:31192,38122:32203,38123:32631,38124:32933,38125:34987,38126:35513,38127:36027,38128:36991,38129:38750,38130:39131,38131:27147,38132:31800,38133:20633,38134:23614,38135:24494,38136:26503,38137:27608,38138:29749,38139:30473,38140:32654,38208:40763,38209:26570,38210:31255,38211:21305,38212:30091,38213:39661,38214:24422,38215:33181,38216:33777,38217:32920,38218:24380,38219:24517,38220:30050,38221:31558,38222:36924,38223:26727,38224:23019,38225:23195,38226:32016,38227:30334,38228:35628,38229:20469,38230:24426,38231:27161,38232:27703,38233:28418,38234:29922,38235:31080,38236:34920,38237:35413,38238:35961,38239:24287,38240:25551,38241:30149,38242:31186,38243:33495,38244:37672,38245:37618,38246:33948,38247:34541,38248:39981,38249:21697,38250:24428,38251:25996,38252:27996,38253:28693,38254:36007,38255:36051,38256:38971,38257:25935,38258:29942,38259:19981,38260:20184,38261:22496,38262:22827,38263:23142,38264:23500,38265:20904,38266:24067,38267:24220,38268:24598,38269:25206,38270:25975,38272:26023,38273:26222,38274:28014,38275:29238,38276:31526,38277:33104,38278:33178,38279:33433,38280:35676,38281:36e3,38282:36070,38283:36212,38284:38428,38285:38468,38286:20398,38287:25771,38288:27494,38289:33310,38290:33889,38291:34154,38292:37096,38293:23553,38294:26963,38295:39080,38296:33914,38297:34135,38298:20239,38299:21103,38300:24489,38301:24133,38302:26381,38303:31119,38304:33145,38305:35079,38306:35206,38307:28149,38308:24343,38309:25173,38310:27832,38311:20175,38312:29289,38313:39826,38314:20998,38315:21563,38316:22132,38317:22707,38318:24996,38319:25198,38320:28954,38321:22894,38322:31881,38323:31966,38324:32027,38325:38640,38326:25991,38327:32862,38328:19993,38329:20341,38330:20853,38331:22592,38332:24163,38333:24179,38334:24330,38335:26564,38336:20006,38337:34109,38338:38281,38339:38491,38340:31859,38341:38913,38342:20731,38343:22721,38344:30294,38345:30887,38346:21029,38347:30629,38348:34065,38349:31622,38350:20559,38351:22793,38352:29255,38353:31687,38354:32232,38355:36794,38356:36820,38357:36941,38358:20415,38359:21193,38360:23081,38361:24321,38362:38829,38363:20445,38364:33303,38365:37610,38366:22275,38367:25429,38368:27497,38369:29995,38370:35036,38371:36628,38372:31298,38373:21215,38374:22675,38375:24917,38376:25098,38377:26286,38378:27597,38379:31807,38380:33769,38381:20515,38382:20472,38383:21253,38384:21574,38385:22577,38386:22857,38387:23453,38388:23792,38389:23791,38390:23849,38391:24214,38392:25265,38393:25447,38394:25918,38395:26041,38396:26379,38464:27861,38465:27873,38466:28921,38467:30770,38468:32299,38469:32990,38470:33459,38471:33804,38472:34028,38473:34562,38474:35090,38475:35370,38476:35914,38477:37030,38478:37586,38479:39165,38480:40179,38481:40300,38482:20047,38483:20129,38484:20621,38485:21078,38486:22346,38487:22952,38488:24125,38489:24536,38490:24537,38491:25151,38492:26292,38493:26395,38494:26576,38495:26834,38496:20882,38497:32033,38498:32938,38499:33192,38500:35584,38501:35980,38502:36031,38503:37502,38504:38450,38505:21536,38506:38956,38507:21271,38508:20693,38509:21340,38510:22696,38511:25778,38512:26420,38513:29287,38514:30566,38515:31302,38516:37350,38517:21187,38518:27809,38519:27526,38520:22528,38521:24140,38522:22868,38523:26412,38524:32763,38525:20961,38526:30406,38528:25705,38529:30952,38530:39764,38531:40635,38532:22475,38533:22969,38534:26151,38535:26522,38536:27598,38537:21737,38538:27097,38539:24149,38540:33180,38541:26517,38542:39850,38543:26622,38544:40018,38545:26717,38546:20134,38547:20451,38548:21448,38549:25273,38550:26411,38551:27819,38552:36804,38553:20397,38554:32365,38555:40639,38556:19975,38557:24930,38558:28288,38559:28459,38560:34067,38561:21619,38562:26410,38563:39749,38564:24051,38565:31637,38566:23724,38567:23494,38568:34588,38569:28234,38570:34001,38571:31252,38572:33032,38573:22937,38574:31885,38575:27665,38576:30496,38577:21209,38578:22818,38579:28961,38580:29279,38581:30683,38582:38695,38583:40289,38584:26891,38585:23167,38586:23064,38587:20901,38588:21517,38589:21629,38590:26126,38591:30431,38592:36855,38593:37528,38594:40180,38595:23018,38596:29277,38597:28357,38598:20813,38599:26825,38600:32191,38601:32236,38602:38754,38603:40634,38604:25720,38605:27169,38606:33538,38607:22916,38608:23391,38609:27611,38610:29467,38611:30450,38612:32178,38613:32791,38614:33945,38615:20786,38616:26408,38617:40665,38618:30446,38619:26466,38620:21247,38621:39173,38622:23588,38623:25147,38624:31870,38625:36016,38626:21839,38627:24758,38628:32011,38629:38272,38630:21249,38631:20063,38632:20918,38633:22812,38634:29242,38635:32822,38636:37326,38637:24357,38638:30690,38639:21380,38640:24441,38641:32004,38642:34220,38643:35379,38644:36493,38645:38742,38646:26611,38647:34222,38648:37971,38649:24841,38650:24840,38651:27833,38652:30290,38720:35565,38721:36664,38722:21807,38723:20305,38724:20778,38725:21191,38726:21451,38727:23461,38728:24189,38729:24736,38730:24962,38731:25558,38732:26377,38733:26586,38734:28263,38735:28044,38736:29494,38737:29495,38738:30001,38739:31056,38740:35029,38741:35480,38742:36938,38743:37009,38744:37109,38745:38596,38746:34701,38747:22805,38748:20104,38749:20313,38750:19982,38751:35465,38752:36671,38753:38928,38754:20653,38755:24188,38756:22934,38757:23481,38758:24248,38759:25562,38760:25594,38761:25793,38762:26332,38763:26954,38764:27096,38765:27915,38766:28342,38767:29076,38768:29992,38769:31407,38770:32650,38771:32768,38772:33865,38773:33993,38774:35201,38775:35617,38776:36362,38777:36965,38778:38525,38779:39178,38780:24958,38781:25233,38782:27442,38784:27779,38785:28020,38786:32716,38787:32764,38788:28096,38789:32645,38790:34746,38791:35064,38792:26469,38793:33713,38794:38972,38795:38647,38796:27931,38797:32097,38798:33853,38799:37226,38800:20081,38801:21365,38802:23888,38803:27396,38804:28651,38805:34253,38806:34349,38807:35239,38808:21033,38809:21519,38810:23653,38811:26446,38812:26792,38813:29702,38814:29827,38815:30178,38816:35023,38817:35041,38818:37324,38819:38626,38820:38520,38821:24459,38822:29575,38823:31435,38824:33870,38825:25504,38826:30053,38827:21129,38828:27969,38829:28316,38830:29705,38831:30041,38832:30827,38833:31890,38834:38534,38835:31452,38836:40845,38837:20406,38838:24942,38839:26053,38840:34396,38841:20102,38842:20142,38843:20698,38844:20001,38845:20940,38846:23534,38847:26009,38848:26753,38849:28092,38850:29471,38851:30274,38852:30637,38853:31260,38854:31975,38855:33391,38856:35538,38857:36988,38858:37327,38859:38517,38860:38936,38861:21147,38862:32209,38863:20523,38864:21400,38865:26519,38866:28107,38867:29136,38868:29747,38869:33256,38870:36650,38871:38563,38872:40023,38873:40607,38874:29792,38875:22593,38876:28057,38877:32047,38878:39006,38879:20196,38880:20278,38881:20363,38882:20919,38883:21169,38884:23994,38885:24604,38886:29618,38887:31036,38888:33491,38889:37428,38890:38583,38891:38646,38892:38666,38893:40599,38894:40802,38895:26278,38896:27508,38897:21015,38898:21155,38899:28872,38900:35010,38901:24265,38902:24651,38903:24976,38904:28451,38905:29001,38906:31806,38907:32244,38908:32879,38976:34030,38977:36899,38978:37676,38979:21570,38980:39791,38981:27347,38982:28809,38983:36034,38984:36335,38985:38706,38986:21172,38987:23105,38988:24266,38989:24324,38990:26391,38991:27004,38992:27028,38993:28010,38994:28431,38995:29282,38996:29436,38997:31725,38998:32769,38999:32894,39e3:34635,39001:37070,39002:20845,39003:40595,39004:31108,39005:32907,39006:37682,39007:35542,39008:20525,39009:21644,39010:35441,39011:27498,39012:36036,39013:33031,39014:24785,39015:26528,39016:40434,39017:20121,39018:20120,39019:39952,39020:35435,39021:34241,39022:34152,39023:26880,39024:28286,39025:30871,39026:33109,39071:24332,39072:19984,39073:19989,39074:20010,39075:20017,39076:20022,39077:20028,39078:20031,39079:20034,39080:20054,39081:20056,39082:20098,39083:20101,39084:35947,39085:20106,39086:33298,39087:24333,39088:20110,39089:20126,39090:20127,39091:20128,39092:20130,39093:20144,39094:20147,39095:20150,39096:20174,39097:20173,39098:20164,39099:20166,39100:20162,39101:20183,39102:20190,39103:20205,39104:20191,39105:20215,39106:20233,39107:20314,39108:20272,39109:20315,39110:20317,39111:20311,39112:20295,39113:20342,39114:20360,39115:20367,39116:20376,39117:20347,39118:20329,39119:20336,39120:20369,39121:20335,39122:20358,39123:20374,39124:20760,39125:20436,39126:20447,39127:20430,39128:20440,39129:20443,39130:20433,39131:20442,39132:20432,39133:20452,39134:20453,39135:20506,39136:20520,39137:20500,39138:20522,39139:20517,39140:20485,39141:20252,39142:20470,39143:20513,39144:20521,39145:20524,39146:20478,39147:20463,39148:20497,39149:20486,39150:20547,39151:20551,39152:26371,39153:20565,39154:20560,39155:20552,39156:20570,39157:20566,39158:20588,39159:20600,39160:20608,39161:20634,39162:20613,39163:20660,39164:20658,39232:20681,39233:20682,39234:20659,39235:20674,39236:20694,39237:20702,39238:20709,39239:20717,39240:20707,39241:20718,39242:20729,39243:20725,39244:20745,39245:20737,39246:20738,39247:20758,39248:20757,39249:20756,39250:20762,39251:20769,39252:20794,39253:20791,39254:20796,39255:20795,39256:20799,39257:20800,39258:20818,39259:20812,39260:20820,39261:20834,39262:31480,39263:20841,39264:20842,39265:20846,39266:20864,39267:20866,39268:22232,39269:20876,39270:20873,39271:20879,39272:20881,39273:20883,39274:20885,39275:20886,39276:20900,39277:20902,39278:20898,39279:20905,39280:20906,39281:20907,39282:20915,39283:20913,39284:20914,39285:20912,39286:20917,39287:20925,39288:20933,39289:20937,39290:20955,39291:20960,39292:34389,39293:20969,39294:20973,39296:20976,39297:20981,39298:20990,39299:20996,39300:21003,39301:21012,39302:21006,39303:21031,39304:21034,39305:21038,39306:21043,39307:21049,39308:21071,39309:21060,39310:21067,39311:21068,39312:21086,39313:21076,39314:21098,39315:21108,39316:21097,39317:21107,39318:21119,39319:21117,39320:21133,39321:21140,39322:21138,39323:21105,39324:21128,39325:21137,39326:36776,39327:36775,39328:21164,39329:21165,39330:21180,39331:21173,39332:21185,39333:21197,39334:21207,39335:21214,39336:21219,39337:21222,39338:39149,39339:21216,39340:21235,39341:21237,39342:21240,39343:21241,39344:21254,39345:21256,39346:30008,39347:21261,39348:21264,39349:21263,39350:21269,39351:21274,39352:21283,39353:21295,39354:21297,39355:21299,39356:21304,39357:21312,39358:21318,39359:21317,39360:19991,39361:21321,39362:21325,39363:20950,39364:21342,39365:21353,39366:21358,39367:22808,39368:21371,39369:21367,39370:21378,39371:21398,39372:21408,39373:21414,39374:21413,39375:21422,39376:21424,39377:21430,39378:21443,39379:31762,39380:38617,39381:21471,39382:26364,39383:29166,39384:21486,39385:21480,39386:21485,39387:21498,39388:21505,39389:21565,39390:21568,39391:21548,39392:21549,39393:21564,39394:21550,39395:21558,39396:21545,39397:21533,39398:21582,39399:21647,39400:21621,39401:21646,39402:21599,39403:21617,39404:21623,39405:21616,39406:21650,39407:21627,39408:21632,39409:21622,39410:21636,39411:21648,39412:21638,39413:21703,39414:21666,39415:21688,39416:21669,39417:21676,39418:21700,39419:21704,39420:21672,39488:21675,39489:21698,39490:21668,39491:21694,39492:21692,39493:21720,39494:21733,39495:21734,39496:21775,39497:21780,39498:21757,39499:21742,39500:21741,39501:21754,39502:21730,39503:21817,39504:21824,39505:21859,39506:21836,39507:21806,39508:21852,39509:21829,39510:21846,39511:21847,39512:21816,39513:21811,39514:21853,39515:21913,39516:21888,39517:21679,39518:21898,39519:21919,39520:21883,39521:21886,39522:21912,39523:21918,39524:21934,39525:21884,39526:21891,39527:21929,39528:21895,39529:21928,39530:21978,39531:21957,39532:21983,39533:21956,39534:21980,39535:21988,39536:21972,39537:22036,39538:22007,39539:22038,39540:22014,39541:22013,39542:22043,39543:22009,39544:22094,39545:22096,39546:29151,39547:22068,39548:22070,39549:22066,39550:22072,39552:22123,39553:22116,39554:22063,39555:22124,39556:22122,39557:22150,39558:22144,39559:22154,39560:22176,39561:22164,39562:22159,39563:22181,39564:22190,39565:22198,39566:22196,39567:22210,39568:22204,39569:22209,39570:22211,39571:22208,39572:22216,39573:22222,39574:22225,39575:22227,39576:22231,39577:22254,39578:22265,39579:22272,39580:22271,39581:22276,39582:22281,39583:22280,39584:22283,39585:22285,39586:22291,39587:22296,39588:22294,39589:21959,39590:22300,39591:22310,39592:22327,39593:22328,39594:22350,39595:22331,39596:22336,39597:22351,39598:22377,39599:22464,39600:22408,39601:22369,39602:22399,39603:22409,39604:22419,39605:22432,39606:22451,39607:22436,39608:22442,39609:22448,39610:22467,39611:22470,39612:22484,39613:22482,39614:22483,39615:22538,39616:22486,39617:22499,39618:22539,39619:22553,39620:22557,39621:22642,39622:22561,39623:22626,39624:22603,39625:22640,39626:27584,39627:22610,39628:22589,39629:22649,39630:22661,39631:22713,39632:22687,39633:22699,39634:22714,39635:22750,39636:22715,39637:22712,39638:22702,39639:22725,39640:22739,39641:22737,39642:22743,39643:22745,39644:22744,39645:22757,39646:22748,39647:22756,39648:22751,39649:22767,39650:22778,39651:22777,39652:22779,39653:22780,39654:22781,39655:22786,39656:22794,39657:22800,39658:22811,39659:26790,39660:22821,39661:22828,39662:22829,39663:22834,39664:22840,39665:22846,39666:31442,39667:22869,39668:22864,39669:22862,39670:22874,39671:22872,39672:22882,39673:22880,39674:22887,39675:22892,39676:22889,39744:22904,39745:22913,39746:22941,39747:20318,39748:20395,39749:22947,39750:22962,39751:22982,39752:23016,39753:23004,39754:22925,39755:23001,39756:23002,39757:23077,39758:23071,39759:23057,39760:23068,39761:23049,39762:23066,39763:23104,39764:23148,39765:23113,39766:23093,39767:23094,39768:23138,39769:23146,39770:23194,39771:23228,39772:23230,39773:23243,39774:23234,39775:23229,39776:23267,39777:23255,39778:23270,39779:23273,39780:23254,39781:23290,39782:23291,39783:23308,39784:23307,39785:23318,39786:23346,39787:23248,39788:23338,39789:23350,39790:23358,39791:23363,39792:23365,39793:23360,39794:23377,39795:23381,39796:23386,39797:23387,39798:23397,39799:23401,39800:23408,39801:23411,39802:23413,39803:23416,39804:25992,39805:23418,39806:23424,39808:23427,39809:23462,39810:23480,39811:23491,39812:23495,39813:23497,39814:23508,39815:23504,39816:23524,39817:23526,39818:23522,39819:23518,39820:23525,39821:23531,39822:23536,39823:23542,39824:23539,39825:23557,39826:23559,39827:23560,39828:23565,39829:23571,39830:23584,39831:23586,39832:23592,39833:23608,39834:23609,39835:23617,39836:23622,39837:23630,39838:23635,39839:23632,39840:23631,39841:23409,39842:23660,39843:23662,39844:20066,39845:23670,39846:23673,39847:23692,39848:23697,39849:23700,39850:22939,39851:23723,39852:23739,39853:23734,39854:23740,39855:23735,39856:23749,39857:23742,39858:23751,39859:23769,39860:23785,39861:23805,39862:23802,39863:23789,39864:23948,39865:23786,39866:23819,39867:23829,39868:23831,39869:23900,39870:23839,39871:23835,39872:23825,39873:23828,39874:23842,39875:23834,39876:23833,39877:23832,39878:23884,39879:23890,39880:23886,39881:23883,39882:23916,39883:23923,39884:23926,39885:23943,39886:23940,39887:23938,39888:23970,39889:23965,39890:23980,39891:23982,39892:23997,39893:23952,39894:23991,39895:23996,39896:24009,39897:24013,39898:24019,39899:24018,39900:24022,39901:24027,39902:24043,39903:24050,39904:24053,39905:24075,39906:24090,39907:24089,39908:24081,39909:24091,39910:24118,39911:24119,39912:24132,39913:24131,39914:24128,39915:24142,39916:24151,39917:24148,39918:24159,39919:24162,39920:24164,39921:24135,39922:24181,39923:24182,39924:24186,39925:40636,39926:24191,39927:24224,39928:24257,39929:24258,39930:24264,39931:24272,39932:24271,4e4:24278,40001:24291,40002:24285,40003:24282,40004:24283,40005:24290,40006:24289,40007:24296,40008:24297,40009:24300,40010:24305,40011:24307,40012:24304,40013:24308,40014:24312,40015:24318,40016:24323,40017:24329,40018:24413,40019:24412,40020:24331,40021:24337,40022:24342,40023:24361,40024:24365,40025:24376,40026:24385,40027:24392,40028:24396,40029:24398,40030:24367,40031:24401,40032:24406,40033:24407,40034:24409,40035:24417,40036:24429,40037:24435,40038:24439,40039:24451,40040:24450,40041:24447,40042:24458,40043:24456,40044:24465,40045:24455,40046:24478,40047:24473,40048:24472,40049:24480,40050:24488,40051:24493,40052:24508,40053:24534,40054:24571,40055:24548,40056:24568,40057:24561,40058:24541,40059:24755,40060:24575,40061:24609,40062:24672,40064:24601,40065:24592,40066:24617,40067:24590,40068:24625,40069:24603,40070:24597,40071:24619,40072:24614,40073:24591,40074:24634,40075:24666,40076:24641,40077:24682,40078:24695,40079:24671,40080:24650,40081:24646,40082:24653,40083:24675,40084:24643,40085:24676,40086:24642,40087:24684,40088:24683,40089:24665,40090:24705,40091:24717,40092:24807,40093:24707,40094:24730,40095:24708,40096:24731,40097:24726,40098:24727,40099:24722,40100:24743,40101:24715,40102:24801,40103:24760,40104:24800,40105:24787,40106:24756,40107:24560,40108:24765,40109:24774,40110:24757,40111:24792,40112:24909,40113:24853,40114:24838,40115:24822,40116:24823,40117:24832,40118:24820,40119:24826,40120:24835,40121:24865,40122:24827,40123:24817,40124:24845,40125:24846,40126:24903,40127:24894,40128:24872,40129:24871,40130:24906,40131:24895,40132:24892,40133:24876,40134:24884,40135:24893,40136:24898,40137:24900,40138:24947,40139:24951,40140:24920,40141:24921,40142:24922,40143:24939,40144:24948,40145:24943,40146:24933,40147:24945,40148:24927,40149:24925,40150:24915,40151:24949,40152:24985,40153:24982,40154:24967,40155:25004,40156:24980,40157:24986,40158:24970,40159:24977,40160:25003,40161:25006,40162:25036,40163:25034,40164:25033,40165:25079,40166:25032,40167:25027,40168:25030,40169:25018,40170:25035,40171:32633,40172:25037,40173:25062,40174:25059,40175:25078,40176:25082,40177:25076,40178:25087,40179:25085,40180:25084,40181:25086,40182:25088,40183:25096,40184:25097,40185:25101,40186:25100,40187:25108,40188:25115,40256:25118,40257:25121,40258:25130,40259:25134,40260:25136,40261:25138,40262:25139,40263:25153,40264:25166,40265:25182,40266:25187,40267:25179,40268:25184,40269:25192,40270:25212,40271:25218,40272:25225,40273:25214,40274:25234,40275:25235,40276:25238,40277:25300,40278:25219,40279:25236,40280:25303,40281:25297,40282:25275,40283:25295,40284:25343,40285:25286,40286:25812,40287:25288,40288:25308,40289:25292,40290:25290,40291:25282,40292:25287,40293:25243,40294:25289,40295:25356,40296:25326,40297:25329,40298:25383,40299:25346,40300:25352,40301:25327,40302:25333,40303:25424,40304:25406,40305:25421,40306:25628,40307:25423,40308:25494,40309:25486,40310:25472,40311:25515,40312:25462,40313:25507,40314:25487,40315:25481,40316:25503,40317:25525,40318:25451,40320:25449,40321:25534,40322:25577,40323:25536,40324:25542,40325:25571,40326:25545,40327:25554,40328:25590,40329:25540,40330:25622,40331:25652,40332:25606,40333:25619,40334:25638,40335:25654,40336:25885,40337:25623,40338:25640,40339:25615,40340:25703,40341:25711,40342:25718,40343:25678,40344:25898,40345:25749,40346:25747,40347:25765,40348:25769,40349:25736,40350:25788,40351:25818,40352:25810,40353:25797,40354:25799,40355:25787,40356:25816,40357:25794,40358:25841,40359:25831,40360:33289,40361:25824,40362:25825,40363:25260,40364:25827,40365:25839,40366:25900,40367:25846,40368:25844,40369:25842,40370:25850,40371:25856,40372:25853,40373:25880,40374:25884,40375:25861,40376:25892,40377:25891,40378:25899,40379:25908,40380:25909,40381:25911,40382:25910,40383:25912,40384:30027,40385:25928,40386:25942,40387:25941,40388:25933,40389:25944,40390:25950,40391:25949,40392:25970,40393:25976,40394:25986,40395:25987,40396:35722,40397:26011,40398:26015,40399:26027,40400:26039,40401:26051,40402:26054,40403:26049,40404:26052,40405:26060,40406:26066,40407:26075,40408:26073,40409:26080,40410:26081,40411:26097,40412:26482,40413:26122,40414:26115,40415:26107,40416:26483,40417:26165,40418:26166,40419:26164,40420:26140,40421:26191,40422:26180,40423:26185,40424:26177,40425:26206,40426:26205,40427:26212,40428:26215,40429:26216,40430:26207,40431:26210,40432:26224,40433:26243,40434:26248,40435:26254,40436:26249,40437:26244,40438:26264,40439:26269,40440:26305,40441:26297,40442:26313,40443:26302,40444:26300,40512:26308,40513:26296,40514:26326,40515:26330,40516:26336,40517:26175,40518:26342,40519:26345,40520:26352,40521:26357,40522:26359,40523:26383,40524:26390,40525:26398,40526:26406,40527:26407,40528:38712,40529:26414,40530:26431,40531:26422,40532:26433,40533:26424,40534:26423,40535:26438,40536:26462,40537:26464,40538:26457,40539:26467,40540:26468,40541:26505,40542:26480,40543:26537,40544:26492,40545:26474,40546:26508,40547:26507,40548:26534,40549:26529,40550:26501,40551:26551,40552:26607,40553:26548,40554:26604,40555:26547,40556:26601,40557:26552,40558:26596,40559:26590,40560:26589,40561:26594,40562:26606,40563:26553,40564:26574,40565:26566,40566:26599,40567:27292,40568:26654,40569:26694,40570:26665,40571:26688,40572:26701,40573:26674,40574:26702,40576:26803,40577:26667,40578:26713,40579:26723,40580:26743,40581:26751,40582:26783,40583:26767,40584:26797,40585:26772,40586:26781,40587:26779,40588:26755,40589:27310,40590:26809,40591:26740,40592:26805,40593:26784,40594:26810,40595:26895,40596:26765,40597:26750,40598:26881,40599:26826,40600:26888,40601:26840,40602:26914,40603:26918,40604:26849,40605:26892,40606:26829,40607:26836,40608:26855,40609:26837,40610:26934,40611:26898,40612:26884,40613:26839,40614:26851,40615:26917,40616:26873,40617:26848,40618:26863,40619:26920,40620:26922,40621:26906,40622:26915,40623:26913,40624:26822,40625:27001,40626:26999,40627:26972,40628:27e3,40629:26987,40630:26964,40631:27006,40632:26990,40633:26937,40634:26996,40635:26941,40636:26969,40637:26928,40638:26977,40639:26974,40640:26973,40641:27009,40642:26986,40643:27058,40644:27054,40645:27088,40646:27071,40647:27073,40648:27091,40649:27070,40650:27086,40651:23528,40652:27082,40653:27101,40654:27067,40655:27075,40656:27047,40657:27182,40658:27025,40659:27040,40660:27036,40661:27029,40662:27060,40663:27102,40664:27112,40665:27138,40666:27163,40667:27135,40668:27402,40669:27129,40670:27122,40671:27111,40672:27141,40673:27057,40674:27166,40675:27117,40676:27156,40677:27115,40678:27146,40679:27154,40680:27329,40681:27171,40682:27155,40683:27204,40684:27148,40685:27250,40686:27190,40687:27256,40688:27207,40689:27234,40690:27225,40691:27238,40692:27208,40693:27192,40694:27170,40695:27280,40696:27277,40697:27296,40698:27268,40699:27298,40700:27299,40768:27287,40769:34327,40770:27323,40771:27331,40772:27330,40773:27320,40774:27315,40775:27308,40776:27358,40777:27345,40778:27359,40779:27306,40780:27354,40781:27370,40782:27387,40783:27397,40784:34326,40785:27386,40786:27410,40787:27414,40788:39729,40789:27423,40790:27448,40791:27447,40792:30428,40793:27449,40794:39150,40795:27463,40796:27459,40797:27465,40798:27472,40799:27481,40800:27476,40801:27483,40802:27487,40803:27489,40804:27512,40805:27513,40806:27519,40807:27520,40808:27524,40809:27523,40810:27533,40811:27544,40812:27541,40813:27550,40814:27556,40815:27562,40816:27563,40817:27567,40818:27570,40819:27569,40820:27571,40821:27575,40822:27580,40823:27590,40824:27595,40825:27603,40826:27615,40827:27628,40828:27627,40829:27635,40830:27631,40832:40638,40833:27656,40834:27667,40835:27668,40836:27675,40837:27684,40838:27683,40839:27742,40840:27733,40841:27746,40842:27754,40843:27778,40844:27789,40845:27802,40846:27777,40847:27803,40848:27774,40849:27752,40850:27763,40851:27794,40852:27792,40853:27844,40854:27889,40855:27859,40856:27837,40857:27863,40858:27845,40859:27869,40860:27822,40861:27825,40862:27838,40863:27834,40864:27867,40865:27887,40866:27865,40867:27882,40868:27935,40869:34893,40870:27958,40871:27947,40872:27965,40873:27960,40874:27929,40875:27957,40876:27955,40877:27922,40878:27916,40879:28003,40880:28051,40881:28004,40882:27994,40883:28025,40884:27993,40885:28046,40886:28053,40887:28644,40888:28037,40889:28153,40890:28181,40891:28170,40892:28085,40893:28103,40894:28134,40895:28088,40896:28102,40897:28140,40898:28126,40899:28108,40900:28136,40901:28114,40902:28101,40903:28154,40904:28121,40905:28132,40906:28117,40907:28138,40908:28142,40909:28205,40910:28270,40911:28206,40912:28185,40913:28274,40914:28255,40915:28222,40916:28195,40917:28267,40918:28203,40919:28278,40920:28237,40921:28191,40922:28227,40923:28218,40924:28238,40925:28196,40926:28415,40927:28189,40928:28216,40929:28290,40930:28330,40931:28312,40932:28361,40933:28343,40934:28371,40935:28349,40936:28335,40937:28356,40938:28338,40939:28372,40940:28373,40941:28303,40942:28325,40943:28354,40944:28319,40945:28481,40946:28433,40947:28748,40948:28396,40949:28408,40950:28414,40951:28479,40952:28402,40953:28465,40954:28399,40955:28466,40956:28364,57408:28478,57409:28435,57410:28407,57411:28550,57412:28538,57413:28536,57414:28545,57415:28544,57416:28527,57417:28507,57418:28659,57419:28525,57420:28546,57421:28540,57422:28504,57423:28558,57424:28561,57425:28610,57426:28518,57427:28595,57428:28579,57429:28577,57430:28580,57431:28601,57432:28614,57433:28586,57434:28639,57435:28629,57436:28652,57437:28628,57438:28632,57439:28657,57440:28654,57441:28635,57442:28681,57443:28683,57444:28666,57445:28689,57446:28673,57447:28687,57448:28670,57449:28699,57450:28698,57451:28532,57452:28701,57453:28696,57454:28703,57455:28720,57456:28734,57457:28722,57458:28753,57459:28771,57460:28825,57461:28818,57462:28847,57463:28913,57464:28844,57465:28856,57466:28851,57467:28846,57468:28895,57469:28875,57470:28893,57472:28889,57473:28937,57474:28925,57475:28956,57476:28953,57477:29029,57478:29013,57479:29064,57480:29030,57481:29026,57482:29004,57483:29014,57484:29036,57485:29071,57486:29179,57487:29060,57488:29077,57489:29096,57490:29100,57491:29143,57492:29113,57493:29118,57494:29138,57495:29129,57496:29140,57497:29134,57498:29152,57499:29164,57500:29159,57501:29173,57502:29180,57503:29177,57504:29183,57505:29197,57506:29200,57507:29211,57508:29224,57509:29229,57510:29228,57511:29232,57512:29234,57513:29243,57514:29244,57515:29247,57516:29248,57517:29254,57518:29259,57519:29272,57520:29300,57521:29310,57522:29314,57523:29313,57524:29319,57525:29330,57526:29334,57527:29346,57528:29351,57529:29369,57530:29362,57531:29379,57532:29382,57533:29380,57534:29390,57535:29394,57536:29410,57537:29408,57538:29409,57539:29433,57540:29431,57541:20495,57542:29463,57543:29450,57544:29468,57545:29462,57546:29469,57547:29492,57548:29487,57549:29481,57550:29477,57551:29502,57552:29518,57553:29519,57554:40664,57555:29527,57556:29546,57557:29544,57558:29552,57559:29560,57560:29557,57561:29563,57562:29562,57563:29640,57564:29619,57565:29646,57566:29627,57567:29632,57568:29669,57569:29678,57570:29662,57571:29858,57572:29701,57573:29807,57574:29733,57575:29688,57576:29746,57577:29754,57578:29781,57579:29759,57580:29791,57581:29785,57582:29761,57583:29788,57584:29801,57585:29808,57586:29795,57587:29802,57588:29814,57589:29822,57590:29835,57591:29854,57592:29863,57593:29898,57594:29903,57595:29908,57596:29681,57664:29920,57665:29923,57666:29927,57667:29929,57668:29934,57669:29938,57670:29936,57671:29937,57672:29944,57673:29943,57674:29956,57675:29955,57676:29957,57677:29964,57678:29966,57679:29965,57680:29973,57681:29971,57682:29982,57683:29990,57684:29996,57685:30012,57686:30020,57687:30029,57688:30026,57689:30025,57690:30043,57691:30022,57692:30042,57693:30057,57694:30052,57695:30055,57696:30059,57697:30061,57698:30072,57699:30070,57700:30086,57701:30087,57702:30068,57703:30090,57704:30089,57705:30082,57706:30100,57707:30106,57708:30109,57709:30117,57710:30115,57711:30146,57712:30131,57713:30147,57714:30133,57715:30141,57716:30136,57717:30140,57718:30129,57719:30157,57720:30154,57721:30162,57722:30169,57723:30179,57724:30174,57725:30206,57726:30207,57728:30204,57729:30209,57730:30192,57731:30202,57732:30194,57733:30195,57734:30219,57735:30221,57736:30217,57737:30239,57738:30247,57739:30240,57740:30241,57741:30242,57742:30244,57743:30260,57744:30256,57745:30267,57746:30279,57747:30280,57748:30278,57749:30300,57750:30296,57751:30305,57752:30306,57753:30312,57754:30313,57755:30314,57756:30311,57757:30316,57758:30320,57759:30322,57760:30326,57761:30328,57762:30332,57763:30336,57764:30339,57765:30344,57766:30347,57767:30350,57768:30358,57769:30355,57770:30361,57771:30362,57772:30384,57773:30388,57774:30392,57775:30393,57776:30394,57777:30402,57778:30413,57779:30422,57780:30418,57781:30430,57782:30433,57783:30437,57784:30439,57785:30442,57786:34351,57787:30459,57788:30472,57789:30471,57790:30468,57791:30505,57792:30500,57793:30494,57794:30501,57795:30502,57796:30491,57797:30519,57798:30520,57799:30535,57800:30554,57801:30568,57802:30571,57803:30555,57804:30565,57805:30591,57806:30590,57807:30585,57808:30606,57809:30603,57810:30609,57811:30624,57812:30622,57813:30640,57814:30646,57815:30649,57816:30655,57817:30652,57818:30653,57819:30651,57820:30663,57821:30669,57822:30679,57823:30682,57824:30684,57825:30691,57826:30702,57827:30716,57828:30732,57829:30738,57830:31014,57831:30752,57832:31018,57833:30789,57834:30862,57835:30836,57836:30854,57837:30844,57838:30874,57839:30860,57840:30883,57841:30901,57842:30890,57843:30895,57844:30929,57845:30918,57846:30923,57847:30932,57848:30910,57849:30908,57850:30917,57851:30922,57852:30956,57920:30951,57921:30938,57922:30973,57923:30964,57924:30983,57925:30994,57926:30993,57927:31001,57928:31020,57929:31019,57930:31040,57931:31072,57932:31063,57933:31071,57934:31066,57935:31061,57936:31059,57937:31098,57938:31103,57939:31114,57940:31133,57941:31143,57942:40779,57943:31146,57944:31150,57945:31155,57946:31161,57947:31162,57948:31177,57949:31189,57950:31207,57951:31212,57952:31201,57953:31203,57954:31240,57955:31245,57956:31256,57957:31257,57958:31264,57959:31263,57960:31104,57961:31281,57962:31291,57963:31294,57964:31287,57965:31299,57966:31319,57967:31305,57968:31329,57969:31330,57970:31337,57971:40861,57972:31344,57973:31353,57974:31357,57975:31368,57976:31383,57977:31381,57978:31384,57979:31382,57980:31401,57981:31432,57982:31408,57984:31414,57985:31429,57986:31428,57987:31423,57988:36995,57989:31431,57990:31434,57991:31437,57992:31439,57993:31445,57994:31443,57995:31449,57996:31450,57997:31453,57998:31457,57999:31458,58e3:31462,58001:31469,58002:31472,58003:31490,58004:31503,58005:31498,58006:31494,58007:31539,58008:31512,58009:31513,58010:31518,58011:31541,58012:31528,58013:31542,58014:31568,58015:31610,58016:31492,58017:31565,58018:31499,58019:31564,58020:31557,58021:31605,58022:31589,58023:31604,58024:31591,58025:31600,58026:31601,58027:31596,58028:31598,58029:31645,58030:31640,58031:31647,58032:31629,58033:31644,58034:31642,58035:31627,58036:31634,58037:31631,58038:31581,58039:31641,58040:31691,58041:31681,58042:31692,58043:31695,58044:31668,58045:31686,58046:31709,58047:31721,58048:31761,58049:31764,58050:31718,58051:31717,58052:31840,58053:31744,58054:31751,58055:31763,58056:31731,58057:31735,58058:31767,58059:31757,58060:31734,58061:31779,58062:31783,58063:31786,58064:31775,58065:31799,58066:31787,58067:31805,58068:31820,58069:31811,58070:31828,58071:31823,58072:31808,58073:31824,58074:31832,58075:31839,58076:31844,58077:31830,58078:31845,58079:31852,58080:31861,58081:31875,58082:31888,58083:31908,58084:31917,58085:31906,58086:31915,58087:31905,58088:31912,58089:31923,58090:31922,58091:31921,58092:31918,58093:31929,58094:31933,58095:31936,58096:31941,58097:31938,58098:31960,58099:31954,58100:31964,58101:31970,58102:39739,58103:31983,58104:31986,58105:31988,58106:31990,58107:31994,58108:32006,58176:32002,58177:32028,58178:32021,58179:32010,58180:32069,58181:32075,58182:32046,58183:32050,58184:32063,58185:32053,58186:32070,58187:32115,58188:32086,58189:32078,58190:32114,58191:32104,58192:32110,58193:32079,58194:32099,58195:32147,58196:32137,58197:32091,58198:32143,58199:32125,58200:32155,58201:32186,58202:32174,58203:32163,58204:32181,58205:32199,58206:32189,58207:32171,58208:32317,58209:32162,58210:32175,58211:32220,58212:32184,58213:32159,58214:32176,58215:32216,58216:32221,58217:32228,58218:32222,58219:32251,58220:32242,58221:32225,58222:32261,58223:32266,58224:32291,58225:32289,58226:32274,58227:32305,58228:32287,58229:32265,58230:32267,58231:32290,58232:32326,58233:32358,58234:32315,58235:32309,58236:32313,58237:32323,58238:32311,58240:32306,58241:32314,58242:32359,58243:32349,58244:32342,58245:32350,58246:32345,58247:32346,58248:32377,58249:32362,58250:32361,58251:32380,58252:32379,58253:32387,58254:32213,58255:32381,58256:36782,58257:32383,58258:32392,58259:32393,58260:32396,58261:32402,58262:32400,58263:32403,58264:32404,58265:32406,58266:32398,58267:32411,58268:32412,58269:32568,58270:32570,58271:32581,58272:32588,58273:32589,58274:32590,58275:32592,58276:32593,58277:32597,58278:32596,58279:32600,58280:32607,58281:32608,58282:32616,58283:32617,58284:32615,58285:32632,58286:32642,58287:32646,58288:32643,58289:32648,58290:32647,58291:32652,58292:32660,58293:32670,58294:32669,58295:32666,58296:32675,58297:32687,58298:32690,58299:32697,58300:32686,58301:32694,58302:32696,58303:35697,58304:32709,58305:32710,58306:32714,58307:32725,58308:32724,58309:32737,58310:32742,58311:32745,58312:32755,58313:32761,58314:39132,58315:32774,58316:32772,58317:32779,58318:32786,58319:32792,58320:32793,58321:32796,58322:32801,58323:32808,58324:32831,58325:32827,58326:32842,58327:32838,58328:32850,58329:32856,58330:32858,58331:32863,58332:32866,58333:32872,58334:32883,58335:32882,58336:32880,58337:32886,58338:32889,58339:32893,58340:32895,58341:32900,58342:32902,58343:32901,58344:32923,58345:32915,58346:32922,58347:32941,58348:20880,58349:32940,58350:32987,58351:32997,58352:32985,58353:32989,58354:32964,58355:32986,58356:32982,58357:33033,58358:33007,58359:33009,58360:33051,58361:33065,58362:33059,58363:33071,58364:33099,58432:38539,58433:33094,58434:33086,58435:33107,58436:33105,58437:33020,58438:33137,58439:33134,58440:33125,58441:33126,58442:33140,58443:33155,58444:33160,58445:33162,58446:33152,58447:33154,58448:33184,58449:33173,58450:33188,58451:33187,58452:33119,58453:33171,58454:33193,58455:33200,58456:33205,58457:33214,58458:33208,58459:33213,58460:33216,58461:33218,58462:33210,58463:33225,58464:33229,58465:33233,58466:33241,58467:33240,58468:33224,58469:33242,58470:33247,58471:33248,58472:33255,58473:33274,58474:33275,58475:33278,58476:33281,58477:33282,58478:33285,58479:33287,58480:33290,58481:33293,58482:33296,58483:33302,58484:33321,58485:33323,58486:33336,58487:33331,58488:33344,58489:33369,58490:33368,58491:33373,58492:33370,58493:33375,58494:33380,58496:33378,58497:33384,58498:33386,58499:33387,58500:33326,58501:33393,58502:33399,58503:33400,58504:33406,58505:33421,58506:33426,58507:33451,58508:33439,58509:33467,58510:33452,58511:33505,58512:33507,58513:33503,58514:33490,58515:33524,58516:33523,58517:33530,58518:33683,58519:33539,58520:33531,58521:33529,58522:33502,58523:33542,58524:33500,58525:33545,58526:33497,58527:33589,58528:33588,58529:33558,58530:33586,58531:33585,58532:33600,58533:33593,58534:33616,58535:33605,58536:33583,58537:33579,58538:33559,58539:33560,58540:33669,58541:33690,58542:33706,58543:33695,58544:33698,58545:33686,58546:33571,58547:33678,58548:33671,58549:33674,58550:33660,58551:33717,58552:33651,58553:33653,58554:33696,58555:33673,58556:33704,58557:33780,58558:33811,58559:33771,58560:33742,58561:33789,58562:33795,58563:33752,58564:33803,58565:33729,58566:33783,58567:33799,58568:33760,58569:33778,58570:33805,58571:33826,58572:33824,58573:33725,58574:33848,58575:34054,58576:33787,58577:33901,58578:33834,58579:33852,58580:34138,58581:33924,58582:33911,58583:33899,58584:33965,58585:33902,58586:33922,58587:33897,58588:33862,58589:33836,58590:33903,58591:33913,58592:33845,58593:33994,58594:33890,58595:33977,58596:33983,58597:33951,58598:34009,58599:33997,58600:33979,58601:34010,58602:34e3,58603:33985,58604:33990,58605:34006,58606:33953,58607:34081,58608:34047,58609:34036,58610:34071,58611:34072,58612:34092,58613:34079,58614:34069,58615:34068,58616:34044,58617:34112,58618:34147,58619:34136,58620:34120,58688:34113,58689:34306,58690:34123,58691:34133,58692:34176,58693:34212,58694:34184,58695:34193,58696:34186,58697:34216,58698:34157,58699:34196,58700:34203,58701:34282,58702:34183,58703:34204,58704:34167,58705:34174,58706:34192,58707:34249,58708:34234,58709:34255,58710:34233,58711:34256,58712:34261,58713:34269,58714:34277,58715:34268,58716:34297,58717:34314,58718:34323,58719:34315,58720:34302,58721:34298,58722:34310,58723:34338,58724:34330,58725:34352,58726:34367,58727:34381,58728:20053,58729:34388,58730:34399,58731:34407,58732:34417,58733:34451,58734:34467,58735:34473,58736:34474,58737:34443,58738:34444,58739:34486,58740:34479,58741:34500,58742:34502,58743:34480,58744:34505,58745:34851,58746:34475,58747:34516,58748:34526,58749:34537,58750:34540,58752:34527,58753:34523,58754:34543,58755:34578,58756:34566,58757:34568,58758:34560,58759:34563,58760:34555,58761:34577,58762:34569,58763:34573,58764:34553,58765:34570,58766:34612,58767:34623,58768:34615,58769:34619,58770:34597,58771:34601,58772:34586,58773:34656,58774:34655,58775:34680,58776:34636,58777:34638,58778:34676,58779:34647,58780:34664,58781:34670,58782:34649,58783:34643,58784:34659,58785:34666,58786:34821,58787:34722,58788:34719,58789:34690,58790:34735,58791:34763,58792:34749,58793:34752,58794:34768,58795:38614,58796:34731,58797:34756,58798:34739,58799:34759,58800:34758,58801:34747,58802:34799,58803:34802,58804:34784,58805:34831,58806:34829,58807:34814,58808:34806,58809:34807,58810:34830,58811:34770,58812:34833,58813:34838,58814:34837,58815:34850,58816:34849,58817:34865,58818:34870,58819:34873,58820:34855,58821:34875,58822:34884,58823:34882,58824:34898,58825:34905,58826:34910,58827:34914,58828:34923,58829:34945,58830:34942,58831:34974,58832:34933,58833:34941,58834:34997,58835:34930,58836:34946,58837:34967,58838:34962,58839:34990,58840:34969,58841:34978,58842:34957,58843:34980,58844:34992,58845:35007,58846:34993,58847:35011,58848:35012,58849:35028,58850:35032,58851:35033,58852:35037,58853:35065,58854:35074,58855:35068,58856:35060,58857:35048,58858:35058,58859:35076,58860:35084,58861:35082,58862:35091,58863:35139,58864:35102,58865:35109,58866:35114,58867:35115,58868:35137,58869:35140,58870:35131,58871:35126,58872:35128,58873:35148,58874:35101,58875:35168,58876:35166,58944:35174,58945:35172,58946:35181,58947:35178,58948:35183,58949:35188,58950:35191,58951:35198,58952:35203,58953:35208,58954:35210,58955:35219,58956:35224,58957:35233,58958:35241,58959:35238,58960:35244,58961:35247,58962:35250,58963:35258,58964:35261,58965:35263,58966:35264,58967:35290,58968:35292,58969:35293,58970:35303,58971:35316,58972:35320,58973:35331,58974:35350,58975:35344,58976:35340,58977:35355,58978:35357,58979:35365,58980:35382,58981:35393,58982:35419,58983:35410,58984:35398,58985:35400,58986:35452,58987:35437,58988:35436,58989:35426,58990:35461,58991:35458,58992:35460,58993:35496,58994:35489,58995:35473,58996:35493,58997:35494,58998:35482,58999:35491,59e3:35524,59001:35533,59002:35522,59003:35546,59004:35563,59005:35571,59006:35559,59008:35556,59009:35569,59010:35604,59011:35552,59012:35554,59013:35575,59014:35550,59015:35547,59016:35596,59017:35591,59018:35610,59019:35553,59020:35606,59021:35600,59022:35607,59023:35616,59024:35635,59025:38827,59026:35622,59027:35627,59028:35646,59029:35624,59030:35649,59031:35660,59032:35663,59033:35662,59034:35657,59035:35670,59036:35675,59037:35674,59038:35691,59039:35679,59040:35692,59041:35695,59042:35700,59043:35709,59044:35712,59045:35724,59046:35726,59047:35730,59048:35731,59049:35734,59050:35737,59051:35738,59052:35898,59053:35905,59054:35903,59055:35912,59056:35916,59057:35918,59058:35920,59059:35925,59060:35938,59061:35948,59062:35960,59063:35962,59064:35970,59065:35977,59066:35973,59067:35978,59068:35981,59069:35982,59070:35988,59071:35964,59072:35992,59073:25117,59074:36013,59075:36010,59076:36029,59077:36018,59078:36019,59079:36014,59080:36022,59081:36040,59082:36033,59083:36068,59084:36067,59085:36058,59086:36093,59087:36090,59088:36091,59089:36100,59090:36101,59091:36106,59092:36103,59093:36111,59094:36109,59095:36112,59096:40782,59097:36115,59098:36045,59099:36116,59100:36118,59101:36199,59102:36205,59103:36209,59104:36211,59105:36225,59106:36249,59107:36290,59108:36286,59109:36282,59110:36303,59111:36314,59112:36310,59113:36300,59114:36315,59115:36299,59116:36330,59117:36331,59118:36319,59119:36323,59120:36348,59121:36360,59122:36361,59123:36351,59124:36381,59125:36382,59126:36368,59127:36383,59128:36418,59129:36405,59130:36400,59131:36404,59132:36426,59200:36423,59201:36425,59202:36428,59203:36432,59204:36424,59205:36441,59206:36452,59207:36448,59208:36394,59209:36451,59210:36437,59211:36470,59212:36466,59213:36476,59214:36481,59215:36487,59216:36485,59217:36484,59218:36491,59219:36490,59220:36499,59221:36497,59222:36500,59223:36505,59224:36522,59225:36513,59226:36524,59227:36528,59228:36550,59229:36529,59230:36542,59231:36549,59232:36552,59233:36555,59234:36571,59235:36579,59236:36604,59237:36603,59238:36587,59239:36606,59240:36618,59241:36613,59242:36629,59243:36626,59244:36633,59245:36627,59246:36636,59247:36639,59248:36635,59249:36620,59250:36646,59251:36659,59252:36667,59253:36665,59254:36677,59255:36674,59256:36670,59257:36684,59258:36681,59259:36678,59260:36686,59261:36695,59262:36700,59264:36706,59265:36707,59266:36708,59267:36764,59268:36767,59269:36771,59270:36781,59271:36783,59272:36791,59273:36826,59274:36837,59275:36834,59276:36842,59277:36847,59278:36999,59279:36852,59280:36869,59281:36857,59282:36858,59283:36881,59284:36885,59285:36897,59286:36877,59287:36894,59288:36886,59289:36875,59290:36903,59291:36918,59292:36917,59293:36921,59294:36856,59295:36943,59296:36944,59297:36945,59298:36946,59299:36878,59300:36937,59301:36926,59302:36950,59303:36952,59304:36958,59305:36968,59306:36975,59307:36982,59308:38568,59309:36978,59310:36994,59311:36989,59312:36993,59313:36992,59314:37002,59315:37001,59316:37007,59317:37032,59318:37039,59319:37041,59320:37045,59321:37090,59322:37092,59323:25160,59324:37083,59325:37122,59326:37138,59327:37145,59328:37170,59329:37168,59330:37194,59331:37206,59332:37208,59333:37219,59334:37221,59335:37225,59336:37235,59337:37234,59338:37259,59339:37257,59340:37250,59341:37282,59342:37291,59343:37295,59344:37290,59345:37301,59346:37300,59347:37306,59348:37312,59349:37313,59350:37321,59351:37323,59352:37328,59353:37334,59354:37343,59355:37345,59356:37339,59357:37372,59358:37365,59359:37366,59360:37406,59361:37375,59362:37396,59363:37420,59364:37397,59365:37393,59366:37470,59367:37463,59368:37445,59369:37449,59370:37476,59371:37448,59372:37525,59373:37439,59374:37451,59375:37456,59376:37532,59377:37526,59378:37523,59379:37531,59380:37466,59381:37583,59382:37561,59383:37559,59384:37609,59385:37647,59386:37626,59387:37700,59388:37678,59456:37657,59457:37666,59458:37658,59459:37667,59460:37690,59461:37685,59462:37691,59463:37724,59464:37728,59465:37756,59466:37742,59467:37718,59468:37808,59469:37804,59470:37805,59471:37780,59472:37817,59473:37846,59474:37847,59475:37864,59476:37861,59477:37848,59478:37827,59479:37853,59480:37840,59481:37832,59482:37860,59483:37914,59484:37908,59485:37907,59486:37891,59487:37895,59488:37904,59489:37942,59490:37931,59491:37941,59492:37921,59493:37946,59494:37953,59495:37970,59496:37956,59497:37979,59498:37984,59499:37986,59500:37982,59501:37994,59502:37417,59503:38e3,59504:38005,59505:38007,59506:38013,59507:37978,59508:38012,59509:38014,59510:38017,59511:38015,59512:38274,59513:38279,59514:38282,59515:38292,59516:38294,59517:38296,59518:38297,59520:38304,59521:38312,59522:38311,59523:38317,59524:38332,59525:38331,59526:38329,59527:38334,59528:38346,59529:28662,59530:38339,59531:38349,59532:38348,59533:38357,59534:38356,59535:38358,59536:38364,59537:38369,59538:38373,59539:38370,59540:38433,59541:38440,59542:38446,59543:38447,59544:38466,59545:38476,59546:38479,59547:38475,59548:38519,59549:38492,59550:38494,59551:38493,59552:38495,59553:38502,59554:38514,59555:38508,59556:38541,59557:38552,59558:38549,59559:38551,59560:38570,59561:38567,59562:38577,59563:38578,59564:38576,59565:38580,59566:38582,59567:38584,59568:38585,59569:38606,59570:38603,59571:38601,59572:38605,59573:35149,59574:38620,59575:38669,59576:38613,59577:38649,59578:38660,59579:38662,59580:38664,59581:38675,59582:38670,59583:38673,59584:38671,59585:38678,59586:38681,59587:38692,59588:38698,59589:38704,59590:38713,59591:38717,59592:38718,59593:38724,59594:38726,59595:38728,59596:38722,59597:38729,59598:38748,59599:38752,59600:38756,59601:38758,59602:38760,59603:21202,59604:38763,59605:38769,59606:38777,59607:38789,59608:38780,59609:38785,59610:38778,59611:38790,59612:38795,59613:38799,59614:38800,59615:38812,59616:38824,59617:38822,59618:38819,59619:38835,59620:38836,59621:38851,59622:38854,59623:38856,59624:38859,59625:38876,59626:38893,59627:40783,59628:38898,59629:31455,59630:38902,59631:38901,59632:38927,59633:38924,59634:38968,59635:38948,59636:38945,59637:38967,59638:38973,59639:38982,59640:38991,59641:38987,59642:39019,59643:39023,59644:39024,59712:39025,59713:39028,59714:39027,59715:39082,59716:39087,59717:39089,59718:39094,59719:39108,59720:39107,59721:39110,59722:39145,59723:39147,59724:39171,59725:39177,59726:39186,59727:39188,59728:39192,59729:39201,59730:39197,59731:39198,59732:39204,59733:39200,59734:39212,59735:39214,59736:39229,59737:39230,59738:39234,59739:39241,59740:39237,59741:39248,59742:39243,59743:39249,59744:39250,59745:39244,59746:39253,59747:39319,59748:39320,59749:39333,59750:39341,59751:39342,59752:39356,59753:39391,59754:39387,59755:39389,59756:39384,59757:39377,59758:39405,59759:39406,59760:39409,59761:39410,59762:39419,59763:39416,59764:39425,59765:39439,59766:39429,59767:39394,59768:39449,59769:39467,59770:39479,59771:39493,59772:39490,59773:39488,59774:39491,59776:39486,59777:39509,59778:39501,59779:39515,59780:39511,59781:39519,59782:39522,59783:39525,59784:39524,59785:39529,59786:39531,59787:39530,59788:39597,59789:39600,59790:39612,59791:39616,59792:39631,59793:39633,59794:39635,59795:39636,59796:39646,59797:39647,59798:39650,59799:39651,59800:39654,59801:39663,59802:39659,59803:39662,59804:39668,59805:39665,59806:39671,59807:39675,59808:39686,59809:39704,59810:39706,59811:39711,59812:39714,59813:39715,59814:39717,59815:39719,59816:39720,59817:39721,59818:39722,59819:39726,59820:39727,59821:39730,59822:39748,59823:39747,59824:39759,59825:39757,59826:39758,59827:39761,59828:39768,59829:39796,59830:39827,59831:39811,59832:39825,59833:39830,59834:39831,59835:39839,59836:39840,59837:39848,59838:39860,59839:39872,59840:39882,59841:39865,59842:39878,59843:39887,59844:39889,59845:39890,59846:39907,59847:39906,59848:39908,59849:39892,59850:39905,59851:39994,59852:39922,59853:39921,59854:39920,59855:39957,59856:39956,59857:39945,59858:39955,59859:39948,59860:39942,59861:39944,59862:39954,59863:39946,59864:39940,59865:39982,59866:39963,59867:39973,59868:39972,59869:39969,59870:39984,59871:40007,59872:39986,59873:40006,59874:39998,59875:40026,59876:40032,59877:40039,59878:40054,59879:40056,59880:40167,59881:40172,59882:40176,59883:40201,59884:40200,59885:40171,59886:40195,59887:40198,59888:40234,59889:40230,59890:40367,59891:40227,59892:40223,59893:40260,59894:40213,59895:40210,59896:40257,59897:40255,59898:40254,59899:40262,59900:40264,59968:40285,59969:40286,59970:40292,59971:40273,59972:40272,59973:40281,59974:40306,59975:40329,59976:40327,59977:40363,59978:40303,59979:40314,59980:40346,59981:40356,59982:40361,59983:40370,59984:40388,59985:40385,59986:40379,59987:40376,59988:40378,59989:40390,59990:40399,59991:40386,59992:40409,59993:40403,59994:40440,59995:40422,59996:40429,59997:40431,59998:40445,59999:40474,6e4:40475,60001:40478,60002:40565,60003:40569,60004:40573,60005:40577,60006:40584,60007:40587,60008:40588,60009:40594,60010:40597,60011:40593,60012:40605,60013:40613,60014:40617,60015:40632,60016:40618,60017:40621,60018:38753,60019:40652,60020:40654,60021:40655,60022:40656,60023:40660,60024:40668,60025:40670,60026:40669,60027:40672,60028:40677,60029:40680,60030:40687,60032:40692,60033:40694,60034:40695,60035:40697,60036:40699,60037:40700,60038:40701,60039:40711,60040:40712,60041:30391,60042:40725,60043:40737,60044:40748,60045:40766,60046:40778,60047:40786,60048:40788,60049:40803,60050:40799,60051:40800,60052:40801,60053:40806,60054:40807,60055:40812,60056:40810,60057:40823,60058:40818,60059:40822,60060:40853,60061:40860,60062:40864,60063:22575,60064:27079,60065:36953,60066:29796,60067:20956,60068:29081,60736:32394,60737:35100,60738:37704,60739:37512,60740:34012,60741:20425,60742:28859,60743:26161,60744:26824,60745:37625,60746:26363,60747:24389,60748:20008,60749:20193,60750:20220,60751:20224,60752:20227,60753:20281,60754:20310,60755:20370,60756:20362,60757:20378,60758:20372,60759:20429,60760:20544,60761:20514,60762:20479,60763:20510,60764:20550,60765:20592,60766:20546,60767:20628,60768:20724,60769:20696,60770:20810,60771:20836,60772:20893,60773:20926,60774:20972,60775:21013,60776:21148,60777:21158,60778:21184,60779:21211,60780:21248,60781:21255,60782:21284,60783:21362,60784:21395,60785:21426,60786:21469,60787:64014,60788:21660,60789:21642,60790:21673,60791:21759,60792:21894,60793:22361,60794:22373,60795:22444,60796:22472,60797:22471,60798:64015,60800:64016,60801:22686,60802:22706,60803:22795,60804:22867,60805:22875,60806:22877,60807:22883,60808:22948,60809:22970,60810:23382,60811:23488,60812:29999,60813:23512,60814:23532,60815:23582,60816:23718,60817:23738,60818:23797,60819:23847,60820:23891,60821:64017,60822:23874,60823:23917,60824:23992,60825:23993,60826:24016,60827:24353,60828:24372,60829:24423,60830:24503,60831:24542,60832:24669,60833:24709,60834:24714,60835:24798,60836:24789,60837:24864,60838:24818,60839:24849,60840:24887,60841:24880,60842:24984,60843:25107,60844:25254,60845:25589,60846:25696,60847:25757,60848:25806,60849:25934,60850:26112,60851:26133,60852:26171,60853:26121,60854:26158,60855:26142,60856:26148,60857:26213,60858:26199,60859:26201,60860:64018,60861:26227,60862:26265,60863:26272,60864:26290,60865:26303,60866:26362,60867:26382,60868:63785,60869:26470,60870:26555,60871:26706,60872:26560,60873:26625,60874:26692,60875:26831,60876:64019,60877:26984,60878:64020,60879:27032,60880:27106,60881:27184,60882:27243,60883:27206,60884:27251,60885:27262,60886:27362,60887:27364,60888:27606,60889:27711,60890:27740,60891:27782,60892:27759,60893:27866,60894:27908,60895:28039,60896:28015,60897:28054,60898:28076,60899:28111,60900:28152,60901:28146,60902:28156,60903:28217,60904:28252,60905:28199,60906:28220,60907:28351,60908:28552,60909:28597,60910:28661,60911:28677,60912:28679,60913:28712,60914:28805,60915:28843,60916:28943,60917:28932,60918:29020,60919:28998,60920:28999,60921:64021,60922:29121,60923:29182,60924:29361,60992:29374,60993:29476,60994:64022,60995:29559,60996:29629,60997:29641,60998:29654,60999:29667,61e3:29650,61001:29703,61002:29685,61003:29734,61004:29738,61005:29737,61006:29742,61007:29794,61008:29833,61009:29855,61010:29953,61011:30063,61012:30338,61013:30364,61014:30366,61015:30363,61016:30374,61017:64023,61018:30534,61019:21167,61020:30753,61021:30798,61022:30820,61023:30842,61024:31024,61025:64024,61026:64025,61027:64026,61028:31124,61029:64027,61030:31131,61031:31441,61032:31463,61033:64028,61034:31467,61035:31646,61036:64029,61037:32072,61038:32092,61039:32183,61040:32160,61041:32214,61042:32338,61043:32583,61044:32673,61045:64030,61046:33537,61047:33634,61048:33663,61049:33735,61050:33782,61051:33864,61052:33972,61053:34131,61054:34137,61056:34155,61057:64031,61058:34224,61059:64032,61060:64033,61061:34823,61062:35061,61063:35346,61064:35383,61065:35449,61066:35495,61067:35518,61068:35551,61069:64034,61070:35574,61071:35667,61072:35711,61073:36080,61074:36084,61075:36114,61076:36214,61077:64035,61078:36559,61079:64036,61080:64037,61081:36967,61082:37086,61083:64038,61084:37141,61085:37159,61086:37338,61087:37335,61088:37342,61089:37357,61090:37358,61091:37348,61092:37349,61093:37382,61094:37392,61095:37386,61096:37434,61097:37440,61098:37436,61099:37454,61100:37465,61101:37457,61102:37433,61103:37479,61104:37543,61105:37495,61106:37496,61107:37607,61108:37591,61109:37593,61110:37584,61111:64039,61112:37589,61113:37600,61114:37587,61115:37669,61116:37665,61117:37627,61118:64040,61119:37662,61120:37631,61121:37661,61122:37634,61123:37744,61124:37719,61125:37796,61126:37830,61127:37854,61128:37880,61129:37937,61130:37957,61131:37960,61132:38290,61133:63964,61134:64041,61135:38557,61136:38575,61137:38707,61138:38715,61139:38723,61140:38733,61141:38735,61142:38737,61143:38741,61144:38999,61145:39013,61146:64042,61147:64043,61148:39207,61149:64044,61150:39326,61151:39502,61152:39641,61153:39644,61154:39797,61155:39794,61156:39823,61157:39857,61158:39867,61159:39936,61160:40304,61161:40299,61162:64045,61163:40473,61164:40657,61167:8560,61168:8561,61169:8562,61170:8563,61171:8564,61172:8565,61173:8566,61174:8567,61175:8568,61176:8569,61177:65506,61178:65508,61179:65287,61180:65282,61504:57344,61505:57345,61506:57346,61507:57347,61508:57348,61509:57349,61510:57350,61511:57351,61512:57352,61513:57353,61514:57354,61515:57355,61516:57356,61517:57357,61518:57358,61519:57359,61520:57360,61521:57361,61522:57362,61523:57363,61524:57364,61525:57365,61526:57366,61527:57367,61528:57368,61529:57369,61530:57370,61531:57371,61532:57372,61533:57373,61534:57374,61535:57375,61536:57376,61537:57377,61538:57378,61539:57379,61540:57380,61541:57381,61542:57382,61543:57383,61544:57384,61545:57385,61546:57386,61547:57387,61548:57388,61549:57389,61550:57390,61551:57391,61552:57392,61553:57393,61554:57394,61555:57395,61556:57396,61557:57397,61558:57398,61559:57399,61560:57400,61561:57401,61562:57402,61563:57403,61564:57404,61565:57405,61566:57406,61568:57407,61569:57408,61570:57409,61571:57410,61572:57411,61573:57412,61574:57413,61575:57414,61576:57415,61577:57416,61578:57417,61579:57418,61580:57419,61581:57420,61582:57421,61583:57422,61584:57423,61585:57424,61586:57425,61587:57426,61588:57427,61589:57428,61590:57429,61591:57430,61592:57431,61593:57432,61594:57433,61595:57434,61596:57435,61597:57436,61598:57437,61599:57438,61600:57439,61601:57440,61602:57441,61603:57442,61604:57443,61605:57444,61606:57445,61607:57446,61608:57447,61609:57448,61610:57449,61611:57450,61612:57451,61613:57452,61614:57453,61615:57454,61616:57455,61617:57456,61618:57457,61619:57458,61620:57459,61621:57460,61622:57461,61623:57462,61624:57463,61625:57464,61626:57465,61627:57466,61628:57467,61629:57468,61630:57469,61631:57470,61632:57471,61633:57472,61634:57473,61635:57474,61636:57475,61637:57476,61638:57477,61639:57478,61640:57479,61641:57480,61642:57481,61643:57482,61644:57483,61645:57484,61646:57485,61647:57486,61648:57487,61649:57488,61650:57489,61651:57490,61652:57491,61653:57492,61654:57493,61655:57494,61656:57495,61657:57496,61658:57497,61659:57498,61660:57499,61661:57500,61662:57501,61663:57502,61664:57503,61665:57504,61666:57505,61667:57506,61668:57507,61669:57508,61670:57509,61671:57510,61672:57511,61673:57512,61674:57513,61675:57514,61676:57515,61677:57516,61678:57517,61679:57518,61680:57519,61681:57520,61682:57521,61683:57522,61684:57523,61685:57524,61686:57525,61687:57526,61688:57527,61689:57528,61690:57529,61691:57530,61692:57531,61760:57532,61761:57533,61762:57534,61763:57535,61764:57536,61765:57537,61766:57538,61767:57539,61768:57540,61769:57541,61770:57542,61771:57543,61772:57544,61773:57545,61774:57546,61775:57547,61776:57548,61777:57549,61778:57550,61779:57551,61780:57552,61781:57553,61782:57554,61783:57555,61784:57556,61785:57557,61786:57558,61787:57559,61788:57560,61789:57561,61790:57562,61791:57563,61792:57564,61793:57565,61794:57566,61795:57567,61796:57568,61797:57569,61798:57570,61799:57571,61800:57572,61801:57573,61802:57574,61803:57575,61804:57576,61805:57577,61806:57578,61807:57579,61808:57580,61809:57581,61810:57582,61811:57583,61812:57584,61813:57585,61814:57586,61815:57587,61816:57588,61817:57589,61818:57590,61819:57591,61820:57592,61821:57593,61822:57594,61824:57595,61825:57596,61826:57597,61827:57598,61828:57599,61829:57600,61830:57601,61831:57602,61832:57603,61833:57604,61834:57605,61835:57606,61836:57607,61837:57608,61838:57609,61839:57610,61840:57611,61841:57612,61842:57613,61843:57614,61844:57615,61845:57616,61846:57617,61847:57618,61848:57619,61849:57620,61850:57621,61851:57622,61852:57623,61853:57624,61854:57625,61855:57626,61856:57627,61857:57628,61858:57629,61859:57630,61860:57631,61861:57632,61862:57633,61863:57634,61864:57635,61865:57636,61866:57637,61867:57638,61868:57639,61869:57640,61870:57641,61871:57642,61872:57643,61873:57644,61874:57645,61875:57646,61876:57647,61877:57648,61878:57649,61879:57650,61880:57651,61881:57652,61882:57653,61883:57654,61884:57655,61885:57656,61886:57657,61887:57658,61888:57659,61889:57660,61890:57661,61891:57662,61892:57663,61893:57664,61894:57665,61895:57666,61896:57667,61897:57668,61898:57669,61899:57670,61900:57671,61901:57672,61902:57673,61903:57674,61904:57675,61905:57676,61906:57677,61907:57678,61908:57679,61909:57680,61910:57681,61911:57682,61912:57683,61913:57684,61914:57685,61915:57686,61916:57687,61917:57688,61918:57689,61919:57690,61920:57691,61921:57692,61922:57693,61923:57694,61924:57695,61925:57696,61926:57697,61927:57698,61928:57699,61929:57700,61930:57701,61931:57702,61932:57703,61933:57704,61934:57705,61935:57706,61936:57707,61937:57708,61938:57709,61939:57710,61940:57711,61941:57712,61942:57713,61943:57714,61944:57715,61945:57716,61946:57717,61947:57718,61948:57719,62016:57720,62017:57721,62018:57722,62019:57723,62020:57724,62021:57725,62022:57726,62023:57727,62024:57728,62025:57729,62026:57730,62027:57731,62028:57732,62029:57733,62030:57734,62031:57735,62032:57736,62033:57737,62034:57738,62035:57739,62036:57740,62037:57741,62038:57742,62039:57743,62040:57744,62041:57745,62042:57746,62043:57747,62044:57748,62045:57749,62046:57750,62047:57751,62048:57752,62049:57753,62050:57754,62051:57755,62052:57756,62053:57757,62054:57758,62055:57759,62056:57760,62057:57761,62058:57762,62059:57763,62060:57764,62061:57765,62062:57766,62063:57767,62064:57768,62065:57769,62066:57770,62067:57771,62068:57772,62069:57773,62070:57774,62071:57775,62072:57776,62073:57777,62074:57778,62075:57779,62076:57780,62077:57781,62078:57782,62080:57783,62081:57784,62082:57785,62083:57786,62084:57787,62085:57788,62086:57789,62087:57790,62088:57791,62089:57792,62090:57793,62091:57794,62092:57795,62093:57796,62094:57797,62095:57798,62096:57799,62097:57800,62098:57801,62099:57802,62100:57803,62101:57804,62102:57805,62103:57806,62104:57807,62105:57808,62106:57809,62107:57810,62108:57811,62109:57812,62110:57813,62111:57814,62112:57815,62113:57816,62114:57817,62115:57818,62116:57819,62117:57820,62118:57821,62119:57822,62120:57823,62121:57824,62122:57825,62123:57826,62124:57827,62125:57828,62126:57829,62127:57830,62128:57831,62129:57832,62130:57833,62131:57834,62132:57835,62133:57836,62134:57837,62135:57838,62136:57839,62137:57840,62138:57841,62139:57842,62140:57843,62141:57844,62142:57845,62143:57846,62144:57847,62145:57848,62146:57849,62147:57850,62148:57851,62149:57852,62150:57853,62151:57854,62152:57855,62153:57856,62154:57857,62155:57858,62156:57859,62157:57860,62158:57861,62159:57862,62160:57863,62161:57864,62162:57865,62163:57866,62164:57867,62165:57868,62166:57869,62167:57870,62168:57871,62169:57872,62170:57873,62171:57874,62172:57875,62173:57876,62174:57877,62175:57878,62176:57879,62177:57880,62178:57881,62179:57882,62180:57883,62181:57884,62182:57885,62183:57886,62184:57887,62185:57888,62186:57889,62187:57890,62188:57891,62189:57892,62190:57893,62191:57894,62192:57895,62193:57896,62194:57897,62195:57898,62196:57899,62197:57900,62198:57901,62199:57902,62200:57903,62201:57904,62202:57905,62203:57906,62204:57907,62272:57908,62273:57909,62274:57910,62275:57911,62276:57912,62277:57913,62278:57914,62279:57915,62280:57916,62281:57917,62282:57918,62283:57919,62284:57920,62285:57921,62286:57922,62287:57923,62288:57924,62289:57925,62290:57926,62291:57927,62292:57928,62293:57929,62294:57930,62295:57931,62296:57932,62297:57933,62298:57934,62299:57935,62300:57936,62301:57937,62302:57938,62303:57939,62304:57940,62305:57941,62306:57942,62307:57943,62308:57944,62309:57945,62310:57946,62311:57947,62312:57948,62313:57949,62314:57950,62315:57951,62316:57952,62317:57953,62318:57954,62319:57955,62320:57956,62321:57957,62322:57958,62323:57959,62324:57960,62325:57961,62326:57962,62327:57963,62328:57964,62329:57965,62330:57966,62331:57967,62332:57968,62333:57969,62334:57970,62336:57971,62337:57972,62338:57973,62339:57974,62340:57975,62341:57976,62342:57977,62343:57978,62344:57979,62345:57980,62346:57981,62347:57982,62348:57983,62349:57984,62350:57985,62351:57986,62352:57987,62353:57988,62354:57989,62355:57990,62356:57991,62357:57992,62358:57993,62359:57994,62360:57995,62361:57996,62362:57997,62363:57998,62364:57999,62365:58e3,62366:58001,62367:58002,62368:58003,62369:58004,62370:58005,62371:58006,62372:58007,62373:58008,62374:58009,62375:58010,62376:58011,62377:58012,62378:58013,62379:58014,62380:58015,62381:58016,62382:58017,62383:58018,62384:58019,62385:58020,62386:58021,62387:58022,62388:58023,62389:58024,62390:58025,62391:58026,62392:58027,62393:58028,62394:58029,62395:58030,62396:58031,62397:58032,62398:58033,62399:58034,62400:58035,62401:58036,62402:58037,62403:58038,62404:58039,62405:58040,62406:58041,62407:58042,62408:58043,62409:58044,62410:58045,62411:58046,62412:58047,62413:58048,62414:58049,62415:58050,62416:58051,62417:58052,62418:58053,62419:58054,62420:58055,62421:58056,62422:58057,62423:58058,62424:58059,62425:58060,62426:58061,62427:58062,62428:58063,62429:58064,62430:58065,62431:58066,62432:58067,62433:58068,62434:58069,62435:58070,62436:58071,62437:58072,62438:58073,62439:58074,62440:58075,62441:58076,62442:58077,62443:58078,62444:58079,62445:58080,62446:58081,62447:58082,62448:58083,62449:58084,62450:58085,62451:58086,62452:58087,62453:58088,62454:58089,62455:58090,62456:58091,62457:58092,62458:58093,62459:58094,62460:58095,62528:58096,62529:58097,62530:58098,62531:58099,62532:58100,62533:58101,62534:58102,62535:58103,62536:58104,62537:58105,62538:58106,62539:58107,62540:58108,62541:58109,62542:58110,62543:58111,62544:58112,62545:58113,62546:58114,62547:58115,62548:58116,62549:58117,62550:58118,62551:58119,62552:58120,62553:58121,62554:58122,62555:58123,62556:58124,62557:58125,62558:58126,62559:58127,62560:58128,62561:58129,62562:58130,62563:58131,62564:58132,62565:58133,62566:58134,62567:58135,62568:58136,62569:58137,62570:58138,62571:58139,62572:58140,62573:58141,62574:58142,62575:58143,62576:58144,62577:58145,62578:58146,62579:58147,62580:58148,62581:58149,62582:58150,62583:58151,62584:58152,62585:58153,62586:58154,62587:58155,62588:58156,62589:58157,62590:58158,62592:58159,62593:58160,62594:58161,62595:58162,62596:58163,62597:58164,62598:58165,62599:58166,62600:58167,62601:58168,62602:58169,62603:58170,62604:58171,62605:58172,62606:58173,62607:58174,62608:58175,62609:58176,62610:58177,62611:58178,62612:58179,62613:58180,62614:58181,62615:58182,62616:58183,62617:58184,62618:58185,62619:58186,62620:58187,62621:58188,62622:58189,62623:58190,62624:58191,62625:58192,62626:58193,62627:58194,62628:58195,62629:58196,62630:58197,62631:58198,62632:58199,62633:58200,62634:58201,62635:58202,62636:58203,62637:58204,62638:58205,62639:58206,62640:58207,62641:58208,62642:58209,62643:58210,62644:58211,62645:58212,62646:58213,62647:58214,62648:58215,62649:58216,62650:58217,62651:58218,62652:58219,62653:58220,62654:58221,62655:58222,62656:58223,62657:58224,62658:58225,62659:58226,62660:58227,62661:58228,62662:58229,62663:58230,62664:58231,62665:58232,62666:58233,62667:58234,62668:58235,62669:58236,62670:58237,62671:58238,62672:58239,62673:58240,62674:58241,62675:58242,62676:58243,62677:58244,62678:58245,62679:58246,62680:58247,62681:58248,62682:58249,62683:58250,62684:58251,62685:58252,62686:58253,62687:58254,62688:58255,62689:58256,62690:58257,62691:58258,62692:58259,62693:58260,62694:58261,62695:58262,62696:58263,62697:58264,62698:58265,62699:58266,62700:58267,62701:58268,62702:58269,62703:58270,62704:58271,62705:58272,62706:58273,62707:58274,62708:58275,62709:58276,62710:58277,62711:58278,62712:58279,62713:58280,62714:58281,62715:58282,62716:58283,62784:58284,62785:58285,62786:58286,62787:58287,62788:58288,62789:58289,62790:58290,62791:58291,62792:58292,62793:58293,62794:58294,62795:58295,62796:58296,62797:58297,62798:58298,62799:58299,62800:58300,62801:58301,62802:58302,62803:58303,62804:58304,62805:58305,62806:58306,62807:58307,62808:58308,62809:58309,62810:58310,62811:58311,62812:58312,62813:58313,62814:58314,62815:58315,62816:58316,62817:58317,62818:58318,62819:58319,62820:58320,62821:58321,62822:58322,62823:58323,62824:58324,62825:58325,62826:58326,62827:58327,62828:58328,62829:58329,62830:58330,62831:58331,62832:58332,62833:58333,62834:58334,62835:58335,62836:58336,62837:58337,62838:58338,62839:58339,62840:58340,62841:58341,62842:58342,62843:58343,62844:58344,62845:58345,62846:58346,62848:58347,62849:58348,62850:58349,62851:58350,62852:58351,62853:58352,62854:58353,62855:58354,62856:58355,62857:58356,62858:58357,62859:58358,62860:58359,62861:58360,62862:58361,62863:58362,62864:58363,62865:58364,62866:58365,62867:58366,62868:58367,62869:58368,62870:58369,62871:58370,62872:58371,62873:58372,62874:58373,62875:58374,62876:58375,62877:58376,62878:58377,62879:58378,62880:58379,62881:58380,62882:58381,62883:58382,62884:58383,62885:58384,62886:58385,62887:58386,62888:58387,62889:58388,62890:58389,62891:58390,62892:58391,62893:58392,62894:58393,62895:58394,62896:58395,62897:58396,62898:58397,62899:58398,62900:58399,62901:58400,62902:58401,62903:58402,62904:58403,62905:58404,62906:58405,62907:58406,62908:58407,62909:58408,62910:58409,62911:58410,62912:58411,62913:58412,62914:58413,62915:58414,62916:58415,62917:58416,62918:58417,62919:58418,62920:58419,62921:58420,62922:58421,62923:58422,62924:58423,62925:58424,62926:58425,62927:58426,62928:58427,62929:58428,62930:58429,62931:58430,62932:58431,62933:58432,62934:58433,62935:58434,62936:58435,62937:58436,62938:58437,62939:58438,62940:58439,62941:58440,62942:58441,62943:58442,62944:58443,62945:58444,62946:58445,62947:58446,62948:58447,62949:58448,62950:58449,62951:58450,62952:58451,62953:58452,62954:58453,62955:58454,62956:58455,62957:58456,62958:58457,62959:58458,62960:58459,62961:58460,62962:58461,62963:58462,62964:58463,62965:58464,62966:58465,62967:58466,62968:58467,62969:58468,62970:58469,62971:58470,62972:58471,63040:58472,63041:58473,63042:58474,63043:58475,63044:58476,63045:58477,63046:58478,63047:58479,63048:58480,63049:58481,63050:58482,63051:58483,63052:58484,63053:58485,63054:58486,63055:58487,63056:58488,63057:58489,63058:58490,63059:58491,63060:58492,63061:58493,63062:58494,63063:58495,63064:58496,63065:58497,63066:58498,63067:58499,63068:58500,63069:58501,63070:58502,63071:58503,63072:58504,63073:58505,63074:58506,63075:58507,63076:58508,63077:58509,63078:58510,63079:58511,63080:58512,63081:58513,63082:58514,63083:58515,63084:58516,63085:58517,63086:58518,63087:58519,63088:58520,63089:58521,63090:58522,63091:58523,63092:58524,63093:58525,63094:58526,63095:58527,63096:58528,63097:58529,63098:58530,63099:58531,63100:58532,63101:58533,63102:58534,63104:58535,63105:58536,63106:58537,63107:58538,63108:58539,63109:58540,63110:58541,63111:58542,63112:58543,63113:58544,63114:58545,63115:58546,63116:58547,63117:58548,63118:58549,63119:58550,63120:58551,63121:58552,63122:58553,63123:58554,63124:58555,63125:58556,63126:58557,63127:58558,63128:58559,63129:58560,63130:58561,63131:58562,63132:58563,63133:58564,63134:58565,63135:58566,63136:58567,63137:58568,63138:58569,63139:58570,63140:58571,63141:58572,63142:58573,63143:58574,63144:58575,63145:58576,63146:58577,63147:58578,63148:58579,63149:58580,63150:58581,63151:58582,63152:58583,63153:58584,63154:58585,63155:58586,63156:58587,63157:58588,63158:58589,63159:58590,63160:58591,63161:58592,63162:58593,63163:58594,63164:58595,63165:58596,63166:58597,63167:58598,63168:58599,63169:58600,63170:58601,63171:58602,63172:58603,63173:58604,63174:58605,63175:58606,63176:58607,63177:58608,63178:58609,63179:58610,63180:58611,63181:58612,63182:58613,63183:58614,63184:58615,63185:58616,63186:58617,63187:58618,63188:58619,63189:58620,63190:58621,63191:58622,63192:58623,63193:58624,63194:58625,63195:58626,63196:58627,63197:58628,63198:58629,63199:58630,63200:58631,63201:58632,63202:58633,63203:58634,63204:58635,63205:58636,63206:58637,63207:58638,63208:58639,63209:58640,63210:58641,63211:58642,63212:58643,63213:58644,63214:58645,63215:58646,63216:58647,63217:58648,63218:58649,63219:58650,63220:58651,63221:58652,63222:58653,63223:58654,63224:58655,63225:58656,63226:58657,63227:58658,63228:58659,63296:58660,63297:58661,63298:58662,63299:58663,63300:58664,63301:58665,63302:58666,63303:58667,63304:58668,63305:58669,63306:58670,63307:58671,63308:58672,63309:58673,63310:58674,63311:58675,63312:58676,63313:58677,63314:58678,63315:58679,63316:58680,63317:58681,63318:58682,63319:58683,63320:58684,63321:58685,63322:58686,63323:58687,63324:58688,63325:58689,63326:58690,63327:58691,63328:58692,63329:58693,63330:58694,63331:58695,63332:58696,63333:58697,63334:58698,63335:58699,63336:58700,63337:58701,63338:58702,63339:58703,63340:58704,63341:58705,63342:58706,63343:58707,63344:58708,63345:58709,63346:58710,63347:58711,63348:58712,63349:58713,63350:58714,63351:58715,63352:58716,63353:58717,63354:58718,63355:58719,63356:58720,63357:58721,63358:58722,63360:58723,63361:58724,63362:58725,63363:58726,63364:58727,63365:58728,63366:58729,63367:58730,63368:58731,63369:58732,63370:58733,63371:58734,63372:58735,63373:58736,63374:58737,63375:58738,63376:58739,63377:58740,63378:58741,63379:58742,63380:58743,63381:58744,63382:58745,63383:58746,63384:58747,63385:58748,63386:58749,63387:58750,63388:58751,63389:58752,63390:58753,63391:58754,63392:58755,63393:58756,63394:58757,63395:58758,63396:58759,63397:58760,63398:58761,63399:58762,63400:58763,63401:58764,63402:58765,63403:58766,63404:58767,63405:58768,63406:58769,63407:58770,63408:58771,63409:58772,63410:58773,63411:58774,63412:58775,63413:58776,63414:58777,63415:58778,63416:58779,63417:58780,63418:58781,63419:58782,63420:58783,63421:58784,63422:58785,63423:58786,63424:58787,63425:58788,63426:58789,63427:58790,63428:58791,63429:58792,63430:58793,63431:58794,63432:58795,63433:58796,63434:58797,63435:58798,63436:58799,63437:58800,63438:58801,63439:58802,63440:58803,63441:58804,63442:58805,63443:58806,63444:58807,63445:58808,63446:58809,63447:58810,63448:58811,63449:58812,63450:58813,63451:58814,63452:58815,63453:58816,63454:58817,63455:58818,63456:58819,63457:58820,63458:58821,63459:58822,63460:58823,63461:58824,63462:58825,63463:58826,63464:58827,63465:58828,63466:58829,63467:58830,63468:58831,63469:58832,63470:58833,63471:58834,63472:58835,63473:58836,63474:58837,63475:58838,63476:58839,63477:58840,63478:58841,63479:58842,63480:58843,63481:58844,63482:58845,63483:58846,63484:58847,63552:58848,63553:58849,63554:58850,63555:58851,63556:58852,63557:58853,63558:58854,63559:58855,63560:58856,63561:58857,63562:58858,63563:58859,63564:58860,63565:58861,63566:58862,63567:58863,63568:58864,63569:58865,63570:58866,63571:58867,63572:58868,63573:58869,63574:58870,63575:58871,63576:58872,63577:58873,63578:58874,63579:58875,63580:58876,63581:58877,63582:58878,63583:58879,63584:58880,63585:58881,63586:58882,63587:58883,63588:58884,63589:58885,63590:58886,63591:58887,63592:58888,63593:58889,63594:58890,63595:58891,63596:58892,63597:58893,63598:58894,63599:58895,63600:58896,63601:58897,63602:58898,63603:58899,63604:58900,63605:58901,63606:58902,63607:58903,63608:58904,63609:58905,63610:58906,63611:58907,63612:58908,63613:58909,63614:58910,63616:58911,63617:58912,63618:58913,63619:58914,63620:58915,63621:58916,63622:58917,63623:58918,63624:58919,63625:58920,63626:58921,63627:58922,63628:58923,63629:58924,63630:58925,63631:58926,63632:58927,63633:58928,63634:58929,63635:58930,63636:58931,63637:58932,63638:58933,63639:58934,63640:58935,63641:58936,63642:58937,63643:58938,63644:58939,63645:58940,63646:58941,63647:58942,63648:58943,63649:58944,63650:58945,63651:58946,63652:58947,63653:58948,63654:58949,63655:58950,63656:58951,63657:58952,63658:58953,63659:58954,63660:58955,63661:58956,63662:58957,63663:58958,63664:58959,63665:58960,63666:58961,63667:58962,63668:58963,63669:58964,63670:58965,63671:58966,63672:58967,63673:58968,63674:58969,63675:58970,63676:58971,63677:58972,63678:58973,63679:58974,63680:58975,63681:58976,63682:58977,63683:58978,63684:58979,63685:58980,63686:58981,63687:58982,63688:58983,63689:58984,63690:58985,63691:58986,63692:58987,63693:58988,63694:58989,63695:58990,63696:58991,63697:58992,63698:58993,63699:58994,63700:58995,63701:58996,63702:58997,63703:58998,63704:58999,63705:59e3,63706:59001,63707:59002,63708:59003,63709:59004,63710:59005,63711:59006,63712:59007,63713:59008,63714:59009,63715:59010,63716:59011,63717:59012,63718:59013,63719:59014,63720:59015,63721:59016,63722:59017,63723:59018,63724:59019,63725:59020,63726:59021,63727:59022,63728:59023,63729:59024,63730:59025,63731:59026,63732:59027,63733:59028,63734:59029,63735:59030,63736:59031,63737:59032,63738:59033,63739:59034,63740:59035,64064:8560,64065:8561,64066:8562,64067:8563,64068:8564,64069:8565,64070:8566,64071:8567,64072:8568,64073:8569,64074:8544,64075:8545,64076:8546,64077:8547,64078:8548,64079:8549,64080:8550,64081:8551,64082:8552,64083:8553,64084:65506,64085:65508,64086:65287,64087:65282,64088:12849,64089:8470,64090:8481,64091:8757,64092:32394,64093:35100,64094:37704,64095:37512,64096:34012,64097:20425,64098:28859,64099:26161,64100:26824,64101:37625,64102:26363,64103:24389,64104:20008,64105:20193,64106:20220,64107:20224,64108:20227,64109:20281,64110:20310,64111:20370,64112:20362,64113:20378,64114:20372,64115:20429,64116:20544,64117:20514,64118:20479,64119:20510,64120:20550,64121:20592,64122:20546,64123:20628,64124:20724,64125:20696,64126:20810,64128:20836,64129:20893,64130:20926,64131:20972,64132:21013,64133:21148,64134:21158,64135:21184,64136:21211,64137:21248,64138:21255,64139:21284,64140:21362,64141:21395,64142:21426,64143:21469,64144:64014,64145:21660,64146:21642,64147:21673,64148:21759,64149:21894,64150:22361,64151:22373,64152:22444,64153:22472,64154:22471,64155:64015,64156:64016,64157:22686,64158:22706,64159:22795,64160:22867,64161:22875,64162:22877,64163:22883,64164:22948,64165:22970,64166:23382,64167:23488,64168:29999,64169:23512,64170:23532,64171:23582,64172:23718,64173:23738,64174:23797,64175:23847,64176:23891,64177:64017,64178:23874,64179:23917,64180:23992,64181:23993,64182:24016,64183:24353,64184:24372,64185:24423,64186:24503,64187:24542,64188:24669,64189:24709,64190:24714,64191:24798,64192:24789,64193:24864,64194:24818,64195:24849,64196:24887,64197:24880,64198:24984,64199:25107,64200:25254,64201:25589,64202:25696,64203:25757,64204:25806,64205:25934,64206:26112,64207:26133,64208:26171,64209:26121,64210:26158,64211:26142,64212:26148,64213:26213,64214:26199,64215:26201,64216:64018,64217:26227,64218:26265,64219:26272,64220:26290,64221:26303,64222:26362,64223:26382,64224:63785,64225:26470,64226:26555,64227:26706,64228:26560,64229:26625,64230:26692,64231:26831,64232:64019,64233:26984,64234:64020,64235:27032,64236:27106,64237:27184,64238:27243,64239:27206,64240:27251,64241:27262,64242:27362,64243:27364,64244:27606,64245:27711,64246:27740,64247:27782,64248:27759,64249:27866,64250:27908,64251:28039,64252:28015,64320:28054,64321:28076,64322:28111,64323:28152,64324:28146,64325:28156,64326:28217,64327:28252,64328:28199,64329:28220,64330:28351,64331:28552,64332:28597,64333:28661,64334:28677,64335:28679,64336:28712,64337:28805,64338:28843,64339:28943,64340:28932,64341:29020,64342:28998,64343:28999,64344:64021,64345:29121,64346:29182,64347:29361,64348:29374,64349:29476,64350:64022,64351:29559,64352:29629,64353:29641,64354:29654,64355:29667,64356:29650,64357:29703,64358:29685,64359:29734,64360:29738,64361:29737,64362:29742,64363:29794,64364:29833,64365:29855,64366:29953,64367:30063,64368:30338,64369:30364,64370:30366,64371:30363,64372:30374,64373:64023,64374:30534,64375:21167,64376:30753,64377:30798,64378:30820,64379:30842,64380:31024,64381:64024,64382:64025,64384:64026,64385:31124,64386:64027,64387:31131,64388:31441,64389:31463,64390:64028,64391:31467,64392:31646,64393:64029,64394:32072,64395:32092,64396:32183,64397:32160,64398:32214,64399:32338,64400:32583,64401:32673,64402:64030,64403:33537,64404:33634,64405:33663,64406:33735,64407:33782,64408:33864,64409:33972,64410:34131,64411:34137,64412:34155,64413:64031,64414:34224,64415:64032,64416:64033,64417:34823,64418:35061,64419:35346,64420:35383,64421:35449,64422:35495,64423:35518,64424:35551,64425:64034,64426:35574,64427:35667,64428:35711,64429:36080,64430:36084,64431:36114,64432:36214,64433:64035,64434:36559,64435:64036,64436:64037,64437:36967,64438:37086,64439:64038,64440:37141,64441:37159,64442:37338,64443:37335,64444:37342,64445:37357,64446:37358,64447:37348,64448:37349,64449:37382,64450:37392,64451:37386,64452:37434,64453:37440,64454:37436,64455:37454,64456:37465,64457:37457,64458:37433,64459:37479,64460:37543,64461:37495,64462:37496,64463:37607,64464:37591,64465:37593,64466:37584,64467:64039,64468:37589,64469:37600,64470:37587,64471:37669,64472:37665,64473:37627,64474:64040,64475:37662,64476:37631,64477:37661,64478:37634,64479:37744,64480:37719,64481:37796,64482:37830,64483:37854,64484:37880,64485:37937,64486:37957,64487:37960,64488:38290,64489:63964,64490:64041,64491:38557,64492:38575,64493:38707,64494:38715,64495:38723,64496:38733,64497:38735,64498:38737,64499:38741,64500:38999,64501:39013,64502:64042,64503:64043,64504:39207,64505:64044,64506:39326,64507:39502,64508:39641,64576:39644,64577:39797,64578:39794,64579:39823,64580:39857,64581:39867,64582:39936,64583:40304,64584:40299,64585:64045,64586:40473,64587:40657};var Dh=(function(){function i(t,e){e===void 0&&(e=!0),this.dv=new DataView(t),this.offset=0,this.littleEndian=e,this.encoder=new Uh}return i.prototype.getInt8=function(){var t=this.dv.getInt8(this.offset);return this.offset+=1,t},i.prototype.getInt8Array=function(t){for(var e=[],n=0;n<t;n++)e.push(this.getInt8());return e},i.prototype.getUint8=function(){var t=this.dv.getUint8(this.offset);return this.offset+=1,t},i.prototype.getUint8Array=function(t){for(var e=[],n=0;n<t;n++)e.push(this.getUint8());return e},i.prototype.getInt16=function(){var t=this.dv.getInt16(this.offset,this.littleEndian);return this.offset+=2,t},i.prototype.getInt16Array=function(t){for(var e=[],n=0;n<t;n++)e.push(this.getInt16());return e},i.prototype.getUint16=function(){var t=this.dv.getUint16(this.offset,this.littleEndian);return this.offset+=2,t},i.prototype.getUint16Array=function(t){for(var e=[],n=0;n<t;n++)e.push(this.getUint16());return e},i.prototype.getInt32=function(){var t=this.dv.getInt32(this.offset,this.littleEndian);return this.offset+=4,t},i.prototype.getInt32Array=function(t){for(var e=[],n=0;n<t;n++)e.push(this.getInt32());return e},i.prototype.getUint32=function(){var t=this.dv.getUint32(this.offset,this.littleEndian);return this.offset+=4,t},i.prototype.getUint32Array=function(t){for(var e=[],n=0;n<t;n++)e.push(this.getUint32());return e},i.prototype.getFloat32=function(){var t=this.dv.getFloat32(this.offset,this.littleEndian);return this.offset+=4,t},i.prototype.getFloat32Array=function(t){for(var e=[],n=0;n<t;n++)e.push(this.getFloat32());return e},i.prototype.getFloat64=function(){var t=this.dv.getFloat64(this.offset,this.littleEndian);return this.offset+=8,t},i.prototype.getFloat64Array=function(t){for(var e=[],n=0;n<t;n++)e.push(this.getFloat64());return e},i.prototype.getIndexSize=function(){var t=this.getUint8();if(t===1||t===2||t===4)return t;throw"unknown number type "+t+" exception."},i.prototype.getIndex=function(t,e){switch(e===void 0&&(e=!1),t){case 1:return e===!0?this.getUint8():this.getInt8();case 2:return e===!0?this.getUint16():this.getInt16();case 4:return this.getInt32();default:throw"unknown number type "+t+" exception."}},i.prototype.getIndexArray=function(t,e,n){n===void 0&&(n=!1);for(var s=[],r=0;r<e;r++)s.push(this.getIndex(t,n));return s},i.prototype.getChars=function(t){for(var e="";t>0;){var n=this.getUint8();if(t--,n===0)break;e+=String.fromCharCode(n)}for(;t>0;)this.getUint8(),t--;return e},i.prototype.getSjisStringsAsUnicode=function(t){for(var e=[];t>0;){var n=this.getUint8();if(t--,n===0)break;e.push(n)}for(;t>0;)this.getUint8(),t--;return this.encoder.s2u(new Uint8Array(e))},i.prototype.getUnicodeStrings=function(t){for(var e="";t>0;){var n=this.getUint16();if(t-=2,n===0)break;e+=String.fromCharCode(n)}for(;t>0;)this.getUint8(),t--;return e},i.prototype.getTextBuffer=function(){var t=this.getUint32();return this.getUnicodeStrings(t)},i})(),Nh=(function(){function i(){}return i.prototype.leftToRightVector3=function(t){t[2]=-t[2]},i.prototype.leftToRightQuaternion=function(t){t[0]=-t[0],t[1]=-t[1]},i.prototype.leftToRightEuler=function(t){t[0]=-t[0],t[1]=-t[1]},i.prototype.leftToRightIndexOrder=function(t){var e=t[2];t[2]=t[0],t[0]=e},i.prototype.leftToRightVector3Range=function(t,e){var n=-e[2];e[2]=-t[2],t[2]=n},i.prototype.leftToRightEulerRange=function(t,e){var n=-e[0],s=-e[1];e[0]=-t[0],e[1]=-t[1],t[0]=n,t[1]=s},i})(),ee=function(){return ee=Object.assign||function(i){for(var t,e=1,n=arguments.length;e<n;e++){t=arguments[e];for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&(i[s]=t[s])}return i},ee.apply(this,arguments)};function le(i,t){for(var e=[],n=0;n<i;n++)e.push(t());return e}function Ne(i,t){var e=i[t];if(e===void 0)throw new RangeError("Missing value at index "+t);return e}function Q1(i){return{indices:i.getUint16Array(3)}}function j1(i){return{diffuse:i.getFloat32Array(4),shininess:i.getFloat32(),specular:i.getFloat32Array(3),ambient:i.getFloat32Array(3),toonIndex:i.getInt8(),edgeFlag:i.getUint8(),faceCount:i.getUint32()/3,fileName:i.getSjisStringsAsUnicode(20)}}function tm(i){return{name:i.getSjisStringsAsUnicode(20),parentIndex:i.getInt16(),tailIndex:i.getInt16(),type:i.getUint8(),ikIndex:i.getInt16(),position:i.getFloat32Array(3)}}function em(i){return{name:i.getSjisStringsAsUnicode(20),boneIndex:i.getInt16(),groupIndex:i.getUint8(),groupTarget:i.getUint16(),shapeType:i.getUint8(),width:i.getFloat32(),height:i.getFloat32(),depth:i.getFloat32(),position:i.getFloat32Array(3),rotation:i.getFloat32Array(3),weight:i.getFloat32(),positionDamping:i.getFloat32(),rotationDamping:i.getFloat32(),restitution:i.getFloat32(),friction:i.getFloat32(),type:i.getUint8()}}function nm(i){return{name:i.getSjisStringsAsUnicode(20),rigidBodyIndex1:i.getUint32(),rigidBodyIndex2:i.getUint32(),position:i.getFloat32Array(3),rotation:i.getFloat32Array(3),translationLimitation1:i.getFloat32Array(3),translationLimitation2:i.getFloat32Array(3),rotationLimitation1:i.getFloat32Array(3),rotationLimitation2:i.getFloat32Array(3),springPosition:i.getFloat32Array(3),springRotation:i.getFloat32Array(3)}}function im(i,t){return{indices:i.getIndexArray(t.vertexIndexSize,3,!0)}}function sm(i,t){return{name:i.getTextBuffer(),englishName:i.getTextBuffer(),boneIndex:i.getIndex(t.boneIndexSize),groupIndex:i.getUint8(),groupTarget:i.getUint16(),shapeType:i.getUint8(),width:i.getFloat32(),height:i.getFloat32(),depth:i.getFloat32(),position:i.getFloat32Array(3),rotation:i.getFloat32Array(3),weight:i.getFloat32(),positionDamping:i.getFloat32(),rotationDamping:i.getFloat32(),restitution:i.getFloat32(),friction:i.getFloat32(),type:i.getUint8()}}function rm(i,t){return{name:i.getTextBuffer(),englishName:i.getTextBuffer(),type:i.getUint8(),rigidBodyIndex1:i.getIndex(t.rigidBodyIndexSize),rigidBodyIndex2:i.getIndex(t.rigidBodyIndexSize),position:i.getFloat32Array(3),rotation:i.getFloat32Array(3),translationLimitation1:i.getFloat32Array(3),translationLimitation2:i.getFloat32Array(3),rotationLimitation1:i.getFloat32Array(3),rotationLimitation2:i.getFloat32Array(3),springPosition:i.getFloat32Array(3),springRotation:i.getFloat32Array(3)}}function am(i){return{boneName:i.getSjisStringsAsUnicode(15),frameNum:i.getUint32(),position:i.getFloat32Array(3),rotation:i.getFloat32Array(4),interpolation:i.getUint8Array(64)}}function om(i){return{morphName:i.getSjisStringsAsUnicode(15),frameNum:i.getUint32(),weight:i.getFloat32()}}function lm(i){return{frameNum:i.getUint32(),distance:i.getFloat32(),position:i.getFloat32Array(3),rotation:i.getFloat32Array(3),interpolation:i.getUint8Array(24),fov:i.getUint32(),perspective:i.getUint8()}}function cm(i){var t=i.getFloat32Array(3),e=i.getFloat32Array(3),n=i.getFloat32Array(2),s=i.getUint16Array(2),r=i.getUint8()/100;return{position:t,normal:e,uv:n,skinIndices:s,skinWeights:[r,1-r],edgeFlag:i.getUint8()}}function hm(i){var t=i.getUint16(),e=i.getUint16(),n=i.getUint8(),s=i.getUint16(),r=i.getFloat32(),a=le(n,function(){return{index:i.getUint16()}});return{target:t,effector:e,linkCount:n,iteration:s,maxAngle:r,links:a}}function um(i){var t=i.getSjisStringsAsUnicode(20),e=i.getUint32(),n=i.getUint8(),s=le(e,function(){return{index:i.getUint32(),position:i.getFloat32Array(3)}});return{name:t,elementCount:e,type:n,elements:s}}function fm(i,t){var e=i.getFloat32Array(3),n=i.getFloat32Array(3),s=i.getFloat32Array(2),r=le(t.additionalUvNum,function(){return i.getFloat32Array(4)}),a=i.getUint8(),o=t.boneIndexSize,l={position:e,normal:n,uv:s,auvs:r},c;switch(a){case 0:c={type:a,skinIndices:i.getIndexArray(o,1),skinWeights:[1]};break;case 1:{var h=i.getIndexArray(o,2),f=i.getFloat32();c={type:a,skinIndices:h,skinWeights:[f,1-f]};break}case 2:c={type:a,skinIndices:i.getIndexArray(o,4),skinWeights:i.getFloat32Array(4)};break;case 3:{var h=i.getIndexArray(o,2),f=i.getFloat32(),u=i.getFloat32Array(3),g=i.getFloat32Array(3),d=i.getFloat32Array(3);return ee(ee({},l),{type:a,skinIndices:h,skinWeights:[f,1-f],skinC:u,skinR0:g,skinR1:d,edgeRatio:i.getFloat32()})}default:throw"unsupport bone type "+a+" exception."}return ee(ee(ee({},l),c),{edgeRatio:i.getFloat32()})}function dm(i,t){var e={name:i.getTextBuffer(),englishName:i.getTextBuffer(),diffuse:i.getFloat32Array(4),specular:i.getFloat32Array(3),shininess:i.getFloat32(),ambient:i.getFloat32Array(3),flag:i.getUint8(),edgeColor:i.getFloat32Array(4),edgeSize:i.getFloat32(),textureIndex:i.getIndex(t.textureIndexSize),envTextureIndex:i.getIndex(t.textureIndexSize),envFlag:i.getUint8()},n=i.getUint8(),s;if(n===0)s=i.getIndex(t.textureIndexSize);else if(n===1)s=i.getInt8();else throw"unknown toon flag "+n+" exception.";return ee(ee({},e),{toonFlag:n,toonIndex:s,comment:i.getTextBuffer(),faceCount:i.getUint32()/3})}function pm(i,t){var e=i.getIndex(t.boneIndexSize),n=i.getUint8();return n===1?{index:e,angleLimitation:n,lowerLimitationAngle:i.getFloat32Array(3),upperLimitationAngle:i.getFloat32Array(3)}:{index:e,angleLimitation:n}}function mm(i,t){var e=i.getIndex(t.boneIndexSize),n=i.getUint32(),s=i.getFloat32(),r=i.getUint32(),a=le(r,function(){return pm(i,t)});return{effector:e,target:null,iteration:n,maxAngle:s,linkCount:r,links:a}}function gm(i,t){var e={name:i.getTextBuffer(),englishName:i.getTextBuffer(),position:i.getFloat32Array(3),parentIndex:i.getIndex(t.boneIndexSize),transformationClass:i.getUint32(),flag:i.getUint16()},n=e.flag,s=n&1?{connectIndex:i.getIndex(t.boneIndexSize)}:{offsetPosition:i.getFloat32Array(3)},r=n&256||n&512?{grant:{isLocal:(n&128)!==0,affectRotation:(n&256)!==0,affectPosition:(n&512)!==0,parentIndex:i.getIndex(t.boneIndexSize),ratio:i.getFloat32()}}:{},a=n&1024?{fixAxis:i.getFloat32Array(3)}:{},o=n&2048?{localXVector:i.getFloat32Array(3),localZVector:i.getFloat32Array(3)}:{},l=n&8192?{key:i.getUint32()}:{},c=n&32?{ik:mm(i,t)}:{};return ee(ee(ee(ee(ee(ee(ee({},e),s),r),a),o),l),c)}function Pa(i,t,e){return le(e,function(){return{index:i.getIndex(t.vertexIndexSize,!0),uv:i.getFloat32Array(4)}})}function xm(i,t){var e=i.getTextBuffer(),n=i.getTextBuffer(),s=i.getUint8(),r=i.getUint8(),a=i.getUint32(),o={name:e,englishName:n,panel:s,elementCount:a};switch(r){case 0:return ee(ee({},o),{type:r,elements:le(a,function(){return{index:i.getIndex(t.morphIndexSize),ratio:i.getFloat32()}})});case 1:return ee(ee({},o),{type:r,elements:le(a,function(){return{index:i.getIndex(t.vertexIndexSize,!0),position:i.getFloat32Array(3)}})});case 2:return ee(ee({},o),{type:r,elements:le(a,function(){return{index:i.getIndex(t.boneIndexSize),position:i.getFloat32Array(3),rotation:i.getFloat32Array(4)}})});case 3:return ee(ee({},o),{type:r,elements:Pa(i,t,a)});case 4:return ee(ee({},o),{type:r,elements:Pa(i,t,a)});case 5:return ee(ee({},o),{type:r,elements:Pa(i,t,a)});case 6:return ee(ee({},o),{type:r,elements:Pa(i,t,a)});case 7:return ee(ee({},o),{type:r,elements:Pa(i,t,a)});case 8:return ee(ee({},o),{type:r,elements:le(a,function(){return{index:i.getIndex(t.materialIndexSize),type:i.getUint8(),diffuse:i.getFloat32Array(4),specular:i.getFloat32Array(3),shininess:i.getFloat32(),ambient:i.getFloat32Array(3),edgeColor:i.getFloat32Array(4),edgeSize:i.getFloat32(),textureColor:i.getFloat32Array(4),sphereTextureColor:i.getFloat32Array(4),toonColor:i.getFloat32Array(4)}})});default:return ee(ee({},o),{type:r,elements:[]})}}function vm(i,t){var e=i.getTextBuffer(),n=i.getTextBuffer(),s=i.getUint8(),r=i.getUint32(),a=le(r,function(){var o=i.getUint8(),l=i.getIndex(o===0?t.boneIndexSize:t.morphIndexSize);return{target:o,index:l}});return{name:e,englishName:n,type:s,elementCount:r,elements:a}}var _0=(function(){function i(){}return i.prototype.parsePmd=function(t,e){var n=new Dh(t),s=n.getChars(3);if(s!=="Pmd")throw"PMD file magic is not Pmd, but "+s;var r=n.getFloat32(),a=n.getSjisStringsAsUnicode(20),o=n.getSjisStringsAsUnicode(256),l=n.getUint32(),c=le(l,function(){return cm(n)}),h=n.getUint32()/3,f=le(h,function(){return Q1(n)}),u=n.getUint32(),g=le(u,function(){return j1(n)}),d=n.getUint16(),_=le(d,function(){return tm(n)}),p=n.getUint16(),x=le(p,function(){return hm(n)}),y=n.getUint16(),v=le(y,function(){return um(n)}),M=n.getUint8(),E=le(M,function(){return{index:n.getUint16()}}),S=n.getUint8(),m=le(S,function(){return{name:n.getSjisStringsAsUnicode(50)}}),b=n.getUint32(),R=le(b,function(){return{boneIndex:n.getInt16(),frameIndex:n.getUint8()}}),C=n.getUint8(),P=C>0?{englishModelName:n.getSjisStringsAsUnicode(20),englishComment:n.getSjisStringsAsUnicode(256)}:{},L=C===0?{}:{englishBoneNames:le(d,function(){return{name:n.getSjisStringsAsUnicode(20)}}),englishMorphNames:le(y-1,function(){return{name:n.getSjisStringsAsUnicode(20)}}),englishBoneFrameNames:le(S,function(){return{name:n.getSjisStringsAsUnicode(50)}})},F=le(10,function(){return{fileName:n.getSjisStringsAsUnicode(100)}}),D=n.getUint32(),U=le(D,function(){return em(n)}),V=n.getUint32(),B=le(V,function(){return nm(n)}),W=ee(ee({format:"pmd",coordinateSystem:"left",magic:s,version:r,modelName:a,comment:o,vertexCount:l,faceCount:h,materialCount:u,boneCount:d,ikCount:p,morphCount:y,morphFrameCount:M,boneFrameNameCount:S,boneFrameCount:b,englishCompatibility:C},P),{rigidBodyCount:D,constraintCount:V}),k=ee(ee({metadata:W,vertices:c,faces:f,materials:g,bones:_,iks:x,morphs:v,morphFrames:E,boneFrameNames:m,boneFrames:R},L),{toonTextures:F,rigidBodies:U,constraints:B});return e===!0&&this.leftToRightModel(k),k},i.prototype.parsePmx=function(t,e){var n=new Dh(t),s=n.getChars(4);if(s!=="PMX ")throw"PMX file magic is not PMX , but "+s;var r=n.getFloat32();if(r!==2&&r!==2.1)throw"PMX version "+r+" is not supported.";var a={magic:s,version:r,headerSize:n.getUint8(),encoding:n.getUint8(),additionalUvNum:n.getUint8(),vertexIndexSize:n.getIndexSize(),textureIndexSize:n.getIndexSize(),materialIndexSize:n.getIndexSize(),boneIndexSize:n.getIndexSize(),morphIndexSize:n.getIndexSize(),rigidBodyIndexSize:n.getIndexSize(),modelName:n.getTextBuffer(),englishModelName:n.getTextBuffer(),comment:n.getTextBuffer(),englishComment:n.getTextBuffer()},o=n.getUint32(),l=le(o,function(){return fm(n,a)}),c=n.getUint32()/3,h=le(c,function(){return im(n,a)}),f=n.getUint32(),u=le(f,function(){return n.getTextBuffer()}),g=n.getUint32(),d=le(g,function(){return dm(n,a)}),_=n.getUint32(),p=le(_,function(){return gm(n,a)}),x=n.getUint32(),y=le(x,function(){return xm(n,a)}),v=n.getUint32(),M=le(v,function(){return vm(n,a)}),E=n.getUint32(),S=le(E,function(){return sm(n,a)}),m=n.getUint32(),b=le(m,function(){return rm(n,a)}),R={metadata:ee(ee({format:"pmx",coordinateSystem:"left"},a),{vertexCount:o,faceCount:c,textureCount:f,materialCount:g,boneCount:_,morphCount:x,frameCount:v,rigidBodyCount:E,constraintCount:m}),vertices:l,faces:h,textures:u,materials:d,bones:p,morphs:y,frames:M,rigidBodies:S,constraints:b};return e===!0&&this.leftToRightModel(R),R},i.prototype.parseVmd=function(t,e){var n=new Dh(t),s=n.getChars(30);if(s!=="Vocaloid Motion Data 0002")throw"VMD file magic is not Vocaloid Motion Data 0002, but "+s;var r=n.getSjisStringsAsUnicode(20),a=n.getUint32(),o=le(a,function(){return am(n)}),l=n.getUint32(),c=le(l,function(){return om(n)}),h=n.getUint32(),f=le(h,function(){return lm(n)}),u={metadata:{coordinateSystem:"left",magic:s,name:r,motionCount:a,morphCount:l,cameraCount:h},motions:o,morphs:c,cameras:f};return e===!0&&this.leftToRightVmd(u),u},i.prototype.parseVpd=function(t,e){var n=/\/\/\w*(\r|\n|\r\n)/g,s=t.replace(n,"").split(/\r|\n|\r\n/);function r(){throw"the file seems not vpd file."}(s[0]!=="Vocaloid Pose Data file"||s.length<4)&&r();for(var a=Ne(s,2),o=parseInt(Ne(s,3)),l=/^\s*(Bone[0-9]+)\s*\{\s*(.*)$/,c=/^\s*(-?[0-9]+\.[0-9]+)\s*,\s*(-?[0-9]+\.[0-9]+)\s*,\s*(-?[0-9]+\.[0-9]+)\s*;/,h=/^\s*(-?[0-9]+\.[0-9]+)\s*,\s*(-?[0-9]+\.[0-9]+)\s*,\s*(-?[0-9]+\.[0-9]+)\s*,\s*(-?[0-9]+\.[0-9]+)\s*;/,f=/^\s*}/,u=[],g=null,d=null,_=null,p=4;p<s.length;p++){var x=Ne(s,p),y=x.match(l);y!==null&&(g!==null&&r(),g=Ne(y,2));var v=x.match(c);v!==null&&(d!==null&&r(),d=[parseFloat(Ne(v,1)),parseFloat(Ne(v,2)),parseFloat(Ne(v,3))]);var M=x.match(h);M!==null&&(_!==null&&r(),_=[parseFloat(Ne(M,1)),parseFloat(Ne(M,2)),parseFloat(Ne(M,3)),parseFloat(Ne(M,4))]),x.match(f)!==null&&((g===null||d===null||_===null)&&r(),u.push({name:g,translation:d,quaternion:_}),g=null,d=null,_=null)}(g!==null||d!==null||_!==null)&&r();var E={metadata:{coordinateSystem:"left",parentFile:a,boneCount:o},bones:u};return e===!0&&this.leftToRightVpd(E),E},i.prototype.mergeVmds=function(t){for(var e=Ne(t,0),n={metadata:{name:e.metadata.name,coordinateSystem:e.metadata.coordinateSystem,motionCount:0,morphCount:0,cameraCount:0},motions:[],morphs:[],cameras:[]},s=0,r=t;s<r.length;s++){var a=r[s];n.metadata.motionCount+=a.metadata.motionCount,n.metadata.morphCount+=a.metadata.morphCount,n.metadata.cameraCount+=a.metadata.cameraCount;for(var o=0;o<a.metadata.motionCount;o++)n.motions.push(Ne(a.motions,o));for(var o=0;o<a.metadata.morphCount;o++)n.morphs.push(Ne(a.morphs,o));for(var o=0;o<a.metadata.cameraCount;o++)n.cameras.push(Ne(a.cameras,o))}return n},i.prototype.leftToRightModel=function(t){if(t.metadata.coordinateSystem!=="right"){t.metadata.coordinateSystem="right";for(var e=new Nh,n=0;n<t.metadata.vertexCount;n++){var s=Ne(t.vertices,n);e.leftToRightVector3(s.position),e.leftToRightVector3(s.normal),"type"in s&&s.type===3&&(e.leftToRightVector3(s.skinC),e.leftToRightVector3(s.skinR0),e.leftToRightVector3(s.skinR1))}for(var n=0;n<t.metadata.faceCount;n++)e.leftToRightIndexOrder(Ne(t.faces,n).indices);for(var n=0;n<t.metadata.boneCount;n++)e.leftToRightVector3(Ne(t.bones,n).position);if(_m(t))for(var n=0;n<t.metadata.morphCount;n++){var r=Ne(t.morphs,n);if(r.type===1)for(var a=0,o=r.elements;a<o.length;a++){var l=o[a];e.leftToRightVector3(l.position)}else if(r.type===2)for(var c=0,h=r.elements;c<h.length;c++){var l=h[c];e.leftToRightVector3(l.position),e.leftToRightQuaternion(l.rotation)}}else for(var n=0;n<t.metadata.morphCount;n++)for(var f=0,u=Ne(t.morphs,n).elements;f<u.length;f++){var l=u[f];e.leftToRightVector3(l.position)}for(var n=0;n<t.metadata.rigidBodyCount;n++){var g=Ne(t.rigidBodies,n);e.leftToRightVector3(g.position),e.leftToRightEuler(g.rotation)}for(var n=0;n<t.metadata.constraintCount;n++){var d=Ne(t.constraints,n);e.leftToRightVector3(d.position),e.leftToRightEuler(d.rotation),e.leftToRightVector3Range(d.translationLimitation1,d.translationLimitation2),e.leftToRightEulerRange(d.rotationLimitation1,d.rotationLimitation2)}}},i.prototype.leftToRightVmd=function(t){if(t.metadata.coordinateSystem!=="right"){t.metadata.coordinateSystem="right";for(var e=new Nh,n=0;n<t.metadata.motionCount;n++){var s=Ne(t.motions,n);e.leftToRightVector3(s.position),e.leftToRightQuaternion(s.rotation)}for(var n=0;n<t.metadata.cameraCount;n++){var r=Ne(t.cameras,n);e.leftToRightVector3(r.position),e.leftToRightEuler(r.rotation)}}},i.prototype.leftToRightVpd=function(t){if(t.metadata.coordinateSystem!=="right"){t.metadata.coordinateSystem="right";for(var e=new Nh,n=0,s=t.bones;n<s.length;n++){var r=s[n];e.leftToRightVector3(r.translation),e.leftToRightQuaternion(r.quaternion)}}},i})();function _m(i){return i.metadata.format==="pmx"}var Nn=Uint8Array,Tr=Uint16Array,ym=Int32Array,M0=new Nn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),S0=new Nn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Mm=new Nn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),b0=function(i,t){for(var e=new Tr(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new ym(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},w0=b0(M0,2),E0=w0.b,Sm=w0.r;E0[28]=258,Sm[258]=28;var T0=b0(S0,0),bm=T0.b,i9=T0.r,zh=new Tr(32768);for(ye=0;ye<32768;++ye)Fi=(ye&43690)>>1|(ye&21845)<<1,Fi=(Fi&52428)>>2|(Fi&13107)<<2,Fi=(Fi&61680)>>4|(Fi&3855)<<4,zh[ye]=((Fi&65280)>>8|(Fi&255)<<8)>>1;var Fi,ye,La=(function(i,t,e){for(var n=i.length,s=0,r=new Tr(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new Tr(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new Tr(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=t-i[s],f=a[i[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[zh[f]>>l]=c}else for(o=new Tr(n),s=0;s<n;++s)i[s]&&(o[s]=zh[a[i[s]-1]++]>>15-i[s]);return o}),Da=new Nn(288);for(ye=0;ye<144;++ye)Da[ye]=8;var ye;for(ye=144;ye<256;++ye)Da[ye]=9;var ye;for(ye=256;ye<280;++ye)Da[ye]=7;var ye;for(ye=280;ye<288;++ye)Da[ye]=8;var ye,A0=new Nn(32);for(ye=0;ye<32;++ye)A0[ye]=5;var ye;var wm=La(Da,9,1);var Em=La(A0,5,1),Oh=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},ni=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Bh=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},Tm=function(i){return(i+7)/8|0},Hh=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Nn(i.subarray(t,e))};var Am=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Dn=function(i,t,e){var n=new Error(t||Am[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Dn),!e)throw n;return n},Cm=function(i,t,e,n){var s=i.length,r=n?n.length:0,a=s*8,o=!e,l=t.i,c=o||l!=2,h=t.f||0,f=t.p||0,u=t.b||0,g=t.l,d=t.d,_=t.m,p=t.n;if(!s||h&&!g)return o?new Nn(0):e.subarray(0,t.b||0);o&&(e=new Nn(s*3));var x=function(gt){var Bt=e.length;if(gt>Bt){var yt=new Nn(Math.max(Bt*2,gt));yt.set(e),e=yt}};do{if(!g){h=ni(i,f,1);var y=ni(i,f+1,3);if(f+=3,y)if(y==1)g=wm,d=Em,_=9,p=5;else if(y==2){var S=ni(i,f,31)+257,m=ni(i,f+10,15)+4,b=S+ni(i,f+5,31)+1;f+=14;for(var R=new Nn(b),C=new Nn(19),P=0;P<m;++P)C[Mm[P]]=ni(i,f+P*3,7);f+=m*3;for(var L=Oh(C),F=(1<<L)-1,D=La(C,L,1),P=0;P<b;){var U=D[ni(i,f,F)];f+=U&15;var v=U>>4;if(v<16)R[P++]=v;else{var V=0,B=0;for(v==16?(B=3+ni(i,f,3),f+=2,V=R[P-1]):v==17?(B=3+ni(i,f,7),f+=3):v==18&&(B=11+ni(i,f,127),f+=7);B--;)R[P++]=V}}var W=R.subarray(0,S),k=R.subarray(S);_=Oh(W),p=Oh(k),g=La(W,_,1),d=La(k,p,1)}else Dn(1);else{var v=Tm(f)+4,M=i[v-4]|i[v-3]<<8,E=v+M;if(E>s){l&&Dn(0);break}c&&x(u+M),e.set(i.subarray(v,Math.min(E,v+e.length-u)),u),t.b=u+=M,t.p=f=E*8,t.f=h;continue}if(f>a){l&&Dn(0);break}}c&&x(u+131072);for(var $=(1<<_)-1,nt=(1<<p)-1,at=f;;at=f){var V=g[Bh(i,f)&$],Tt=V>>4;if(f+=V&15,f>a){l&&Dn(0);break}if(V||Dn(2),Tt<256)e[u++]=Tt;else if(Tt==256){at=f,g=null;break}else{var K=Tt-254;if(Tt>264){var P=Tt-257,O=M0[P];K=ni(i,f,(1<<O)-1)+E0[P],f+=O}var J=d[Bh(i,f)&nt],j=J>>4;J||Dn(3),f+=J&15;var k=bm[j];if(j>3){var O=S0[j];k+=Bh(i,f)&(1<<O)-1,f+=O}if(f>a){l&&Dn(0);break}c&&x(u+131072);var Q=u+K;if(u<k){var ut=r-k,Ot=Math.min(k,Q);for(ut+u<0&&Dn(3);u<Ot;++u)e[u]=n[ut+u]}for(;u<Q;++u)e[u]=e[u-k]}}t.l=g,t.p=at,t.b=u,t.f=h,g&&(h=1,t.m=_,t.d=d,t.n=p)}while(!h&&(c||u<e.length));return u!=e.length&&o?Hh(e,0,u):e.subarray(0,u)};var Rm=new Nn(0);var gi=function(i,t){return i[t]|i[t+1]<<8},Wn=function(i,t){return(i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24)>>>0},Fa=function(i,t){return Wn(i,t)+Wn(i,t+4)*4294967296};function Im(i,t){return Cm(i,{i:2},t&&t.out,t&&t.dictionary)}var kh=typeof TextDecoder<"u"&&new TextDecoder,Pm=0;try{kh.decode(Rm,{stream:!0}),Pm=1}catch{}var Lm=function(i){for(var t="",e=0;;){var n=i[e++],s=(n>127)+(n>223)+(n>239);if(e+s>i.length)return{s:t,r:Hh(i,e-1)};s?s==3?(n=((n&15)<<18|(i[e++]&63)<<12|(i[e++]&63)<<6|i[e++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):s&1?t+=String.fromCharCode((n&31)<<6|i[e++]&63):t+=String.fromCharCode((n&15)<<12|(i[e++]&63)<<6|i[e++]&63):t+=String.fromCharCode(n)}};function y0(i,t){if(t){for(var e="",n=0;n<i.length;n+=16384)e+=String.fromCharCode.apply(null,i.subarray(n,n+16384));return e}else{if(kh)return kh.decode(i);var s=Lm(i),r=s.s,e=s.r;return e.length&&Dn(8),r}}var Fm=function(i,t){return t+30+gi(i,t+26)+gi(i,t+28)},Dm=function(i,t,e){return t?y0(i):e?e(i):y0(i,!0)},Nm=function(i){return new Date((i>>25)+1980,(i>>21&15)-1,i>>16&31,i>>11&31,i>>5&63,(i&31)<<1)},Um=function(i,t,e){var n=gi(i,t+28),s=gi(i,t+30),r=Dm(i.subarray(t+46,t+46+n),gi(i,t+8)&2048,e),a=t+46+n,o=Om(i,a,s,Wn(i,t+20),Wn(i,t+24),Wn(i,t+42)),l=o[0],c=o[1],h=o[2];return[gi(i,t+10),Nm(Wn(i,t+12)),l,c,r,a+s+gi(i,t+32),Wn(i,t+38),h]},Om=function(i,t,e,n,s,r){var a=n==4294967295,o=s==4294967295,l=r==4294967295,c=t+e,h=a+o+l;if(h){for(;t+4<c;t+=4+gi(i,t+2))if(gi(i,t)==1)return[a?Fa(i,t+4+8*o):n,o?Fa(i,t+4):s,l?Fa(i,t+4+8*(o+a)):r,1]}return[n,s,r,0]};function C0(i,t){for(var e=Object.create(null),n=i.length,s=n-22;Wn(i,s)!=101010256;--s)(s<0||n-s>65558)&&Dn(13);var r=gi(i,s+8),a=Wn(i,s+16);if(Wn(i,s-20)==117853008){var o=Fa(i,s-12);Wn(i,o)==101075792&&(r=Wn(i,o+32),a=Fa(i,o+48))}if(!r)return e;for(var l=t&&t.filter,c=t&&t.filenameDecoder,h=0;h<r;++h){var f=Um(i,a,c),u=f[0],g=f[1],d=f[2],_=f[3],p=f[4],x=f[5],y=f[6],v=f[7],M=Fm(i,v);a=x,(a>n||M+d>n||u==8&&_>d*1032)&&Dn(13),(!l||l({name:p,compression:u,mtime:g,attrs:y,size:d,originalSize:_}))&&(u?u==8?e[p]=Im(i.subarray(M,M+d),{out:new Nn(_)}):Dn(14,"unknown compression type "+u):e[p]=Hh(i,M,M+d))}return e}var R0=Math.PI,Ua=Math.PI*2,I0=Math.PI*.5,Bm=.2,zm=.2,km=.02,P0=30,Vh=1e3,Gh=200,L0=2e3,Di=40,Ni=41,Ui=42,Cs=43,Rs=44,Is=45,Ps=46,je=(i,t,e)=>i<t?t:i>e?e:i,Na=i=>{let t=i%Ua;return t>R0?t-=Ua:t<-R0&&(t+=Ua),t},lc=class{constructor(){this.shape=0,this.radius=0,this.halfHeight=0,this.hx=0,this.hy=0,this.hz=0,this.invMass=0,this.invIx=0,this.invIy=0,this.invIz=0,this.linDamp=0,this.angDamp=0,this.restitution=0,this.friction=.5,this.groupBit=1,this.mask=65535,this.kinematic=!0,this.px=0,this.py=0,this.pz=0,this.qx=0,this.qy=0,this.qz=0,this.qw=1,this.vx=0,this.vy=0,this.vz=0,this.wx=0,this.wy=0,this.wz=0,this.sx=0,this.sy=0,this.sz=0,this.sqx=0,this.sqy=0,this.sqz=0,this.sqw=1,this.tx=0,this.ty=0,this.tz=0,this.tqx=0,this.tqy=0,this.tqz=0,this.tqw=1,this.r=new Float64Array(9),this.r[0]=1,this.r[4]=1,this.r[8]=1,this.minX=0,this.minY=0,this.minZ=0,this.maxX=0,this.maxY=0,this.maxZ=0}setPose(t,e,n,s,r,a,o){this.px=t,this.py=e,this.pz=n,this.qx=s,this.qy=r,this.qz=a,this.qw=o}},Wh=class{constructor(){this.a=-1,this.b=-1,this.posA=new Float64Array(3),this.rotA=new Float64Array(9),this.posB=new Float64Array(3),this.rotB=new Float64Array(9),this.linLo=new Float64Array(3),this.linHi=new Float64Array(3),this.angLo=new Float64Array(3),this.angHi=new Float64Array(3),this.linK=new Float64Array(3),this.angK=new Float64Array(3)}},Xh=class{constructor(){this.bodies=[],this.joints=[],this.statics=[],this.staticMatrix=null,this.staticSkip=0,this.sc=new Float64Array(4),this.gravityX=0,this.gravityY=-98,this.gravityZ=0,this.groundEnabled=!0,this.groundNx=0,this.groundNy=1,this.groundNz=0,this.groundD=0,this.iterations=10,this.fixedStep=1/60,this.maxSubSteps=3,this.windX=0,this.windY=0,this.windZ=0,this.windTurbulence=0,this.linDampScale=1,this.angDampScale=1,this.springScale=1,this.limitScale=1,this.clock=0,this.accumulator=0,this.pairs=new Int32Array(0),this.pairCount=0,this.rowCount=0,this._allocRows(512),this.t=new Float64Array(64),this.m3=new Float64Array(27),this.lastContactCount=0,this.groundIndex=-1,this.groundBody=new lc,this.groundBody.kinematic=!0,this.groundBody.friction=.5,this.groundBody.restitution=0,this.groundBody.groupBit=0,this.groundBody.mask=0}_allocRows(t){this.rowCap=t,this.rowA=new Int32Array(t),this.rowB=new Int32Array(t),this.rowJ=new Float64Array(t*12),this.rowM=new Float64Array(t*12),this.rowEff=new Float64Array(t),this.rowBias=new Float64Array(t),this.rowLo=new Float64Array(t),this.rowHi=new Float64Array(t),this.rowLambda=new Float64Array(t),this.rowFric=new Int32Array(t),this.rowMu=new Float64Array(t)}clear(){this.bodies.length=0,this.joints.length=0,this.pairCount=0,this.accumulator=0,this.groundIndex=-1}growRows(){let t=this.rowCap*2,e=(s,r)=>{let a=new Float64Array(r);return a.set(s),a},n=(s,r)=>{let a=new Int32Array(r);return a.set(s),a};this.rowA=n(this.rowA,t),this.rowB=n(this.rowB,t),this.rowJ=e(this.rowJ,t*12),this.rowM=e(this.rowM,t*12),this.rowEff=e(this.rowEff,t),this.rowBias=e(this.rowBias,t),this.rowLo=e(this.rowLo,t),this.rowHi=e(this.rowHi,t),this.rowLambda=e(this.rowLambda,t),this.rowFric=n(this.rowFric,t),this.rowMu=e(this.rowMu,t),this.rowCap=t}finalizeSetup(){let t=this.bodies.length,e=new Int32Array(Math.max(16,t*8)),n=0;for(let s=0;s<t;s++){let r=this.bodies[s];for(let a=s+1;a<t;a++){let o=this.bodies[a];if(!(r.kinematic&&o.kinematic)&&!((r.groupBit&o.mask)===0||(o.groupBit&r.mask)===0)){if(n+2>e.length){let l=new Int32Array(e.length*2);l.set(e),e=l}e[n++]=s,e[n++]=a}}}this.pairs=e,this.pairCount=n/2,this.bodies.push(this.groundBody),this.groundIndex=this.bodies.length-1;for(let s of this.bodies)this.updateRotation(s),this.updateAabb(s)}resetVelocities(){for(let t of this.bodies)t.vx=0,t.vy=0,t.vz=0,t.wx=0,t.wy=0,t.wz=0,t.sx=t.px,t.sy=t.py,t.sz=t.pz,t.sqx=t.qx,t.sqy=t.qy,t.sqz=t.qz,t.sqw=t.qw,t.tx=t.px,t.ty=t.py,t.tz=t.pz,t.tqx=t.qx,t.tqy=t.qy,t.tqz=t.qz,t.tqw=t.qw,this.updateRotation(t),this.updateAabb(t);this.accumulator=0}setKinematicTarget(t,e,n,s,r,a,o,l){t.tx=e,t.ty=n,t.tz=s,t.tqx=r,t.tqy=a,t.tqz=o,t.tqw=l}step(t){if(t<=0)return 0;this.accumulator+=t;let e=Math.floor(this.accumulator/this.fixedStep);if(e<=0)return 0;this.accumulator-=e*this.fixedStep,e>this.maxSubSteps&&(e=this.maxSubSteps,this.accumulator=0);for(let n of this.bodies)n.kinematic&&(n.sx=n.px,n.sy=n.py,n.sz=n.pz,n.sqx=n.qx,n.sqy=n.qy,n.sqz=n.qz,n.sqw=n.qw);for(let n=0;n<e;n++)this._subStep(this.fixedStep,(n+1)/e);return e}_subStep(t,e){let n=1/t;this.clock+=t;let s=this.windX!==0||this.windY!==0||this.windZ!==0;for(let v of this.bodies){if(v.kinematic){let M=v.sx+(v.tx-v.sx)*e,E=v.sy+(v.ty-v.sy)*e,S=v.sz+(v.tz-v.sz)*e,m=v.tqx,b=v.tqy,R=v.tqz,C=v.tqw;v.sqx*m+v.sqy*b+v.sqz*R+v.sqw*C<0&&(m=-m,b=-b,R=-R,C=-C);let P=v.sqx+(m-v.sqx)*e,L=v.sqy+(b-v.sqy)*e,F=v.sqz+(R-v.sqz)*e,D=v.sqw+(C-v.sqw)*e,U=Math.sqrt(P*P+L*L+F*F+D*D);U>1e-12?(P/=U,L/=U,F/=U,D/=U):(P=0,L=0,F=0,D=1),v.vx=(M-v.px)*n,v.vy=(E-v.py)*n,v.vz=(S-v.pz)*n;let V=-D*v.qx+P*v.qw-L*v.qz+F*v.qy,B=-D*v.qy+P*v.qz+L*v.qw-F*v.qx,W=-D*v.qz-P*v.qy+L*v.qx+F*v.qw;D*v.qw+P*v.qx+L*v.qy+F*v.qz<0&&(V=-V,B=-B,W=-W),v.wx=2*V*n,v.wy=2*B*n,v.wz=2*W*n,v.vx*v.vx+v.vy*v.vy+v.vz*v.vz>L0*L0&&(v.vx=0,v.vy=0,v.vz=0,v.wx=0,v.wy=0,v.wz=0),v.px=M,v.py=E,v.pz=S,v.qx=P,v.qy=L,v.qz=F,v.qw=D}else{let M=this.gravityX,E=this.gravityY,S=this.gravityZ;if(s){let R=1;if(this.windTurbulence>0){let C=v.px*.31+v.py*.17+v.pz*.23;R=1+this.windTurbulence*(.6*Math.sin(this.clock*2.1+C)+.4*Math.sin(this.clock*5.3+C*2.7))}M+=this.windX*R,E+=this.windY*R,S+=this.windZ*R}v.vx+=M*t,v.vy+=E*t,v.vz+=S*t;let m=Math.pow(je(1-v.linDamp,0,1),t*this.linDampScale),b=Math.pow(je(1-v.angDamp,0,1),t*this.angDampScale);v.vx*=m,v.vy*=m,v.vz*=m,v.wx*=b,v.wy*=b,v.wz*=b}this.updateRotation(v),this.updateAabb(v)}this.rowCount=0;for(let v of this.joints)this._buildJoint(v,t,n);let r=this.rowCount;this._collide(n),this.lastContactCount=Math.floor((this.rowCount-r)/3);let a=this.rowCount,o=this.bodies,l=this.rowA,c=this.rowB,h=this.rowJ,f=this.rowM,u=this.rowEff,g=this.rowBias,d=this.rowLo,_=this.rowHi,p=this.rowLambda,x=this.rowFric,y=this.rowMu;for(let v=0;v<this.iterations;v++)for(let M=0;M<a;M++){let E=o[l[M]],S=o[c[M]],m=M*12,b=h[m]*E.vx+h[m+1]*E.vy+h[m+2]*E.vz+h[m+3]*E.wx+h[m+4]*E.wy+h[m+5]*E.wz+h[m+6]*S.vx+h[m+7]*S.vy+h[m+8]*S.vz+h[m+9]*S.wx+h[m+10]*S.wy+h[m+11]*S.wz,R=d[M],C=_[M],P=x[M];if(P>=0){let U=y[M]*p[P];R=-U,C=U}let L=p[M],F=L+u[M]*(g[M]-b);F<R?F=R:F>C&&(F=C);let D=F-L;D!==0&&(p[M]=F,E.vx+=D*f[m],E.vy+=D*f[m+1],E.vz+=D*f[m+2],E.wx+=D*f[m+3],E.wy+=D*f[m+4],E.wz+=D*f[m+5],S.vx+=D*f[m+6],S.vy+=D*f[m+7],S.vz+=D*f[m+8],S.wx+=D*f[m+9],S.wy+=D*f[m+10],S.wz+=D*f[m+11])}for(let v of o){if(v.kinematic)continue;let M=v.vx*v.vx+v.vy*v.vy+v.vz*v.vz;if(M!==M||M>Vh*Vh)if(M!==M)v.vx=0,v.vy=0,v.vz=0;else{let W=Vh/Math.sqrt(M);v.vx*=W,v.vy*=W,v.vz*=W}let E=v.wx*v.wx+v.wy*v.wy+v.wz*v.wz;if(E!==E||E>Gh*Gh)if(E!==E)v.wx=0,v.wy=0,v.wz=0;else{let W=Gh/Math.sqrt(E);v.wx*=W,v.wy*=W,v.wz*=W}v.px+=v.vx*t,v.py+=v.vy*t,v.pz+=v.vz*t;let S=v.wx*t*.5,m=v.wy*t*.5,b=v.wz*t*.5,R=v.qx,C=v.qy,P=v.qz,L=v.qw,F=R+(S*L+m*P-b*C),D=C+(m*L+b*R-S*P),U=P+(b*L+S*C-m*R),V=L-(S*R+m*C+b*P),B=Math.sqrt(F*F+D*D+U*U+V*V);B>1e-12&&B===B?(F/=B,D/=B,U/=B,V/=B):(F=0,D=0,U=0,V=1),v.qx=F,v.qy=D,v.qz=U,v.qw=V}}updateRotation(t){let e=t.qx,n=t.qy,s=t.qz,r=t.qw,a=e+e,o=n+n,l=s+s,c=e*a,h=e*o,f=e*l,u=n*o,g=n*l,d=s*l,_=r*a,p=r*o,x=r*l,y=t.r;y[0]=1-(u+d),y[1]=h+x,y[2]=f-p,y[3]=h-x,y[4]=1-(c+d),y[5]=g+_,y[6]=f+p,y[7]=g-_,y[8]=1-(c+u)}updateAabb(t){let e=t.r,n,s,r;t.shape===1?(n=Math.abs(e[0])*t.hx+Math.abs(e[3])*t.hy+Math.abs(e[6])*t.hz,s=Math.abs(e[1])*t.hx+Math.abs(e[4])*t.hy+Math.abs(e[7])*t.hz,r=Math.abs(e[2])*t.hx+Math.abs(e[5])*t.hy+Math.abs(e[8])*t.hz):t.shape===2?(n=Math.abs(e[3])*t.halfHeight+t.radius,s=Math.abs(e[4])*t.halfHeight+t.radius,r=Math.abs(e[5])*t.halfHeight+t.radius):(n=t.radius,s=t.radius,r=t.radius),t.minX=t.px-n,t.minY=t.py-s,t.minZ=t.pz-r,t.maxX=t.px+n,t.maxY=t.py+s,t.maxZ=t.pz+r}_addRow(t,e,n,s,r,a,o,l,c,h,f,u,g,d,_,p,x){this.rowCount>=this.rowCap&&this.growRows();let y=this.bodies[t],v=this.bodies[e],M=this.rowCount,E=M*12,S=this.rowJ,m=this.rowM;S[E]=n,S[E+1]=s,S[E+2]=r,S[E+3]=a,S[E+4]=o,S[E+5]=l,S[E+6]=c,S[E+7]=h,S[E+8]=f,S[E+9]=u,S[E+10]=g,S[E+11]=d,m[E]=n*y.invMass,m[E+1]=s*y.invMass,m[E+2]=r*y.invMass,this._invInertiaMul(y,a,o,l,m,E+3),m[E+6]=c*v.invMass,m[E+7]=h*v.invMass,m[E+8]=f*v.invMass,this._invInertiaMul(v,u,g,d,m,E+9);let b=0;for(let R=0;R<12;R++)b+=S[E+R]*m[E+R];return b<1e-12?-1:(this.rowA[M]=t,this.rowB[M]=e,this.rowEff[M]=1/b,this.rowBias[M]=_,this.rowLo[M]=p,this.rowHi[M]=x,this.rowLambda[M]=0,this.rowFric[M]=-1,this.rowMu[M]=0,this.rowCount=M+1,M)}_invInertiaMul(t,e,n,s,r,a){if(t.invMass===0){r[a]=0,r[a+1]=0,r[a+2]=0;return}let o=t.r,l=(o[0]*e+o[1]*n+o[2]*s)*t.invIx,c=(o[3]*e+o[4]*n+o[5]*s)*t.invIy,h=(o[6]*e+o[7]*n+o[8]*s)*t.invIz;r[a]=o[0]*l+o[3]*c+o[6]*h,r[a+1]=o[1]*l+o[4]*c+o[7]*h,r[a+2]=o[2]*l+o[5]*c+o[8]*h}_mul3(t,e,n,s,r,a){for(let o=0;o<3;o++){let l=n[s+o*3],c=n[s+o*3+1],h=n[s+o*3+2];r[a+o*3]=t[e]*l+t[e+3]*c+t[e+6]*h,r[a+o*3+1]=t[e+1]*l+t[e+4]*c+t[e+7]*h,r[a+o*3+2]=t[e+2]*l+t[e+5]*c+t[e+8]*h}}_buildJoint(t,e,n){let s=this.bodies[t.a],r=this.bodies[t.b];if(s.invMass===0&&r.invMass===0)return;let a=this.m3,o=this.t;this._mul3(s.r,0,t.rotA,0,a,0),this._mul3(r.r,0,t.rotB,0,a,9);let l=s.r,c=r.r,h=l[0]*t.posA[0]+l[3]*t.posA[1]+l[6]*t.posA[2],f=l[1]*t.posA[0]+l[4]*t.posA[1]+l[7]*t.posA[2],u=l[2]*t.posA[0]+l[5]*t.posA[1]+l[8]*t.posA[2],g=c[0]*t.posB[0]+c[3]*t.posB[1]+c[6]*t.posB[2],d=c[1]*t.posB[0]+c[4]*t.posB[1]+c[7]*t.posB[2],_=c[2]*t.posB[0]+c[5]*t.posB[1]+c[8]*t.posB[2],p=r.px+g-(s.px+h),x=r.py+d-(s.py+f),y=r.pz+_-(s.pz+u),v=Bm*n;for(let Q=0;Q<3;Q++){let ut=t.linLo[Q],Ot=t.linHi[Q],gt=t.linK[Q]*this.springScale,Bt=ut>Ot;if(Bt&&gt===0)continue;let yt=a[Q*3],xt=a[Q*3+1],Gt=a[Q*3+2],zt=yt*p+xt*x+Gt*y,Me=f*Gt-u*xt,Qt=u*yt-h*Gt,Ce=h*xt-f*yt,Se=d*Gt-_*xt,Oe=_*yt-g*Gt,Be=g*xt-d*yt,ze=!1;if(Bt||(ut===Ot?(this._addRow(t.a,t.b,-yt,-xt,-Gt,-Me,-Qt,-Ce,yt,xt,Gt,Se,Oe,Be,-v*(zt-ut),-1e30,1e30),ze=!0):zt<ut?(this._addRow(t.a,t.b,-yt,-xt,-Gt,-Me,-Qt,-Ce,yt,xt,Gt,Se,Oe,Be,-v*(zt-ut),0,1e30),ze=!0):zt>Ot&&(this._addRow(t.a,t.b,-yt,-xt,-Gt,-Me,-Qt,-Ce,yt,xt,Gt,Se,Oe,Be,-v*(zt-Ot),-1e30,0),ze=!0)),!ze&&gt!==0){let H=zt*gt,qe=Math.abs(H)*e;if(qe>0){let be=-H*n/this.iterations;this._addRow(t.a,t.b,-yt,-xt,-Gt,-Me,-Qt,-Ce,yt,xt,Gt,Se,Oe,Be,be,-qe,qe)}}}let M=a[0]*a[9]+a[1]*a[10]+a[2]*a[11],E=a[3]*a[9]+a[4]*a[10]+a[5]*a[11],S=a[6]*a[9]+a[7]*a[10]+a[8]*a[11],m=a[0]*a[12]+a[1]*a[13]+a[2]*a[14],b=a[3]*a[12]+a[4]*a[13]+a[5]*a[14],R=a[6]*a[12]+a[7]*a[13]+a[8]*a[14],C=a[6]*a[15]+a[7]*a[16]+a[8]*a[17],P=o;S<1?S>-1?(P[0]=Math.atan2(-R,C),P[1]=Math.asin(S),P[2]=Math.atan2(-E,M)):(P[0]=-Math.atan2(m,b),P[1]=-I0,P[2]=0):(P[0]=Math.atan2(m,b),P[1]=I0,P[2]=0);let L=a[9],F=a[10],D=a[11],U=a[6],V=a[7],B=a[8],W=V*D-B*F,k=B*L-U*D,$=U*F-V*L,nt=Math.sqrt(W*W+k*k+$*$);if(nt<1e-6)return;W/=nt,k/=nt,$/=nt;let at=k*B-$*V,Tt=$*U-W*B,K=W*V-k*U;nt=Math.sqrt(at*at+Tt*Tt+K*K),nt>1e-6&&(at/=nt,Tt/=nt,K/=nt);let O=F*$-D*k,J=D*W-L*$,j=L*k-F*W;nt=Math.sqrt(O*O+J*J+j*j),nt>1e-6&&(O/=nt,J/=nt,j/=nt);for(let Q=0;Q<3;Q++){let ut=t.angLo[Q]*this.limitScale,Ot=t.angHi[Q]*this.limitScale,gt=t.angK[Q]*this.springScale,Bt=ut>Ot;if(Bt&&gt===0)continue;let yt,xt,Gt;Q===0?(yt=at,xt=Tt,Gt=K):Q===1?(yt=W,xt=k,Gt=$):(yt=O,xt=J,Gt=j);let zt=P[Q],Me=!1;if(!Bt)if(ut===Ot)this._addRow(t.a,t.b,0,0,0,yt,xt,Gt,0,0,0,-yt,-xt,-Gt,-v*Na(zt-ut),-1e30,1e30),Me=!0;else{if(zt<ut){let Qt=Math.abs(Na(ut-zt)),Ce=Math.abs(Na(Ot-zt));Qt>=Ce&&(zt+=Ua)}else if(zt>Ot){let Qt=Math.abs(Na(zt-Ot));Math.abs(Na(zt-ut))<Qt&&(zt-=Ua)}zt<ut?(this._addRow(t.a,t.b,0,0,0,yt,xt,Gt,0,0,0,-yt,-xt,-Gt,-v*(zt-ut),0,1e30),Me=!0):zt>Ot&&(this._addRow(t.a,t.b,0,0,0,yt,xt,Gt,0,0,0,-yt,-xt,-Gt,-v*(zt-Ot),-1e30,0),Me=!0)}if(!Me&&gt!==0){let Qt=-zt*gt,Ce=Math.abs(Qt)*e;if(Ce>0){let Se=Qt*n/this.iterations;this._addRow(t.a,t.b,0,0,0,yt,xt,Gt,0,0,0,-yt,-xt,-Gt,Se,-Ce,Ce)}}}}_collide(t){let e=this.bodies,n=this.pairs;for(let s=0;s<this.pairCount;s++){let r=n[s*2],a=n[s*2+1],o=e[r],l=e[a];if(o.maxX<l.minX||l.maxX<o.minX||o.maxY<l.minY||l.maxY<o.minY||o.maxZ<l.minZ||l.maxZ<o.minZ)continue;let c=o.shape===1,h=l.shape===1;if(!c&&!h)this._roundRound(o,l)&&this._addContact(r,a,t);else if(c&&h)this._boxBox(o,l)&&this._addContact(r,a,t);else if(c)this._roundBox(l,o)&&this._addContact(r,a,t);else if(this._roundBox(o,l)){let f=this.t;f[Di]=-f[Di],f[Ni]=-f[Ni],f[Ui]=-f[Ui],this._addContact(r,a,t)}}if(this.groundEnabled&&this.groundIndex>=0)for(let s=0;s<e.length;s++){let r=e[s];r.kinematic||this._groundContacts(s,r,t)}if(this.statics.length&&this.groundIndex>=0)for(let s=0;s<e.length;s++){let r=e[s];r.kinematic||this._staticContacts(s,r,t)}}_staticContacts(t,e,n){let s=this.staticMatrix,r=s?Math.sqrt(s[0]*s[0]+s[1]*s[1]+s[2]*s[2]):1;if(r<1e-6)return;let a=e.r,o=this.t,l=this.sc,c=e.shape===1?9:e.shape===2&&e.halfHeight>0?3:1;for(let h=0;h<c;h++){let f=e.px,u=e.py,g=e.pz,d=e.radius;if(e.shape===1)if(h<8){let y=(h&1)===0?-e.hx:e.hx,v=(h&2)===0?-e.hy:e.hy,M=(h&4)===0?-e.hz:e.hz;f+=a[0]*y+a[3]*v+a[6]*M,u+=a[1]*y+a[4]*v+a[7]*M,g+=a[2]*y+a[5]*v+a[8]*M,d=0}else d=Math.min(e.hx,e.hy,e.hz);else if(c===3&&h<2){let y=h===0?-e.halfHeight:e.halfHeight;f+=a[3]*y,u+=a[4]*y,g+=a[5]*y}let _=f,p=u,x=g;s&&(_=s[0]*f+s[4]*u+s[8]*g+s[12],p=s[1]*f+s[5]*u+s[9]*g+s[13],x=s[2]*f+s[6]*u+s[10]*g+s[14]);for(let y of this.statics){if(y.ownerId===this.staticSkip||!y.contact(_,p,x,d*r,l))continue;let v=l[0],M=l[1],E=l[2];if(s){let S=(s[0]*v+s[1]*M+s[2]*E)/r,m=(s[4]*v+s[5]*M+s[6]*E)/r,b=(s[8]*v+s[9]*M+s[10]*E)/r;v=S,M=m,E=b}o[Di]=v,o[Ni]=M,o[Ui]=E,o[Cs]=f-v*d,o[Rs]=u-M*d,o[Is]=g-E*d,o[Ps]=l[3]/r,this._addContact(this.groundIndex,t,n)}}}_addContact(t,e,n){let s=this.bodies[t],r=this.bodies[e],a=this.t,o=a[Di],l=a[Ni],c=a[Ui],h=a[Cs],f=a[Rs],u=a[Is],g=a[Ps],d=h-s.px,_=f-s.py,p=u-s.pz,x=h-r.px,y=f-r.py,v=u-r.pz,M=r.vx+r.wy*v-r.wz*y-(s.vx+s.wy*p-s.wz*_),E=r.vy+r.wz*x-r.wx*v-(s.vy+s.wz*d-s.wx*p),S=r.vz+r.wx*y-r.wy*x-(s.vz+s.wx*_-s.wy*d),m=M*o+E*l+S*c,b=zm*Math.max(0,g-km)*n;b>P0&&(b=P0);let R=s.restitution*r.restitution;R>0&&m<-1&&(b=Math.max(b,-R*m));let C=_*c-p*l,P=p*o-d*c,L=d*l-_*o,F=y*c-v*l,D=v*o-x*c,U=x*l-y*o,V=this._addRow(t,e,-o,-l,-c,-C,-P,-L,o,l,c,F,D,U,b,0,1e30);if(V<0)return;let B=s.friction*r.friction;if(B<=0)return;let W,k,$;Math.abs(o)>.70710678?(W=l,k=-o,$=0):(W=0,k=c,$=-l);let nt=Math.sqrt(W*W+k*k+$*$);W/=nt,k/=nt,$/=nt;let at=l*$-c*k,Tt=c*W-o*$,K=o*k-l*W;C=_*$-p*k,P=p*W-d*$,L=d*k-_*W,F=y*$-v*k,D=v*W-x*$,U=x*k-y*W;let O=this._addRow(t,e,-W,-k,-$,-C,-P,-L,W,k,$,F,D,U,0,0,0);O>=0&&(this.rowFric[O]=V,this.rowMu[O]=B),C=_*K-p*Tt,P=p*at-d*K,L=d*Tt-_*at,F=y*K-v*Tt,D=v*at-x*K,U=x*Tt-y*at,O=this._addRow(t,e,-at,-Tt,-K,-C,-P,-L,at,Tt,K,F,D,U,0,0,0),O>=0&&(this.rowFric[O]=V,this.rowMu[O]=B)}_roundRound(t,e){let n=t.shape===2?t.halfHeight:0,s=e.shape===2?e.halfHeight:0,r=t.px-t.r[3]*n,a=t.py-t.r[4]*n,o=t.pz-t.r[5]*n,l=t.r[3]*n*2,c=t.r[4]*n*2,h=t.r[5]*n*2,f=e.px-e.r[3]*s,u=e.py-e.r[4]*s,g=e.pz-e.r[5]*s,d=e.r[3]*s*2,_=e.r[4]*s*2,p=e.r[5]*s*2,x=r-f,y=a-u,v=o-g,M=l*l+c*c+h*h,E=d*d+_*_+p*p,S=d*x+_*y+p*v,m,b;if(M<=1e-9&&E<=1e-9)m=0,b=0;else if(M<=1e-9)m=0,b=je(S/E,0,1);else{let K=l*x+c*y+h*v;if(E<=1e-9)b=0,m=je(-K/M,0,1);else{let O=l*d+c*_+h*p,J=M*E-O*O;m=J>1e-9?je((O*S-K*E)/J,0,1):.5,b=(O*m+S)/E,b<0?(b=0,m=je(-K/M,0,1)):b>1&&(b=1,m=je((O-K)/M,0,1))}}let R=r+l*m,C=a+c*m,P=o+h*m,L=f+d*b,F=u+_*b,D=g+p*b,U=L-R,V=F-C,B=D-P,W=U*U+V*V+B*B,k=t.radius+e.radius;if(W>=k*k)return!1;let $=Math.sqrt(W);$>1e-6?(U/=$,V/=$,B/=$):(U=0,V=1,B=0);let nt=k-$,at=this.t;at[Di]=U,at[Ni]=V,at[Ui]=B;let Tt=t.radius-nt*.5;return at[Cs]=R+U*Tt,at[Rs]=C+V*Tt,at[Is]=P+B*Tt,at[Ps]=nt,!0}_roundBox(t,e){let n=e.r,s=t.shape===2?t.halfHeight:0,r=t.px-e.px,a=t.py-e.py,o=t.pz-e.pz,l=n[0]*r+n[1]*a+n[2]*o,c=n[3]*r+n[4]*a+n[5]*o,h=n[6]*r+n[7]*a+n[8]*o,f=t.r[3]*s,u=t.r[4]*s,g=t.r[5]*s,d=n[0]*f+n[1]*u+n[2]*g,_=n[3]*f+n[4]*u+n[5]*g,p=n[6]*f+n[7]*u+n[8]*g,x=l-d,y=c-_,v=h-p,M=d*2,E=_*2,S=p*2,m=M*M+E*E+S*S,b=.5,R=l,C=c,P=h,L=0,F=0,D=0;for(let nt=0;nt<5&&(R=x+M*b,C=y+E*b,P=v+S*b,L=je(R,-e.hx,e.hx),F=je(C,-e.hy,e.hy),D=je(P,-e.hz,e.hz),!(m<1e-9));nt++){let at=je(((L-x)*M+(F-y)*E+(D-v)*S)/m,0,1);if(Math.abs(at-b)<1e-4){b=at;break}b=at}R=x+M*b,C=y+E*b,P=v+S*b,L=je(R,-e.hx,e.hx),F=je(C,-e.hy,e.hy),D=je(P,-e.hz,e.hz);let U=R-L,V=C-F,B=P-D,W=U*U+V*V+B*B,k;if(W>1e-10){let nt=Math.sqrt(W);if(nt>=t.radius)return!1;U/=nt,V/=nt,B/=nt,k=t.radius-nt}else{let nt=e.hx-Math.abs(R),at=e.hy-Math.abs(C),Tt=e.hz-Math.abs(P);nt<=at&&nt<=Tt?(U=R>=0?1:-1,V=0,B=0,k=nt+t.radius):at<=Tt?(U=0,V=C>=0?1:-1,B=0,k=at+t.radius):(U=0,V=0,B=P>=0?1:-1,k=Tt+t.radius),L=R,F=C,D=P}let $=this.t;return $[Di]=n[0]*U+n[3]*V+n[6]*B,$[Ni]=n[1]*U+n[4]*V+n[7]*B,$[Ui]=n[2]*U+n[5]*V+n[8]*B,$[Cs]=e.px+n[0]*L+n[3]*F+n[6]*D,$[Rs]=e.py+n[1]*L+n[4]*F+n[7]*D,$[Is]=e.pz+n[2]*L+n[5]*F+n[8]*D,$[Ps]=k,!0}_boxBox(t,e){let n=t.r,s=e.r,r=this.t,a=t.hx,o=t.hy,l=t.hz,c=e.hx,h=e.hy,f=e.hz,u=e.px-t.px,g=e.py-t.py,d=e.pz-t.pz,_=1e30,p=0,x=0,y=0;for(let R=0;R<15;R++){let C,P,L;if(R<3)C=n[R*3],P=n[R*3+1],L=n[R*3+2];else if(R<6){let W=(R-3)*3;C=s[W],P=s[W+1],L=s[W+2]}else{let W=Math.floor((R-6)/3)*3,k=(R-6)%3*3;C=n[W+1]*s[k+2]-n[W+2]*s[k+1],P=n[W+2]*s[k]-n[W]*s[k+2],L=n[W]*s[k+1]-n[W+1]*s[k];let $=Math.sqrt(C*C+P*P+L*L);if($<1e-4)continue;C/=$,P/=$,L/=$}let F=Math.abs(n[0]*C+n[1]*P+n[2]*L)*a+Math.abs(n[3]*C+n[4]*P+n[5]*L)*o+Math.abs(n[6]*C+n[7]*P+n[8]*L)*l,D=Math.abs(s[0]*C+s[1]*P+s[2]*L)*c+Math.abs(s[3]*C+s[4]*P+s[5]*L)*h+Math.abs(s[6]*C+s[7]*P+s[8]*L)*f,U=u*C+g*P+d*L,V=F+D-Math.abs(U);if(V<=0)return!1;let B=R>=6?V*1.05+1e-4:V;B<_&&(_=B,U<0?(p=-C,x=-P,y=-L):(p=C,x=P,y=L),r[Ps]=V)}let v=t.px,M=t.py,E=t.pz,S=e.px,m=e.py,b=e.pz;for(let R=0;R<3;R++){let C=R*3,P=R===0?a:R===1?o:l,L=n[C]*p+n[C+1]*x+n[C+2]*y>=0?P:-P;v+=n[C]*L,M+=n[C+1]*L,E+=n[C+2]*L;let F=R===0?c:R===1?h:f,D=s[C]*p+s[C+1]*x+s[C+2]*y>=0?-F:F;S+=s[C]*D,m+=s[C+1]*D,b+=s[C+2]*D}return r[Di]=p,r[Ni]=x,r[Ui]=y,r[Cs]=(v+S)*.5,r[Rs]=(M+m)*.5,r[Is]=(E+b)*.5,!0}_groundContacts(t,e,n){let s=this.groundNx,r=this.groundNy,a=this.groundNz,o=this.groundD,l=(e.maxX-e.minX)*.5,c=(e.maxY-e.minY)*.5,h=(e.maxZ-e.minZ)*.5;if(s*(e.minX+l)+r*(e.minY+c)+a*(e.minZ+h)-o>Math.abs(s)*l+Math.abs(r)*c+Math.abs(a)*h)return;let u=this.groundIndex,g=this.t;if(e.shape===1){let d=e.r;for(let _=0;_<8;_++){let p=(_&1)===0?-e.hx:e.hx,x=(_&2)===0?-e.hy:e.hy,y=(_&4)===0?-e.hz:e.hz,v=e.px+d[0]*p+d[3]*x+d[6]*y,M=e.py+d[1]*p+d[4]*x+d[7]*y,E=e.pz+d[2]*p+d[5]*x+d[8]*y,S=s*v+r*M+a*E-o;S<0&&(g[Di]=s,g[Ni]=r,g[Ui]=a,g[Cs]=v,g[Rs]=M,g[Is]=E,g[Ps]=-S,this._addContact(u,t,n))}}else{let d=e.shape===2?e.halfHeight:0,_=d>0?2:1;for(let p=0;p<_;p++){let x=_===1?0:p===0?-d:d,y=e.px+e.r[3]*x,v=e.py+e.r[4]*x,M=e.pz+e.r[5]*x,E=s*y+r*v+a*M-o-e.radius;E<0&&(g[Di]=s,g[Ni]=r,g[Ui]=a,g[Cs]=y-s*e.radius,g[Rs]=v-r*e.radius,g[Is]=M-a*e.radius,g[Ps]=-E,this._addContact(u,t,n))}}}};function F0(i,t,e,n,s){let r=Math.cos(i*.5),a=Math.sin(i*.5),o=Math.cos(t*.5),l=Math.sin(t*.5),c=Math.cos(e*.5),h=Math.sin(e*.5);n[s]=o*a*c+l*r*h,n[s+1]=l*r*c-o*a*h,n[s+2]=o*r*h-l*a*c,n[s+3]=o*r*c+l*a*h}function Hm(i,t,e,n,s){let r=i+i,a=t+t,o=e+e,l=i*r,c=i*a,h=i*o,f=t*a,u=t*o,g=e*o,d=n*r,_=n*a,p=n*o;s[0]=1-(f+g),s[1]=c+p,s[2]=h-_,s[3]=c-p,s[4]=1-(l+g),s[5]=u+d,s[6]=h+_,s[7]=u-d,s[8]=1-(l+f)}var cc=class{constructor(t){this.model=t;let e=t.data,n=t.format,s=t.bones;this.boneCount=s.length;let r=this.world=new Xh,a=e.rigidBodies||[],o=a.length;this.count=o,this.bodies=new Array(o),this.boneOf=new Int32Array(o),this.mode=new Int32Array(o),this.offset=new Float64Array(o*7),this.invOffset=new Float64Array(o*7),this.enabled=!0,this.needsReset=!0,this.drivenBones=new Uint8Array(this.boneCount),this._tq=new Float64Array(16);let l=new Float64Array(4),c=n==="pmd"?Math.max(0,e.bones.findIndex(d=>String(d.name||"").trim()==="\u30BB\u30F3\u30BF\u30FC")):-1;for(let d=0;d<o;d++){let _=a[d],p=new lc,x=_.shapeType|0;p.shape=x===1?1:x===2?2:0;let y=Math.max(_.width||0,.001),v=Math.max(_.height||0,0),M=Math.max(_.depth||0,.001);p.shape===0?p.radius=y:p.shape===2?(p.radius=y,p.halfHeight=v*.5):(p.hx=y,p.hy=Math.max(v,.001),p.hz=M);let E=je(_.type|0,0,2);if(p.kinematic=E===0,!p.kinematic){let k=_.weight>1e-6?_.weight:.001;p.invMass=1/k;let $,nt,at;if(p.shape===0)$=nt=at=.4*k*p.radius*p.radius;else{let Tt=p.shape===2?2*p.radius:2*p.hx,K=p.shape===2?2*(p.radius+p.halfHeight):2*p.hy,O=p.shape===2?2*p.radius:2*p.hz;$=k/12*(K*K+O*O),nt=k/12*(Tt*Tt+O*O),at=k/12*(Tt*Tt+K*K)}p.invIx=$>1e-12?1/$:0,p.invIy=nt>1e-12?1/nt:0,p.invIz=at>1e-12?1/at:0}p.linDamp=+_.positionDamping||0,p.angDamp=+_.rotationDamping||0,p.restitution=+_.restitution||0,p.friction=_.friction===void 0?.5:+_.friction,p.groupBit=1<<((_.groupIndex|0)&15),p.mask=(_.groupTarget|0)&65535,F0(+_.rotation[0]||0,+_.rotation[1]||0,+_.rotation[2]||0,l,0);let S=+_.position[0]||0,m=+_.position[1]||0,b=+_.position[2]||0,R=_.boneIndex===void 0?-1:_.boneIndex|0;if(n==="pmd"){if((R<0||R>=s.length)&&(R=c),R>=0&&R<s.length){let k=e.bones[R].position;S+=k[0],m+=k[1],b+=k[2]}}else(R<0||R>=s.length)&&(R=-1);p.setPose(S,m,b,l[0],l[1],l[2],l[3]),this.bodies[d]=p,r.bodies.push(p),this.boneOf[d]=R,this.mode[d]=E;let C=d*7;if(R>=0){let k=e.bones[R].position;this.offset[C]=S-k[0],this.offset[C+1]=m-k[1],this.offset[C+2]=b-k[2]}else this.offset[C]=S,this.offset[C+1]=m,this.offset[C+2]=b;this.offset[C+3]=l[0],this.offset[C+4]=l[1],this.offset[C+5]=l[2],this.offset[C+6]=l[3],this.invOffset[C+3]=-l[0],this.invOffset[C+4]=-l[1],this.invOffset[C+5]=-l[2],this.invOffset[C+6]=l[3];let P=-this.offset[C],L=-this.offset[C+1],F=-this.offset[C+2],D=this.invOffset,U=C,V=2*(D[U+4]*F-D[U+5]*L),B=2*(D[U+5]*P-D[U+3]*F),W=2*(D[U+3]*L-D[U+4]*P);this.invOffset[C]=P+D[U+6]*V+(D[U+4]*W-D[U+5]*B),this.invOffset[C+1]=L+D[U+6]*B+(D[U+5]*V-D[U+3]*W),this.invOffset[C+2]=F+D[U+6]*W+(D[U+3]*B-D[U+4]*V)}let h=new Float64Array(4),f=new Float64Array(9);for(let d of e.constraints||[]){let _=d.rigidBodyIndex1|0,p=d.rigidBodyIndex2|0;if(!(_>=0&&_<o)||!(p>=0&&p<o))continue;let x=this.bodies[_],y=this.bodies[p],v=new Wh;v.a=_,v.b=p,F0(+d.rotation[0]||0,+d.rotation[1]||0,+d.rotation[2]||0,h,0),Hm(h[0],h[1],h[2],h[3],f),r.updateRotation(x),r.updateRotation(y),this._relativeFrame(x,d.position,f,v.posA,v.rotA),this._relativeFrame(y,d.position,f,v.posB,v.rotB);for(let M=0;M<3;M++)v.linLo[M]=+d.translationLimitation1[M]||0,v.linHi[M]=+d.translationLimitation2[M]||0,v.angLo[M]=+d.rotationLimitation1[M]||0,v.angHi[M]=+d.rotationLimitation2[M]||0,v.linK[M]=+d.springPosition[M]||0,v.angK[M]=+d.springRotation[M]||0;r.joints.push(v)}r.groundD=t.physicsGroundY||0,r.finalizeSetup();let u=[];for(let d=0;d<o;d++)this.mode[d]!==0&&this.boneOf[d]>=0&&(this.drivenBones[this.boneOf[d]]=1,u.push(d));this.writeBack=u.sort((d,_)=>this._depthOf(this.boneOf[d])-this._depthOf(this.boneOf[_])),this.baseInvMass=new Float64Array(o),this.baseInvI=new Float64Array(o*3),this.baseRadius=new Float64Array(o*4),this.baseHalf=new Float64Array(o);for(let d=0;d<o;d++){let _=this.bodies[d];this.baseInvMass[d]=_.invMass,this.baseInvI[d*3]=_.invIx,this.baseInvI[d*3+1]=_.invIy,this.baseInvI[d*3+2]=_.invIz,this.baseRadius[d*4]=_.radius,this.baseRadius[d*4+1]=_.hx,this.baseRadius[d*4+2]=_.hy,this.baseRadius[d*4+3]=_.hz,this.baseHalf[d]=_.halfHeight}this.massScale=1,this.sizeScale=1,this.tuning={...Vm};let g=this.boneCount;this.gPos=new Float64Array(g*3),this.gQuat=new Float64Array(g*4),this.computeGlobals();for(let d=0;d<o;d++)this._poseFromBone(d),this.bodies[d].setPose(this._tq[0],this._tq[1],this._tq[2],this._tq[3],this._tq[4],this._tq[5],this._tq[6]);r.resetVelocities(),this.needsReset=!1}_depthOf(t){let e=0,n=this.model.bones[t].parent;for(;n&&n.userData&&n.userData.mi!==void 0;)e++,n=n.parent;return e}_relativeFrame(t,e,n,s,r){let a=t.r,o=e[0]-t.px,l=e[1]-t.py,c=e[2]-t.pz;s[0]=a[0]*o+a[1]*l+a[2]*c,s[1]=a[3]*o+a[4]*l+a[5]*c,s[2]=a[6]*o+a[7]*l+a[8]*c;for(let h=0;h<3;h++){let f=n[h*3],u=n[h*3+1],g=n[h*3+2];r[h*3]=a[0]*f+a[1]*u+a[2]*g,r[h*3+1]=a[3]*f+a[4]*u+a[5]*g,r[h*3+2]=a[6]*f+a[7]*u+a[8]*g}}computeGlobals(){let t=this.model.bones,e=this.model.boneOrder,n=this.gPos,s=this.gQuat;for(let r=0;r<e.length;r++){let a=e[r],o=t[a];this._globalFromParent(a,o)}}_globalFromParent(t,e){let n=this.gPos,s=this.gQuat,r=t*3,a=t*4,o=e.position,l=e.quaternion,c=e.parent,h=c&&c.userData?c.userData.mi:void 0;if(h===void 0){n[r]=o.x,n[r+1]=o.y,n[r+2]=o.z,s[a]=l.x,s[a+1]=l.y,s[a+2]=l.z,s[a+3]=l.w;return}let f=h*3,u=h*4,g=2*(s[u+1]*o.z-s[u+2]*o.y),d=2*(s[u+2]*o.x-s[u]*o.z),_=2*(s[u]*o.y-s[u+1]*o.x);n[r]=n[f]+o.x+s[u+3]*g+(s[u+1]*_-s[u+2]*d),n[r+1]=n[f+1]+o.y+s[u+3]*d+(s[u+2]*g-s[u]*_),n[r+2]=n[f+2]+o.z+s[u+3]*_+(s[u]*d-s[u+1]*g);let p=s[u],x=s[u+1],y=s[u+2],v=s[u+3],M=l.x,E=l.y,S=l.z,m=l.w;s[a]=v*M+p*m+x*S-y*E,s[a+1]=v*E-p*S+x*m+y*M,s[a+2]=v*S+p*E-x*M+y*m,s[a+3]=v*m-p*M-x*E-y*S}_poseFromBone(t){let e=t*7,n=this._tq,s=this.boneOf[t];if(s<0){for(let b=0;b<7;b++)n[b]=this.offset[e+b];return}let r=s*3,a=s*4,o=this.gPos[r],l=this.gPos[r+1],c=this.gPos[r+2],h=this.gQuat[a],f=this.gQuat[a+1],u=this.gQuat[a+2],g=this.gQuat[a+3],d=this.offset[e],_=this.offset[e+1],p=this.offset[e+2],x=2*(f*p-u*_),y=2*(u*d-h*p),v=2*(h*_-f*d);n[0]=o+d+g*x+(f*v-u*y),n[1]=l+_+g*y+(u*x-h*v),n[2]=c+p+g*v+(h*y-f*x);let M=this.offset[e+3],E=this.offset[e+4],S=this.offset[e+5],m=this.offset[e+6];n[3]=g*M+h*m+f*S-u*E,n[4]=g*E-h*S+f*m+u*M,n[5]=g*S+h*E-f*M+u*m,n[6]=g*m-h*M-f*E-u*S}requestReset(){this.needsReset=!0}setEnabled(t){this.enabled=!!t,t||(this.needsReset=!0)}update(t){if(!this.count)return 0;if(!this.enabled)return this.needsReset=!0,0;if(this.computeGlobals(),this.needsReset){this.needsReset=!1;for(let e=0;e<this.count;e++)this._poseFromBone(e),this.bodies[e].setPose(this._tq[0],this._tq[1],this._tq[2],this._tq[3],this._tq[4],this._tq[5],this._tq[6]);this.world.resetVelocities()}else{for(let e=0;e<this.count;e++)this.mode[e]===0&&(this._poseFromBone(e),this.world.setKinematicTarget(this.bodies[e],this._tq[0],this._tq[1],this._tq[2],this._tq[3],this._tq[4],this._tq[5],this._tq[6]));this.world.step(t)}return this._writeBackToBones(),this.world.lastContactCount}_writeBackToBones(){let t=this._tq;for(let e of this.writeBack){let n=this.bodies[e],s=this.boneOf[e],r=e*7,a=n.qx,o=n.qy,l=n.qz,c=n.qw,h=this.invOffset[r+3],f=this.invOffset[r+4],u=this.invOffset[r+5],g=this.invOffset[r+6],d=c*h+a*g+o*u-l*f,_=c*f-a*u+o*g+l*h,p=c*u+a*f-o*h+l*g,x=c*g-a*h-o*f-l*u,y=Math.sqrt(d*d+_*_+p*p+x*x);if(y<1e-6||y!==y)continue;d/=y,_/=y,p/=y,x/=y;let v=this.invOffset[r],M=this.invOffset[r+1],E=this.invOffset[r+2],S=2*(o*E-l*M),m=2*(l*v-a*E),b=2*(a*M-o*v),R=n.px+v+c*S+(o*b-l*m),C=n.py+M+c*m+(l*S-a*b),P=n.pz+E+c*b+(a*m-o*S),L=s*3,F=s*4;if(this.mode[e]===2){R=this.gPos[L],C=this.gPos[L+1],P=this.gPos[L+2],this._tq[0]=R,this._tq[1]=C,this._tq[2]=P;let D=this.offset[r],U=this.offset[r+1],V=this.offset[r+2],B=2*(_*V-p*U),W=2*(p*D-d*V),k=2*(d*U-_*D);n.px=R+D+x*B+(_*k-p*W),n.py=C+U+x*W+(p*B-d*k),n.pz=P+V+x*k+(d*W-_*B)}this._setBoneGlobal(s,R,C,P,d,_,p,x),this._refreshSubtree(s)}}_setBoneGlobal(t,e,n,s,r,a,o,l){let c=this.model.bones[t],h=c.parent,f=h&&h.userData?h.userData.mi:void 0,u=e,g=n,d=s,_=r,p=a,x=o,y=l;if(f!==void 0){let E=f*3,S=f*4,m=-this.gQuat[S],b=-this.gQuat[S+1],R=-this.gQuat[S+2],C=this.gQuat[S+3],P=e-this.gPos[E],L=n-this.gPos[E+1],F=s-this.gPos[E+2],D=2*(b*F-R*L),U=2*(R*P-m*F),V=2*(m*L-b*P);u=P+C*D+(b*V-R*U),g=L+C*U+(R*D-m*V),d=F+C*V+(m*U-b*D),_=C*r+m*l+b*o-R*a,p=C*a-m*o+b*l+R*r,x=C*o+m*a-b*r+R*l,y=C*l-m*r-b*a-R*o;let B=Math.sqrt(_*_+p*p+x*x+y*y);B>1e-9?(_/=B,p/=B,x/=B,y/=B):(_=0,p=0,x=0,y=1)}c.position.set(u,g,d),c.quaternion.set(_,p,x,y);let v=t*3,M=t*4;this.gPos[v]=e,this.gPos[v+1]=n,this.gPos[v+2]=s,this.gQuat[M]=r,this.gQuat[M+1]=a,this.gQuat[M+2]=o,this.gQuat[M+3]=l}_refreshSubtree(t){let e=this.model.bones[t].children;for(let n=0;n<e.length;n++){let s=e[n],r=s.userData?s.userData.mi:void 0;r!==void 0&&(this._globalFromParent(r,s),this._refreshSubtree(r))}}applyTuning(t){let e=this.world;this.tuning={...this.tuning,...t};let n=this.tuning;if(e.gravityX=n.gravityX,e.gravityY=-98*n.gravity,e.gravityZ=n.gravityZ,e.windX=n.windX,e.windY=n.windY,e.windZ=n.windZ,e.windTurbulence=je(n.turbulence,0,1),e.linDampScale=n.damping,e.angDampScale=n.angularDamping,e.springScale=n.stiffness,e.limitScale=n.limits,e.iterations=je(Math.round(n.iterations),1,60),e.fixedStep=1/je(Math.round(n.hz),30,240),e.maxSubSteps=je(Math.round(n.maxSubSteps),1,12),e.groundEnabled=!!n.ground,n.mass!==this.massScale){this.massScale=n.mass;let s=1/Math.max(n.mass,.001);for(let r=0;r<this.count;r++){let a=this.bodies[r];a.kinematic&&this.mode[r]===0||(a.invMass=this.baseInvMass[r]*s,a.invIx=this.baseInvI[r*3]*s,a.invIy=this.baseInvI[r*3+1]*s,a.invIz=this.baseInvI[r*3+2]*s)}}if(n.colliderSize!==this.sizeScale){this.sizeScale=n.colliderSize;for(let s=0;s<this.count;s++){let r=this.bodies[s];r.radius=this.baseRadius[s*4]*n.colliderSize,r.hx=this.baseRadius[s*4+1]*n.colliderSize,r.hy=this.baseRadius[s*4+2]*n.colliderSize,r.hz=this.baseRadius[s*4+3]*n.colliderSize,r.halfHeight=this.baseHalf[s]*n.colliderSize}}}settle(t=.3){if(!this.count||!this.enabled)return;let e=Math.max(1,Math.round(t*60));for(let n=0;n<e;n++)this.update(1/60)}},Vm={gravity:1,gravityX:0,gravityZ:0,windX:0,windY:0,windZ:0,turbulence:.5,mass:1,damping:1,angularDamping:1,stiffness:1,limits:1,colliderSize:1,hz:60,maxSubSteps:3,iterations:10,ground:!0};var qh=new _0;var Gm={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",bmp:"image/bmp",gif:"image/gif",webp:"image/webp",tga:"image/x-tga"},Wm=1.58,Xm={\u307E\u3070\u305F\u304D:["\u307E\u3070\u305F\u304D","\u307E\u3070\u305F\u304D\uFF11","\u307E\u3070\u305F\u304D1","\u30A6\u30A3\u30F3\u30AF","\u76EE\u9589\u3058"],\u7B11\u3044:["\u7B11\u3044","\u306B\u3053\u308A","\u306B\u3063\u3053\u308A","\u7B11","\u308F\u3089\u3044"],\u3042:["\u3042","\u3042\uFF11","\u30421"],\u6012\u308A:["\u6012\u308A","\u304A\u3053","\u3044\u304B\u308A"],\u3073\u3063\u304F\u308A:["\u3073\u3063\u304F\u308A","\u3073\u3063\u304F\u308A\uFF11","\u3073\u3063\u304F\u308A1","\u304A\u3069\u308D\u304D","\u9A5A\u304D"],\u7167\u308C:["\u7167\u308C","\u7167\u308C\uFF11","\u7167\u308C1","\u7167\u308C2","\u7167\u308C\u9854","\u3066\u308C"]},U0=i=>String(i||"").replace(/\\/g,"/").replace(/^\.?\//,"").replace(/\/+/g,"/"),Oa=i=>U0(i).toLowerCase(),D0=i=>Oa(i).replace(/^.*\//,""),Oi=i=>String(i||"").normalize("NFKC").trim(),O0=i=>Math.max(0,Math.min(1,Number(i)||0)),qm=new en;function $m(i){let t=Oa(i).replace(/^.*\./,"");return Gm[t]||"application/octet-stream"}function Ym(i){try{let t=i&&(i.naturalWidth||i.videoWidth||i.width)||0,e=i&&(i.naturalHeight||i.videoHeight||i.height)||0;if(!t||!e)return!1;let n=64,s=document.createElement("canvas");s.width=n,s.height=n;let r=s.getContext("2d",{willReadFrequently:!0});if(!r)return!1;r.clearRect(0,0,n,n),r.drawImage(i,0,0,n,n);let a=r.getImageData(0,0,n,n).data,o=0;for(let l=0;l<a.length;l+=4)if(!(a[l+3]<8)&&(o++,a[l]<250||a[l+1]<250||a[l+2]<250))return!1;return o>0}catch{return!1}}function N0(i,t,e,n,s){if(t<0)return;let r=i.get(t);r||(r=[0,0,0],i.set(t,r)),r[0]+=e,r[1]+=n,r[2]+=s}function B0(i,t,e,n,s,r=0){if(e<0||e>=i.morphs.length||r>8)return;let a=i.morphs[e];if(t==="pmd"){if(e===0)return;let o=i.morphs[0];for(let l of a.elements){let c=o.elements[l.index];c&&N0(s,c.index,l.position[0]*n,l.position[1]*n,l.position[2]*n)}return}if(a.type===1)for(let o of a.elements)N0(s,o.index,o.position[0]*n,o.position[1]*n,o.position[2]*n);else if(a.type===0)for(let o of a.elements)B0(i,t,o.index,n*o.ratio,s,r+1)}function Zm(){let i=new Uint8Array([64,142,208,255]),t=new Ai(i,i.length,1,ws);return t.minFilter=we,t.magFilter=we,t.generateMipmaps=!1,t.needsUpdate=!0,t}var $h=class{constructor(t,e,n,s){this.data=t,this.format=e,this.fileName=n,this.files=s,this.objectUrls=[],this.gradient=Zm(),this.toonMaterial=null,this.geometry=null,this.materials=[],this.textures=[],this.bones=[],this.boneSlots={},this.ikSlots={},this.ikSolvers=[],this.grants=[],this.markers=[],this.outlineMeshes=[],this.morphTargets={},this.morphSupport={},this._lastMorphs={},this.scale=1}findTextureFile(t){let e=Oa(t);return this.files.find(n=>Oa(n.name)===e)||this.files.find(n=>D0(n.name)===D0(e))||null}async loadTexture(t,e,n){let s=U0(t),r=this.findTextureFile(t);if(!r)return n.indexOf(s)<0&&n.push(s),null;let a=Oa(r.name);if(e.has(a))return e.get(a);let o=(async()=>{let l=URL.createObjectURL(new Blob([r.bytes],{type:$m(r.name)}));this.objectUrls.push(l);try{let c=await new ra().loadAsync(l);return Ym(c.image)?(c.dispose&&c.dispose(),{white:!0,tex:null}):(c.flipY=!1,c.colorSpace=Ye,c.wrapS=c.wrapT=Hn,c.anisotropy=4,c.needsUpdate=!0,this.textures.push(c),{white:!1,tex:c})}catch{return n.indexOf(s)<0&&n.push(s),null}})();return e.set(a,o),o}materialFor(t,e,n){let s=t.diffuse||[1,1,1,1],r=s.length>3?s[3]:1,a=this.format==="pmx"?(t.flag&1)!==0:!1,o={color:new qt().setRGB(s[0],s[1],s[2],Ye),gradientMap:this.gradient,side:a||r<.999?En:ui,transparent:r<.999,opacity:r,alphaTest:n?.5:0,depthWrite:!0,emissive:new qt(1315860)};n&&(o.map=n,o.emissiveMap=n);let l=new gs(o);l.name=t.name||"mat"+e;let c=p0(t);return l.userData.celUniforms=c,l.userData.surface=d0(t.name,t.englishName),l.userData.ramp=null,m0(l,c),l}setRenderPreset(t){let e=t!=="mmd"&&Er[t]?Er[t]:null;this.renderPreset=e?e.id:"mmd",Ts.uCelOn.value=e?1:0;for(let n of this.materials||[]){let s=n.userData.celUniforms;if(!s)continue;let r=e?e.ramps[n.userData.surface||"FABRIC"]:null;n.userData.ramp=r,g0(s,r)}}async build(){let t=this.data,e=t.metadata,n=this.format,s=e.vertexCount,r=e.faceCount;if(!s||!r)throw new Error("\u6A21\u578B\u91CC\u6CA1\u6709\u53EF\u7528\u7684\u9876\u70B9\u6216\u9762");if(!t.bones||!t.bones.length)throw new Error("\u6A21\u578B\u91CC\u6CA1\u6709\u9AA8\u9ABC\u6570\u636E");let a=new Float32Array(s*3),o=new Float32Array(s*3),l=new Float32Array(s*2),c=new Uint16Array(s*4),h=new Float32Array(s*4),f=t.bones.length,u=1/0;for(let O=0;O<s;O++){let J=t.vertices[O],j=O*3;a[j]=J.position[0],a[j+1]=J.position[1],a[j+2]=J.position[2],a[j+1]<u&&(u=a[j+1]);let Q=J.normal[0],ut=J.normal[1],Ot=J.normal[2];(!isFinite(Q+ut+Ot)||Q*Q+ut*ut+Ot*Ot<1e-10)&&(Q=0,ut=1,Ot=0),o[j]=Q,o[j+1]=ut,o[j+2]=Ot,l[O*2]=J.uv[0],l[O*2+1]=J.uv[1];let gt=J.skinIndices||[0],Bt=J.skinWeights||[1],yt=0;for(let xt=0;xt<4;xt++){let Gt=xt<gt.length?gt[xt]:0,zt=xt<Bt.length?Bt[xt]:0;(Gt<0||Gt>=f)&&(Gt=0,zt=0),(!isFinite(zt)||zt<0)&&(zt=0),c[O*4+xt]=Gt,h[O*4+xt]=zt,yt+=zt}if(yt<=1e-6)c[O*4]=gt[0]>=0&&gt[0]<f?gt[0]:0,h[O*4]=1,h[O*4+1]=h[O*4+2]=h[O*4+3]=0;else if(Math.abs(yt-1)>.001)for(let xt=0;xt<4;xt++)h[O*4+xt]/=yt}let g=new Uint32Array(r*3);for(let O=0;O<r;O++){let J=t.faces[O];for(let j=0;j<3;j++){let Q=J&&J.indices?J.indices[j]:0;(Q<0||Q>=s)&&(Q=0),g[O*3+j]=Q}}let d=new Ve;d.setAttribute("position",new Sn(a,3)),d.setAttribute("normal",new Sn(o,3)),d.setAttribute("uv",new Sn(l,2)),d.setAttribute("skinIndex",new ps(c,4)),d.setAttribute("skinWeight",new oe(h,4)),d.setIndex(new Sn(g,1));let _=new Map,p=[],x=[],y=[],v=0,M=0,E=0,S=0,m=0;for(let O=0;O<t.materials.length;O++){let J=t.materials[O],j=null;n==="pmx"?J.textureIndex>=0&&t.textures&&J.textureIndex<t.textures.length&&(j=t.textures[J.textureIndex]):j=J.fileName||null;let Q=Math.max(0,J.faceCount|0),ut=v,Ot=Math.min(Q,Math.max(0,r-v));v+=Ot;let gt=!!(j&&String(j).trim()),Bt=null,yt=!1;if(gt){S++;let xt=await this.loadTexture(j,_,p);xt&&xt.white?yt=!0:xt&&(Bt=xt.tex)}if(!(Ot<=0)){if(yt){E++;continue}if(gt&&!Bt){M++;continue}gt||m++,x.push(this.materialFor(J,O,Bt)),y.push({start:ut*3,count:Ot*3})}}if(!x.length)throw S&&p.length?new Error("\u627E\u4E0D\u5230\u8D34\u56FE\u6587\u4EF6\uFF1A"+p.slice(0,4).join("\u3001")+(p.length>4?" \u7B49":"")+"\uFF0C\u5DF2\u8DF3\u8FC7\u52A0\u8F7D\uFF08\u8BF7\u628A\u8D34\u56FE\u4E0E\u6A21\u578B\u4E00\u8D77\u5BFC\u5165\uFF0C\u6216\u76F4\u63A5\u5BFC\u5165\u5305\u542B\u8D34\u56FE\u7684 .zip / \u6587\u4EF6\u5939\uFF09"):E?new Error("\u6A21\u578B\u7684\u8D34\u56FE\u90FD\u662F\u7EAF\u767D\u8272\uFF08\u767D\u819C\uFF09\uFF0C\u5DF2\u8DF3\u8FC7\u52A0\u8F7D"):new Error("\u6A21\u578B\u91CC\u6CA1\u6709\u53EF\u6E32\u67D3\u7684\u6750\u8D28\uFF0C\u5DF2\u8DF3\u8FC7\u52A0\u8F7D");for(let O=0;O<y.length;O++)d.addGroup(y[O].start,y[O].count,O);this.materials=x,this.geometry=d;let b=0;for(let O of y)b+=O.count/3;if(b>=r)d.computeBoundingBox(),d.computeBoundingSphere();else{let O=new jn,J=new G;for(let j of y)for(let Q=j.start;Q<j.start+j.count;Q++){let ut=g[Q];J.set(a[ut*3],a[ut*3+1],a[ut*3+2]),O.expandByPoint(J)}d.boundingBox=O,d.boundingSphere=O.getBoundingSphere(new ti)}let R=d.boundingBox,C=Math.max(.5,R.max.y-R.min.y),P=Wm/C;this.scale=P;let L=t.bones.map((O,J)=>{let j=new cr;return j.name=O.name||"bone_"+J,j.userData.mi=J,j}),F=new Ze;F.name="mmdRoot";for(let O=0;O<L.length;O++){let J=t.bones[O],j=J.parentIndex,Q=j>=0&&j<L.length?L[j]:null,ut=Q?t.bones[j].position[0]:0,Ot=Q?t.bones[j].position[1]:0,gt=Q?t.bones[j].position[2]:0;L[O].position.set(J.position[0]-ut,J.position[1]-Ot,J.position[2]-gt),Q?Q.add(L[O]):F.add(L[O])}this.bones=L;let D=new Int32Array(L.length);for(let O=0;O<L.length;O++){let J=0,j=t.bones[O].parentIndex,Q=0;for(;j>=0&&j<L.length&&Q++<L.length;)J++,j=t.bones[j].parentIndex;D[O]=J}this.boneOrder=Array.from(L.keys()).sort((O,J)=>D[O]-D[J]||O-J),this.boneLookup=new Map,this.restList=[];for(let O=0;O<L.length;O++){this.restList.push({bone:L[O],rest:L[O].position.clone()});let J=Oi(t.bones[O].name||"bone_"+O);this.boneLookup.has(J)||this.boneLookup.set(J,{bone:L[O],rest:L[O].position.clone(),index:O})}let U=new Map;t.bones.forEach((O,J)=>{let j=String(O.name||"");U.has(j)||U.set(j,J);let Q=Oi(j);U.has(Q)||U.set(Q,J)});for(let O of Ge){let J=U.get(O);if(J===void 0&&(J=U.get(Oi(O))),J===void 0)continue;let j=L[J];this.boneSlots[O]={bone:j,rest:j.position.clone(),index:J}}this.ikSlots={},this.ikSolvers=[],this.grants=[];for(let O=0;O<t.bones.length;O++){let J=t.bones[O];if(J.grant){let j=J.grant,Q=L[j.parentIndex];Q&&Q!==L[O]&&this.grants.push({bone:L[O],src:Q,rest:L[O].position.clone(),srcRest:Q.position.clone(),ratio:isFinite(j.ratio)?j.ratio:1,rot:!!j.affectRotation,pos:!!j.affectPosition,local:!!j.isLocal})}if(J.ik&&Array.isArray(J.ik.links)&&J.ik.links.length){let j=J.ik.effector;if(!(j>=0&&j<L.length))continue;let Q=[],ut=!0;for(let yt of J.ik.links){if(!(yt.index>=0&&yt.index<L.length)){ut=!1;break}let xt=!1,Gt=[0,0,0],zt=[0,0,0];if(yt.angleLimitation&&yt.lowerLimitationAngle&&yt.upperLimitationAngle){xt=!0;let Me=yt.lowerLimitationAngle,Qt=yt.upperLimitationAngle;Gt=[-Qt[0],-Qt[1],Me[2]],zt=[-Me[0],-Me[1],Qt[2]]}Q.push({bone:L[yt.index],limit:xt,lower:Gt,upper:zt})}if(!ut)continue;let Ot={bone:L[O],name:J.name,effector:L[j],links:Q,iteration:Math.max(1,Math.min(100,J.ik.iteration|0||40)),maxAngle:Math.abs(J.ik.maxAngle||2)||2,active:!1};this.ikSolvers.push(Ot);let gt=Oi(J.name||"ik"+O),Bt=this.boneLookup.get(gt);Bt||(Bt={bone:L[O],rest:L[O].position.clone(),index:O},this.boneLookup.set(gt,Bt)),Bt.solver=Ot,this.ikSlots[gt]=Bt}}this._solveVec1=new G,this._solveVec2=new G,this._solveVec3=new G,this._solveVec4=new G,this._solveQ1=new en,this._solveQ2=new en,this._solveQ3=new en,this._solveEuler=new Qn;let V=new $r(d,x);V.castShadow=!0,V.receiveShadow=!0,V.frustumCulled=!1,F.add(V),F.scale.setScalar(P),F.position.set(-((R.min.x+R.max.x)/2)*P,-R.min.y*P,-((R.min.z+R.max.z)/2)*P),F.updateMatrixWorld(!0);let B=new Yr(L);V.bind(B),this.outlineMeshes=[];let W=new nn({color:16765286,depthTest:!1,transparent:!0}),k=new nn({color:16777215,depthTest:!1,transparent:!0}),$=new Xi(.024/P,10,8),nt=[];for(let O of Ge){let J=this.boneSlots[O];if(!J)continue;let j=new Fe($,W);j.renderOrder=60,j.visible=!1,j.userData.bone=O,j.userData.mats=[W,k],J.bone.add(j),nt.push(j)}this.markers=nt;let at=new Map;t.morphs.forEach((O,J)=>{let j=String(O.name||"");at.has(j)||at.set(j,J);let Q=Oi(j);at.has(Q)||at.set(Q,J)});for(let O of on){let J=Xm[O]||[O],j=-1;for(let Bt of J){let yt=at.get(Bt);if(yt===void 0&&(yt=at.get(Oi(Bt))),yt!==void 0&&!(n==="pmd"&&yt===0)){j=yt;break}}if(j<0)continue;let Q=new Map;if(B0(t,n,j,1,Q),!Q.size)continue;let ut=new Uint32Array(Q.size),Ot=new Float32Array(Q.size*3),gt=0;for(let[Bt,yt]of Q)ut[gt]=Bt,Ot[gt*3]=yt[0],Ot[gt*3+1]=yt[1],Ot[gt*3+2]=yt[2],gt++;this.morphTargets[O]={indices:ut,deltas:Ot},this.morphSupport[O]=t.morphs[j].name||O}this.basePositions=a.slice(),this.positionAttr=d.attributes.position,this.physicsGroundY=isFinite(u)?u:R.min.y,this.physics=null;let Tt=t.rigidBodies&&t.rigidBodies.length||0;if(Tt)try{this.physics=new cc(this)}catch(O){console.warn("physics setup failed",O),this.physics=null}this._lastPhys=0,this._physIdle=0;let K=t.morphs.map(O=>String(O.name||"").trim()).filter(Boolean);return this.meta={fileName:this.fileName.replace(/^.*\//,""),name:(e.modelName||"").trim()||this.fileName.replace(/^.*\//,""),format:n,vertices:s,faces:r,bones:t.bones.length,ikCount:this.ikSolvers.length,ikNames:this.ikSolvers.map(O=>String(O.name||"")),grantCount:this.grants.length,rigidBodies:Tt,joints:t.constraints&&t.constraints.length||0,dynamicBodies:this.physics?this.physics.writeBack.length:0,materials:t.materials.length,loadedMaterials:x.length,skippedMaterials:M,whiteMaterials:E,pureColorMaterials:m,morphs:t.morphs.length,textures:this.textures.length,missing:p.slice(0,8),missingCount:p.length,morphSupport:{...this.morphSupport},supportedBones:Ge.filter(O=>this.boneSlots[O]),boneNames:t.bones.map(O=>String(O.name||"").trim()).filter(Boolean).slice(0,400),morphNames:K.slice(0,400)},this.root=F,this.mesh=V,this.skeleton=B,this.applyMorphs({}),this}setBone(t,e,n){let s=this.boneSlots[t];if(s||(s=this.boneLookup.get(Oi(t))),!s)return;s.bone.quaternion.set(e.x,e.y,e.z,e.w);let r=this.scale||1;s.bone.position.set(s.rest.x+(n?n[0]/r:0),s.rest.y+(n?n[1]/r:0),s.rest.z+(n?n[2]/r:0)),s.solver&&(s.solver.active=!0)}beginFrame(){for(let t of this.ikSolvers)t.active=!1;for(let t=0;t<this.restList.length;t++){let e=this.restList[t];e.bone.position.copy(e.rest),e.bone.quaternion.set(0,0,0,1)}}solveIK(){if(!this.root)return;let t=!1;for(let e of this.ikSolvers)if(e.active){t=!0;break}if(t){this.root.updateMatrixWorld(!0);let e=this._solveVec1,n=this._solveVec2,s=this._solveVec3,r=this._solveVec4,a=new G,o=new en,l=this._solveQ1,c=this._solveQ2,h=this._solveQ3,f=this._solveEuler,u=(g,d)=>{d.copy(g.quaternion);let _=g.parent;for(;_;)d.premultiply(_.quaternion),_=_.parent;return d};for(let g of this.ikSolvers){if(!g.active)continue;let d=new G().setFromMatrixPosition(g.bone.matrixWorld);u(g.bone,h);for(let _=0;_<g.iteration;_++){let p=!1;for(let x of g.links){let y=x.bone;s.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(g.effector.matrixWorld),e.subVectors(r,s),n.subVectors(d,s);let v=e.length(),M=n.length();if(v<1e-6||M<1e-6)continue;a.crossVectors(e,n);let E=a.length();if(E<1e-6)continue;a.divideScalar(E);let S=Math.atan2(E,e.dot(n));S>g.maxAngle&&(S=g.maxAngle),!(S<1e-6)&&(p=!0,o.setFromAxisAngle(a,S),u(y.parent,l),u(y,c),c.premultiply(o),y.quaternion.copy(l.invert().multiply(c)),x.limit&&(f.setFromQuaternion(y.quaternion,"XYZ"),f.x=Math.min(x.upper[0],Math.max(x.lower[0],f.x)),f.y=Math.min(x.upper[1],Math.max(x.lower[1],f.y)),f.z=Math.min(x.upper[2],Math.max(x.lower[2],f.z)),y.quaternion.setFromEuler(f)),y.updateMatrixWorld(!0))}if(!p||(r.setFromMatrixPosition(g.effector.matrixWorld),r.distanceToSquared(d)<1e-8))break}g.effector&&g.effector.parent&&(u(g.effector.parent,l),g.effector.quaternion.copy(l.invert().multiply(h)),g.effector.updateMatrixWorld(!0))}this.root.updateMatrixWorld(!0)}if(this.grants.length){let e=!1;for(let n of this.grants){let s=Math.max(-1,Math.min(1,n.ratio));n.rot&&s!==0&&(n.bone.quaternion.slerpQuaternions(qm,n.src.quaternion,s),e=!0),n.pos&&s!==0&&(n.bone.position.set(n.rest.x+(n.src.position.x-n.srcRest.x)*n.ratio,n.rest.y+(n.src.position.y-n.srcRest.y)*n.ratio,n.rest.z+(n.src.position.z-n.srcRest.z)*n.ratio),e=!0)}e&&this.root.updateMatrixWorld(!0)}}resetBones(){for(let t=0;t<this.restList.length;t++){let e=this.restList[t];e.bone.position.copy(e.rest),e.bone.quaternion.set(0,0,0,1)}for(let t of this.ikSolvers)t.active=!1}applyMorphs(t){if(!this.basePositions)return;let e=!1,n=!1;for(let r of on){let a=O0(t[r]||0);Math.abs(a-(this._lastMorphs[r]||0))>.002&&(this._lastMorphs[r]=a,e=!0),(this._lastMorphs[r]||0)>.002&&(n=!0)}if(!e)return;let s=this.positionAttr.array;if(s.set(this.basePositions),n)for(let r of on){let a=this._lastMorphs[r]||0,o=this.morphTargets[r];if(!o||a<=1e-4)continue;let l=o.indices,c=o.deltas;for(let h=0;h<l.length;h++){let f=l[h]*3;s[f]+=c[h*3]*a,s[f+1]+=c[h*3+1]*a,s[f+2]+=c[h*3+2]*a}}this.positionAttr.needsUpdate=!0}setPhysicsEnabled(t){this.physics&&(this.physics.enabled!==!!t&&this.physics.setEnabled(!!t),this._physIdle=0)}physicsReset(){this.physics&&(this.physics.requestReset(),this._physIdle=0)}setPhysicsTuning(t){this.physics&&this.physics.applyTuning(t)}stepPhysics(t,e){let n=this.physics;if(!(!n||!n.enabled||!n.count)&&!(t<=0)){if(e)this._physIdle=0;else{if(this._physIdle>150)return;this._physIdle++}n.update(t)}}dispose(){this.physics=null,this.geometry&&this.geometry.dispose();for(let t of this.materials)t&&t.dispose&&t.dispose();for(let t of this.textures)t&&t.dispose&&t.dispose();this.gradient&&this.gradient.dispose();for(let t of this.outlineMeshes)t.material&&t.material.dispose();for(let t of this.objectUrls)URL.revokeObjectURL(t);this.objectUrls=[]}};async function z0(i){let t=[];for(let o of i){let l=String(o.name||"file"),c=o.bytes;if(c instanceof ArrayBuffer&&(c=new Uint8Array(c)),!(!c||!c.length))if(/\.zip$/i.test(l)){let h;try{h=C0(c)}catch{throw new Error("ZIP \u89E3\u538B\u5931\u8D25\uFF0C\u6587\u4EF6\u53EF\u80FD\u635F\u574F")}for(let f of Object.keys(h))f.endsWith("/")||/(^|\/)(__MACOSX|\.DS_Store)/i.test(f)||t.push({name:f,bytes:h[f]})}else t.push({name:l,bytes:c})}let e=t.find(o=>/\.pmx$/i.test(o.name))||t.find(o=>/\.pmd$/i.test(o.name));if(!e)throw new Error("\u6CA1\u6709\u627E\u5230 .pmx / .pmd \u6A21\u578B\u6587\u4EF6\uFF08\u4E5F\u53EF\u4EE5\u6574\u4F53\u6253\u5305\u6210 .zip\uFF09");let n=/\.pmx$/i.test(e.name)?"pmx":"pmd",s=e.bytes.buffer.slice(e.bytes.byteOffset,e.bytes.byteOffset+e.bytes.byteLength),r;try{r=n==="pmx"?qh.parsePmx(s,!0):qh.parsePmd(s,!0)}catch(o){let l=typeof o=="string"?o:o&&o.message||"\u6587\u4EF6\u683C\u5F0F\u9519\u8BEF";throw/unsupport bone type/i.test(l)&&(l="\u6A21\u578B\u4F7F\u7528\u4E86 QDEF \u9876\u70B9\u6743\u91CD\uFF0C\u6682\u4E0D\u652F\u6301"),new Error("\u89E3\u6790\u5931\u8D25\uFF1A"+l)}return await new $h(r,n,e.name,t).build()}function k0(i){let t=i instanceof Uint8Array?i:new Uint8Array(i),e=t.buffer.slice(t.byteOffset,t.byteOffset+t.byteLength),n;try{n=qh.parseVmd(e,!0)}catch(u){let g=typeof u=="string"?u:u&&u.message||"\u6587\u4EF6\u683C\u5F0F\u9519\u8BEF";throw new Error("\u89E3\u6790\u5931\u8D25\uFF1A"+g)}let s=.08,r=new Map,a=new Map(Ge.map(u=>[Oi(u),u]));for(let u of n.motions){let g=String(u.boneName||"").trim();if(!g)continue;let d=Oi(g),p=a.get(d)||d,x=Math.max(0,Math.round(u.frameNum));if(x>1800)continue;let y=r.get(p);y||(y=new Map,r.set(p,y));let v={x:u.rotation[0],y:u.rotation[1],z:u.rotation[2],w:u.rotation[3]},M=mc(v);y.set(x,{bone:p,frame:x,euler:[M[0],M[1],M[2]],position:[u.position[0]*s,u.position[1]*s,u.position[2]*s]})}let o=[];for(let[u,g]of r)for(let d of[...g.values()].sort((_,p)=>_.frame-p.frame))o.push(d);let l=new Map,c=new Set(on);for(let u of n.morphs){let g=String(u.morphName||"").trim();if(!c.has(g))continue;let d=Math.max(0,Math.round(u.frameNum));if(d>1800)continue;let _=l.get(g);_||(_=new Map,l.set(g,_)),_.set(d,{morph:g,frame:d,value:O0(u.weight)})}let h=[];for(let[u,g]of l)for(let d of[...g.values()].sort((_,p)=>_.frame-p.frame))h.push(d);let f=0;for(let u of o)f=Math.max(f,u.frame);for(let u of h)f=Math.max(f,u.frame);return{boneKeys:o,morphKeys:h,maxFrame:f,boneNames:[...r.keys()],morphNames:[...l.keys()]}}var H0={box:'<path d="M12 3l8 4.6v8.8L12 21l-8-4.6V7.6L12 3z"/><path d="M4 7.6l8 4.6 8-4.6M12 12.2V21"/>',stand:'<circle cx="12" cy="5" r="2.2"/><path d="M12 7.5v6M8 10.5l4-1.5 4 1.5M12 13.5l-3 6.5M12 13.5l3 6.5"/>',face:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.2c1.8 2.4 5.2 2.4 7 0"/><circle cx="9" cy="9.8" r=".8" fill="currentColor" stroke="none"/><circle cx="15" cy="9.8" r=".8" fill="currentColor" stroke="none"/>',note:'<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',sun:'<circle cx="12" cy="12" r="3.6"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>',camera:'<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.2l1-1.6h6.6l1 1.6h1.2A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5z"/><circle cx="12" cy="12.5" r="3.3"/>',sparkles:'<path d="M12 3l1.6 4.6L18 9.2l-4.4 1.6L12 15.4l-1.6-4.6L6 9.2l4.4-1.6L12 3z"/><path d="M18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z"/>',play:'<path d="M8 5.2v13.6L19 12z" fill="currentColor" stroke="none"/>',pause:'<rect x="7" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.4" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" stroke="none"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',chevDown:'<path d="M6 9l6 6 6-6"/>',chevUp:'<path d="M6 15l6-6 6 6"/>',minus:'<path d="M5 12h14"/>',plus:'<path d="M12 5v14M5 12h14"/>',import:'<path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 19.5h14"/>',export:'<path d="M12 15V4M7.5 8.5L12 4l4.5 4.5M5 19.5h14"/>',film:'<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M8 5v14M16 5v14M3.5 9.5h4.5M3.5 14.5h4.5M16 9.5h4.5M16 14.5h4.5"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.2a2.5 2.5 0 1 1 3.6 2.2c-.8.5-1.2.9-1.2 1.9"/><circle cx="12" cy="16.8" r=".9" fill="currentColor" stroke="none"/>',trash:'<path d="M4.5 7h15M9.5 7V4.8h5V7M7 7l.8 12h8.4L17 7M10 11v5M14 11v5"/>',reset:'<path d="M4 5v5h5"/><path d="M5.2 10a8 8 0 1 1 1.9 7.4"/>',eye:'<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',eyeOff:'<path d="M4 4l16 16M9.9 5.9A9.6 9.6 0 0 1 12 5.8c6 0 9.5 6.2 9.5 6.2a17 17 0 0 1-3.3 4M6.2 7.3A16.7 16.7 0 0 0 2.5 12S6 18.2 12 18.2c1.5 0 2.9-.4 4.1-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',music:'<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/>',person:'<circle cx="12" cy="7.8" r="3.2"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/>',cam:'<rect x="3.5" y="7" width="12.5" height="10" rx="2"/><path d="M16 11l4.5-2.5v7L16 13"/>',side:'<circle cx="14" cy="7" r="2.8"/><path d="M14 10c-3 0-5 2.5-5 6v4M14 14.5v5.5"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/>',down:'<path d="M12 5v14M6 13l6 6 6-6"/>',loop:'<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',sliders:'<path d="M4 7h10M18 7h2M4 12h2M10 12h10M4 17h7M15 17h5"/><circle cx="16" cy="7" r="1.8"/><circle cx="8" cy="12" r="1.8"/><circle cx="13" cy="17" r="1.8"/>',wind:'<path d="M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7a2.5 2.5 0 1 1-2.5 2.5"/>'};function ie(i,t=18){let e=H0[i]||H0.sparkles;return`<svg viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`}var $t=(i,t=document)=>t.querySelector(i),Un=(i,t=document)=>[...t.querySelectorAll(i)],hc=i=>JSON.parse(JSON.stringify(i)),Bi=i=>(i>=0?"+":"")+i.toFixed(2),Fs=i=>Math.round(i)+"\xB0";function Km(i){return{frames:i.frames,boneKeys:i.boneKeys.map(t=>({bone:t.bone,frame:t.frame,euler:[t.euler.x,t.euler.y,t.euler.z],position:[t.position.x,t.position.y,t.position.z]})),morphKeys:i.morphKeys.map(t=>({morph:t.morph,frame:t.frame,value:t.value}))}}var ka={};Object.keys(window.LUMI_DATA.motions).forEach(i=>{ka[i]=Km(window.LUMI_DATA.motions[i])});var $0=window.LUMI_DATA.presets,Kh=[{id:"model",title:"\u6A21\u578B",subtitle:"\u89D2\u8272\u4E0E\u6A21\u578B",icon:"box"},{id:"rig",title:"\u9AA8\u9ABC",subtitle:"\u6446\u59FF\u52BF \xB7 \u81EA\u52A8\u8BB0\u5E27",icon:"stand"},{id:"expression",title:"\u8868\u60C5",subtitle:"\u8868\u60C5\u4E0E\u53E3\u578B",icon:"face"},{id:"motion",title:"\u52A8\u4F5C",subtitle:"\u52A8\u4F5C\u9884\u8BBE \xB7 VMD",icon:"note"},{id:"light",title:"\u706F\u5149",subtitle:"\u5149\u8272\u4E0E\u753B\u9762",icon:"sun"},{id:"camera",title:"\u955C\u5934",subtitle:"\u673A\u4F4D\u4E0E\u8FD0\u955C",icon:"camera"},{id:"stage",title:"\u821E\u53F0",subtitle:"\u80CC\u666F\u4E0E\u6C1B\u56F4",icon:"sparkles"}],Y0=()=>({name:"\u9CB8\u9C7C\u5C11\u5973\u7684\u821E\u53F0",duration:240,loop:!0,boneKeys:hc(ka.dance.boneKeys),morphKeys:hc(ka.dance.morphKeys),cameraKeys:[],cameraTrack:!1,cameraMode:"orbit",cameraPose:{...ks.front},orbitSpeed:14,lightStyle:"lumi",lightIntensity:1,ambient:1,bloom:.42,exposure:0,saturation:1.06,outline:!0,stageStyle:"neon",showGrid:!0,showParticles:!0,showBones:!1,characterVisible:!0,characterScale:1,speed:1,volume:.8,modelKind:"builtin",modelMeta:null,matPreset:"mmd",physicsOn:!0,currentFrame:0,time:0,isPlaying:!1,activeTool:null,selectedBone:"\u4E0A\u534A\u8EAB",timelineExpanded:!0,audioName:null,freeCam:{...ks.front},activePreset:"dance"}),w=Y0(),Ue=v0($t("#gl")),Jm=new Set(Ge),V0=null,It=null,ve=new Audio;ve.preload="auto";var Ls={},Jh={},ji=[],Ba=[],Z0=[],Qh=!0;function On(){Qh=!0}function Qm(){Qh=!1;let i={};for(let e of w.boneKeys)(i[e.bone]||(i[e.bone]=[])).push(e);for(let e in i)i[e].sort((n,s)=>n.frame-s.frame);Ls=i;let t={};for(let e of w.morphKeys)(t[e.morph]||(t[e.morph]=[])).push(e);for(let e in t)t[e].sort((n,s)=>n.frame-s.frame);Jh=t,ji=[...w.cameraKeys].sort((e,n)=>e.frame-n.frame),Ba=[...new Set(w.boneKeys.map(e=>e.frame))].sort((e,n)=>e-n),Z0=[...new Set(w.morphKeys.map(e=>e.frame))].sort((e,n)=>e-n)}var G0=null;function Ee(i){let t=$t("#toast");t.textContent=i,t.classList.add("show"),clearTimeout(G0),G0=setTimeout(()=>t.classList.remove("show"),2400)}function Va(i=w.time*zn){if(w.cameraTrack&&ji.length){let e=hu(ji,i);if(e)return e}if(w.cameraMode==="free")return{...w.freeCam};let t=w.cameraPose;return w.cameraMode==="orbit"?{...t,yaw:t.yaw+w.time*w.orbitSpeed}:{...t,yaw:t.yaw+Math.sin(w.time*.3)*6,distance:t.distance*(1+.14*Math.sin(w.time*.55)),pitch:t.pitch+Math.sin(w.time*.37)*2}}function ge(){Qh&&Qm();let i=w.time,t=i*zn;Ue.rigRoot.visible=w.characterVisible,Ue.rigRoot.scale.setScalar(w.characterScale);let e={};for(let s of on)e[s]=gc(Jh[s],t);let n=w.modelKind==="mmd"&&It;if(It&&It.setRenderPreset(n?w.matPreset:"mmd"),n){It.beginFrame();for(let s of Ge){if(!It.boneSlots[s])continue;let r=Ir(Ls[s],[0,0,0],t),a=r.q;if(s==="\u5DE6\u9AEA"||s==="\u53F3\u9AEA"){let o=s==="\u5DE6\u9AEA"?1:-1,l=mn([Math.sin(i*1.55+o*.5)*5,0,Math.sin(i*1.1+o*.9)*5+o*2]);a=os(a,l)}else if(s==="\u3057\u3063\u307D1"||s==="\u3057\u3063\u307D2"||s==="\u3057\u3063\u307D3"){let o=s==="\u3057\u3063\u307D1"?0:s==="\u3057\u3063\u307D2"?1:2,l=mn([Math.sin(i*1.65-o*.55)*6,Math.sin(i*1.05-o*.45)*5,0]);a=os(a,l)}It.setBone(s,a,r.pos)}for(let s in Ls){if(Jm.has(s)||!It.boneLookup.has(s))continue;let r=Ls[s];if(!r||!r.length)continue;let a=Ir(r,[0,0,0],t);It.setBone(s,a.q,a.pos)}if(It.applyMorphs(e),It.solveIK(),It.physics){It.setPhysicsEnabled(w.physicsOn);let s=performance.now();It._lastPhys||(It._lastPhys=s);let r=Math.min(.05,Math.max(0,(s-It._lastPhys)/1e3));It._lastPhys=s,It.stepPhysics(r,w.isPlaying)}}else{for(let s of Ge){let r=Ue.joints[s];if(!r)continue;let a=Ue.restEulers[s]||zs[s],o=Ue.restOffsets[s]||[0,0,0],l=Ir(Ls[s],a,t),c=l.q;if(s==="\u5DE6\u9AEA"||s==="\u53F3\u9AEA"){let h=s==="\u5DE6\u9AEA"?1:-1,f=mn([Math.sin(i*1.55+h*.5)*5,0,Math.sin(i*1.1+h*.9)*5+h*2]);c=os(c,f)}else if(s==="\u3057\u3063\u307D1"||s==="\u3057\u3063\u307D2"||s==="\u3057\u3063\u307D3"){let h=s==="\u3057\u3063\u307D1"?0:s==="\u3057\u3063\u307D2"?1:2,f=mn([Math.sin(i*1.65-h*.55)*6,Math.sin(i*1.05-h*.45)*5,0]);c=os(c,f)}r.position.set(o[0]+l.pos[0],o[1]+l.pos[1],o[2]+l.pos[2]),r.quaternion.set(c.x,c.y,c.z,c.w)}Ue.applyMorphs(e)}Ue.setOutline(w.outline),Ue.setMarkers(w.showBones,w.selectedBone),V0!==w.stageStyle&&(Ue.applyStage(w.stageStyle),V0=w.stageStyle),Ue.setCameraPose(Va(t)),Ue.applyLights(w),Ue.updateParticles(i)}function Ns(){$t("#btnPlay").innerHTML=ie(w.isPlaying?"pause":"play",18),$t("#btnLoop").classList.toggle("on",w.loop),$t("#btnSpeed").textContent=w.speed.toFixed(1)+"\xD7";let i=w.timelineExpanded&&!w.activeTool;$t("#btnTimeline").classList.toggle("on",i)}function fc(){let i=w.currentFrame/zn;$t("#timeCur").textContent=i.toFixed(1),$t("#timeTotal").textContent=`/ ${(w.duration/zn).toFixed(1)} s`;let t=Kh.find(e=>e.id===w.activeTool);$t("#timeSub").textContent=`\u7B2C ${w.currentFrame} \u5E27 \xB7 ${t?t.title:"\u5DE5\u4F5C\u53F0"}`}function Ar(){let i=w.duration/zn;w.time>=i-.01&&(w.time=0,w.currentFrame=0),ve.src&&(ve.playbackRate=w.speed,ve.currentTime=Math.min(w.time,Math.max(0,(ve.duration||i)-.02)),ve.play().catch(()=>{})),w.isPlaying=!0,Ns(),ge()}function Bn(){w.isPlaying=!1,ve.src&&ve.pause(),Ns()}function jm(){w.isPlaying?Bn():Ar()}function Ga(){ve.src&&(ve.currentTime=Math.min(w.time,Math.max(0,(ve.duration||0)-.02)))}function t6(i){i=an(Math.round(i),0,w.duration),w.currentFrame=i,w.time=i/zn,It&&It.physicsReset(),Ga(),ge(),J0()}function K0(i){w.speed=an(i,.25,2),ve.src&&(ve.playbackRate=w.speed),Ns()}function e6(){let i=[.5,1,1.5,2],t=i.findIndex(e=>Math.abs(e-w.speed)<.01);K0(i[(t+1)%i.length])}function n6(i){let t=Math.max(.001,w.duration/zn);ve.src&&!ve.paused?w.time=ve.currentTime:w.time+=i*w.speed,w.time>=t&&(w.loop?(w.time=w.time%t,It&&It.physicsReset(),ve.src&&(ve.currentTime=Math.min(w.time,Math.max(0,(ve.duration||t)-.02)),ve.play().catch(()=>{}))):(w.time=t,Bn()));let e=an(Math.round(w.time*zn),0,w.duration);e!==w.currentFrame&&(w.currentFrame=e,J0())}function J0(){fc(),sf(),ii()}function Q0(i){return w.modelKind==="mmd"&&It?[0,0,0]:Ue.restEulers[i]||zs[i]||[0,0,0]}function Ha(i,t=w.currentFrame){return Ir(Ls[i],Q0(i),t)}function j0(i){return gc(Jh[i],w.currentFrame)}function i6(i){return(Ls[i]||[]).map(t=>t.frame)}function jh(i,t,e){w.isPlaying&&Bn();let n=Ha(i),s=(t||n.euler).slice(),r=(e||n.pos).slice(),a=w.currentFrame,o=w.boneKeys.find(l=>l.bone===i&&l.frame===a);o?(o.euler=s,o.position=r):w.boneKeys.push({bone:i,frame:a,euler:s,position:r}),w.activePreset=null,It&&It.physicsReset(),On(),ge(),Wa()}function s6(i){jh(w.selectedBone,i)}function r6(i){jh(w.selectedBone,null,i)}function a6(i){jh(i,Q0(i).slice(),[0,0,0]),Ee(`${Ka[i]||i} \u5DF2\u56DE\u5230\u521D\u59CB\u59FF\u6001`)}function o6(i){w.boneKeys=w.boneKeys.filter(t=>t.bone!==i),On(),ge(),Ee(`\u5DF2\u6E05\u9664\u300C${Ka[i]||i}\u300D\u7684\u5168\u90E8\u5173\u952E\u5E27`)}function l6(i,t){w.isPlaying&&Bn();let e=an(t,0,1),n=w.currentFrame,s=w.morphKeys.find(r=>r.morph===i&&r.frame===n);s?s.value=e:w.morphKeys.push({morph:i,frame:n,value:e}),w.activePreset=null,On(),ge(),Wa()}function c6(i){w.isPlaying&&Bn();let t={smile:{\u307E\u3070\u305F\u304D:0,\u7B11\u3044:.85,\u3042:0,\u6012\u308A:0,\u3073\u3063\u304F\u308A:0,\u7167\u308C:.3},blink:{\u307E\u3070\u305F\u304D:1,\u7B11\u3044:.2,\u3042:0,\u6012\u308A:0,\u3073\u3063\u304F\u308A:0,\u7167\u308C:.1},surprise:{\u307E\u3070\u305F\u304D:0,\u7B11\u3044:0,\u3042:.4,\u6012\u308A:0,\u3073\u3063\u304F\u308A:.85,\u7167\u308C:0},angry:{\u307E\u3070\u305F\u304D:0,\u7B11\u3044:0,\u3042:.25,\u6012\u308A:.85,\u3073\u3063\u304F\u308A:0,\u7167\u308C:0},shy:{\u307E\u3070\u305F\u304D:.15,\u7B11\u3044:.4,\u3042:0,\u6012\u308A:0,\u3073\u3063\u304F\u308A:0,\u7167\u308C:.9},neutral:{\u307E\u3070\u305F\u304D:0,\u7B11\u3044:0,\u3042:0,\u6012\u308A:0,\u3073\u3063\u304F\u308A:0,\u7167\u308C:0}},e=t[i]||t.neutral,n=w.currentFrame;w.morphKeys=w.morphKeys.filter(s=>s.frame!==n||!on.includes(s.morph));for(let s of on)w.morphKeys.push({morph:s,frame:n,value:e[s]||0});w.activePreset=null,On(),ge(),Wa()}function h6(){w.morphKeys=[],On(),ge(),Wa(),Ee("\u5DF2\u6E05\u7A7A\u8868\u60C5\u5173\u952E\u5E27")}function u6(){Bn(),w.boneKeys=[],w.morphKeys=[],w.cameraKeys=[],w.cameraTrack=!1,w.time=0,w.currentFrame=0,On(),Ga(),It&&It.physicsReset(),ge(),fc(),Wa(),Ee("\u5DF2\u6E05\u7A7A\u6240\u6709\u5173\u952E\u5E27")}function f6(i){It&&It.physicsReset(),Bn();let t=ka[i]||ka.dance;w.boneKeys=hc(t.boneKeys),w.morphKeys=hc(t.morphKeys),w.duration=t.frames,w.cameraKeys=w.cameraKeys.filter(n=>n.frame<=t.frames),w.time=0,w.currentFrame=0,w.activePreset=i,On(),Ga(),ge();let e=$0.find(n=>n.id===i);Ee(`\u5DF2\u5E94\u7528\u300C${e?e.title:i}\u300D\xB7 ${t.frames} \u5E27`),Ar()}function Wa(){let i=document.getElementById("statKeys");i&&(i.textContent=w.boneKeys.length),sf(),ii()}function tu(i,t,e){let n=w.cameraKeys.find(s=>s.frame===i);n?n.pose={...t}:w.cameraKeys.push({frame:i,pose:{...t}}),w.cameraKeys.sort((s,r)=>s.frame-r.frame),On(),e||ii()}function d6(i){let t=Va();w.cameraTrack=!1,w.cameraMode=i,i==="free"&&(w.freeCam={...t},w.cameraPose.fov=t.fov),ge()}function p6(i){i?(w.cameraKeys.length||tu(w.currentFrame,Va(),!0),w.cameraTrack=!0):(w.cameraTrack=!1,w.cameraMode==="free"&&(w.freeCam={...w.cameraPose})),Ee(i?"\u955C\u5934\u8F68\u9053\u5DF2\u5F00\u542F\uFF1A\u9009\u673A\u4F4D\u6216\u300C\u767B\u8BB0\u955C\u5934\u300D\u90FD\u4F1A\u8BB0\u5728\u5F53\u524D\u5E27":"\u955C\u5934\u8F68\u9053\u5DF2\u5173\u95ED"),ge(),ii()}function m6(i){let t={...i};w.cameraTrack?(tu(w.currentFrame,t),Ee(`\u5DF2\u628A\u300C${i.title}\u300D\u8BB0\u5728\u7B2C ${w.currentFrame} \u5E27`)):w.cameraMode==="free"&&(w.freeCam={...t}),w.cameraPose={...t},ge()}function g6(i){w.cameraPose.fov=an(i,18,70),w.cameraMode==="free"&&!w.cameraTrack&&(w.freeCam.fov=w.cameraPose.fov)}function x6(){let i=Va();tu(w.currentFrame,i),w.cameraTrack=!0,ge(),Ee(`\u955C\u5934\u5173\u952E\u5E27\u5DF2\u8BB0\u5728\u7B2C ${w.currentFrame} \u5E27`),ii()}function v6(){w.cameraKeys=[],w.cameraTrack=!1,On(),ge(),Ee("\u5DF2\u6E05\u9664\u955C\u5934\u8F68\u9053"),ii()}function fn(){$t("#projectTitle").textContent=w.name,Un(".dock-btn").forEach(t=>t.classList.toggle("on",t.dataset.tool===w.activeTool));let i=w.timelineExpanded&&!w.activeTool;$t("#timelineHost").style.display=i?"":"none",Ns(),fc(),_6(),i&&requestAnimationFrame(ii)}function _6(){let i=$t("#panelHost");w.activeTool||(i.innerHTML="")}function y6(i){w.activeTool=w.activeTool===i?null:i,ue(),fn(),ge()}var Tn=$t("#tl"),M6=Tn.getContext("2d"),uc=!1,Zh=!1;function ii(){let i=Tn.parentElement,t=i.clientWidth,e=i.clientHeight;if(!t||!e)return;let n=Math.min(window.devicePixelRatio||1,2),s=Math.round(t*n),r=Math.round(e*n);(Tn.width!==s||Tn.height!==r)&&(Tn.width=s,Tn.height=r);let a=M6;a.setTransform(n,0,0,n,0,0),a.clearRect(0,0,t,e);let o=42,c=Math.max(1,t-o-8),h=Math.max(1,w.duration),f=v=>o+v/h*c,u=[33,53,73],g=h<=180?30:h<=420?60:120,d=Math.max(5,Math.floor(g/6));a.lineWidth=1,a.font="600 8px -apple-system, BlinkMacSystemFont, sans-serif",a.textAlign="center",a.textBaseline="middle";for(let v=0;v<=h;v+=d){let M=f(v),E=v%g===0;a.strokeStyle=E?"rgba(129,123,152,.6)":"#E5DFF1",a.beginPath(),a.moveTo(M,E?14:17),a.lineTo(M,21),a.stroke(),E&&(a.fillStyle="#817B98",a.fillText(String(v),M,8.5))}a.font="700 9px -apple-system, BlinkMacSystemFont, sans-serif",a.textAlign="left",a.textBaseline="middle",["\u52A8\u4F5C","\u8868\u60C5","\u955C\u5934"].forEach((v,M)=>{let E=u[M];a.fillStyle="#817B98",a.fillText(v,9,E+.5),a.strokeStyle="rgba(229,223,241,.75)",a.beginPath(),a.moveTo(o,E+9.5),a.lineTo(t-4,E+9.5),a.stroke()});function p(v,M,E,S,m){a.beginPath(),a.moveTo(v,M-E),a.lineTo(v+E,M),a.lineTo(v,M+E),a.lineTo(v-E,M),a.closePath(),S&&(a.fillStyle=S,a.fill()),m&&(a.strokeStyle=m,a.lineWidth=.8,a.stroke())}function x(v,M,E,S){a.beginPath(),a.arc(v,M,E,0,Math.PI*2),a.fillStyle=S,a.fill()}if(Ba.length){let v=Math.max(1,Math.floor(Ba.length/70));for(let M=0;M<Ba.length;M+=v)p(f(Ba[M]),u[0],2,"rgba(108,76,241,.32)")}for(let v of i6(w.selectedBone))p(f(v),u[0],3.7,"#E8971F","#ffffff");for(let v of Z0)p(f(v),u[1],3,"rgba(228,92,140,.9)");w.cameraTrack&&ji.length>=2&&(a.strokeStyle="rgba(60,108,240,.35)",a.lineWidth=2,a.beginPath(),a.moveTo(f(ji[0].frame),u[2]),a.lineTo(f(ji[ji.length-1].frame),u[2]),a.stroke());for(let v of ji)p(f(v.frame),u[2],3.4,w.cameraTrack?"#3C6CF0":"rgba(60,108,240,.35)");if(w.audioName){a.fillStyle="rgba(47,184,198,.65)";let v=1.25;a.beginPath(),a.roundRect(o,e-7,Math.max(0,c),2.5,v),a.fill()}let y=f(w.currentFrame);a.strokeStyle="#6C4CF1",a.lineWidth=1.6,a.lineCap="round",a.beginPath(),a.moveTo(y,17),a.lineTo(y,e-3),a.stroke(),x(y,16,3.6,"#6C4CF1")}function eu(i){let t=Tn.getBoundingClientRect(),e=(i-t.left)*(Tn.clientWidth/Math.max(1,t.width)),n=Math.max(1,Tn.clientWidth-42-8),s=an((e-42)/n,0,1),r=Math.round(s*w.duration);r!==w.currentFrame&&t6(r)}Tn.addEventListener("pointerdown",i=>{uc=!0,Zh=w.isPlaying,w.isPlaying&&Bn();try{Tn.setPointerCapture(i.pointerId)}catch{}eu(i.clientX)});Tn.addEventListener("pointermove",i=>{uc&&eu(i.clientX)});var tf=i=>{uc&&(eu(i.clientX),uc=!1,Zh&&Ar(),Zh=!1)};Tn.addEventListener("pointerup",tf);Tn.addEventListener("pointercancel",tf);$t("#btnTlCollapse").addEventListener("click",()=>{w.timelineExpanded=!1,fn()});function S6(i,t){return`<section class="panel">
    <div class="panel-head">
      <div class="panel-titles"><h2>${i.title}</h2><span>${i.subtitle}</span></div>
      <button class="close-btn" data-close-panel aria-label="\u5173\u95ED">${ie("x",12)}</button>
    </div>
    <div class="panel-scroll">${t}</div>
  </section>`}function un(i,t,e,n,s,r,a,o){return`<div class="slider-row">
    <div class="slider-head"><span class="lab">${t}</span><span class="val" id="${i}-val">${a}</span></div>
    <input class="range" type="range" id="${i}" min="${n}" max="${s}" step="${r}" value="${e}" style="--tint:${o||"var(--violet)"}">
  </div>`}function Cn({id:i="",title:t,iconName:e="",on:n=!1,tint:s="",data:r="",extra:a=""}){return`<button class="chip ${n?"on":""}" ${i?`id="${i}"`:""} ${r} ${a} style="${s?`--tint:${s}`:""}">${e?ie(e,11):""}${t}</button>`}function es(i,t,e){let n=i.querySelector("#"+t+"-val");n&&(n.textContent=e)}function ae(i,t,e,n){let s=i.querySelector(t);s&&s.addEventListener(e,n)}function za(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function W0(){if(!It)return"";let i=w.modelKind==="mmd",t=It.meta||{},e=t.name||t.fileName||"MMD \u6A21\u578B";return`<div class="model-switch">
    <button class="ms-opt ${i?"":"on"}" data-model-kind="builtin"><b>\u9732\u7C73 Lumi</b><span>\u5185\u7F6E\u89D2\u8272</span></button>
    <button class="ms-opt ${i?"on":""}" data-model-kind="mmd"><b>${za(e)}</b><span>\u5BFC\u5165\u6A21\u578B</span></button>
  </div>`}function b6(){if(w.modelKind==="mmd"&&It&&It.meta){let t=It.meta,e=t.supportedBones||[],n=on.filter(a=>t.morphSupport&&t.morphSupport[a]),s=t.missingCount||t.skippedMaterials||t.whiteMaterials?`<div class="hint warn">${[t.missingCount?`${t.missingCount} \u5F20\u8D34\u56FE\u672A\u968F\u6A21\u578B\u9009\u4E2D${t.missing&&t.missing.length?"\uFF1A"+za(t.missing.slice(0,3).join("\u3001"))+(t.missingCount>3?" \u7B49":""):""}`:"",t.skippedMaterials?`${t.skippedMaterials} \u4E2A\u7F3A\u8D34\u56FE\u6750\u8D28\u672A\u52A0\u8F7D`:"",t.whiteMaterials?`${t.whiteMaterials} \u4E2A\u7EAF\u767D\u8D34\u56FE\u6750\u8D28\u672A\u52A0\u8F7D`:""].filter(Boolean).join("\uFF1B")}\uFF08\u5BF9\u5E94\u90E8\u5206\u4E0D\u6E32\u67D3\uFF0C\u4E0D\u7528\u767D\u819C\u9876\u66FF\uFF09</div>`:"",r=on.map(a=>t.morphSupport&&t.morphSupport[a]?`${Pr[a]} \u2192 ${za(t.morphSupport[a])}`:`<s>${Pr[a]}</s>`).join(" \xB7 ");return`${W0()}
    <div class="char-card">
      <div class="char-avatar mmd">${ie("box",22)}</div>
      <div class="grow">
        <div class="char-name">${za(t.name||t.fileName)}</div>
        <div class="char-sub">${t.format.toUpperCase()} \u6A21\u578B \xB7 ${Number(t.vertices).toLocaleString()} \u9876\u70B9 / ${t.bones} \u9AA8\u9ABC / ${t.materials} \u6750\u8D28</div>
      </div>
      <button class="icon-btn ${w.characterVisible?"on":""}" id="btnCharVis" aria-label="\u663E\u793A / \u9690\u85CF\u89D2\u8272">${ie(w.characterVisible?"eye":"eyeOff",15)}</button>
    </div>
    ${un("sScale","\u89D2\u8272\u7F29\u653E",w.characterScale,.7,1.35,.01,w.characterScale.toFixed(2)+"\xD7")}
    <div class="stat-row">
      <div class="stat-card"><b>${e.length}</b><span>\u5339\u914D\u9AA8\u9ABC</span></div>
      <div class="stat-card"><b>${n.length}/6</b><span>\u8868\u60C5\u5339\u914D</span></div>
      <div class="stat-card"><b id="statKeys">${w.boneKeys.length}</b><span>\u5173\u952E\u5E27</span></div>
    </div>
    ${t.rigidBodies?`<div class="row-between">
      ${Cn({id:"chipPhysics",title:w.physicsOn?"\u521A\u4F53\u7269\u7406\uFF1A\u5F00":"\u521A\u4F53\u7269\u7406\uFF1A\u5173",iconName:"wind",on:w.physicsOn})}
      <button class="btn ghost" id="btnPhysReset" style="min-height:32px;padding:0 10px">${ie("reset",11)}\u91CD\u7F6E\u7269\u7406</button>
    </div>
    <div class="hint">${t.rigidBodies} \u4E2A\u521A\u4F53 \xB7 ${t.joints} \u4E2A\u5173\u8282{physNote(m)}</div>`:""}
    ${s}
    <div class="hint">\u8868\u60C5\u540D\u79F0\u5339\u914D\uFF1A${r}</div>
    <div class="btn-row">
      <button class="btn primary" id="btnImportModel">${ie("import",12)}\u66F4\u6362\u6A21\u578B</button>
      <button class="btn danger" id="btnRemoveModel">${ie("trash",12)}\u79FB\u9664\u6A21\u578B</button>
    </div>
    <div class="note-card">
      <b>\u5173\u4E8E\u5BFC\u5165\u6A21\u578B</b>
      <p>\u6A21\u578B\u4F1A\u8DDF\u968F\u5185\u7F6E\u52A8\u4F5C\u3001\u8868\u60C5\u4E0E\u955C\u5934\u8F68\u9053\uFF1A\u9AA8\u9ABC\u6309 MMD \u6807\u51C6\u540D\u79F0\u9A71\u52A8\uFF0C\u8868\u60C5\u6309\u540D\u79F0\u5339\u914D\uFF1B\u64AD\u653E VMD \u52A8\u4F5C\u65F6\uFF0C\u6A21\u578B\u91CC\u4E0E VMD \u9AA8\u9ABC\u540D\u5339\u914D\u7684\u5168\u90E8\u9AA8\u9ABC\uFF08\u624B\u6307\u3001\u80A9\u3001\u4E0A\u534A\u8EAB2\u3001\u4E0B\u534A\u8EAB\u3001\u8170\u3001\u6369\u9AA8\u7B49\uFF09\u90FD\u4F1A\u9A71\u52A8\uFF0C\u5E26\u300C\u8DB3\uFF29\uFF2B\u300D\u7B49 IK \u4E0E\u300C\u4ED8\u4E0E\u300D\u9AA8\u9ABC\uFF08\u5982 \u8DB3D\uFF09\u7684\u4F1A\u6309 IK \u6C42\u89E3\u540E\u9A71\u52A8\u817F\u90E8\u3002\u6750\u8D28\u58F0\u660E\u4E86\u8D34\u56FE\u4F46\u627E\u4E0D\u5230\u8D34\u56FE\u6587\u4EF6\u7684\uFF0C\u6216\u8005\u8D34\u56FE\u672C\u8EAB\u5C31\u662F\u7EAF\u767D\u8272\u7684\uFF08\u767D\u819C\uFF09\uFF0C\u90A3\u4E00\u5757\u76F4\u63A5\u4E0D\u52A0\u8F7D\uFF08\u4E0D\u6E32\u67D3\uFF0C\u4E5F\u4E0D\u7528\u767D\u819C\u9876\u66FF\uFF09\uFF1B\u6A21\u578B\u81EA\u5E26\u7684\u7EAF\u8272\u6750\u8D28\u7167\u5E38\u663E\u793A\u3002\u6A21\u578B\u81EA\u5E26\u521A\u4F53\u4E0E\u5173\u8282\u65F6\uFF0C\u5934\u53D1\u3001\u88D9\u6446\u3001\u9970\u54C1\u4F1A\u6309 PMX \u91CC\u7684\u7269\u7406\u53C2\u6570\u5B9E\u65F6\u6446\u52A8\uFF08\u53EF\u5F00\u5173\u3001\u53EF\u91CD\u7F6E\uFF09\uFF1B\u6A21\u578B\u53EA\u5B58\u5728\u4E8E\u672C\u6B21\u4F1A\u8BDD\uFF0C\u5237\u65B0\u9875\u9762\u540E\u56DE\u5230\u5185\u7F6E\u89D2\u8272\u3002</p>
    </div>`}return`${W0()}
    <div class="char-card">
      <div class="char-avatar">${ie("stand",22)}</div>
      <div class="grow">
        <div class="char-name">\u9732\u7C73 Lumi</div>
        <div class="char-sub">\u5185\u7F6E\u89D2\u8272 \xB7 \u9CB8\u9C7C\u5C11\u5973 \xB7 22 \u9AA8\u9ABC / 6 \u8868\u60C5</div>
      </div>
      <button class="icon-btn ${w.characterVisible?"on":""}" id="btnCharVis" aria-label="\u663E\u793A / \u9690\u85CF\u89D2\u8272">${ie(w.characterVisible?"eye":"eyeOff",15)}</button>
    </div>
    ${un("sScale","\u89D2\u8272\u7F29\u653E",w.characterScale,.7,1.35,.01,w.characterScale.toFixed(2)+"\xD7")}
    <div class="stat-row">
      <div class="stat-card"><b>22</b><span>\u9AA8\u9ABC</span></div>
      <div class="stat-card"><b>6</b><span>\u8868\u60C5</span></div>
      <div class="stat-card"><b id="statKeys">${w.boneKeys.length}</b><span>\u5173\u952E\u5E27</span></div>
    </div>
    <div class="btn-row">
      <button class="btn primary" id="btnImportModel">${ie("import",12)}\u5BFC\u5165 MMD \u6A21\u578B</button>
      <button class="btn ghost" id="btnImportFolder">${ie("box",12)}\u9009\u62E9\u6587\u4EF6\u5939</button>
    </div>
    <div class="hint">\u652F\u6301 .pmx / .pmd\uFF1A\u53EF\u540C\u65F6\u9009\u4E2D\u6A21\u578B\u4E0E\u8D34\u56FE\uFF08png / jpg / bmp / tga / webp\uFF09\uFF0C\u6216\u76F4\u63A5\u9009\u4E00\u4E2A\u6253\u5305\u597D\u7684 .zip\uFF1B\u4E5F\u53EF\u4EE5\u628A\u6587\u4EF6\u62D6\u5230\u821E\u53F0\u4E0A\u3002</div>
    <div class="note-card">
      <b>\u5173\u4E8E\u6A21\u578B</b>
      <p>\u5185\u7F6E\u89D2\u8272\u4F7F\u7528 MMD \u6807\u51C6\u9AA8\u9ABC\u540D\u3002\u5BFC\u5165\u81EA\u5DF1\u7684 MMD \u6A21\u578B\u540E\uFF0C\u5185\u7F6E\u52A8\u4F5C\u3001\u8868\u60C5\u4E0E\u955C\u5934\u4F9D\u65E7\u53EF\u7528\uFF0C\u4E5F\u53EF\u4EE5\u5BFC\u5165 .vmd \u52A8\u4F5C\u6765\u9A71\u52A8\u5B83\u3002</p>
    </div>`}function w6(i){ae(i,"#sScale","input",t=>{w.characterScale=+t.target.value,es(i,"sScale",w.characterScale.toFixed(2)+"\xD7")}),ae(i,"#btnCharVis","click",()=>{w.characterVisible=!w.characterVisible,ue()}),ae(i,"#btnImportModel","click",()=>$t("#fileModel").click()),ae(i,"#btnImportFolder","click",()=>$t("#fileModelDir").click()),ae(i,"#btnRemoveModel","click",()=>nf()),ae(i,"#chipPhysics","click",()=>{w.physicsOn=!w.physicsOn,It&&(It.setPhysicsEnabled(w.physicsOn),It.physicsReset()),ue(),ge()}),ae(i,"#btnPhysReset","click",()=>{It&&(It.physicsReset(),ge()),Ee("\u7269\u7406\u5DF2\u91CD\u7F6E")}),Un("[data-model-kind]",i).forEach(t=>t.addEventListener("click",()=>ef(t.dataset.modelKind)))}function ef(i){i==="mmd"&&!It||(It&&It.physicsReset(),w.modelKind=i,Ue.setActiveHandle(i==="mmd"?It:null),i==="mmd"?(w.modelMeta=It.meta,It.boneSlots[w.selectedBone]||(w.selectedBone=Ge.find(t=>It.boneSlots[t])||w.selectedBone)):w.modelMeta=null,ge(),ue(),fn())}function nf(){It&&(Ue.setActiveHandle(null),It.dispose(),It=null,w.modelKind="builtin",w.modelMeta=null,Ge.includes(w.selectedBone)||(w.selectedBone="\u4E0A\u534A\u8EAB"),ge(),ue(),fn(),Ee("\u5DF2\u79FB\u9664\u5BFC\u5165\u6A21\u578B\uFF0C\u56DE\u5230\u5185\u7F6E\u89D2\u8272"))}function E6(){let i=Ha(w.selectedBone),t=w.modelKind==="mmd"&&It,e=t?Ge.filter(r=>It.boneSlots[r]):Ge,s=`<div class="chip-row" id="boneChips">${e.map(r=>Cn({title:Ka[r]||r,on:w.selectedBone===r,data:`data-bone="${r}"`,extra:'class="chip bone-chip'+(w.selectedBone===r?" on":"")+'"'})).join("")}</div>
    ${t&&e.length<Ge.length?`<div class="hint">\u6A21\u578B\u5339\u914D\u5230 ${e.length} / ${Ge.length} \u6839\u6807\u51C6\u9AA8\u9ABC\uFF08\u5185\u7F6E\u52A8\u4F5C\u53EA\u9A71\u52A8\u8FD9 ${Ge.length} \u6839\uFF09\uFF1B\u5BFC\u5165 VMD \u65F6\u6A21\u578B\u91CC\u4E0E\u9AA8\u9ABC\u540D\u5339\u914D\u7684 ${It.boneLookup.size} \u6839\u9AA8\u9ABC\u90FD\u4F1A\u9A71\u52A8\uFF0C\u542B\u624B\u6307\u3001\u80A9\u3001\u4E0A\u534A\u8EAB2\u3001\u4E0B\u534A\u8EAB\u3001\u6369\u9AA8${It.ikSolvers.length?`\u3001${It.ikSolvers.length} \u6761 IK \u94FE\u4E0E ${It.grants.length} \u6839\u4ED8\u4E0E\u9AA8\u9ABC`:""}\u3002</div>`:""}
    <div class="row-between">
      ${Cn({id:"chipShowBones",title:w.showBones?"\u9690\u85CF\u9AA8\u9ABC":"\u663E\u793A\u9AA8\u9ABC",iconName:"stand",on:w.showBones})}
      <span class="hint">\u7B2C ${w.currentFrame} \u5E27 \xB7 \u62D6\u52A8\u5373\u8BB0\u5E27</span>
    </div>
    ${un("rgX","\u65CB\u8F6C X \xB7 \u524D\u540E\u4FEF\u4EF0",i.euler[0],-180,180,1,Fs(i.euler[0]))}
    ${un("rgY","\u65CB\u8F6C Y \xB7 \u5DE6\u53F3\u8F6C\u52A8",i.euler[1],-180,180,1,Fs(i.euler[1]))}
    ${un("rgZ","\u65CB\u8F6C Z \xB7 \u4FA7\u503E / \u62AC\u81C2",i.euler[2],-180,180,1,Fs(i.euler[2]))}`;return w.selectedBone==="\u30BB\u30F3\u30BF\u30FC"&&(s+=un("rgPX","\u4F4D\u79FB X",i.pos[0],-.8,.8,.01,Bi(i.pos[0]),"var(--teal)")+un("rgPY","\u4F4D\u79FB Y \xB7 \u8DF3\u8DC3\u9AD8\u5EA6",i.pos[1],-.3,.8,.01,Bi(i.pos[1]),"var(--teal)")+un("rgPZ","\u4F4D\u79FB Z",i.pos[2],-.8,.8,.01,Bi(i.pos[2]),"var(--teal)")),s+=`<div class="btn-row">
      <button class="btn ghost" id="btnResetBone">${ie("reset",12)}\u91CD\u7F6E\u9AA8\u9ABC</button>
      <button class="btn danger" id="btnClearBone">${ie("trash",12)}\u6E05\u9664\u8BE5\u9AA8\u9ABC\u5E27</button>
    </div>`,s}function T6(i){Un(".bone-chip",i).forEach(t=>t.addEventListener("click",()=>{w.selectedBone=t.dataset.bone,w.showBones=!0,ue(),ge()})),ae(i,"#chipShowBones","click",()=>{w.showBones=!w.showBones,ue(),ge()}),["rgX","rgY","rgZ"].forEach((t,e)=>ae(i,"#"+t,"input",n=>{let s=+n.target.value;es(i,t,Fs(s));let r=Ha(w.selectedBone).euler.slice();r[e]=s,s6(r)})),["rgPX","rgPY","rgPZ"].forEach((t,e)=>ae(i,"#"+t,"input",n=>{let s=+n.target.value;es(i,t,Bi(s));let r=Ha(w.selectedBone).pos.slice();r[e]=s,r6(r)})),ae(i,"#btnResetBone","click",()=>{a6(w.selectedBone),ue()}),ae(i,"#btnClearBone","click",()=>{o6(w.selectedBone),ue()})}function A6(){let t=`<div class="chip-row">${[["\u5FAE\u7B11","smile"],["\u7728\u773C","blink"],["\u60CA\u8BB6","surprise"],["\u751F\u6C14","angry"],["\u5BB3\u7F9E","shy"],["\u81EA\u7136","neutral"]].map(e=>Cn({title:e[0],data:`data-epreset="${e[1]}"`,tint:"var(--rose)"})).join("")}</div>
    <div class="hint">\u62D6\u52A8\u6ED1\u6746\u4F1A\u5728\u5F53\u524D\u5E27\uFF08\u7B2C ${w.currentFrame} \u5E27\uFF09\u5199\u5165\u8868\u60C5\u5173\u952E\u5E27</div>`;if(w.modelKind==="mmd"&&It){let e=on.filter(n=>It.morphSupport[n]);t+=`<div class="hint">\u5F53\u524D\u6A21\u578B\u5339\u914D\u5230 ${e.length} / ${on.length} \u4E2A\u8868\u60C5${e.length?"\uFF1A"+e.map(n=>Pr[n]).join("\u3001"):"\uFF0C\u6ED1\u6746\u4E0D\u4F1A\u6539\u53D8\u6A21\u578B"}</div>`}return on.forEach((e,n)=>{let s=j0(e);t+=un("em"+n,`${Pr[e]} \xB7 ${e}`,s,0,1,.01,Math.round(s*100)+"%","var(--rose)")}),t+=`<button class="btn danger" id="btnClearMorphs">${ie("trash",12)}\u6E05\u7A7A\u8868\u60C5\u5173\u952E\u5E27</button>`,t}function C6(i){Un("[data-epreset]",i).forEach(t=>t.addEventListener("click",()=>{c6(t.dataset.epreset),ue()})),on.forEach((t,e)=>ae(i,"#em"+e,"input",n=>{let s=+n.target.value;es(i,"em"+e,Math.round(s*100)+"%"),l6(t,s)})),ae(i,"#btnClearMorphs","click",()=>{h6(),ue()})}function R6(){let i=`<div class="grid2">${$0.map(t=>`
      <button class="motion-card ${w.activePreset===t.id?"active":""}" data-motion="${t.id}">
        <span class="mc-icon">${ie({dance:"note",idle:"loop",wave:"face",spin:"reset",jump:"up",stand:"stand"}[t.id]||"note",15)}</span>
        <span class="mc-text"><span class="mc-title">${t.title}</span><span class="mc-sub">${t.subtitle}</span></span>
      </button>`).join("")}</div>
    <div class="stepper">
      <span class="grow">\u603B\u5E27\u6570</span>
      <button class="step-btn" id="btnDurMinus" aria-label="\u51CF\u5C11 30 \u5E27">${ie("minus",11)}</button>
      <span class="num" id="durNum">${w.duration}</span>
      <button class="step-btn" id="btnDurPlus" aria-label="\u589E\u52A0 30 \u5E27">${ie("plus",11)}</button>
    </div>
    ${un("sSpeed","\u64AD\u653E\u901F\u5EA6",w.speed,.25,2,.05,w.speed.toFixed(2)+"\xD7")}
    <div class="row-between">
      ${Cn({id:"chipLoop",title:"\u5FAA\u73AF\u64AD\u653E",iconName:"loop",on:w.loop})}
      <span class="row gap8">
        ${Cn({id:"btnImportMusic",title:w.audioName?"\u66F4\u6362\u97F3\u4E50":"\u5BFC\u5165\u97F3\u4E50",iconName:"music",tint:"var(--teal)"})}
        ${w.audioName?`<button class="icon-btn" id="btnRemoveMusic" aria-label="\u79FB\u9664\u97F3\u4E50" style="width:30px;height:30px;color:var(--danger)">${ie("trash",13)}</button>`:""}
      </span>
    </div>`;return w.audioName&&(i+=`<div class="hint" style="color:var(--teal)">\u266A ${w.audioName}</div>`),i+=`<div class="btn-row">
      <button class="btn ghost" id="btnImportVmd">${ie("import",12)}\u5BFC\u5165 VMD</button>
      <button class="btn ghost" id="btnExportVmd">${ie("export",12)}\u5BFC\u51FA VMD</button>
    </div>
    <button class="btn danger" id="btnClearAll">${ie("trash",12)}\u6E05\u7A7A\u5168\u90E8\u5173\u952E\u5E27</button>`,i}function I6(i){Un(".motion-card",i).forEach(t=>t.addEventListener("click",()=>{f6(t.dataset.motion),ue(),fn()})),ae(i,"#btnDurMinus","click",()=>{w.duration=Math.max(30,w.duration-30),X0(),ue(),fn()}),ae(i,"#btnDurPlus","click",()=>{w.duration=Math.min(1800,w.duration+30),X0(),ue(),fn()}),ae(i,"#sSpeed","input",t=>{K0(+t.target.value),es(i,"sSpeed",(+t.target.value).toFixed(2)+"\xD7")}),ae(i,"#chipLoop","click",()=>{w.loop=!w.loop,ue(),Ns()}),ae(i,"#btnImportMusic","click",()=>$t("#fileAudio").click()),ae(i,"#btnRemoveMusic","click",()=>{W6(),ue()}),ae(i,"#btnImportVmd","click",()=>$t("#fileVmd").click()),ae(i,"#btnExportVmd","click",()=>Ee("VMD \u5BFC\u51FA\u5728 iOS \u5DE5\u7A0B\u4E2D\u63D0\u4F9B\uFF0830 fps \xB7 Shift-JIS \u9AA8\u9ABC\u540D\uFF09")),ae(i,"#btnClearAll","click",()=>{u6(),ue(),fn()})}function X0(){let i=w.duration/zn;w.time>i&&(w.time=i,w.currentFrame=w.duration),Ga(),ge()}function P6(){let i=w.modelKind==="mmd"&&It,t=Er[w.matPreset]||rc[0];return`<span class="field-label" style="margin-bottom:0">\u6750\u8D28\u6E32\u67D3\u9884\u8BBE</span>
    <div class="chip-row">${rc.map(e=>Cn({title:e.title,on:w.matPreset===e.id,data:`data-matpreset="${e.id}"`})).join("")}</div>
    <div class="hint">${za(t.hint)}${i?"":"\uFF1B\u5BFC\u5165 MMD \u6A21\u578B\u540E\u751F\u6548"}</div>
    <span class="field-label" style="margin-bottom:0">\u706F\u5149\u4E0E\u753B\u9762</span>
    <div class="chip-row">${Object.keys(ls).map(e=>Cn({title:ls[e].title,on:w.lightStyle===e,data:`data-light="${e}"`})).join("")}</div>
    ${un("lIntensity","\u4E3B\u5149\u5F3A\u5EA6",w.lightIntensity,.3,2,.01,w.lightIntensity.toFixed(2))}
    ${un("lAmbient","\u73AF\u5883\u5149",w.ambient,.2,2,.01,w.ambient.toFixed(2))}
    ${un("lBloom","\u6CDB\u5149 Bloom",w.bloom,0,1.2,.01,w.bloom.toFixed(2),"var(--amber)")}
    ${un("lExposure","\u66DD\u5149",w.exposure,-.8,.8,.01,Bi(w.exposure),"var(--amber)")}
    ${un("lSat","\u9971\u548C\u5EA6",w.saturation,.4,1.6,.01,w.saturation.toFixed(2))}
    <div class="row-between">
      ${Cn({id:"chipOutline",title:w.outline?"\u63CF\u8FB9\uFF1A\u5F00":"\u63CF\u8FB9\uFF1A\u5173",iconName:"sliders",on:w.outline})}
      <span class="hint">HDR \xB7 Bloom \xB7 \u7C92\u5B50</span>
    </div>`}function L6(i){Un("[data-light]",i).forEach(e=>e.addEventListener("click",()=>{w.lightStyle=e.dataset.light,ue()})),Un("[data-matpreset]",i).forEach(e=>e.addEventListener("click",()=>{w.matPreset=e.dataset.matpreset,ue()}));let t=(e,n,s,r)=>ae(i,"#"+e,"input",a=>{let o=+a.target.value;w[n]=o,es(i,e,s(o))});t("lIntensity","lightIntensity",e=>e.toFixed(2)),t("lAmbient","ambient",e=>e.toFixed(2)),t("lBloom","bloom",e=>e.toFixed(2)),t("lExposure","exposure",e=>Bi(e)),t("lSat","saturation",e=>e.toFixed(2)),ae(i,"#chipOutline","click",()=>{w.outline=!w.outline,ue()})}function F6(){let i=`<div class="row-between">
      <span class="row gap8">
        ${["free","orbit","dolly"].map(t=>Cn({title:{free:"\u81EA\u7531",orbit:"\u73AF\u7ED5",dolly:"\u63A8\u62C9"}[t],iconName:{free:"person",orbit:"loop",dolly:"cam"}[t],on:!w.cameraTrack&&w.cameraMode===t,data:`data-cmode="${t}"`})).join("")}
      </span>
      ${Cn({id:"chipTrack",title:w.cameraTrack?"\u955C\u5934\u8F68\u9053\uFF1A\u5F00":"\u955C\u5934\u8F68\u9053\uFF1A\u5173",iconName:"film",on:w.cameraTrack,tint:"var(--amber)"})}
    </div>
    <div class="grid3">${Object.keys(ks).map(t=>{let e=ks[t];return`<button class="cam-preset ${!w.cameraTrack&&!w.cameraTrack&&w.cameraPose.yaw===e.yaw&&w.cameraPose.pitch===e.pitch&&w.cameraPose.distance===e.distance&&w.cameraPose.targetY===e.targetY?"on":""}" data-preset="${t}">${ie(e.icon,11)}${e.title}</button>`}).join("")}</div>
    ${un("sFov","\u89C6\u91CE FOV",w.cameraPose.fov,18,70,1,Math.round(w.cameraPose.fov)+"\xB0")}`;return!w.cameraTrack&&w.cameraMode==="orbit"&&(i+=un("sOrbit","\u73AF\u7ED5\u901F\u5EA6\uFF08\u5EA6 / \u79D2\uFF09",w.orbitSpeed,4,60,1,Math.round(w.orbitSpeed)+"\xB0/s","var(--teal)")),i+=`<div class="btn-row">
      <button class="btn primary" id="btnRegisterCam">${ie("camera",12)}\u767B\u8BB0\u5F53\u524D\u955C\u5934</button>
      <button class="btn danger" id="btnClearCam">${ie("trash",12)}\u6E05\u9664\u955C\u5934</button>
    </div>
    <div class="hint">${nu()}</div>`,i}function nu(){return w.cameraTrack?`\u955C\u5934\u8F68\u9053\u5DF2\u5F00\u542F\uFF1A\u9009\u62E9\u673A\u4F4D\u4F1A\u5728\u7B2C ${w.currentFrame} \u5E27\u5199\u5165\u955C\u5934\u5173\u952E\u5E27\uFF1B\u70B9\u300C\u767B\u8BB0\u5F53\u524D\u955C\u5934\u300D\u53EF\u628A\u73AF\u7ED5 / \u81EA\u7531\u89C6\u89D2\u7684\u5F53\u524D\u753B\u9762\u8BB0\u6210\u5173\u952E\u5E27\u3002`:w.cameraMode==="free"?"\u81EA\u7531\u89C6\u89D2\uFF1A\u5728\u753B\u9762\u4E0A\u5355\u6307\u62D6\u52A8\u65CB\u8F6C\u3001\u6EDA\u8F6E\u7F29\u653E\u3002":w.cameraMode==="orbit"?"\u73AF\u7ED5\u8FD0\u955C\uFF1A\u955C\u5934\u56F4\u7ED5\u89D2\u8272\u5300\u901F\u8F6C\u52A8\uFF0C\u901F\u5EA6\u53EF\u8C03\u3002":"\u63A8\u62C9\u8FD0\u955C\uFF1A\u955C\u5934\u7F13\u6162\u63A8\u8FD1\u62C9\u8FDC\u5E76\u8F7B\u5FAE\u6447\u6446\u3002"}function D6(i){Un("[data-cmode]",i).forEach(t=>t.addEventListener("click",()=>{d6(t.dataset.cmode),ue()})),ae(i,"#chipTrack","click",()=>{p6(!w.cameraTrack),ue()}),Un(".cam-preset",i).forEach(t=>t.addEventListener("click",()=>{m6({...ks[t.dataset.preset],key:t.dataset.preset}),ue()})),ae(i,"#sFov","input",t=>{g6(+t.target.value),es(i,"sFov",Math.round(+t.target.value)+"\xB0")}),ae(i,"#sOrbit","input",t=>{w.orbitSpeed=+t.target.value,es(i,"sOrbit",Math.round(+t.target.value)+"\xB0/s")}),ae(i,"#btnRegisterCam","click",()=>{x6(),ue()}),ae(i,"#btnClearCam","click",()=>{v6(),ue()})}function N6(){return`<span class="field-label" style="margin-bottom:0">\u821E\u53F0\u80CC\u666F</span>
    <div class="swatch-row">${Object.keys(yi).map(i=>{let t=yi[i],e=w.stageStyle===i;return`<button class="swatch ${e?"on":""} ${t.bright?"light":""}" data-stage="${i}" style="background:linear-gradient(180deg, ${t.top}, ${t.bottom})">
        ${e?`<span class="tick">${ie("sparkles",15)}</span>`:""}${t.title}
      </button>`}).join("")}</div>
    <div class="row gap8" style="flex-wrap:wrap">
      ${Cn({id:"chipGrid",title:"\u5730\u9762\u7F51\u683C",on:w.showGrid})}
      ${Cn({id:"chipParticles",title:"\u5149\u6591\u7C92\u5B50",on:w.showParticles,tint:"var(--teal)"})}
      ${Cn({id:"chipChar",title:w.characterVisible?"\u89D2\u8272\u53EF\u89C1":"\u89D2\u8272\u9690\u85CF",iconName:"eye",on:w.characterVisible})}
    </div>
    <div class="hint">\u821E\u53F0\u80CC\u666F\u3001\u706F\u5149\u9884\u8BBE\u4E0E\u753B\u9762\u7279\u6548\u4F1A\u5B9E\u65F6\u53CD\u9988\u5728\u89C6\u53E3\u4E2D\uFF1B\u5207\u6362\u300C\u706F\u5149\u300D\u9762\u677F\u91CC\u7684\u5149\u8272\u53EF\u4EE5\u642D\u914D\u51FA\u5B8C\u5168\u4E0D\u540C\u7684\u6C1B\u56F4\u3002</div>`}function U6(i){Un("[data-stage]",i).forEach(t=>t.addEventListener("click",()=>{w.stageStyle=t.dataset.stage,ue()})),ae(i,"#chipGrid","click",()=>{w.showGrid=!w.showGrid,ue()}),ae(i,"#chipParticles","click",()=>{w.showParticles=!w.showParticles,ue()}),ae(i,"#chipChar","click",()=>{w.characterVisible=!w.characterVisible,ue()})}function ue(){let i=$t("#panelHost");if(!w.activeTool){i.innerHTML="";return}let t=Kh.find(r=>r.id===w.activeTool);if(!t){i.innerHTML="";return}let e={model:[b6,w6],rig:[E6,T6],expression:[A6,C6],motion:[R6,I6],light:[P6,L6],camera:[F6,D6],stage:[N6,U6]},[n,s]=e[t.id];i.innerHTML=S6(t,n()),ae(i,"[data-close-panel]","click",()=>{w.activeTool=null,ue(),fn(),ge()}),s(i)}function sf(){if(!w.activeTool)return;let i=document.activeElement,t=(e,n,s)=>{let r=document.getElementById(e);r&&i!==r&&(r.value=n);let a=document.getElementById(e+"-val");a&&(a.textContent=s)};if(w.activeTool==="rig"){let e=Ha(w.selectedBone);t("rgX",e.euler[0],Fs(e.euler[0])),t("rgY",e.euler[1],Fs(e.euler[1])),t("rgZ",e.euler[2],Fs(e.euler[2])),w.selectedBone==="\u30BB\u30F3\u30BF\u30FC"&&(t("rgPX",e.pos[0],Bi(e.pos[0])),t("rgPY",e.pos[1],Bi(e.pos[1])),t("rgPZ",e.pos[2],Bi(e.pos[2])))}else if(w.activeTool==="expression")on.forEach((e,n)=>{let s=j0(e);t("em"+n,s,Math.round(s*100)+"%")});else if(w.activeTool==="camera"){let e=w.cameraPose.fov;t("sFov",e,Math.round(e)+"\xB0");let n=document.getElementById("camCaption");n&&(n.textContent=nu())}}var iu=$t("#backdrop"),rf=$t("#sheet"),Ds=$t("#sheetScroll"),su=$t("#confirm");function ru(i){Ds.innerHTML=i,iu.classList.add("open"),rf.classList.add("open")}function Xn(){iu.classList.remove("open"),rf.classList.remove("open")}iu.addEventListener("click",Xn);function O6(){ru(`
    <div class="sheet-head"><h3>\u821E\u53F0</h3><span class="tag">LumiStage</span><button class="close-btn" data-close-sheet aria-label="\u5173\u95ED">${ie("x",12)}</button></div>
    <span class="field-label">\u821E\u53F0\u540D\u79F0</span>
    <input class="text-input" id="menuName" value="${H6(w.name)}" placeholder="\u7ED9\u821E\u53F0\u8D77\u4E2A\u540D\u5B57">
    <div class="tile-grid">
      <button class="tile" data-act="exportProject">${ie("export",17)}<b>\u5BFC\u51FA\u5DE5\u7A0B</b><span>\u4FDD\u5B58\u5173\u952E\u5E27\u4E0E\u753B\u9762\u8BBE\u7F6E</span></button>
      <button class="tile" data-act="importProject">${ie("import",17)}<b>\u5BFC\u5165\u5DE5\u7A0B</b><span>\u6062\u590D .json \u5DE5\u7A0B</span></button>
      <button class="tile" data-act="exportVmd">${ie("film",17)}<b>\u5BFC\u51FA VMD</b><span>30 fps \u52A8\u4F5C\u6587\u4EF6</span></button>
      <button class="tile" data-act="shot">${ie("camera",17)}<b>\u622A\u56FE\u5206\u4EAB</b><span>\u4FDD\u5B58\u6216\u5206\u4EAB\u5F53\u524D\u753B\u9762</span></button>
      <button class="tile" data-act="help">${ie("help",17)}<b>\u4F7F\u7528\u8BF4\u660E</b><span>\u624B\u52BF\u4E0E\u5DE5\u4F5C\u6D41</span></button>
      <button class="tile danger" data-act="new">${ie("sparkles",17)}<b>\u65B0\u5EFA\u821E\u53F0</b><span>\u6062\u590D\u9ED8\u8BA4\u821E\u6B65</span></button>
    </div>
    <p class="sheet-note">\u6240\u6709\u6539\u52A8\u90FD\u4F1A\u81EA\u52A8\u4FDD\u5B58\u5728\u672C\u673A\uFF1B\u5BFC\u51FA\u5DE5\u7A0B\u53EF\u5907\u4EFD\uFF0C\u6216\u8FC1\u79FB\u5230\u53E6\u4E00\u53F0\u8BBE\u5907\u3002</p>
  `),ae(Ds,"#menuName","input",i=>{w.name=i.target.value||"\u672A\u547D\u540D\u821E\u53F0",$t("#projectTitle").textContent=w.name}),ae(Ds,"[data-close-sheet]","click",Xn),Un(".tile",Ds).forEach(i=>i.addEventListener("click",()=>{let t=i.dataset.act;t==="exportProject"?G6():t==="importProject"?(Xn(),$t("#fileProject").click()):t==="exportVmd"?Ee("VMD \u5BFC\u51FA\u5728 iOS \u5DE5\u7A0B\u4E2D\u63D0\u4F9B\uFF0830 fps \xB7 Shift-JIS \u9AA8\u9ABC\u540D\uFF09"):t==="shot"?(Xn(),cf()):t==="help"?(Xn(),setTimeout(k6,220)):t==="new"&&(Xn(),setTimeout(()=>su.classList.add("open"),200))}))}function B6(){ru(`
    <div class="sheet-head"><h3>\u6DFB\u52A0\u5230\u821E\u53F0</h3><span class="tag">\u52A8\u4F5C \xB7 \u97F3\u4E50 \xB7 \u5DE5\u7A0B</span><button class="close-btn" data-close-sheet aria-label="\u5173\u95ED">${ie("x",12)}</button></div>
    <div class="tile-grid" style="margin-top:4px">
      <button class="tile" data-act="vmd">${ie("import",17)}<b>\u5BFC\u5165 VMD \u52A8\u4F5C</b><span>\u66FF\u6362\u9AA8\u9ABC\u4E0E\u8868\u60C5\u5173\u952E\u5E27</span></button>
      <button class="tile" data-act="music">${ie("music",17)}<b>\u5BFC\u5165\u97F3\u4E50</b><span>\u97F3\u4E50\u6210\u4E3A\u64AD\u653E\u65F6\u949F\u4E3B\u8F68</span></button>
      <button class="tile" data-act="project">${ie("box",17)}<b>\u5BFC\u5165\u5DE5\u7A0B</b><span>\u6062\u590D .json \u5DE5\u7A0B</span></button>
    </div>
    <p class="sheet-note">\u5BFC\u5165\u7684 VMD / \u97F3\u4E50\u53EF\u968F\u65F6\u66FF\u6362\uFF1B\u5728 iOS \u5DE5\u7A0B\u4E2D\uFF0CVMD \u4E0E\u97F3\u4E50\u540C\u6837\u53EF\u4EE5\u4ECE\u8FD9\u91CC\u8FDB\u5165\u3002</p>
  `),ae(Ds,"[data-close-sheet]","click",Xn),Un(".tile",Ds).forEach(i=>i.addEventListener("click",()=>{let t=i.dataset.act;t==="vmd"?(Xn(),setTimeout(()=>$t("#fileVmd").click(),150)):t==="music"?(Xn(),setTimeout(()=>$t("#fileAudio").click(),150)):t==="project"&&(Xn(),setTimeout(()=>$t("#fileProject").click(),150))}))}var z6=[["01","\u64AD\u653E\u4E0E\u65F6\u95F4\u8F74","\u5E95\u90E8\u7D2B\u8272\u6309\u94AE\u64AD\u653E / \u6682\u505C\uFF1B\u65F6\u95F4\u8F74\u4E0A\u7684\u7D2B\u8272\u6E38\u6807\u53EF\u4EE5\u62D6\u52A8\u5B9A\u4F4D\uFF0C\u62D6\u52A8\u65F6\u4F1A\u81EA\u52A8\u6682\u505C\uFF0C\u677E\u624B\u540E\u7EE7\u7EED\u64AD\u653E\u3002\u53F3\u4FA7\u5C0F\u5706\u94AE\u53EF\u4EE5\u5207\u6362\u5FAA\u73AF\u548C 0.5\xD7 / 1\xD7 / 1.5\xD7 / 2\xD7 \u500D\u901F\u3002"],["02","\u6446\u59FF\u52BF\uFF0C\u81EA\u52A8\u8BB0\u5E27","\u70B9\u300C\u9AA8\u9ABC\u300D\u9009\u62E9\u5173\u8282\uFF0C\u62D6\u52A8 X / Y / Z \u6ED1\u6746\u5373\u53EF\u6446\u59FF\u52BF\uFF0C\u6BCF\u4E00\u4E2A\u6539\u52A8\u90FD\u4F1A\u7ACB\u5373\u5199\u5165\u5F53\u524D\u5E27\u7684\u5173\u952E\u5E27\u3002\u6253\u5F00\u300C\u663E\u793A\u9AA8\u9ABC\u300D\u53EF\u4EE5\u770B\u5230\u89C6\u53E3\u4E2D\u7684\u5173\u8282\u70B9\uFF1B\u53CC\u9A6C\u5C3E\u4E0E\u9CB8\u5C3E\u4F1A\u53E0\u52A0\u81EA\u7136\u7684\u6446\u52A8\u3002"],["03","\u8868\u60C5\u4E0E\u53E3\u578B","\u300C\u8868\u60C5\u300D\u9762\u677F\u6709\u7728\u773C\u3001\u5FAE\u7B11\u3001\u5F20\u53E3\u3001\u751F\u6C14\u3001\u60CA\u8BB6\u3001\u5BB3\u7F9E\u516D\u4E2A\u6ED1\u6746\uFF0C\u4EE5\u53CA\u4E00\u6392\u5FEB\u6377\u8868\u60C5\u3002\u4E0E\u9AA8\u9ABC\u4E00\u6837\uFF0C\u62D6\u52A8\u5373\u8BB0\u5E27\u3002"],["04","\u52A8\u4F5C\u4E0E\u97F3\u4E50","\u300C\u52A8\u4F5C\u300D\u9762\u677F\u5185\u7F6E\u516D\u6BB5\u52A8\u4F5C\uFF1B\u300C\u603B\u5E27\u6570\u300D\u63A7\u5236\u821E\u53F0\u957F\u5EA6\u3002\u53EF\u5BFC\u5165 .vmd \u52A8\u4F5C\uFF08\u66FF\u6362\u9AA8\u9ABC\u4E0E\u8868\u60C5\u5173\u952E\u5E27\u5E76\u81EA\u52A8\u9002\u914D\u65F6\u957F\uFF0C\u652F\u6301\u6807\u51C6\u65E5\u6587\u9AA8\u9ABC\u540D\u4E0E\u516D\u4E2A\u8868\u60C5\uFF09\u548C\u97F3\u4E50\uFF08\u97F3\u4E50\u4F1A\u6210\u4E3A\u64AD\u653E\u65F6\u949F\u7684\u4E3B\u8F68\uFF09\u3002"],["05","\u5BFC\u5165 MMD \u6A21\u578B","\u300C\u6A21\u578B\u300D\u9762\u677F\u53EF\u5BFC\u5165 .pmx / .pmd \u6A21\u578B\uFF1A\u540C\u65F6\u9009\u4E2D\u6A21\u578B\u6587\u4EF6\u548C\u8D34\u56FE\uFF0C\u6216\u9009\u4E00\u4E2A\u6253\u5305\u597D\u7684 .zip\uFF0C\u4E5F\u53EF\u4EE5\u628A\u6587\u4EF6\u76F4\u63A5\u62D6\u5230\u821E\u53F0\u4E0A\u3002\u6A21\u578B\u4F1A\u81EA\u52A8\u5BF9\u9F50\u821E\u53F0\u9AD8\u5EA6\uFF0C\u6309\u6807\u51C6\u9AA8\u9ABC\u540D\u548C\u8868\u60C5\u540D\u54CD\u5E94\u5185\u7F6E\u52A8\u4F5C\u3001\u6ED1\u6746\u548C\u955C\u5934\uFF1B\u300C\u8868\u60C5\u300D\u9762\u677F\u4F1A\u663E\u793A\u5339\u914D\u5230\u7684\u8868\u60C5\u3002"],["06","\u955C\u5934\u4E0E\u8F68\u9053","\u300C\u955C\u5934\u300D\u9762\u677F\u63D0\u4F9B\u81EA\u7531\u3001\u73AF\u7ED5\u3001\u63A8\u62C9\u4E09\u79CD\u673A\u4F4D\uFF0C\u4EE5\u53CA\u4E94\u4E2A\u5FEB\u6377\u6784\u56FE\u3002\u6253\u5F00\u300C\u955C\u5934\u8F68\u9053\u300D\u540E\uFF0C\u9009\u62E9\u673A\u4F4D\u6216\u70B9\u300C\u767B\u8BB0\u5F53\u524D\u955C\u5934\u300D\u90FD\u4F1A\u5728\u5F53\u524D\u5E27\u5199\u5165\u955C\u5934\u5173\u952E\u5E27\uFF0C\u8F68\u9053\u5185\u4F1A\u5E73\u6ED1\u63D2\u503C\u3002"],["07","\u5BFC\u5165\u4E0E\u5BFC\u51FA","\u5DE6\u4E0A\u89D2\u83DC\u5355\u53EF\u5BFC\u51FA\u5DE5\u7A0B JSON\u3001\u751F\u6210\u622A\u56FE\u5206\u4EAB\uFF1B\u300C\u52A8\u4F5C\u300D\u9762\u677F\u53EF\u5BFC\u5165 VMD\u3002\u5BFC\u51FA\u7684\u5DE5\u7A0B JSON \u4E0E iOS \u5DE5\u7A0B\u4E92\u901A\u3002"]];function k6(){ru(`
    <div class="sheet-head"><h3>\u4F7F\u7528\u8BF4\u660E</h3><span class="tag">\u628A\u955C\u5934\u3001\u52A8\u4F5C\u548C\u5149\u90FD\u63E1\u5728\u624B\u91CC</span><button class="close-btn" data-close-sheet aria-label="\u5173\u95ED">${ie("x",12)}</button></div>
    ${z6.map(i=>`<div class="help-item"><span class="n">${i[0]}</span><div><h4>${i[1]}</h4><p>${i[2]}</p></div></div>`).join("")}
    <p class="sheet-note" style="text-align:center;margin-top:6px">LumiStage 1.0 \xB7 SwiftUI + SceneKit \xB7 \u4E3A iPhone \u8BBE\u8BA1</p>
  `),ae(Ds,"[data-close-sheet]","click",Xn)}function H6(i){return String(i).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}$t("#confirmYes").addEventListener("click",()=>{su.classList.remove("open"),V6()});$t("#confirmNo").addEventListener("click",()=>su.classList.remove("open"));function V6(){Bn(),ve.pause(),ve.removeAttribute("src"),ve.load(),It&&(Ue.setActiveHandle(null),It.dispose(),It=null),w=Y0(),On(),w.isPlaying=!1,ge(),fn(),ue(),Ee("\u5DF2\u65B0\u5EFA\u821E\u53F0\uFF0C\u5E76\u8F7D\u5165\u9ED8\u8BA4\u821E\u6B65"),Ar()}function af(i,t){let e=document.createElement("a");e.href=i,e.download=t,document.body.appendChild(e),e.click(),e.remove()}function of(i){return(String(i).trim().replace(/[\/\\:*?"<>|\n\r\t]/g,"_")||"Project").slice(0,40)}function G6(){let i=r=>({x:+r[0].toFixed(5),y:+r[1].toFixed(5),z:+r[2].toFixed(5)}),t=r=>({yaw:r.yaw,pitch:r.pitch,distance:r.distance,targetY:r.targetY,fov:r.fov}),e={name:w.name,fps:zn,duration:w.duration,loop:w.loop,boneKeys:w.boneKeys.map(r=>({bone:r.bone,frame:Math.round(r.frame),euler:i(r.euler),position:i(r.position)})),morphKeys:w.morphKeys.map(r=>({morph:r.morph,frame:Math.round(r.frame),value:r.value})),cameraKeys:w.cameraKeys.map(r=>({frame:Math.round(r.frame),pose:t(r.pose)})),cameraTrack:w.cameraTrack,cameraMode:w.cameraMode,cameraPose:t(w.cameraPose),orbitSpeed:w.orbitSpeed,lightStyle:w.lightStyle,lightIntensity:w.lightIntensity,ambient:w.ambient,bloom:w.bloom,exposure:w.exposure,saturation:w.saturation,outline:w.outline,stageStyle:w.stageStyle,showGrid:w.showGrid,showParticles:w.showParticles,showBones:!!w.showBones,matPreset:w.matPreset,physicsOn:w.physicsOn,characterVisible:w.characterVisible,characterScale:w.characterScale,volume:.8,audioFileName:w.audioName||null},n=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),s=URL.createObjectURL(n);af(s,`LumiStage_${of(w.name)}.json`),setTimeout(()=>URL.revokeObjectURL(s),4e3),Xn(),Ee("\u5DE5\u7A0B\u6587\u4EF6\u5DF2\u5BFC\u51FA")}function lf(i){if(!i||!Array.isArray(i.boneKeys))throw new Error("bad project");let t=(e,n=[0,0,0])=>Array.isArray(e)?[Number(e[0])||0,Number(e[1])||0,Number(e[2])||0]:e&&typeof e=="object"?[Number(e.x)||0,Number(e.y)||0,Number(e.z)||0]:n;Bn(),w.name=i.name||"\u5BFC\u5165\u7684\u821E\u53F0",w.duration=an(Math.round(i.duration||240),30,1800),w.loop=i.loop!==!1,w.boneKeys=i.boneKeys.map(e=>({bone:e.bone,frame:e.frame,euler:t(e.euler),position:t(e.position)})),w.morphKeys=(i.morphKeys||[]).filter(e=>on.includes(e.morph)).map(e=>({morph:e.morph,frame:e.frame,value:an(Number(e.value)||0,0,1)})),w.cameraKeys=(i.cameraKeys||[]).map(e=>({frame:e.frame,pose:{...e.pose}})),w.cameraTrack=!!i.cameraTrack,w.cameraMode=["free","orbit","dolly"].includes(i.cameraMode)?i.cameraMode:"orbit",i.cameraPose&&(w.cameraPose={...w.cameraPose,...i.cameraPose}),w.freeCam={...w.cameraPose},w.stageStyle=yi[i.stageStyle]?i.stageStyle:"neon",w.lightStyle=ls[i.lightStyle]?i.lightStyle:"lumi",i.showGrid!==void 0&&(w.showGrid=!!i.showGrid),i.showParticles!==void 0&&(w.showParticles=!!i.showParticles),w.matPreset=Er[i.matPreset]?i.matPreset:"mmd",i.physicsOn!==void 0&&(w.physicsOn=!!i.physicsOn),i.characterVisible!==void 0&&(w.characterVisible=!!i.characterVisible),i.characterScale!==void 0&&(w.characterScale=an(Number(i.characterScale)||1,.7,1.35)),w.time=0,w.currentFrame=0,w.activePreset=null,On(),ge(),fn(),ue(),Ee(`\u5DF2\u8F7D\u5165\u5DE5\u7A0B\u300C${w.name}\u300D`)}$t("#fileProject").addEventListener("change",i=>{let t=i.target.files&&i.target.files[0];if(i.target.value="",!t)return;let e=new FileReader;e.onload=()=>{try{lf(JSON.parse(String(e.result)))}catch{Ee("\u5DE5\u7A0B\u6587\u4EF6\u65E0\u6CD5\u89E3\u6790")}},e.readAsText(t)});function W6(){Bn(),ve.pause(),ve.removeAttribute("src"),ve.load(),w.audioName=null,Ee("\u5DF2\u79FB\u9664\u97F3\u4E50"),au(),ii()}function au(){let i=$t("#tlAudio");w.audioName?(i.style.display="",i.innerHTML=`${ie("music",10)}${w.audioName}`):(i.style.display="none",i.innerHTML="")}$t("#fileAudio").addEventListener("change",i=>{let t=i.target.files&&i.target.files[0];i.target.value="",t&&(Bn(),ve.src=URL.createObjectURL(t),ve.load(),w.audioName=t.name,ve.onloadedmetadata=()=>{let e=Math.ceil((ve.duration||0)*zn),n=Math.max(30,Math.ceil(e/30)*30);n>w.duration&&(w.duration=Math.min(1800,n)),w.time=0,w.currentFrame=0,ge(),au(),fn(),ue(),Ee(`\u5DF2\u5BFC\u5165\u97F3\u4E50\u300C${t.name}\u300D\xB7 ${(ve.duration||0).toFixed(1)} \u79D2`)},ve.onerror=()=>Ee("\u8FD9\u4E2A\u97F3\u9891\u65E0\u6CD5\u64AD\u653E"))});var X6=$t("#fileModel"),q6=$t("#fileModelDir"),$6=$t("#fileVmd");async function dc(i){let t=[...i||[]];if(t.length){Ee("\u6B63\u5728\u8BFB\u53D6\u6A21\u578B\u2026"),await new Promise(e=>setTimeout(e,30));try{let e=await Promise.all(t.map(async a=>({name:a.webkitRelativePath||a.name||"file",bytes:new Uint8Array(await a.arrayBuffer())}))),n=await z0(e);It&&(Ue.setActiveHandle(null),It.dispose()),It=n,w.modelKind="mmd",w.modelMeta=n.meta,Ue.setActiveHandle(n),n.boneSlots[w.selectedBone]||(w.selectedBone=Ge.find(a=>n.boneSlots[a])||w.selectedBone),ge(),fn(),ue();let s=n.meta,r=`\u5DF2\u5BFC\u5165\u300C${s.name||s.fileName}\u300D\xB7 ${s.bones} \u9AA8\u9ABC / ${s.morphs} \u8868\u60C5`;s.missingCount&&(r+=` \xB7 \u7F3A ${s.missingCount} \u5F20\u8D34\u56FE`),s.skippedMaterials&&(r+=` \xB7 ${s.skippedMaterials} \u4E2A\u7F3A\u8D34\u56FE\u6750\u8D28\u672A\u52A0\u8F7D`),s.whiteMaterials&&(r+=` \xB7 ${s.whiteMaterials} \u4E2A\u7EAF\u767D\u8D34\u56FE\u6750\u8D28\u672A\u52A0\u8F7D`),s.rigidBodies&&(r+=` \xB7 ${s.rigidBodies} \u521A\u4F53`),Ee(r)}catch(e){console.error(e),Ee("\u6A21\u578B\u5BFC\u5165\u5931\u8D25\uFF1A"+(e&&e.message||e))}}}async function ou(i){if(i)try{let t=new Uint8Array(await i.arrayBuffer()),e=k0(t);if(!e.boneKeys.length&&!e.morphKeys.length)throw new Error("\u6CA1\u6709\u5339\u914D\u5230\u6807\u51C6\u9AA8\u9ABC\u6216\u8868\u60C5\u8F68\u9053");Bn(),w.boneKeys=e.boneKeys,w.morphKeys=e.morphKeys,w.activePreset=null,w.duration=an(Math.max(30,Math.ceil((e.maxFrame+1)/30)*30),30,1800),w.cameraKeys=w.cameraKeys.filter(n=>n.frame<=w.duration),w.time=0,w.currentFrame=0,On(),Ga(),It&&It.physicsReset(),ge(),fn(),ue(),Ee(`\u5DF2\u5BFC\u5165 VMD\u300C${i.name}\u300D\xB7 ${e.boneNames.length} \u9AA8\u9ABC / ${e.morphNames.length} \u8868\u60C5 / ${e.maxFrame} \u5E27`),Ar()}catch(t){console.error(t),Ee("VMD \u5BFC\u5165\u5931\u8D25\uFF1A"+(t&&t.message||t))}}X6.addEventListener("change",i=>{let t=[...i.target.files||[]];i.target.value="",dc(t)});q6.addEventListener("change",i=>{let t=[...i.target.files||[]];i.target.value="",dc(t)});$6.addEventListener("change",i=>{let t=i.target.files&&i.target.files[0];i.target.value="",ou(t)});var ns=$t("#stageArea");ns.addEventListener("dragover",i=>{i.preventDefault(),ns.classList.add("dropping")});ns.addEventListener("dragleave",()=>ns.classList.remove("dropping"));ns.addEventListener("drop",i=>{i.preventDefault(),ns.classList.remove("dropping");let t=[...i.dataTransfer&&i.dataTransfer.files||[]];if(!t.length)return;if(t.length===1&&/\.vmd$/i.test(t[0].name)){ou(t[0]);return}if(t.some(n=>/\.(pmx|pmd|zip)$/i.test(n.name))){dc(t);return}let e=t.find(n=>/\.json$/i.test(n.name));if(e){let n=new FileReader;n.onload=()=>{try{lf(JSON.parse(String(n.result)))}catch{Ee("\u5DE5\u7A0B\u6587\u4EF6\u65E0\u6CD5\u89E3\u6790")}},n.readAsText(e)}});window.addEventListener("dragover",i=>{i.dataTransfer&&[...i.dataTransfer.types].includes("Files")&&i.preventDefault()});window.addEventListener("drop",i=>{i.dataTransfer&&i.dataTransfer.files&&i.dataTransfer.files.length&&i.target!==ns&&!ns.contains(i.target)&&i.preventDefault()});function cf(){try{ge(),Ue.render();let i=Ue.canvas.toDataURL("image/png");af(i,`LumiStage_${of(w.name)}.png`),Ee("\u622A\u56FE\u5DF2\u751F\u6210\uFF083D \u753B\u9762\uFF09")}catch{Ee("\u622A\u56FE\u751F\u6210\u5931\u8D25")}}var ts=$t("#gl"),Qi=null;ts.addEventListener("pointerdown",i=>{if(!(w.cameraTrack||w.cameraMode!=="free")){Qi={x:i.clientX,y:i.clientY,cam:{...w.freeCam}};try{ts.setPointerCapture(i.pointerId)}catch{}}});ts.addEventListener("pointermove",i=>{if(!Qi)return;let t=ts.getBoundingClientRect(),e=ts.clientWidth/Math.max(1,t.width),n=(i.clientX-Qi.x)*e,s=(i.clientY-Qi.y)*e;w.freeCam={...Qi.cam,yaw:Qi.cam.yaw-n*.35,pitch:an(Qi.cam.pitch+s*.3,-70,70),fov:w.cameraPose.fov}});var hf=()=>{Qi=null};ts.addEventListener("pointerup",hf);ts.addEventListener("pointercancel",hf);ts.addEventListener("wheel",i=>{w.cameraTrack||w.cameraMode!=="free"||(i.preventDefault(),w.freeCam={...w.freeCam,distance:an(w.freeCam.distance*Math.exp(i.deltaY*.001),1,6)})},{passive:!1});function Y6(){$t("#dock").innerHTML=Kh.map(i=>`<button class="dock-btn" data-tool="${i.id}"><span class="di">${ie(i.icon,16)}</span><span>${i.title}</span></button>`).join(""),Un(".dock-btn").forEach(i=>i.addEventListener("click",()=>y6(i.dataset.tool)))}$t("#btnMenu").addEventListener("click",O6);$t("#btnAdd").addEventListener("click",B6);$t("#btnShot").addEventListener("click",cf);$t("#btnPlay").addEventListener("click",jm);$t("#btnLoop").addEventListener("click",()=>{w.loop=!w.loop,Ns()});$t("#btnSpeed").addEventListener("click",e6);$t("#btnTimeline").addEventListener("click",()=>{w.activeTool?(w.activeTool=null,w.timelineExpanded=!0,ue(),fn(),ge()):(w.timelineExpanded=!w.timelineExpanded,fn())});function uf(){let i=$t("#phoneWrap"),t=$t("#phone"),e=420,n=870,s=document.documentElement.clientWidth||0,r=Math.min(window.innerWidth||1e9,s||1e9,window.screen&&window.screen.width||1e9),a=Math.min(window.innerHeight||1e9,window.screen&&window.screen.height||1e9);if(r<=1080){t.style.transform="",i.style.width="",i.style.height="";return}let l=Math.min(440,Math.max(300,r-80)),c=Math.max(520,a-104),h=Math.min(1,l/e,c/n);t.style.transform=`scale(${h})`,i.style.width=Math.round(e*h)+"px",i.style.height=Math.round(n*h)+"px"}function lu(){let i=$t("#stageArea"),t=i.clientWidth,e=i.clientHeight;t>0&&e>0&&Ue.setSize(t,e)}var q0=new ResizeObserver(()=>{lu(),ii()});window.ResizeObserver&&(q0.observe($t("#stageArea")),q0.observe(Tn.parentElement));window.addEventListener("resize",()=>{uf(),lu(),ii()});var Yh=0;function ff(i){let t=Yh?Math.min((i-Yh)/1e3,.06666666666666667):.016666666666666666;if(Yh=i,w.isPlaying&&n6(t),ge(),Ue.render(),w.activeTool==="camera"){let e=document.getElementById("camCaption");e&&(e.textContent=nu())}requestAnimationFrame(ff)}Y6();uf();lu();On();fn();Ns();au();ge();fc();ii();setTimeout(()=>{Ar()},550);requestAnimationFrame(ff);window.__lumi={world:Ue,state:w,applyFrame:ge,effectiveCameraPose:Va,importModelFiles:dc,importVmdFile:ou,switchModelKind:ef,removeImportedModel:nf,getImported:()=>It};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
