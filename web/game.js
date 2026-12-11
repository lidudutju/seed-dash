'use strict';
var MeshKit=(()=>{var Ht=Object.defineProperty;var Te=Object.getOwnPropertyDescriptor;var Fe=Object.getOwnPropertyNames;var Re=Object.prototype.hasOwnProperty;var Ee=(_,t)=>{for(var e in t)Ht(_,e,{get:t[e],enumerable:!0})},ke=(_,t,e,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Fe(t))!Re.call(_,i)&&i!==e&&Ht(_,i,{get:()=>t[i],enumerable:!(s=Te(t,i))||s.enumerable});return _};var Ie=_=>ke(Ht({},"__esModule",{value:!0}),_);var Le={};Ee(Le,{BoxGeometry:()=>St,CylinderGeometry:()=>Yt,DodecahedronGeometry:()=>Jt,Euler:()=>lt,LatheGeometry:()=>Qt,Matrix3:()=>tt,Matrix4:()=>V,Quaternion:()=>j,RoundedBoxGeometry:()=>xe,SphereGeometry:()=>Wt,TorusGeometry:()=>Zt,Vector2:()=>O,Vector3:()=>y});var Kt=0,$t=1,te=2,ee=3,se=4,ie=5,re=6,ne=7;var ye=1015;var oe=35044;var Bt=2e3,ae=2001;function fe(_){for(let t=_.length-1;t>=0;--t)if(_[t]>=65535)return!0;return!1}var It=null;function _e(_){let t=_[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=_[1];e&&e.isStackTrace?_[0]+=" "+e.getLocation():_[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return _}function ut(..._){_=_e(_);let t="THREE."+_.shift();if(It)It("warn",t,..._);else{let e=_[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,..._)}}function $(..._){_=_e(_);let t="THREE."+_.shift();if(It)It("error",t,..._);else{let e=_[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,..._)}}var Ze={[Kt]:$t,[te]:re,[se]:ne,[ee]:ie,[$t]:Kt,[re]:te,[ne]:se,[ie]:ee};var v=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Je=Math.PI/180,Qe=180/Math.PI;function Pt(){let _=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(v[_&255]+v[_>>8&255]+v[_>>16&255]+v[_>>24&255]+"-"+v[t&255]+v[t>>8&255]+"-"+v[t>>16&15|64]+v[t>>24&255]+"-"+v[e&63|128]+v[e>>8&255]+"-"+v[e>>16&255]+v[e>>24&255]+v[s&255]+v[s>>8&255]+v[s>>16&255]+v[s>>24&255]).toLowerCase()}function I(_,t,e){return Math.max(t,Math.min(e,_))}function yt(_,t){switch(t.constructor){case Float32Array:return _;case Uint32Array:return _/4294967295;case Uint16Array:return _/65535;case Uint8Array:return _/255;case Int32Array:return Math.max(_/2147483647,-1);case Int16Array:return Math.max(_/32767,-1);case Int8Array:return Math.max(_/127,-1);default:throw new Error("Invalid component type.")}}function q(_,t){switch(t.constructor){case Float32Array:return _;case Uint32Array:return Math.round(_*4294967295);case Uint16Array:return Math.round(_*65535);case Uint8Array:return Math.round(_*255);case Int32Array:return Math.round(_*2147483647);case Int16Array:return Math.round(_*32767);case Int8Array:return Math.round(_*127);default:throw new Error("Invalid component type.")}}var j=class{constructor(t=0,e=0,s=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=s,this._w=i}static slerpFlat(t,e,s,i,r,o,a){let h=s[i+0],n=s[i+1],c=s[i+2],l=s[i+3],m=r[o+0],u=r[o+1],x=r[o+2],p=r[o+3];if(l!==p||h!==m||n!==u||c!==x){let b=h*m+n*u+c*x+l*p;b<0&&(m=-m,u=-u,x=-x,p=-p,b=-b);let f=1-a;if(b<.9995){let d=Math.acos(b),g=Math.sin(d);f=Math.sin(f*d)/g,a=Math.sin(a*d)/g,h=h*f+m*a,n=n*f+u*a,c=c*f+x*a,l=l*f+p*a}else{h=h*f+m*a,n=n*f+u*a,c=c*f+x*a,l=l*f+p*a;let d=1/Math.sqrt(h*h+n*n+c*c+l*l);h*=d,n*=d,c*=d,l*=d}}t[e]=h,t[e+1]=n,t[e+2]=c,t[e+3]=l}static multiplyQuaternionsFlat(t,e,s,i,r,o){let a=s[i],h=s[i+1],n=s[i+2],c=s[i+3],l=r[o],m=r[o+1],u=r[o+2],x=r[o+3];return t[e]=a*x+c*l+h*u-n*m,t[e+1]=h*x+c*m+n*l-a*u,t[e+2]=n*x+c*u+a*m-h*l,t[e+3]=c*x-a*l-h*m-n*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,s,i){return this._x=t,this._y=e,this._z=s,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let s=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,h=Math.sin,n=a(s/2),c=a(i/2),l=a(r/2),m=h(s/2),u=h(i/2),x=h(r/2);switch(o){case"XYZ":this._x=m*c*l+n*u*x,this._y=n*u*l-m*c*x,this._z=n*c*x+m*u*l,this._w=n*c*l-m*u*x;break;case"YXZ":this._x=m*c*l+n*u*x,this._y=n*u*l-m*c*x,this._z=n*c*x-m*u*l,this._w=n*c*l+m*u*x;break;case"ZXY":this._x=m*c*l-n*u*x,this._y=n*u*l+m*c*x,this._z=n*c*x+m*u*l,this._w=n*c*l-m*u*x;break;case"ZYX":this._x=m*c*l-n*u*x,this._y=n*u*l+m*c*x,this._z=n*c*x-m*u*l,this._w=n*c*l+m*u*x;break;case"YZX":this._x=m*c*l+n*u*x,this._y=n*u*l+m*c*x,this._z=n*c*x-m*u*l,this._w=n*c*l-m*u*x;break;case"XZY":this._x=m*c*l-n*u*x,this._y=n*u*l-m*c*x,this._z=n*c*x+m*u*l,this._w=n*c*l+m*u*x;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let s=e/2,i=Math.sin(s);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,s=e[0],i=e[4],r=e[8],o=e[1],a=e[5],h=e[9],n=e[2],c=e[6],l=e[10],m=s+a+l;if(m>0){let u=.5/Math.sqrt(m+1);this._w=.25/u,this._x=(c-h)*u,this._y=(r-n)*u,this._z=(o-i)*u}else if(s>a&&s>l){let u=2*Math.sqrt(1+s-a-l);this._w=(c-h)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+n)/u}else if(a>l){let u=2*Math.sqrt(1+a-s-l);this._w=(r-n)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(h+c)/u}else{let u=2*Math.sqrt(1+l-s-a);this._w=(o-i)/u,this._x=(r+n)/u,this._y=(h+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let s=t.dot(e)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(I(this.dot(t),-1,1)))}rotateTowards(t,e){let s=this.angleTo(t);if(s===0)return this;let i=Math.min(1,e/s);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let s=t._x,i=t._y,r=t._z,o=t._w,a=e._x,h=e._y,n=e._z,c=e._w;return this._x=s*c+o*a+i*n-r*h,this._y=i*c+o*h+r*a-s*n,this._z=r*c+o*n+s*h-i*a,this._w=o*c-s*a-i*h-r*n,this._onChangeCallback(),this}slerp(t,e){let s=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(s=-s,i=-i,r=-r,o=-o,a=-a);let h=1-e;if(a<.9995){let n=Math.acos(a),c=Math.sin(n);h=Math.sin(h*n)/c,e=Math.sin(e*n)/c,this._x=this._x*h+s*e,this._y=this._y*h+i*e,this._z=this._z*h+r*e,this._w=this._w*h+o*e,this._onChangeCallback()}else this._x=this._x*h+s*e,this._y=this._y*h+i*e,this._z=this._z*h+r*e,this._w=this._w*h+o*e,this.normalize();return this}slerpQuaternions(t,e,s){return this.copy(t).slerp(e,s)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),s=Math.random(),i=Math.sqrt(1-s),r=Math.sqrt(s);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var y=class _{constructor(t=0,e=0,s=0){_.prototype.isVector3=!0,this.x=t,this.y=e,this.z=s}set(t,e,s){return s===void 0&&(s=this.z),this.x=t,this.y=e,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Me.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Me.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,s=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*s+r[6]*i,this.y=r[1]*e+r[4]*s+r[7]*i,this.z=r[2]*e+r[5]*s+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,s=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*s+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*s+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*s+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*s+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,s=this.y,i=this.z,r=t.x,o=t.y,a=t.z,h=t.w,n=2*(o*i-a*s),c=2*(a*e-r*i),l=2*(r*s-o*e);return this.x=e+h*n+o*l-a*c,this.y=s+h*c+a*n-r*l,this.z=i+h*l+r*c-o*n,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,s=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*s+r[8]*i,this.y=r[1]*e+r[5]*s+r[9]*i,this.z=r[2]*e+r[6]*s+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=I(this.x,t.x,e.x),this.y=I(this.y,t.y,e.y),this.z=I(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=I(this.x,t,e),this.y=I(this.y,t,e),this.z=I(this.z,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(I(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let s=t.x,i=t.y,r=t.z,o=e.x,a=e.y,h=e.z;return this.x=i*h-r*a,this.y=r*o-s*h,this.z=s*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let s=t.dot(this)/e;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return he.copy(this).projectOnVector(t),this.sub(he)}reflect(t){return this.sub(he.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let s=this.dot(t)/e;return Math.acos(I(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,s=this.y-t.y,i=this.z-t.z;return e*e+s*s+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,s){let i=Math.sin(e)*t;return this.x=i*Math.sin(s),this.y=Math.cos(e)*t,this.z=i*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,s){return this.x=t*Math.sin(e),this.y=s,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=s,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,s=Math.sqrt(1-e*e);return this.x=s*Math.cos(t),this.y=e,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},he=new y,Me=new j;var V=class _{constructor(t,e,s,i,r,o,a,h,n,c,l,m,u,x,p,b){_.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,s,i,r,o,a,h,n,c,l,m,u,x,p,b)}set(t,e,s,i,r,o,a,h,n,c,l,m,u,x,p,b){let f=this.elements;return f[0]=t,f[4]=e,f[8]=s,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=h,f[2]=n,f[6]=c,f[10]=l,f[14]=m,f[3]=u,f[7]=x,f[11]=p,f[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _().fromArray(this.elements)}copy(t){let e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],e[9]=s[9],e[10]=s[10],e[11]=s[11],e[12]=s[12],e[13]=s[13],e[14]=s[14],e[15]=s[15],this}copyPosition(t){let e=this.elements,s=t.elements;return e[12]=s[12],e[13]=s[13],e[14]=s[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,s){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,e,s){return this.set(t.x,e.x,s.x,0,t.y,e.y,s.y,0,t.z,e.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let e=this.elements,s=t.elements,i=1/ft.setFromMatrixColumn(t,0).length(),r=1/ft.setFromMatrixColumn(t,1).length(),o=1/ft.setFromMatrixColumn(t,2).length();return e[0]=s[0]*i,e[1]=s[1]*i,e[2]=s[2]*i,e[3]=0,e[4]=s[4]*r,e[5]=s[5]*r,e[6]=s[6]*r,e[7]=0,e[8]=s[8]*o,e[9]=s[9]*o,e[10]=s[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,s=t.x,i=t.y,r=t.z,o=Math.cos(s),a=Math.sin(s),h=Math.cos(i),n=Math.sin(i),c=Math.cos(r),l=Math.sin(r);if(t.order==="XYZ"){let m=o*c,u=o*l,x=a*c,p=a*l;e[0]=h*c,e[4]=-h*l,e[8]=n,e[1]=u+x*n,e[5]=m-p*n,e[9]=-a*h,e[2]=p-m*n,e[6]=x+u*n,e[10]=o*h}else if(t.order==="YXZ"){let m=h*c,u=h*l,x=n*c,p=n*l;e[0]=m+p*a,e[4]=x*a-u,e[8]=o*n,e[1]=o*l,e[5]=o*c,e[9]=-a,e[2]=u*a-x,e[6]=p+m*a,e[10]=o*h}else if(t.order==="ZXY"){let m=h*c,u=h*l,x=n*c,p=n*l;e[0]=m-p*a,e[4]=-o*l,e[8]=x+u*a,e[1]=u+x*a,e[5]=o*c,e[9]=p-m*a,e[2]=-o*n,e[6]=a,e[10]=o*h}else if(t.order==="ZYX"){let m=o*c,u=o*l,x=a*c,p=a*l;e[0]=h*c,e[4]=x*n-u,e[8]=m*n+p,e[1]=h*l,e[5]=p*n+m,e[9]=u*n-x,e[2]=-n,e[6]=a*h,e[10]=o*h}else if(t.order==="YZX"){let m=o*h,u=o*n,x=a*h,p=a*n;e[0]=h*c,e[4]=p-m*l,e[8]=x*l+u,e[1]=l,e[5]=o*c,e[9]=-a*c,e[2]=-n*c,e[6]=u*l+x,e[10]=m-p*l}else if(t.order==="XZY"){let m=o*h,u=o*n,x=a*h,p=a*n;e[0]=h*c,e[4]=-l,e[8]=n*c,e[1]=m*l+p,e[5]=o*c,e[9]=u*l-x,e[2]=x*l-u,e[6]=a*c,e[10]=p*l+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pe,t,Oe)}lookAt(t,e,s){let i=this.elements;return W.subVectors(t,e),W.lengthSq()===0&&(W.z=1),W.normalize(),ot.crossVectors(s,W),ot.lengthSq()===0&&(Math.abs(s.z)===1?W.x+=1e-4:W.z+=1e-4,W.normalize(),ot.crossVectors(s,W)),ot.normalize(),Ot.crossVectors(W,ot),i[0]=ot.x,i[4]=Ot.x,i[8]=W.x,i[1]=ot.y,i[5]=Ot.y,i[9]=W.y,i[2]=ot.z,i[6]=Ot.z,i[10]=W.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let s=t.elements,i=e.elements,r=this.elements,o=s[0],a=s[4],h=s[8],n=s[12],c=s[1],l=s[5],m=s[9],u=s[13],x=s[2],p=s[6],b=s[10],f=s[14],d=s[3],g=s[7],M=s[11],w=s[15],A=i[0],B=i[4],z=i[8],S=i[12],C=i[1],F=i[5],T=i[9],R=i[13],P=i[2],E=i[6],Z=i[10],ct=i[14],nt=i[3],U=i[7],G=i[11],X=i[15];return r[0]=o*A+a*C+h*P+n*nt,r[4]=o*B+a*F+h*E+n*U,r[8]=o*z+a*T+h*Z+n*G,r[12]=o*S+a*R+h*ct+n*X,r[1]=c*A+l*C+m*P+u*nt,r[5]=c*B+l*F+m*E+u*U,r[9]=c*z+l*T+m*Z+u*G,r[13]=c*S+l*R+m*ct+u*X,r[2]=x*A+p*C+b*P+f*nt,r[6]=x*B+p*F+b*E+f*U,r[10]=x*z+p*T+b*Z+f*G,r[14]=x*S+p*R+b*ct+f*X,r[3]=d*A+g*C+M*P+w*nt,r[7]=d*B+g*F+M*E+w*U,r[11]=d*z+g*T+M*Z+w*G,r[15]=d*S+g*R+M*ct+w*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],s=t[4],i=t[8],r=t[12],o=t[1],a=t[5],h=t[9],n=t[13],c=t[2],l=t[6],m=t[10],u=t[14],x=t[3],p=t[7],b=t[11],f=t[15],d=h*u-n*m,g=a*u-n*l,M=a*m-h*l,w=o*u-n*c,A=o*m-h*c,B=o*l-a*c;return e*(p*d-b*g+f*M)-s*(x*d-b*w+f*A)+i*(x*g-p*w+f*B)-r*(x*M-p*A+b*B)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,s){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=s),this}invert(){let t=this.elements,e=t[0],s=t[1],i=t[2],r=t[3],o=t[4],a=t[5],h=t[6],n=t[7],c=t[8],l=t[9],m=t[10],u=t[11],x=t[12],p=t[13],b=t[14],f=t[15],d=e*a-s*o,g=e*h-i*o,M=e*n-r*o,w=s*h-i*a,A=s*n-r*a,B=i*n-r*h,z=c*p-l*x,S=c*b-m*x,C=c*f-u*x,F=l*b-m*p,T=l*f-u*p,R=m*f-u*b,P=d*R-g*T+M*F+w*C-A*S+B*z;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/P;return t[0]=(a*R-h*T+n*F)*E,t[1]=(i*T-s*R-r*F)*E,t[2]=(p*B-b*A+f*w)*E,t[3]=(m*A-l*B-u*w)*E,t[4]=(h*C-o*R-n*S)*E,t[5]=(e*R-i*C+r*S)*E,t[6]=(b*M-x*B-f*g)*E,t[7]=(c*B-m*M+u*g)*E,t[8]=(o*T-a*C+n*z)*E,t[9]=(s*C-e*T-r*z)*E,t[10]=(x*A-p*M+f*d)*E,t[11]=(l*M-c*A-u*d)*E,t[12]=(a*S-o*F-h*z)*E,t[13]=(e*F-s*S+i*z)*E,t[14]=(p*g-x*w-b*d)*E,t[15]=(c*w-l*g+m*d)*E,this}scale(t){let e=this.elements,s=t.x,i=t.y,r=t.z;return e[0]*=s,e[4]*=i,e[8]*=r,e[1]*=s,e[5]*=i,e[9]*=r,e[2]*=s,e[6]*=i,e[10]*=r,e[3]*=s,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,s,i))}makeTranslation(t,e,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,s,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,e,-s,0,0,s,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,0,s,0,0,1,0,0,-s,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,0,s,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let s=Math.cos(e),i=Math.sin(e),r=1-s,o=t.x,a=t.y,h=t.z,n=r*o,c=r*a;return this.set(n*o+s,n*a-i*h,n*h+i*a,0,n*a+i*h,c*a+s,c*h-i*o,0,n*h-i*a,c*h+i*o,r*h*h+s,0,0,0,0,1),this}makeScale(t,e,s){return this.set(t,0,0,0,0,e,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,e,s,i,r,o){return this.set(1,s,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,s){let i=this.elements,r=e._x,o=e._y,a=e._z,h=e._w,n=r+r,c=o+o,l=a+a,m=r*n,u=r*c,x=r*l,p=o*c,b=o*l,f=a*l,d=h*n,g=h*c,M=h*l,w=s.x,A=s.y,B=s.z;return i[0]=(1-(p+f))*w,i[1]=(u+M)*w,i[2]=(x-g)*w,i[3]=0,i[4]=(u-M)*A,i[5]=(1-(m+f))*A,i[6]=(b+d)*A,i[7]=0,i[8]=(x+g)*B,i[9]=(b-d)*B,i[10]=(1-(m+p))*B,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,s){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinant();if(r===0)return s.set(1,1,1),e.identity(),this;let o=ft.set(i[0],i[1],i[2]).length(),a=ft.set(i[4],i[5],i[6]).length(),h=ft.set(i[8],i[9],i[10]).length();r<0&&(o=-o),H.copy(this);let n=1/o,c=1/a,l=1/h;return H.elements[0]*=n,H.elements[1]*=n,H.elements[2]*=n,H.elements[4]*=c,H.elements[5]*=c,H.elements[6]*=c,H.elements[8]*=l,H.elements[9]*=l,H.elements[10]*=l,e.setFromRotationMatrix(H),s.x=o,s.y=a,s.z=h,this}makePerspective(t,e,s,i,r,o,a=Bt,h=!1){let n=this.elements,c=2*r/(e-t),l=2*r/(s-i),m=(e+t)/(e-t),u=(s+i)/(s-i),x,p;if(h)x=r/(o-r),p=o*r/(o-r);else if(a===Bt)x=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===ae)x=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return n[0]=c,n[4]=0,n[8]=m,n[12]=0,n[1]=0,n[5]=l,n[9]=u,n[13]=0,n[2]=0,n[6]=0,n[10]=x,n[14]=p,n[3]=0,n[7]=0,n[11]=-1,n[15]=0,this}makeOrthographic(t,e,s,i,r,o,a=Bt,h=!1){let n=this.elements,c=2/(e-t),l=2/(s-i),m=-(e+t)/(e-t),u=-(s+i)/(s-i),x,p;if(h)x=1/(o-r),p=o/(o-r);else if(a===Bt)x=-2/(o-r),p=-(o+r)/(o-r);else if(a===ae)x=-1/(o-r),p=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return n[0]=c,n[4]=0,n[8]=0,n[12]=m,n[1]=0,n[5]=l,n[9]=0,n[13]=u,n[2]=0,n[6]=0,n[10]=x,n[14]=p,n[3]=0,n[7]=0,n[11]=0,n[15]=1,this}equals(t){let e=this.elements,s=t.elements;for(let i=0;i<16;i++)if(e[i]!==s[i])return!1;return!0}fromArray(t,e=0){for(let s=0;s<16;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){let s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t[e+9]=s[9],t[e+10]=s[10],t[e+11]=s[11],t[e+12]=s[12],t[e+13]=s[13],t[e+14]=s[14],t[e+15]=s[15],t}},ft=new y,H=new V,Pe=new y(0,0,0),Oe=new y(1,1,1),ot=new y,Ot=new y,W=new y;var tt=class _{constructor(t,e,s,i,r,o,a,h,n){_.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,s,i,r,o,a,h,n)}set(t,e,s,i,r,o,a,h,n){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=r,c[5]=h,c[6]=s,c[7]=o,c[8]=n,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],this}extractBasis(t,e,s){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let s=t.elements,i=e.elements,r=this.elements,o=s[0],a=s[3],h=s[6],n=s[1],c=s[4],l=s[7],m=s[2],u=s[5],x=s[8],p=i[0],b=i[3],f=i[6],d=i[1],g=i[4],M=i[7],w=i[2],A=i[5],B=i[8];return r[0]=o*p+a*d+h*w,r[3]=o*b+a*g+h*A,r[6]=o*f+a*M+h*B,r[1]=n*p+c*d+l*w,r[4]=n*b+c*g+l*A,r[7]=n*f+c*M+l*B,r[2]=m*p+u*d+x*w,r[5]=m*b+u*g+x*A,r[8]=m*f+u*M+x*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],s=t[1],i=t[2],r=t[3],o=t[4],a=t[5],h=t[6],n=t[7],c=t[8];return e*o*c-e*a*n-s*r*c+s*a*h+i*r*n-i*o*h}invert(){let t=this.elements,e=t[0],s=t[1],i=t[2],r=t[3],o=t[4],a=t[5],h=t[6],n=t[7],c=t[8],l=c*o-a*n,m=a*h-c*r,u=n*r-o*h,x=e*l+s*m+i*u;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/x;return t[0]=l*p,t[1]=(i*n-c*s)*p,t[2]=(a*s-i*o)*p,t[3]=m*p,t[4]=(c*e-i*h)*p,t[5]=(i*r-a*e)*p,t[6]=u*p,t[7]=(s*h-n*e)*p,t[8]=(o*e-s*r)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,s,i,r,o,a){let h=Math.cos(r),n=Math.sin(r);return this.set(s*h,s*n,-s*(h*o+n*a)+o+t,-i*n,i*h,-i*(-n*o+h*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ce.makeScale(t,e)),this}rotate(t){return this.premultiply(ce.makeRotation(-t)),this}translate(t,e){return this.premultiply(ce.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,s,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,s=t.elements;for(let i=0;i<9;i++)if(e[i]!==s[i])return!1;return!0}fromArray(t,e=0){for(let s=0;s<9;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){let s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ce=new tt;var ge=new V,ze=new j,lt=class _{constructor(t=0,e=0,s=0,i=_.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=s,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,s,i=this._order){return this._x=t,this._y=e,this._z=s,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,s=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],h=i[1],n=i[5],c=i[9],l=i[2],m=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(I(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,n),this._z=0);break;case"YXZ":this._x=Math.asin(-I(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(h,n)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(I(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-l,u),this._z=Math.atan2(-o,n)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-I(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(m,u),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,n));break;case"YZX":this._z=Math.asin(I(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,n),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-I(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,n),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,s){return ge.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ge,e,s)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ze.setFromEuler(this),this.setFromQuaternion(ze,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};lt.DEFAULT_ORDER="XYZ";var O=class _{constructor(t=0,e=0){_.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,s=this.y,i=t.elements;return this.x=i[0]*e+i[3]*s+i[6],this.y=i[1]*e+i[4]*s+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=I(this.x,t.x,e.x),this.y=I(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=I(this.x,t,e),this.y=I(this.y,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(I(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let s=this.dot(t)/e;return Math.acos(I(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,s=this.y-t.y;return e*e+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let s=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*s-o*i+t.x,this.y=r*i+o*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};var st=class{constructor(t=new y(1/0,1/0,1/0),e=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e+=3)this.expandByPoint(K.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,s=t.count;e<s;e++)this.expandByPoint(K.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let s=K.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let r=s.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,K):K.fromBufferAttribute(r,o),K.applyMatrix4(t.matrixWorld),this.expandByPoint(K);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nt.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Nt.copy(s.boundingBox)),Nt.applyMatrix4(t.matrixWorld),this.union(Nt)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,K),K.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,s;return t.normal.x>0?(e=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),e<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ct),Dt.subVectors(this.max,Ct),_t.subVectors(t.a,Ct),Mt.subVectors(t.b,Ct),gt.subVectors(t.c,Ct),at.subVectors(Mt,_t),ht.subVectors(gt,Mt),mt.subVectors(_t,gt);let e=[0,-at.z,at.y,0,-ht.z,ht.y,0,-mt.z,mt.y,at.z,0,-at.x,ht.z,0,-ht.x,mt.z,0,-mt.x,-at.y,at.x,0,-ht.y,ht.x,0,-mt.y,mt.x,0];return!ue(e,_t,Mt,gt,Dt)||(e=[1,0,0,0,1,0,0,0,1],!ue(e,_t,Mt,gt,Dt))?!1:(Ut.crossVectors(at,ht),e=[Ut.x,Ut.y,Ut.z],ue(e,_t,Mt,gt,Dt))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,K).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(K).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(et[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),et[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),et[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),et[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),et[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),et[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),et[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),et[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(et),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},et=[new y,new y,new y,new y,new y,new y,new y,new y],K=new y,Nt=new st,_t=new y,Mt=new y,gt=new y,at=new y,ht=new y,mt=new y,Ct=new y,Dt=new y,Ut=new y,pt=new y;function ue(_,t,e,s,i){for(let r=0,o=_.length-3;r<=o;r+=3){pt.fromArray(_,r);let a=i.x*Math.abs(pt.x)+i.y*Math.abs(pt.y)+i.z*Math.abs(pt.z),h=t.dot(pt),n=e.dot(pt),c=s.dot(pt);if(Math.max(-Math.max(h,n,c),Math.min(h,n,c))>a)return!1}return!0}var zt=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(e)===-1&&s[t].push(e)}hasEventListener(t,e){let s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(e)!==-1}removeEventListener(t,e){let s=this._listeners;if(s===void 0)return;let i=s[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let s=e[t.type];if(s!==void 0){t.target=this;let i=s.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}};var N=new y,Gt=new O,Ne=0,it=class{constructor(t,e,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ne++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=s,this.usage=oe,this.updateRanges=[],this.gpuType=ye,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,s){t*=this.itemSize,s*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[s+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,s=this.count;e<s;e++)Gt.fromBufferAttribute(this,e),Gt.applyMatrix3(t),this.setXY(e,Gt.x,Gt.y);else if(this.itemSize===3)for(let e=0,s=this.count;e<s;e++)N.fromBufferAttribute(this,e),N.applyMatrix3(t),this.setXYZ(e,N.x,N.y,N.z);return this}applyMatrix4(t){for(let e=0,s=this.count;e<s;e++)N.fromBufferAttribute(this,e),N.applyMatrix4(t),this.setXYZ(e,N.x,N.y,N.z);return this}applyNormalMatrix(t){for(let e=0,s=this.count;e<s;e++)N.fromBufferAttribute(this,e),N.applyNormalMatrix(t),this.setXYZ(e,N.x,N.y,N.z);return this}transformDirection(t){for(let e=0,s=this.count;e<s;e++)N.fromBufferAttribute(this,e),N.transformDirection(t),this.setXYZ(e,N.x,N.y,N.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let s=this.array[t*this.itemSize+e];return this.normalized&&(s=yt(s,this.array)),s}setComponent(t,e,s){return this.normalized&&(s=q(s,this.array)),this.array[t*this.itemSize+e]=s,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yt(e,this.array)),e}setX(t,e){return this.normalized&&(e=q(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yt(e,this.array)),e}setY(t,e){return this.normalized&&(e=q(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yt(e,this.array)),e}setZ(t,e){return this.normalized&&(e=q(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yt(e,this.array)),e}setW(t,e){return this.normalized&&(e=q(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,s){return t*=this.itemSize,this.normalized&&(e=q(e,this.array),s=q(s,this.array)),this.array[t+0]=e,this.array[t+1]=s,this}setXYZ(t,e,s,i){return t*=this.itemSize,this.normalized&&(e=q(e,this.array),s=q(s,this.array),i=q(i,this.array)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=i,this}setXYZW(t,e,s,i,r){return t*=this.itemSize,this.normalized&&(e=q(e,this.array),s=q(s,this.array),i=q(i,this.array),r=q(r,this.array)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oe&&(t.usage=this.usage),t}};var vt=class extends it{constructor(t,e,s){super(new Uint16Array(t),e,s)}};var qt=class extends it{constructor(t,e,s){super(new Uint32Array(t),e,s)}};var k=class extends it{constructor(t,e,s){super(new Float32Array(t),e,s)}};var De=new st,Tt=new y,le=new y,Vt=class{constructor(t=new y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let s=this.center;e!==void 0?s.copy(e):De.setFromPoints(t).getCenter(s);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,s.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let s=this.center.distanceToSquared(t);return e.copy(t),s>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tt.subVectors(t,this.center);let e=Tt.lengthSq();if(e>this.radius*this.radius){let s=Math.sqrt(e),i=(s-this.radius)*.5;this.center.addScaledVector(Tt,i/s),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(le.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tt.copy(t.center).add(le)),this.expandByPoint(Tt.copy(t.center).sub(le))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}};var Lt=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}};var Ue=0,be=new y,bt=new j,rt=new V,Xt=new y,Ft=new y,Ge=new y,ve=new j,Ae=new y(1,0,0),we=new y(0,1,0),Se=new y(0,0,1),Be={type:"added"},qe={type:"removed"},At={type:"childadded",child:null},me={type:"childremoved",child:null},xt=class _ extends zt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ue++}),this.uuid=Pt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_.DEFAULT_UP.clone();let t=new y,e=new lt,s=new j,i=new y(1,1,1);function r(){s.setFromEuler(e,!1)}function o(){e.setFromQuaternion(s,void 0,!1)}e._onChange(r),s._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new V},normalMatrix:{value:new tt}}),this.matrix=new V,this.matrixWorld=new V,this.matrixAutoUpdate=_.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bt.setFromAxisAngle(t,e),this.quaternion.multiply(bt),this}rotateOnWorldAxis(t,e){return bt.setFromAxisAngle(t,e),this.quaternion.premultiply(bt),this}rotateX(t){return this.rotateOnAxis(Ae,t)}rotateY(t){return this.rotateOnAxis(we,t)}rotateZ(t){return this.rotateOnAxis(Se,t)}translateOnAxis(t,e){return be.copy(t).applyQuaternion(this.quaternion),this.position.add(be.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ae,t)}translateY(t){return this.translateOnAxis(we,t)}translateZ(t){return this.translateOnAxis(Se,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rt.copy(this.matrixWorld).invert())}lookAt(t,e,s){t.isVector3?Xt.copy(t):Xt.set(t,e,s);let i=this.parent;this.updateWorldMatrix(!0,!1),Ft.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rt.lookAt(Ft,Xt,this.up):rt.lookAt(Xt,Ft,this.up),this.quaternion.setFromRotationMatrix(rt),i&&(rt.extractRotation(i.matrixWorld),bt.setFromRotationMatrix(rt),this.quaternion.premultiply(bt.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Be),At.child=t,this.dispatchEvent(At),At.child=null):$("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qe),me.child=t,this.dispatchEvent(me),me.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rt.multiply(t.parent.matrixWorld)),t.applyMatrix4(rt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Be),At.child=t,this.dispatchEvent(At),At.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let s=0,i=this.children.length;s<i;s++){let o=this.children[s].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,s=[]){this[t]===e&&s.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ft,t,Ge),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ft,ve,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let s=0,i=e.length;s<i;s++)e[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let s=0,i=e.length;s<i;s++)e[s].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,s=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*s-r[8]*i,r[13]+=s-r[1]*e-r[5]*s-r[9]*i,r[14]+=i-r[2]*e-r[6]*s-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let s=0,i=e.length;s<i;s++)e[s].updateMatrixWorld(t)}updateWorldMatrix(t,e){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",s={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let n=0,c=h.length;n<c;n++){let l=h[n];r(t.shapes,l)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,n=this.material.length;h<n;h++)a.push(r(t.materials,this.material[h]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];i.animations.push(r(t.animations,h))}}if(e){let a=o(t.geometries),h=o(t.materials),n=o(t.textures),c=o(t.images),l=o(t.shapes),m=o(t.skeletons),u=o(t.animations),x=o(t.nodes);a.length>0&&(s.geometries=a),h.length>0&&(s.materials=h),n.length>0&&(s.textures=n),c.length>0&&(s.images=c),l.length>0&&(s.shapes=l),m.length>0&&(s.skeletons=m),u.length>0&&(s.animations=u),x.length>0&&(s.nodes=x)}return s.object=i,s;function o(a){let h=[];for(let n in a){let c=a[n];delete c.metadata,h.push(c)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let s=0;s<t.children.length;s++){let i=t.children[s];this.add(i.clone())}return this}};xt.DEFAULT_UP=new y(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ve=0,J=new V,pe=new xt,wt=new y,Y=new st,Rt=new st,D=new y,L=class _ extends zt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ve++}),this.uuid=Pt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fe(t)?qt:vt)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,s=0){this.groups.push({start:t,count:e,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let s=this.attributes.normal;if(s!==void 0){let r=new tt().getNormalMatrix(t);s.applyNormalMatrix(r),s.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return J.makeRotationFromQuaternion(t),this.applyMatrix4(J),this}rotateX(t){return J.makeRotationX(t),this.applyMatrix4(J),this}rotateY(t){return J.makeRotationY(t),this.applyMatrix4(J),this}rotateZ(t){return J.makeRotationZ(t),this.applyMatrix4(J),this}translate(t,e,s){return J.makeTranslation(t,e,s),this.applyMatrix4(J),this}scale(t,e,s){return J.makeScale(t,e,s),this.applyMatrix4(J),this}lookAt(t){return pe.lookAt(t),pe.updateMatrix(),this.applyMatrix4(pe.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wt).negate(),this.translate(wt.x,wt.y,wt.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let s=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];s.push(o.x,o.y,o.z||0)}this.setAttribute("position",new k(s,3))}else{let s=Math.min(t.length,e.count);for(let i=0;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new st);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let s=0,i=e.length;s<i;s++){let r=e[s];Y.setFromBufferAttribute(r),this.morphTargetsRelative?(D.addVectors(this.boundingBox.min,Y.min),this.boundingBox.expandByPoint(D),D.addVectors(this.boundingBox.max,Y.max),this.boundingBox.expandByPoint(D)):(this.boundingBox.expandByPoint(Y.min),this.boundingBox.expandByPoint(Y.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vt);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new y,1/0);return}if(t){let s=this.boundingSphere.center;if(Y.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Rt.setFromBufferAttribute(a),this.morphTargetsRelative?(D.addVectors(Y.min,Rt.min),Y.expandByPoint(D),D.addVectors(Y.max,Rt.max),Y.expandByPoint(D)):(Y.expandByPoint(Rt.min),Y.expandByPoint(Rt.max))}Y.getCenter(s);let i=0;for(let r=0,o=t.count;r<o;r++)D.fromBufferAttribute(t,r),i=Math.max(i,s.distanceToSquared(D));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],h=this.morphTargetsRelative;for(let n=0,c=a.count;n<c;n++)D.fromBufferAttribute(a,n),h&&(wt.fromBufferAttribute(t,n),D.add(wt)),i=Math.max(i,s.distanceToSquared(D))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&$('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let s=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*s.count),4));let o=this.getAttribute("tangent"),a=[],h=[];for(let z=0;z<s.count;z++)a[z]=new y,h[z]=new y;let n=new y,c=new y,l=new y,m=new O,u=new O,x=new O,p=new y,b=new y;function f(z,S,C){n.fromBufferAttribute(s,z),c.fromBufferAttribute(s,S),l.fromBufferAttribute(s,C),m.fromBufferAttribute(r,z),u.fromBufferAttribute(r,S),x.fromBufferAttribute(r,C),c.sub(n),l.sub(n),u.sub(m),x.sub(m);let F=1/(u.x*x.y-x.x*u.y);isFinite(F)&&(p.copy(c).multiplyScalar(x.y).addScaledVector(l,-u.y).multiplyScalar(F),b.copy(l).multiplyScalar(u.x).addScaledVector(c,-x.x).multiplyScalar(F),a[z].add(p),a[S].add(p),a[C].add(p),h[z].add(b),h[S].add(b),h[C].add(b))}let d=this.groups;d.length===0&&(d=[{start:0,count:t.count}]);for(let z=0,S=d.length;z<S;++z){let C=d[z],F=C.start,T=C.count;for(let R=F,P=F+T;R<P;R+=3)f(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let g=new y,M=new y,w=new y,A=new y;function B(z){w.fromBufferAttribute(i,z),A.copy(w);let S=a[z];g.copy(S),g.sub(w.multiplyScalar(w.dot(S))).normalize(),M.crossVectors(A,S);let F=M.dot(h[z])<0?-1:1;o.setXYZW(z,g.x,g.y,g.z,F)}for(let z=0,S=d.length;z<S;++z){let C=d[z],F=C.start,T=C.count;for(let R=F,P=F+T;R<P;R+=3)B(t.getX(R+0)),B(t.getX(R+1)),B(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new it(new Float32Array(e.count*3),3),this.setAttribute("normal",s);else for(let m=0,u=s.count;m<u;m++)s.setXYZ(m,0,0,0);let i=new y,r=new y,o=new y,a=new y,h=new y,n=new y,c=new y,l=new y;if(t)for(let m=0,u=t.count;m<u;m+=3){let x=t.getX(m+0),p=t.getX(m+1),b=t.getX(m+2);i.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),o.fromBufferAttribute(e,b),c.subVectors(o,r),l.subVectors(i,r),c.cross(l),a.fromBufferAttribute(s,x),h.fromBufferAttribute(s,p),n.fromBufferAttribute(s,b),a.add(c),h.add(c),n.add(c),s.setXYZ(x,a.x,a.y,a.z),s.setXYZ(p,h.x,h.y,h.z),s.setXYZ(b,n.x,n.y,n.z)}else for(let m=0,u=e.count;m<u;m+=3)i.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),c.subVectors(o,r),l.subVectors(i,r),c.cross(l),s.setXYZ(m+0,c.x,c.y,c.z),s.setXYZ(m+1,c.x,c.y,c.z),s.setXYZ(m+2,c.x,c.y,c.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,s=t.count;e<s;e++)D.fromBufferAttribute(t,e),D.normalize(),t.setXYZ(e,D.x,D.y,D.z)}toNonIndexed(){function t(a,h){let n=a.array,c=a.itemSize,l=a.normalized,m=new n.constructor(h.length*c),u=0,x=0;for(let p=0,b=h.length;p<b;p++){a.isInterleavedBufferAttribute?u=h[p]*a.data.stride+a.offset:u=h[p]*c;for(let f=0;f<c;f++)m[x++]=n[u++]}return new it(m,c,l)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new _,s=this.index.array,i=this.attributes;for(let a in i){let h=i[a],n=t(h,s);e.setAttribute(a,n)}let r=this.morphAttributes;for(let a in r){let h=[],n=r[a];for(let c=0,l=n.length;c<l;c++){let m=n[c],u=t(m,s);h.push(u)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let n=o[a];e.addGroup(n.start,n.count,n.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let n in h)h[n]!==void 0&&(t[n]=h[n]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let s=this.attributes;for(let h in s){let n=s[h];t.data.attributes[h]=n.toJSON(t.data)}let i={},r=!1;for(let h in this.morphAttributes){let n=this.morphAttributes[h],c=[];for(let l=0,m=n.length;l<m;l++){let u=n[l];c.push(u.toJSON(t.data))}c.length>0&&(i[h]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let s=t.index;s!==null&&this.setIndex(s.clone());let i=t.attributes;for(let n in i){let c=i[n];this.setAttribute(n,c.clone(e))}let r=t.morphAttributes;for(let n in r){let c=[],l=r[n];for(let m=0,u=l.length;m<u;m++)c.push(l[m].clone(e));this.morphAttributes[n]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let n=0,c=o.length;n<c;n++){let l=o[n];this.addGroup(l.start,l.count,l.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wt=class _ extends L{constructor(t=1,e=32,s=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:s,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),s=Math.max(2,Math.floor(s));let h=Math.min(o+a,Math.PI),n=0,c=[],l=new y,m=new y,u=[],x=[],p=[],b=[];for(let f=0;f<=s;f++){let d=[],g=f/s,M=0;f===0&&o===0?M=.5/e:f===s&&h===Math.PI&&(M=-.5/e);for(let w=0;w<=e;w++){let A=w/e;l.x=-t*Math.cos(i+A*r)*Math.sin(o+g*a),l.y=t*Math.cos(o+g*a),l.z=t*Math.sin(i+A*r)*Math.sin(o+g*a),x.push(l.x,l.y,l.z),m.copy(l).normalize(),p.push(m.x,m.y,m.z),b.push(A+M,1-g),d.push(n++)}c.push(d)}for(let f=0;f<s;f++)for(let d=0;d<e;d++){let g=c[f][d+1],M=c[f][d],w=c[f+1][d],A=c[f+1][d+1];(f!==0||o>0)&&u.push(g,M,A),(f!==s-1||h<Math.PI)&&u.push(M,w,A)}this.setIndex(u),this.setAttribute("position",new k(x,3)),this.setAttribute("normal",new k(p,3)),this.setAttribute("uv",new k(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Yt=class _ extends L{constructor(t=1,e=1,s=1,i=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:s,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};let n=this;i=Math.floor(i),r=Math.floor(r);let c=[],l=[],m=[],u=[],x=0,p=[],b=s/2,f=0;d(),o===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(c),this.setAttribute("position",new k(l,3)),this.setAttribute("normal",new k(m,3)),this.setAttribute("uv",new k(u,2));function d(){let M=new y,w=new y,A=0,B=(e-t)/s;for(let z=0;z<=r;z++){let S=[],C=z/r,F=C*(e-t)+t;for(let T=0;T<=i;T++){let R=T/i,P=R*h+a,E=Math.sin(P),Z=Math.cos(P);w.x=F*E,w.y=-C*s+b,w.z=F*Z,l.push(w.x,w.y,w.z),M.set(E,B,Z).normalize(),m.push(M.x,M.y,M.z),u.push(R,1-C),S.push(x++)}p.push(S)}for(let z=0;z<i;z++)for(let S=0;S<r;S++){let C=p[S][z],F=p[S+1][z],T=p[S+1][z+1],R=p[S][z+1];(t>0||S!==0)&&(c.push(C,F,R),A+=3),(e>0||S!==r-1)&&(c.push(F,T,R),A+=3)}n.addGroup(f,A,0),f+=A}function g(M){let w=x,A=new O,B=new y,z=0,S=M===!0?t:e,C=M===!0?1:-1;for(let T=1;T<=i;T++)l.push(0,b*C,0),m.push(0,C,0),u.push(.5,.5),x++;let F=x;for(let T=0;T<=i;T++){let P=T/i*h+a,E=Math.cos(P),Z=Math.sin(P);B.x=S*Z,B.y=b*C,B.z=S*E,l.push(B.x,B.y,B.z),m.push(0,C,0),A.x=E*.5+.5,A.y=Z*.5*C+.5,u.push(A.x,A.y),x++}for(let T=0;T<i;T++){let R=w+T,P=F+T;M===!0?c.push(P,P+1,R):c.push(P+1,P,R),z+=3}n.addGroup(f,z,M===!0?1:2),f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var St=class _ extends L{constructor(t=1,e=1,s=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:s,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let h=[],n=[],c=[],l=[],m=0,u=0;x("z","y","x",-1,-1,s,e,t,o,r,0),x("z","y","x",1,-1,s,e,-t,o,r,1),x("x","z","y",1,1,t,s,e,i,o,2),x("x","z","y",1,-1,t,s,-e,i,o,3),x("x","y","z",1,-1,t,e,s,i,r,4),x("x","y","z",-1,-1,t,e,-s,i,r,5),this.setIndex(h),this.setAttribute("position",new k(n,3)),this.setAttribute("normal",new k(c,3)),this.setAttribute("uv",new k(l,2));function x(p,b,f,d,g,M,w,A,B,z,S){let C=M/B,F=w/z,T=M/2,R=w/2,P=A/2,E=B+1,Z=z+1,ct=0,nt=0,U=new y;for(let G=0;G<Z;G++){let X=G*F-R;for(let dt=0;dt<E;dt++){let kt=dt*C-T;U[p]=kt*d,U[b]=X*g,U[f]=P,n.push(U.x,U.y,U.z),U[p]=0,U[b]=0,U[f]=A>0?1:-1,c.push(U.x,U.y,U.z),l.push(dt/B),l.push(1-G/z),ct+=1}}for(let G=0;G<z;G++)for(let X=0;X<B;X++){let dt=m+X+E*G,kt=m+X+E*(G+1),Ce=m+(X+1)+E*(G+1),de=m+(X+1)+E*G;h.push(dt,kt,de),h.push(kt,Ce,de),nt+=6}a.addGroup(u,nt,S),u+=nt,m+=ct}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Zt=class _ extends L{constructor(t=1,e=.4,s=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:s,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},s=Math.floor(s),i=Math.floor(i);let h=[],n=[],c=[],l=[],m=new y,u=new y,x=new y;for(let p=0;p<=s;p++){let b=o+p/s*a;for(let f=0;f<=i;f++){let d=f/i*r;u.x=(t+e*Math.cos(b))*Math.cos(d),u.y=(t+e*Math.cos(b))*Math.sin(d),u.z=e*Math.sin(b),n.push(u.x,u.y,u.z),m.x=t*Math.cos(d),m.y=t*Math.sin(d),x.subVectors(u,m).normalize(),c.push(x.x,x.y,x.z),l.push(f/i),l.push(p/s)}}for(let p=1;p<=s;p++)for(let b=1;b<=i;b++){let f=(i+1)*p+b-1,d=(i+1)*(p-1)+b-1,g=(i+1)*(p-1)+b,M=(i+1)*p+b;h.push(f,d,M),h.push(d,g,M)}this.setIndex(h),this.setAttribute("position",new k(n,3)),this.setAttribute("normal",new k(c,3)),this.setAttribute("uv",new k(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var jt=class _ extends L{constructor(t=[],e=[],s=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:s,detail:i};let r=[],o=[];a(i),n(s),c(),this.setAttribute("position",new k(r,3)),this.setAttribute("normal",new k(r.slice(),3)),this.setAttribute("uv",new k(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(d){let g=new y,M=new y,w=new y;for(let A=0;A<e.length;A+=3)u(e[A+0],g),u(e[A+1],M),u(e[A+2],w),h(g,M,w,d)}function h(d,g,M,w){let A=w+1,B=[];for(let z=0;z<=A;z++){B[z]=[];let S=d.clone().lerp(M,z/A),C=g.clone().lerp(M,z/A),F=A-z;for(let T=0;T<=F;T++)T===0&&z===A?B[z][T]=S:B[z][T]=S.clone().lerp(C,T/F)}for(let z=0;z<A;z++)for(let S=0;S<2*(A-z)-1;S++){let C=Math.floor(S/2);S%2===0?(m(B[z][C+1]),m(B[z+1][C]),m(B[z][C])):(m(B[z][C+1]),m(B[z+1][C+1]),m(B[z+1][C]))}}function n(d){let g=new y;for(let M=0;M<r.length;M+=3)g.x=r[M+0],g.y=r[M+1],g.z=r[M+2],g.normalize().multiplyScalar(d),r[M+0]=g.x,r[M+1]=g.y,r[M+2]=g.z}function c(){let d=new y;for(let g=0;g<r.length;g+=3){d.x=r[g+0],d.y=r[g+1],d.z=r[g+2];let M=b(d)/2/Math.PI+.5,w=f(d)/Math.PI+.5;o.push(M,1-w)}x(),l()}function l(){for(let d=0;d<o.length;d+=6){let g=o[d+0],M=o[d+2],w=o[d+4],A=Math.max(g,M,w),B=Math.min(g,M,w);A>.9&&B<.1&&(g<.2&&(o[d+0]+=1),M<.2&&(o[d+2]+=1),w<.2&&(o[d+4]+=1))}}function m(d){r.push(d.x,d.y,d.z)}function u(d,g){let M=d*3;g.x=t[M+0],g.y=t[M+1],g.z=t[M+2]}function x(){let d=new y,g=new y,M=new y,w=new y,A=new O,B=new O,z=new O;for(let S=0,C=0;S<r.length;S+=9,C+=6){d.set(r[S+0],r[S+1],r[S+2]),g.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),A.set(o[C+0],o[C+1]),B.set(o[C+2],o[C+3]),z.set(o[C+4],o[C+5]),w.copy(d).add(g).add(M).divideScalar(3);let F=b(w);p(A,C+0,d,F),p(B,C+2,g,F),p(z,C+4,M,F)}}function p(d,g,M,w){w<0&&d.x===1&&(o[g]=d.x-1),M.x===0&&M.z===0&&(o[g]=w/2/Math.PI+.5)}function b(d){return Math.atan2(d.z,-d.x)}function f(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _(t.vertices,t.indices,t.radius,t.detail)}};var Jt=class _ extends jt{constructor(t=1,e=0){let s=(1+Math.sqrt(5))/2,i=1/s,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-s,0,-i,s,0,i,-s,0,i,s,-i,-s,0,-i,s,0,i,-s,0,i,s,0,-s,0,-i,s,0,-i,-s,0,i,s,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _(t.radius,t.detail)}};var Qt=class _ extends L{constructor(t=[new O(0,-.5),new O(.5,0),new O(0,.5)],e=12,s=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:s,phiLength:i},e=Math.floor(e),i=I(i,0,Math.PI*2);let r=[],o=[],a=[],h=[],n=[],c=1/e,l=new y,m=new O,u=new y,x=new y,p=new y,b=0,f=0;for(let d=0;d<=t.length-1;d++)switch(d){case 0:b=t[d+1].x-t[d].x,f=t[d+1].y-t[d].y,u.x=f*1,u.y=-b,u.z=f*0,p.copy(u),u.normalize(),h.push(u.x,u.y,u.z);break;case t.length-1:h.push(p.x,p.y,p.z);break;default:b=t[d+1].x-t[d].x,f=t[d+1].y-t[d].y,u.x=f*1,u.y=-b,u.z=f*0,x.copy(u),u.x+=p.x,u.y+=p.y,u.z+=p.z,u.normalize(),h.push(u.x,u.y,u.z),p.copy(x)}for(let d=0;d<=e;d++){let g=s+d*c*i,M=Math.sin(g),w=Math.cos(g);for(let A=0;A<=t.length-1;A++){l.x=t[A].x*M,l.y=t[A].y,l.z=t[A].x*w,o.push(l.x,l.y,l.z),m.x=d/e,m.y=A/(t.length-1),a.push(m.x,m.y);let B=h[3*A+0]*M,z=h[3*A+1],S=h[3*A+0]*w;n.push(B,z,S)}}for(let d=0;d<e;d++)for(let g=0;g<t.length-1;g++){let M=g+d*t.length,w=M,A=M+t.length,B=M+t.length+1,z=M+1;r.push(w,A,z),r.push(B,z,A)}this.setIndex(r),this.setAttribute("position",new k(o,3)),this.setAttribute("uv",new k(a,2)),this.setAttribute("normal",new k(n,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _(t.points,t.segments,t.phiStart,t.phiLength)}};var Et=new y;function Q(_,t,e,s,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),h=Math.PI/4;Et.copy(t),Et[s]=0,Et.normalize();let n=.5*o/(o+a),c=1-Et.angleTo(_)/h;return Math.sign(Et[e])===1?c*n:a/(o+a)+n+n*(1-c)}var xe=class _ extends St{constructor(t=1,e=1,s=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(t/2,e/2,s/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:s,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let h=new y,n=new y,c=new y(t,e,s).divideScalar(2).subScalar(r),l=this.attributes.position.array,m=this.attributes.normal.array,u=this.attributes.uv.array,x=l.length/6,p=new y,b=.5/o;for(let f=0,d=0;f<l.length;f+=3,d+=2)switch(h.fromArray(l,f),n.copy(h),n.x-=Math.sign(n.x)*b,n.y-=Math.sign(n.y)*b,n.z-=Math.sign(n.z)*b,n.normalize(),l[f+0]=c.x*Math.sign(h.x)+n.x*r,l[f+1]=c.y*Math.sign(h.y)+n.y*r,l[f+2]=c.z*Math.sign(h.z)+n.z*r,m[f+0]=n.x,m[f+1]=n.y,m[f+2]=n.z,Math.floor(f/x)){case 0:p.set(1,0,0),u[d+0]=Q(p,n,"z","y",r,s),u[d+1]=1-Q(p,n,"y","z",r,e);break;case 1:p.set(-1,0,0),u[d+0]=1-Q(p,n,"z","y",r,s),u[d+1]=1-Q(p,n,"y","z",r,e);break;case 2:p.set(0,1,0),u[d+0]=1-Q(p,n,"x","z",r,t),u[d+1]=Q(p,n,"z","x",r,s);break;case 3:p.set(0,-1,0),u[d+0]=1-Q(p,n,"x","z",r,t),u[d+1]=1-Q(p,n,"z","x",r,s);break;case 4:p.set(0,0,1),u[d+0]=1-Q(p,n,"x","y",r,t),u[d+1]=1-Q(p,n,"y","x",r,e);break;case 5:p.set(0,0,-1),u[d+0]=Q(p,n,"x","y",r,t),u[d+1]=1-Q(p,n,"y","x",r,e);break}}static fromJSON(t){return new _(t.width,t.height,t.depth,t.segments,t.radius)}};return Ie(Le);})();

"use strict";
(function() {
  const root = window, canvas = document.getElementById("game"), ui = document.createElement("canvas"), c = ui.getContext("2d"), PI = Math.PI, TAU = 2 * PI, sin = Math.sin, cos = Math.cos, clamp = (x, a, b) => Math.max(a, Math.min(x, b)), mix = (a, b, t) => a + (b - a) * t, ink = "#253d36", white = "#fffdf1", gold = "#ffcf42", green = "#24624b", key = "seed.dash.v1";
  let W, H, scale, top, safe, ratio, buttons = [], joy = null, actId = null, held = !1, keys = {}, dest = null, mode = "", clock = 0, tick = 0, saveT = 0, fx = [], message = "", msgT = 0, flash = 0, ac, beat = 0, note = 0, dtAvg = 0.017, active = !0;
  const worlds = ["风车牧场", "落日沙原", "糖霜雪岭", "翡翠雨林", "椰风海湾", "火山花圃", "棉花糖谷", "月晶洞穴", "星环基地", "南瓜夜园", "珊瑚王国", "云端花城", "龙息秘境"], palettes = [["#83d8ff", "#8ed35b", "#6aba4b", "#3d9854", "#b2e667", "#ffe09c"], ["#ffbc77", "#efba6e", "#d69859", "#619256", "#b8ca6c", "#ffe1a1"], ["#8abdea", "#e6f7ff", "#b7deef", "#439997", "#bcf6e9", "#fffce3"], ["#59cfc4", "#71c264", "#47a068", "#17766b", "#bde75d", "#eaca8e"], ["#77dfff", "#b6e078", "#86cc74", "#39987c", "#c3ee7c", "#ffe5a3"], ["#f99161", "#ba6954", "#925054", "#753b59", "#ffb655", "#f5a254"], ["#ecaeed", "#ffbbca", "#ea90b5", "#a25093", "#fff5ae", "#ffe7bb"], ["#848ae0", "#ac9bdf", "#8473bf", "#5d56a0", "#77f0e6", "#dcc7fa"], ["#40568c", "#8597c2", "#687cab", "#475581", "#a0ecfd", "#d4d8f5"], ["#685c99", "#9b86aa", "#74648f", "#584173", "#ffae48", "#e0adb3"], ["#4cafce", "#65cdbb", "#46a9ac", "#168d99", "#ffaba2", "#fce6c0"], ["#9bc9ff", "#b9e3b4", "#91cbac", "#5aa5a1", "#fff3a6", "#fff4c8"], ["#fa9471", "#d49488", "#af6882", "#804875", "#ffcc50", "#ffdb99"]], crops = ["小番茄", "蓝莓铃", "阳光葵", "星星果", "皇冠莓", "星穹莲"], rarity = ["普通", "稀有", "史诗", "传说", "神话", "至尊"], rarityMult = [1, 3, 10, 35, 120, 450], hues = ["#7bd455", "#3fa9ff", "#b86bff", "#ffb71b", "#ff4d8d", "#3cf5e0"], rarityBg = ["#3f7a38", "#1f65a8", "#6a34a6", "#b36a00", "#a81d55", "#0d8a8a"], rarityBag = ["#f0b35e", "#4ab3ff", "#c278ff", "#ffd038", "#ff4f93", "#5ef5eb"], rarityWeights = [46, 26, 15, 8, 3.8, 1.2], cfg = { speed: 7.4, guard: 5.4, hold: 0.62, grow: 6, jump: 1.25, carry: 0.92 }, SAFE_Z = 4, ZONE_LEN = 28, WORLD_HALF_W = 15.5, FENCE_X = 16.2, GATE_HALF_W = 7.2, PLAYER_SCALE = 0.65, gateHalfW = (w) => [1, 4, 10].includes(w) ? 10.2 : 7.2, zoneStart = (w) => SAFE_Z + w * ZONE_LEN, zoneEnd = (w) => zoneStart(w) + ZONE_LEN, zoneAt = (z) => z < SAFE_Z ? 0 : clamp(Math.floor((z - SAFE_Z) / ZONE_LEN), 0, 12), inHome = () => P.z < SAFE_Z, BASE_SPD = 60, guardStats = [40, 120, 320, 800, 2e3, 4200, 8500, 16e3, 32e3, 65e3, 125e3, 25e4, 5e5], recStats = [60, 150, 400, 1e3, 2500, 5e3, 1e4, 2e4, 4e4, 8e4, 15e4, 3e5, 6e5], fmtSpd = (n) => (n = Math.floor(n), n >= 1e6 ? Math.floor(n / 1e6) + "M" : n >= 1e5 ? Math.floor(n / 1e3) + "K" : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","));
  let nextBagId = 1, S = { cash: 0, speed: 0, spd: 0, trainer: 0, land: 3, bagCap: 5, world: 0, bags: [], plots: [], field: null, fields: {}, seen: {}, cleared: {}, stars: 0, sound: !0, delivered: 0, train: 0 };
  try {
    const old = localStorage.getItem(key);
    if (old) {
      const d = JSON.parse(old);
      Object.assign(S, d), d.spd === void 0 && d.speed > 0 && (S.spd = d.speed >= 50 ? 8e5 : Math.round(BASE_SPD * 1.25 ** d.speed - BASE_SPD)), Array.isArray(d.bags) || (S.bags = d.bag !== null && d.bag !== void 0 ? [{ w: d.bag, r: 0 }] : []), delete S.bag, S.bagCap = clamp(S.bagCap || 5, 5, 8), S.world = clamp(S.world || 0, 0, 12), (!S.fields || typeof S.fields != "object") && (S.fields = {}), S.field && typeof S.field.w == "number" && Array.isArray(S.field.bags) && !S.fields[S.field.w] && (S.fields[S.field.w] = S.field);
      for (const k in S.fields) {
        const f = S.fields[k];
        if (f && Array.isArray(f.bags)) for (const b of f.bags) nextBagId = Math.max(nextBagId, (b.id || 0) + 1);
      }
    }
  } catch (e) {
  }
  function save() {
    S.field = S.fields[S.world] || null;
    try {
      const v = JSON.stringify(S);
      localStorage.setItem(key, v);
    } catch (e) {
    }
  }
  function resize() {
    const info = { windowWidth: innerWidth, windowHeight: innerHeight, pixelRatio: devicePixelRatio }, w = Math.max(1, info.windowWidth), h = Math.max(1, info.windowHeight);
    ratio = Math.min(2, info.pixelRatio || 1, 1920 / w, 1200 / h), scale = Math.min(h / 600, w / 940), W = w / scale, H = h / scale, canvas.width = Math.round(w * ratio), canvas.height = Math.round(h * ratio), ui.width = canvas.width, ui.height = canvas.height;
    let cap = null, insetTop = 0, insetSide = 0;
    if (typeof getComputedStyle == "function") {
      const cs = getComputedStyle(document.documentElement);
      insetTop = parseFloat(cs.getPropertyValue("--sat")) || 0, insetSide = Math.max(parseFloat(cs.getPropertyValue("--sal")) || 0, parseFloat(cs.getPropertyValue("--sar")) || 0);
    }
    top = cap ? Math.max(14, (cap.bottom + 4) / scale) : Math.min(Math.max(16, insetTop / scale + 8), H * 0.18), safe = Math.min(Math.max(20, ((info.safeArea && info.safeArea.left || 0) + insetSide) / scale + 8), Math.max(20, (W - 740) / 2));
  }
  resize();
  const P = { x: 0, z: S.world > 0 ? zoneStart(S.world) + 2.2 : -1.2, y: 0, vy: 0, face: 1, step: 0, moving: !1 }, guards = Array.from({ length: 13 }, (_, w) => ({ w, x: [0.5, -2.5, 2.5, 0, 3, -3][w % 6] + 2.5, z: zoneStart(w) + 23.8, state: "patrol", swing: 0, stepT: 0, alertT: 0 })), G = { get x() {
    return guards[carrying ? carrying.w : S.world].x;
  }, set x(v) {
    guards[carrying ? carrying.w : S.world].x = v;
  }, get z() {
    return guards[carrying ? carrying.w : S.world].z;
  }, set z(v) {
    guards[carrying ? carrying.w : S.world].z = v;
  } };
  let carrying = null, progress = 0, stun = 0, auto = "", guardDelay = 0, holdTarget = "", walkT = 0, shopPage = 0, beltPos = 0, runPhase = 0, mountT = 1, mountFrom = null, camGoal = null, savedCam = null, trainFxT = 0, levelFlash = 0, selectedBag = 0, popups = [], speedPopT = 0, speedPillPulse = 0, chaseDanger = 0, camShake = 0, heartbeatT = 0;
  const D = () => zoneEnd(S.world), sx = (w = S.world) => [0.5, -2.5, 2.5, 0, 3, -3][w % 6], trainerRate = (lv = S.trainer) => {
    const t = [12, 25, 55, 120, 250, 500, 1e3, 2200], base = lv < t.length ? t[lv] : Math.round(2200 * 1.85 ** (lv - 7));
    return Math.round(base * (1 + S.stars * 0.25));
  }, speedStat = () => Math.floor(BASE_SPD + S.spd + S.stars * 40), guardStat = (w = S.world) => guardStats[w], recStat = (w = S.world) => recStats[w], moveSpeed = (s) => s <= BASE_SPD ? cfg.speed * (0.38 + 0.62 * (s / BASE_SPD)) : Math.min(34, cfg.speed + Math.log2(s / BASE_SPD) * 1.65), speed = () => moveSpeed(speedStat()), bagValue = (w, r, mult = 1) => Math.round((2 + w * 3) * rarityMult[r] * mult), refreshCost = (minR) => minR === 0 ? 0 : [0, 20, 80, 300, 1e3, 3500][minR] * (1 + S.world), landSign = { x: -3.5, z: 1.5 }, treadmillPos = { x: 5.6, z: 0.4 }, treadmillSign = { x: 8.5, z: 1.5 }, guardSpeed = (w = S.world) => Math.min(28, moveSpeed(guardStat(w)) * 0.85), recSpeed = recStat, trainerPrice = () => 25 * (S.trainer + 1) ** 2, landPrice = () => S.land >= 6 ? 0 : (S.land - 2) ** 2 * 35, need = (i) => i * 2, plot = (i) => ({ x: -6 - i % 3 * 2.85, z: 1.6 - Math.floor(i / 3) * 2.95 }), dist = (x, z) => Math.hypot(P.x - x, P.z - z), income = () => S.plots.reduce((a, p) => a + (p && p.open ? p.value : 0), 0) * (1 + Object.keys(S.seen).length * 0.03 + S.stars * 0.25), free = () => Array.from({ length: S.land }, (_, i) => i).find((i) => !S.plots[i]), ripe = () => S.plots.findIndex((p) => p && !p.open && p.left <= 0), num = (n) => n >= 1e6 ? (n / 1e6).toFixed(1) + "M" : n >= 1e3 ? (n / 1e3).toFixed(1) + "k" : Math.floor(n) + "";
  function pickTier(from = 0) {
    let ws = rarityWeights.slice(from), tot = ws.reduce((a, b) => a + b, 0), r = Math.random() * tot;
    for (let i = 0; i < ws.length; i++)
      if (r -= ws[i], r <= 0) return from + i;
    return 5;
  }
  function spawnField(minR = 0, w = S.world) {
    const z0 = zoneStart(w), pts = [
      { x: -4.6, z: z0 + 14.2 },
      { x: 4.6, z: z0 + 14.8 },
      { x: 0, z: z0 + 17.5 },
      { x: -4.2, z: z0 + 20.5 },
      { x: 4.2, z: z0 + 20.8 }
    ];
    let rolls = [];
    for (let i = 0; i < 5; i++)
      minR === 0 ? rolls.push(pickTier(0)) : i === 4 || minR <= 2 && i === 3 ? rolls.push(pickTier(minR)) : rolls.push(pickTier(minR >= 4 ? 2 : Math.max(0, minR - 2)));
    rolls.sort((a, b) => a - b), S.fields[w] = { w, bags: pts.map((pt, idx) => ({ id: nextBagId++, x: pt.x, z: pt.z, w, r: rolls[idx], taken: !1 })) }, S.field = S.fields[S.world] || null, save();
  }
  function ensureField(w = S.world) {
    const f = S.fields[w];
    return (!f || f.w !== w || !Array.isArray(f.bags) || !f.bags.length || f.bags.every((b) => b.taken)) && spawnField(0, w), S.fields[w];
  }
  function fieldBags(w = S.world) {
    return ensureField(w).bags;
  }
  function nearBag() {
    const bs = fieldBags(S.world);
    let best = -1, bd = 1.65;
    for (let i = 0; i < bs.length; i++) {
      if (bs[i].taken) continue;
      let d = dist(bs[i].x, bs[i].z);
      d < bd && (bd = d, best = i);
    }
    return best;
  }
  function bestBag(w = S.world) {
    const bs = fieldBags(w);
    let best = -1;
    for (let i = 0; i < bs.length; i++)
      bs[i].taken || (best < 0 || bs[i].r > bs[best].r || bs[i].r === bs[best].r && dist(bs[i].x, bs[i].z) < dist(bs[best].x, bs[best].z)) && (best = i);
    return best;
  }
  function seekBag(idx, w = S.world) {
    const b = fieldBags(w)[idx];
    if (!b || b.taken) return;
    let dx = P.x - b.x, dz = P.z - b.z, d = Math.hypot(dx, dz) || 1;
    go(b.x + dx / d * 0.95, Math.min(b.z - 0.35, b.z + dz / d * 0.95), "seek:" + idx);
  }
  function addPopup(text2, kind = "speed", ox = 0, oy = 0, vx = 0, wx2 = treadmillPos.x, wz = treadmillPos.z, wy = 1.5) {
    popups.push({ text: text2, kind, ox, oy, vx, wx: wx2, wz, wy, life: kind === "level" ? 1.45 : 1.05, maxLife: kind === "level" ? 1.45 : 1.05 }), popups.length > 24 && popups.shift();
  }
  function sound(f, t = 0.1, v = 0.05, type = "sine", end = f * 1.08) {
    if (!(!S.sound || !ac || !ac.createOscillator))
      try {
        let o = ac.createOscillator(), a = ac.createGain(), n = ac.currentTime;
        o.type = type, o.frequency.setValueAtTime(f, n), o.frequency.exponentialRampToValueAtTime(end, n + t), a.gain.setValueAtTime(1e-3, n), a.gain.linearRampToValueAtTime(v, n + 0.013), a.gain.exponentialRampToValueAtTime(1e-4, n + t), o.connect(a), a.connect(ac.destination), o.start(n), o.stop(n + t + 0.02);
      } catch (e) {
      }
  }
  function unlock() {
    try {
      !ac && S.sound && (ac = new (root.AudioContext || root.webkitAudioContext)()), ac && ac.state === "suspended" && ac.resume();
    } catch (e) {
    }
  }
  function tell(m, t = 2) {
    message = m, msgT = t;
  }
  function burst(x, z, col, n = 16) {
    for (let i = 0; i < n; i++) fx.push({ x, z, y: 0.55, vx: Math.random() * 6 - 3, vz: Math.random() * 4 - 2, vy: Math.random() * 5 + 2, life: 0.7, col: i % 3 ? col : white });
  }
  function reset(keepZone = !1) {
    const w = keepZone ? S.world : 0, spawnZ = w > 0 ? zoneStart(w) - 2.2 : -1.2;
    Object.assign(P, { x: 0, z: spawnZ, y: 0, vy: 0, moving: !1 }), S.world = zoneAt(spawnZ);
    for (const g of guards)
      g.x = sx(g.w) + 2.5, g.z = zoneStart(g.w) + 23.8, g.state = "patrol", g.alertT = 0, g.stepT = 0;
    first = !0, heading = PI, recenter(), carrying = null, auto = "", dest = null, stun = progress = 0, held = !1, joy = actId = null, keys = {}, mode = "", msgT = 0, savedCam = camGoal = mountFrom = null, mountT = 1, levelFlash = 0, popups = [], speedPopT = 0, speedPillPulse = 0, chaseDanger = 0, camShake = 0, heartbeatT = 0, save();
  }
  function teleportHome() {
    if (carrying) {
      tell("请先把手中种袋带回安全线");
      return;
    }
    S.world = 0, Object.assign(P, { x: 0, z: -1.2, y: 0, vy: 0, moving: !1 }), heading = PI, dest = null, auto = "", mode = "", recenter(), sound(640, 0.16, 0.04, "sine", 920), tell("已回到安全家园"), save();
  }
  function teleportZone(w) {
    if (carrying) {
      tell("请先把手中种袋带回安全线");
      return;
    }
    w = clamp(w, 0, 12), S.world = w, ensureField(w), Object.assign(P, { x: 0, z: w === 0 ? -1.2 : zoneStart(w) + 2.2, y: 0, vy: 0, moving: !1 }), heading = PI, dest = null, auto = "", mode = "", recenter(), sound(760, 0.24, 0.06, "triangle", 1180), tell("抵达" + worlds[w] + "！守卫速度 " + fmtSpd(guardStat(w)), 2.6), save();
  }
  function go(x, z, a = "") {
    z = clamp(z, -10.2, zoneEnd(12) - 1.5), dest = { x: confine(x, z), z }, auto = a;
  }
  function panel(m) {
    if (m === "shop") {
      if (carrying || stun > 0 || mode === "shop") return;
      dist(treadmillPos.x, treadmillPos.z) < 3.4 ? mountFrom = { x: P.x, z: P.z, ry: heading, keep: dist(treadmillPos.x, treadmillPos.z) >= 1.6 } : (mountFrom = { x: treadmillPos.x - 1.45, z: treadmillPos.z - 0.7, ry: Math.atan2(1.45, 0.7), keep: !1 }, P.x = mountFrom.x, P.z = mountFrom.z), mountT = 0, trainFxT = 0, savedCam || (savedCam = { yaw, pitch, zoom }), camGoal = { yaw: 2.25, pitch: 0.28, zoom: 6.2 }, sound(580, 0.14, 0.045, "sine", 820);
    } else mode === "shop" && (mountFrom && mountFrom.keep ? (P.x = mountFrom.x, P.z = mountFrom.z) : (P.x = treadmillPos.x - 1.45, P.z = treadmillPos.z - 0.7), P.y = 0.05, P.vy = 4.2, heading = -0.8, mountT = 1, savedCam && (camGoal = savedCam), savedCam = null);
    pan = pinch = null, mode = m, dest = null, auto = "", held = !1, joy = actId = null, keys = {}, progress = 0, msgT = 0, save();
  }
  function jump() {
    mode || stun || P.y > 0 || P.vy > 0 || (P.vy = Math.sqrt(cfg.jump * 42), P.y = 0.01, sound(330, 0.16, 0.045, "sine", 690));
  }
  function nearPlot() {
    for (let i = 0; i < S.land; i++) {
      let q = plot(i);
      if (dist(q.x, q.z) < 1.55) return i;
    }
    return -1;
  }
  function context() {
    if (carrying) return ["冲回安全线", "home"];
    let i = nearPlot(), p = S.plots[i];
    if (S.bags.length && free() !== void 0 && p && p.open) return ["去播种", "plant", free()];
    if (i >= 0 && p && p.open) return ["长按卖出", "sell", i];
    if (i >= 0 && p && !p.open && p.left <= 0) return ["开花", "open", i];
    if (i >= 0 && !p && S.bags.length) return ["播种", "plant", i];
    if (dist(treadmillSign.x, treadmillSign.z) < 2.2) return ["升级跑步机", "upTrainer"];
    if (dist(treadmillPos.x, treadmillPos.z) < 2.5) return ["跑步训练", "train"];
    let bi = nearBag();
    return bi >= 0 ? S.bags.length >= S.bagCap ? ["背包已满", "bagfull"] : ["长按取袋", "steal", bi] : S.land < 6 && nearPlot() < 0 && dist(landSign.x, landSign.z) < 2.2 ? ["扩建田地", "expand"] : P.z <= SAFE_Z + 0.8 && S.bags.length && free() !== void 0 ? ["去播种", "plant", free()] : P.z <= SAFE_Z + 1.8 && ripe() >= 0 ? ["去开花", "open", ripe()] : S.bags.length >= S.bagCap && free() === void 0 ? ["去扩建", "store"] : S.bags.length && free() !== void 0 ? ["去播种", "plant", free()] : ripe() >= 0 ? ["去开花", "open", ripe()] : S.bags.length >= S.bagCap ? ["打开背包", "bagfull"] : ["找种袋", "seek", bestBag()];
  }
  function planted(i) {
    if (!S.bags.length || S.plots[i]) return;
    selectedBag = clamp(selectedBag, 0, S.bags.length - 1);
    const item = S.bags.splice(selectedBag, 1)[0];
    selectedBag = clamp(selectedBag, 0, Math.max(0, S.bags.length - 1)), S.plots[i] = { w: item.w, r: item.r, left: cfg.grow + item.w * 0.45, open: !1 }, burst(plot(i).x, plot(i).z, hues[item.r]), tell("种下【" + rarity[item.r] + "·" + crops[item.r] + "】！等花苞成熟"), sound(520, 0.22, 0.07, "sine", 870), save();
  }
  function blossom(i) {
    let p = S.plots[i];
    if (!p || p.open || p.left > 0) return;
    let m = Math.random();
    p.k = p.r !== void 0 ? p.r : 0, p.mult = m < 0.015 ? 10 : m < 0.1 ? 3 : 1, p.open = !0, p.value = bagValue(p.w, p.k, p.mult), S.seen[p.w + "-" + p.k] = !0, S.cleared[p.w] = !0;
    const q = plot(i);
    burst(q.x, q.z, hues[p.k], 36), sound(490, 0.44, 0.07, "triangle", 1320), addPopup("+" + num(p.value) + "/秒", "coin", 0, -10, 0, q.x, q.z, 1.5), tell((p.mult === 10 ? "彩虹 " : p.mult === 3 ? "金色 " : "") + rarity[p.k] + " · " + crops[p.k] + "   +" + num(p.value) + " 金币/秒", 3.2), p.w === 12 && panel("win"), save();
  }
  function upgradeLand() {
    if (S.land >= 6)
      return tell("田地已扩建至 6 块！"), !1;
    let price = landPrice();
    if (S.cash >= price) {
      S.cash -= price, S.land++;
      let q = plot(S.land - 1);
      return burst(q.x, q.z, "#96ef32", 28), addPopup("田地 +1!", "level", 0, -20, 0, q.x, q.z, 1.3), sound(720, 0.2, 0.06, "sine", 1100), tell("扩建成功！田地增至 " + S.land + "/6 块"), save(), !0;
    }
    return tell("金币不足，扩建还差 " + num(Math.ceil(price - S.cash)) + " 金币"), !1;
  }
  function upgradeTrainer() {
    let cost = trainerPrice();
    return S.cash >= cost ? (S.cash -= cost, S.trainer++, burst(treadmillPos.x, treadmillPos.z, "#96ef32", 24), addPopup("跑步机 Lv." + (S.trainer + 1) + "!", "level", 0, -24, 0, treadmillSign.x, treadmillSign.z, 1.6), sound(720, 0.2, 0.06, "sine", 1120), tell("跑步机升级至 Lv." + (S.trainer + 1) + "！(+" + fmtSpd(trainerRate()) + " 速度/秒)"), save(), !0) : (tell("金币不足，升级还差 " + num(Math.ceil(cost - S.cash)) + " 金币"), !1);
  }
  function action() {
    if (mode || stun > 0) return;
    let [label2, a, i] = context();
    if (a === "home" && go(0, zoneStart(carrying ? carrying.w : 0) - 1.8, "home"), a === "seek" && (seekBag(i >= 0 ? i : bestBag()), Math.cos(yaw) < 0.35 && recenter()), (a === "store" || a === "train") && panel("shop"), a === "expand" && upgradeLand(), a === "upTrainer" && upgradeTrainer(), a === "bagfull" && (panel("bag"), tell("背包已满，先播种、出售或扩建背包")), a === "plant" || a === "open") {
      let q = plot(i);
      nearPlot() === i ? (a === "plant" ? planted : blossom)(i) : go(q.x + 1.25, q.z - 0.26, a + ":" + i);
    }
    (a === "steal" || a === "sell") && (held = !0, holdTarget = a + ":" + i, progress = 0);
  }
  function take(idx) {
    const w = S.world, b = fieldBags(w)[idx];
    if (!b || b.taken) return;
    b.taken = !0, carrying = { w, r: b.r, id: b.id }, held = !1, progress = 0, dest = null, auto = "", guardDelay = 0.52, chaseDanger = 0.35;
    const g = guards[w];
    g.state = "alert", g.alertT = 0.52, g.stepT = 0, burst(P.x, P.z, rarityBag[b.r]), burst(g.x, g.z, "#ff3b2f", 24), tell("警报！" + realms[w][0] + "挥舞武器追来了！快跑过安全线！", 2.2), sound(540, 0.14, 0.07, "sawtooth", 880), sound(260, 0.28, 0.07, "square", 160), save();
  }
  function train(dt) {
    S.spd += trainerRate() * dt, S.train += dt * (1 + S.trainer * 0.75) * (1 + S.stars * 0.15) / (3.8 + S.speed * 0.24), S.train >= 1 && (S.train -= 1, S.speed++, levelFlash = 1, burst(treadmillPos.x, treadmillPos.z, gold, 24), addPopup("★ 速度 " + fmtSpd(speedStat()) + "!", "level", 0, -48, 0, treadmillPos.x, treadmillPos.z, 1.9), tell("速度突破！当前速度 " + fmtSpd(speedStat()), 2.2), sound(650, 0.22, 0.05, "sine", 1100), save());
  }
  function mud(w = S.world) {
    const z0 = zoneStart(w), arr = [], cnt = Math.min(4, 2 + Math.floor(w / 4));
    for (let i = 0; i < cnt; i++) {
      let z = z0 + 5 + i * 2.15, x = sin(w * 3.1 + i * 2.4) * 9.2;
      Math.abs(x) < 2.2 && z < z0 + 6 && (x = x < 0 ? -3.5 : 3.5), arr.push({ x: clamp(x, -11.5, 11.5), z });
    }
    return arr;
  }
  function obstacles(w = S.world) {
    const z0 = zoneStart(w), cnt = Math.min(8, 6 + Math.floor(w / 4)), arr = [], muds = mud(w), offsets = [-9.5, 8.2, -4.4, 4.8, -10.8, 9.8, -6.2, 6.5];
    for (let i = 0; i < cnt; i++) {
      let z = z0 + 4.2 + i * 1.15;
      i >= cnt - 2 && (z = z0 + 14.5 + (i - (cnt - 2)) * 4.2);
      let raw = offsets[(i + w) % offsets.length], x = clamp(raw, -13.2, 13.2);
      i >= cnt - 2 && (x = (i % 2 ? 1 : -1) * (8.8 + (w + i) % 3 * 1.3));
      const bad = (cx, cz) => Math.abs(cx) < 3.2 && cz < z0 + 5.5 || muds.some((m) => Math.hypot(cx - m.x, cz - m.z) < 2.7) || arr.some((o) => Math.hypot(cx - o.x, cz - o.z) < 2.6);
      bad(x, z) && (x = -x), !bad(x, z) && arr.push({ x, z, hw: 1.05, hd: 0.68, h: 0.85 });
    }
    return arr;
  }
  function activeObstacles(z) {
    const w = zoneAt(z);
    let arr = obstacles(w);
    return w > 0 && z - zoneStart(w) < 3 && (arr = arr.concat(obstacles(w - 1))), w < 12 && zoneEnd(w) - z < 3 && (arr = arr.concat(obstacles(w + 1))), arr;
  }
  function update(dt) {
    if (tick++, clock += dt, (!mode || mode === "shop") && (keys.q || keys.r) && (yaw += ((keys.r ? 1 : 0) - (keys.q ? 1 : 0)) * dt * 2.2, camGoal = null), msgT -= dt, flash = Math.max(0, flash - dt * 3), levelFlash = Math.max(0, levelFlash - dt * 1.8), speedPillPulse = Math.max(0, speedPillPulse - dt * 4), mode && !["shop", "atlas", "map", "bag", "refresh"].includes(mode)) return;
    S.cash += income() * dt;
    for (const p of S.plots) p && !p.open && (p.left = Math.max(0, p.left - dt));
    if (saveT += dt, saveT > 2 && (saveT = 0, save()), !mode && S.sound && ac) {
      if (carrying) {
        if (beat -= dt, beat <= 0) {
          beat = Math.max(0.095, 0.145 - chaseDanger * 0.045);
          let n2 = [0, 3, 7, 10, 12, 10, 7, 3][note % 8];
          sound(220 * 2 ** (n2 / 12), 0.14, 0.022, "sawtooth", 215 * 2 ** (n2 / 12)), note % 2 === 0 && sound(110, 0.18, 0.032, "triangle", 98), note++;
        }
        heartbeatT -= dt, heartbeatT <= 0 && (heartbeatT = Math.max(0.26, 0.54 - chaseDanger * 0.26), sound(78, 0.09, 0.055 + chaseDanger * 0.03, "sine", 40));
      } else if (beat -= dt, beat <= 0) {
        beat = 0.255;
        let n2 = [0, 4, 7, 12, 9, 7, 4, 7, 2, 5, 9, 12, 11, 7, 4, 2][note % 16];
        sound(261.63 * 2 ** (n2 / 12), 0.32, 0.016, "sine", 261.63 * 2 ** (n2 / 12)), note % 4 === 0 && sound(note % 16 < 8 ? 130.8 : 98, 0.55, 0.025, "triangle", note % 16 < 8 ? 130.8 : 98), note++;
      }
    }
    if (mode === "shop") {
      mountT = Math.min(1, mountT + dt / 0.3), train(dt), beltPos = (beltPos + dt * (2.3 + S.trainer * 0.35 + S.speed * 0.05)) % 2.16, runPhase += dt * (15.5 + Math.min(8, S.speed * 0.25 + S.trainer * 0.7)), trainFxT -= dt, mountT >= 0.85 && trainFxT <= 0 && (trainFxT = 0.11, fx.push({ x: treadmillPos.x - 0.15 + (Math.random() - 0.5) * 0.45, z: treadmillPos.z - 0.35 + (Math.random() - 0.5) * 0.2, y: 0.38, vx: -0.85 + (Math.random() - 0.5) * 0.6, vz: -2.2 + (Math.random() - 0.5) * 0.6, vy: 1.1 + Math.random() * 0.9, life: 0.36, col: "#fff0b3" })), speedPopT -= dt, mountT >= 0.85 && speedPopT <= 0 && (speedPopT = 0.36, speedPillPulse = 1, addPopup("+" + fmtSpd(trainerRate()) + "/秒", "speed", (Math.random() - 0.5) * 150, (Math.random() - 0.5) * 65 - 20, (Math.random() - 0.5) * 26));
      for (let f of fx)
        f.x += dt * f.vx, f.z += dt * f.vz, f.y += dt * f.vy, f.vy -= 14 * dt, f.life -= dt;
      fx = fx.filter((f) => f.life > 0 && f.y > 0);
      for (let u of popups) u.life -= dt;
      popups = popups.filter((u) => u.life > 0);
      return;
    }
    if (mode) return;
    if (stun > 0) {
      stun = Math.max(0, stun - dt), P.z -= dt * 5, stun || panel("lost");
      return;
    }
    let x = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0) + (joy ? joy.dx : 0), z = (keys.w || keys.arrowup ? 1 : 0) - (keys.s || keys.arrowdown ? 1 : 0) + (joy ? joy.dz : 0), right = x;
    if (x = right * cos(yaw) + z * sin(yaw), z = z * cos(yaw) - right * sin(yaw), Math.hypot(x, z) > 0.08)
      dest = null, auto = "";
    else if (dest) {
      x = dest.x - P.x, z = dest.z - P.z;
      let n2 = Math.hypot(x, z);
      if (n2 < 0.22) {
        let a = auto.split(":");
        dest = null, auto = "", x = z = 0, a[0] === "plant" && planted(+a[1]), a[0] === "open" && blossom(+a[1]), a[0] === "train" && panel("shop");
      } else {
        x /= n2, z /= n2;
        const ux = x, uz = z;
        for (let w = 1; w < 13; w++) {
          const zb = zoneStart(w), gw = gateHalfW(w);
          if ((P.z - zb) * (dest.z - zb) < 0 && Math.abs(P.x) > gw - 0.9) {
            const pull = (P.x > 0 ? -1 : 1) * 1.45;
            x += pull;
            break;
          }
        }
        for (const o of activeObstacles(P.z)) {
          let dx = o.x - P.x, dz = o.z - P.z, proj = dx * ux + dz * uz;
          if (proj > 0 && proj < 2.5) {
            let perp = dx * -uz + dz * ux, clr = Math.max(o.hw, o.hd) + 0.68;
            if (Math.abs(perp) < clr) {
              let side = perp >= 0 ? -1 : 1, push = (clr - Math.abs(perp)) / clr * 1.5;
              x += -uz * side * push, z += ux * side * push;
            }
          }
        }
        let sn = Math.hypot(x, z) || 1;
        x /= sn, z /= sn;
      }
    }
    const obs = activeObstacles(P.z), muds = mud(S.world);
    let n = Math.hypot(x, z), k = speed() * (carrying ? cfg.carry : 1) * dt / Math.max(1, n);
    !inHome() && muds.some((o) => Math.hypot((P.x - o.x) / 1.65, (P.z - o.z) / 0.95) < 1) && P.y < 0.08 && (k *= 0.38), dest && (k = Math.min(k, dist(dest.x, dest.z)));
    const prevZ = P.z;
    if (P.z = clamp(P.z + z * k, -10.5, zoneEnd(12) - 1.5), P.x = confine(P.x + x * k, P.z), P.moving = n > 0.05, P.y < 0.9)
      for (let w = 1; w < 13; w++) {
        const zb = zoneStart(w), gw = gateHalfW(w);
        Math.abs(P.z - zb) < 0.52 && Math.abs(P.x) > gw - 0.32 && (P.z = prevZ <= zb ? zb - 0.52 : zb + 0.52);
      }
    const pr = 0.32;
    for (const o of obs) {
      if (P.y >= o.h - 0.1) continue;
      let dx = P.x - o.x, dz = P.z - o.z, ox = o.hw + pr - Math.abs(dx), oz = o.hd + pr - Math.abs(dz);
      ox > 0 && oz > 0 && (ox < oz ? P.x = confine(o.x + (dx >= 0 ? 1 : -1) * (o.hw + pr), P.z) : (P.z = clamp(o.z + (dz >= 0 ? 1 : -1) * (o.hd + pr), -10.5, zoneEnd(12) - 1.5), dest && (P.x = confine(P.x + (dx >= 0 ? 1 : -1) * Math.min(0.28, k * 1.3), P.z))));
    }
    const nz = zoneAt(P.z);
    if (nz !== S.world && (S.world = nz, ensureField(nz), !carrying && !inHome() && (speedStat() < recStat(nz) ? tell("进入【" + worlds[nz] + "】！速度偏慢 (" + fmtSpd(speedStat()) + "/" + fmtSpd(recStat(nz)) + ")", 2.2) : tell("进入【" + worlds[nz] + "】！", 1.8))), P.moving) {
      const target = Math.atan2(x, -z);
      heading += Math.atan2(sin(target - heading), cos(target - heading)) * (1 - Math.exp(-dt * 17)), P.step += dt * (13 + S.speed * 0.22), Math.abs(x) > 0.04 && (P.face = x < 0 ? -1 : 1), walkT -= dt, walkT <= 0 && P.y === 0 && (walkT = 0.14, burst(P.x, P.z, "#ffefb7", 1));
    }
    if (P.vy -= 21 * dt, P.y = Math.max(0, P.y + P.vy * dt), P.y || (P.vy = 0), held) {
      let [, a, i] = context();
      if (holdTarget === a + ":" + i) {
        if (progress += dt / (a === "sell" ? 1.15 : cfg.hold), progress >= 1) {
          if (a === "steal") take(+i);
          else if (a === "sell") {
            let price = S.plots[i].value * 12;
            S.cash += price, S.plots[i] = null, tell("已卖出  +" + num(price) + " 金币"), held = !1, progress = 0, sound(740), save();
          }
        }
      } else
        held = !1, progress = 0;
    }
    held || (progress = 0);
    const gMin = Math.max(0, S.world - 1), gMax = Math.min(12, S.world + 2);
    for (let w = gMin; w <= gMax; w++) {
      if (carrying && carrying.w === w) continue;
      const g = guards[w], px = sx(w) + sin(clock * 0.85 + w * 1.7) * 5.2, pz = zoneStart(w) + 23.5 + cos(clock * 0.7 + w) * 1.1;
      if (g.state === "return") {
        let dx = px - g.x, dz = pz - g.z, d = Math.hypot(dx, dz);
        if (d < 0.4)
          g.x = px, g.z = pz, g.state = "patrol";
        else {
          let v = guardSpeed(w) * 0.8 * dt;
          g.x += dx / d * Math.min(v, d), g.z += dz / d * Math.min(v, d);
        }
      } else
        g.state = "patrol", g.x = px, g.z = pz;
    }
    if (carrying) {
      const cw = carrying.w, g = guards[cw], safeLine = zoneStart(cw);
      if (guardDelay -= dt, P.z <= safeLine) {
        let got = carrying;
        carrying = null, g.state = "return", chaseDanger = 0, camShake = 0, S.bags.push({ w: got.w, r: got.r }), selectedBag = S.bags.length - 1, S.delivered++, dest = null, auto = "", burst(P.x, P.z, hues[got.r], 36), sound(392, 0.32, 0.09, "triangle", 1047), tell("惊险脱逃！收入背包：【" + rarity[got.r] + "·" + crops[got.r] + "】(" + S.bags.length + "/" + S.bagCap + ")"), fieldBags(cw).every((b) => b.taken) && spawnField(0, cw), save();
      } else {
        let dx = P.x - g.x, dz = P.z - g.z, distG = Math.hypot(dx, dz) || 1e-3;
        if (guardDelay > 0)
          g.state = "alert", g.alertT = guardDelay, chaseDanger = 0.35, camShake = 0.04;
        else {
          g.state = "chase";
          let ux = dx / distG, uz = dz / distG, vx = ux, vz = uz, v = guardSpeed(cw) * dt;
          for (const o of activeObstacles(g.z)) {
            let ox = o.x - g.x, oz = o.z - g.z, proj = ox * ux + oz * uz;
            if (proj > 0 && proj < 2.4) {
              let perp = ox * -uz + oz * ux, clr = Math.max(o.hw, o.hd) + 0.78;
              if (Math.abs(perp) < clr) {
                let side = perp >= 0 ? -1 : 1, push = (clr - Math.abs(perp)) / clr * 1.2;
                vx += -uz * side * push, vz += ux * side * push;
              }
            }
          }
          let vn = Math.hypot(vx, vz) || 1;
          if (g.z += vz * v / vn, g.x = confine(g.x + vx * v / vn, g.z), distG = Math.hypot(P.x - g.x, P.z - g.z), chaseDanger = clamp(1 - (distG - 1.2) / 16, 0.18, 1), camShake = chaseDanger > 0.28 ? (chaseDanger - 0.28) * 0.24 : 0, g.stepT -= dt, g.stepT <= 0 && (g.stepT = Math.max(0.12, 0.23 - chaseDanger * 0.09), burst(g.x, g.z, chaseDanger > 0.6 ? "#ff5e3a" : "#d99c62", 3)), distG < 1.25 && P.y < 0.85) {
            let lostBag = carrying;
            carrying = null, g.state = "return", chaseDanger = 0, camShake = 0;
            let fb2 = fieldBags(lostBag.w).find((x2) => x2.id === lostBag.id);
            fb2 && (fb2.taken = !1), stun = 0.46, flash = 1, burst(P.x, P.z, "#ff5138", 32), sound(220, 0.44, 0.09, "triangle", 52), held = !1, dest = null;
          }
        }
      }
    } else
      chaseDanger = 0, camShake = 0;
    for (let f of fx)
      f.x += dt * f.vx, f.z += dt * f.vz, f.y += dt * f.vy, f.vy -= 14 * dt, f.life -= dt;
    fx = fx.filter((f) => f.life > 0 && f.y > 0);
    for (let u of popups) u.life -= dt;
    popups = popups.filter((u) => u.life > 0);
  }
  function path(fill, stroke, lw) {
    fill && (c.fillStyle = fill, c.fill()), stroke && (c.lineWidth = lw || 2, c.strokeStyle = stroke, c.stroke());
  }
  function poly(a, f, s, l) {
    c.beginPath(), c.moveTo(a[0], a[1]);
    for (let i = 2; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]);
    c.closePath(), path(f, s, l);
  }
  function line(a, s, l = 3) {
    c.beginPath(), c.moveTo(a[0], a[1]);
    for (let i = 2; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]);
    path(null, s, l);
  }
  function box(x, y, w, h, r, f, s, l) {
    r = Math.min(r, w / 2, h / 2), c.beginPath(), c.moveTo(x + r, y), c.arcTo(x + w, y, x + w, y + h, r), c.arcTo(x + w, y + h, x, y + h, r), c.arcTo(x, y + h, x, y, r), c.arcTo(x, y, x + w, y, r), c.closePath(), path(f, s, l);
  }
  function oval(x, y, w, h, f, s, l) {
    c.beginPath(), c.save(), c.translate(x, y), c.scale(Math.abs(w), Math.abs(h)), c.arc(0, 0, 1, 0, TAU), c.restore(), path(f, s, l);
  }
  function dot(x, y, r, f, s, l) {
    oval(x, y, r, r, f, s, l);
  }
  function at(x, y, k, fn, rot = 0) {
    c.save(), c.translate(x, y), c.scale(k, k), rot && c.rotate(rot), fn(), c.restore();
  }
  function text(t, x, y, size = 20, color = ink, border = null, align = "center") {
    c.font = "bold " + size + 'px "PingFang SC","Microsoft YaHei",sans-serif', c.textAlign = align, c.textBaseline = "middle", border && (c.strokeStyle = border, c.lineWidth = size * 0.21, c.strokeText(String(t), x, y)), c.fillStyle = color, c.fillText(String(t), x, y);
  }
  function grad(y, h, a, b) {
    let g = c.createLinearGradient(0, y, 0, y + h);
    return g.addColorStop(0, a), g.addColorStop(1, b), g;
  }
  function star(x, y, r, col, n = 5) {
    let a = [];
    for (let i = 0; i < 2 * n; i++) {
      let t = PI * i / n - PI / 2, l = i % 2 ? r * 0.5 : r;
      a.push(x + cos(t) * l, y + sin(t) * l);
    }
    poly(a, col);
  }
  function leaf(x, y, k, a, col = "#70bd39") {
    at(x, y, k, () => {
      c.beginPath(), c.moveTo(0, 0), c.quadraticCurveTo(-22, -9, -8, -29), c.quadraticCurveTo(10, -22, 0, 0), path(col, "#267347", 2), line([0, 0, -6, -18], "#c6e974", 1.8);
    }, a);
  }
  function coin(x, y, k = 1) {
    at(x, y, k, () => {
      dot(0, 2, 16, "#ca7528", "#713f23", 2), dot(0, -1, 15, "#ffdc47", "#fff5ab", 2), dot(0, -1, 10, "#f3a223"), star(0, -1, 9, "#fff693");
    });
  }
  function sprout(x, y, k = 1) {
    at(x, y, k, () => {
      leaf(0, 0, 0.93, -0.63), leaf(0, 0, 1.02, 1.15, "#95d539"), line([0, 0, 0, 6], "#27733b", 3);
    });
  }
  function plant(p) {
    let col = p.mult === 10 || p.k === 5 ? hues[Math.floor(clock * 3) % 6] : p.mult === 3 ? "#ffc533" : hues[p.k] || hues[0];
    if (p.k >= 4 && dot(0, -30, 22, "#fff3a844"), line([0, 12, 0, -18], "#397e3e", 5), leaf(-1, 2, 0.7, -0.75, "#58b834"), leaf(1, 0, 0.7, 0.85, "#9adc35"), p.k >= 2) for (let i = 0; i < 8; i++) {
      let a = i * PI / 4;
      dot(cos(a) * 12, -28 + sin(a) * 12, 7, col, "#253d36", 1.5);
    }
    dot(0, -28, 12, col, "#253d36", 2), dot(-3, -31, 3.5, white);
  }
  function sack(x, y, k, col = "#ed9e39", hi = "#ffd673") {
    at(x, y, k, () => {
      poly([-8, -37, -17, -53, -7, -51, 0, -57, 10, -51, 18, -54, 10, -37], hi, "#713d2d", 3), c.beginPath(), c.moveTo(-9, -38), c.bezierCurveTo(-43, 0, -22, 2, 0, 1), c.bezierCurveTo(30, 2, 34, -10, 10, -38), c.closePath(), path(col, "#713d2d", 3), oval(-3, -18, 19, 15, hi), box(-13, -41, 26, 7, 3, "#ec5433", "#873d26", 2), sprout(0, -12, 0.59);
    });
  }
  const { Matrix4: M, Matrix3: N, Vector3: V, Vector2: V2, Quaternion: Q, Euler: E } = MeshKit, I = new M(), upAxis = new V(0, 1, 0), gl = canvas.getContext("webgl", { antialias: !0, alpha: !1, depth: !0, preserveDrawingBuffer: !0 });
  if (!gl) throw Error("WebGL unavailable");
  let contextLost = !1;
  const programs = [], meshes = /* @__PURE__ */ new Map();
  function shader(v, f) {
    const program = compile(v, f);
    return programs.push({ program, v, f }), program;
  }
  function compile(v, f) {
    const p = gl.createProgram();
    for (const [k, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) {
      let a = gl.createShader(k);
      if (gl.shaderSource(a, s), gl.compileShader(a), !gl.getShaderParameter(a, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(a));
      gl.attachShader(p, a), gl.deleteShader(a);
    }
    if (gl.bindAttribLocation(p, 0, "a"), gl.bindAttribLocation(p, 1, v.includes("vec2 uv") ? "uv" : "normal"), gl.bindAttribLocation(p, 2, "color"), gl.linkProgram(p), !gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
    let u = {};
    for (let name of ["vp", "m", "sun", "tex", "eye", "sky", "fog", "aspect", "pitch", "tint", "bias", "sz"]) u[name] = gl.getUniformLocation(p, name);
    return { p, u };
  }
  const flatVS = "attribute vec2 a;varying vec2 uv;void main(){uv=a*.5+.5;gl_Position=vec4(a,0.,1.);}", layer = shader(flatVS, "precision mediump float;varying vec2 uv;uniform sampler2D tex;void main(){gl_FragColor=texture2D(tex,vec2(uv.x,1.-uv.y));}"), backdrop = shader(flatVS, `precision mediump float;varying vec2 uv;uniform vec3 sky,fog;uniform float pitch;
void main(){float h=clamp((uv.y-.5)*1.12-pitch*.88,0.,1.);gl_FragColor=vec4(mix(fog,sky,smoothstep(-.12,.37,h)),1.);}`), shadow = shader("attribute vec3 a;uniform mat4 vp,m;void main(){gl_Position=vp*m*vec4(a,1.);}", `precision highp float;
void main(){float d=gl_FragCoord.z;gl_FragColor=vec4(floor(d*255.)/255.,fract(d*255.),0.,1.);}`), signShader = shader(`attribute vec3 a;attribute vec2 uv;uniform mat4 vp,m;uniform vec3 eye;varying vec2 vuv;varying vec3 dir;
void main(){vec4 w=m*vec4(a,1.);dir=eye-w.xyz;vuv=uv;gl_Position=vp*w;}`, `precision mediump float;
varying vec2 vuv;varying vec3 dir;uniform sampler2D tex;uniform vec3 fog;
void main(){vec4 c=texture2D(tex,vuv);if(c.a<.05)discard;gl_FragColor=vec4(mix(c.rgb,fog,smoothstep(44.,155.,length(dir))*.92),c.a);}`), scene = shader(`attribute vec3 a,normal,color;uniform mat4 vp,m,sun;uniform vec3 eye;
 varying vec3 n,col,sc,dir,wp;void main(){vec4 w=m*vec4(a,1.);wp=w.xyz;dir=eye-w.xyz;n=normalize(mat3(m)*normal);col=color;
 sc=(sun*vec4(w.xyz+n*.028,1.)).xyz*.5+.5;gl_Position=vp*w;}`, `precision highp float;
 varying vec3 n,col,sc,dir,wp;uniform vec3 fog,tint;uniform sampler2D tex;uniform float bias;uniform vec2 sz;
 float lit(vec2 delta){vec2 v=texture2D(tex,sc.xy+delta/1024.).rg;return step(sc.z-.0011,v.x+v.y/255.);}
 void main(){
 if(bias>0.&&wp.y>1.5&&length(dir)<bias-.53){
  vec2 dp=vec2((gl_FragCoord.x-sz.x*.5)/sz.y,gl_FragCoord.y/sz.y-.43);
  if(length(dp*vec2(1.38,1.))<.193 && mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y)*2.,4.)>0.)discard;
 }
 vec3 N=normalize(n),L=normalize(vec3(-.58,1.,.42));float d=max(dot(N,L),0.);
 float p=1.;if(min(sc.x,sc.y)>.003&&max(sc.x,sc.y)<.997&&sc.z<1.){
 p=.25*(lit(vec2(-.55,-.55))+lit(vec2(.55,-.55))+lit(vec2(-.55,.55))+lit(vec2(.55,.55)));}
 float rim=pow(1.-max(0.,dot(normalize(dir),N)),3.);
 vec3 base=col*tint;
 if(N.y>.94&&abs(wp.y)<.09){
  float fade=1.-smoothstep(14.,42.,length(dir));
  vec2 cell=fract(wp.xz*.75)-.5;
  float stud=1.-smoothstep(.20,.27,length(cell));
  float seam=smoothstep(.45,.495,max(abs(cell.x),abs(cell.y)));
  base*=1.+fade*(stud*.055-seam*.065);
 }
 vec3 light=vec3(.62,.66,.74)+N.y*.12+vec3(.34,.305,.228)*d*p;
 vec3 res=base*light+vec3(.052,.058,.06)*rim+vec3(.024,.018,.012)*d;
 gl_FragColor=vec4(mix(res,fog,smoothstep(44.,155.,length(dir))*.92),1.);}`);
  function buffer(data) {
    let b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b), gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.STATIC_DRAW);
    for (let start = 0; start < data.length; start += 65536)
      gl.bufferSubData(gl.ARRAY_BUFFER, start * data.BYTES_PER_ELEMENT, data.subarray(start, start + 65536));
    return b;
  }
  let quadBuffer = buffer(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
  const signVerts = new Float32Array([-0.5, -0.5, 0, 0, 1, 0.5, -0.5, 0, 1, 1, 0.5, 0.5, 0, 1, 0, -0.5, -0.5, 0, 0, 1, 0.5, 0.5, 0, 1, 0, -0.5, 0.5, 0, 0, 0]);
  let signQuad = buffer(signVerts);
  function texture(filter) {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    for (let a of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, a, filter);
    for (let a of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, a, gl.CLAMP_TO_EDGE);
    return t;
  }
  const signBoards = [];
  function makeSignBoard(w, h, drawFn) {
    const cv = document.createElement("canvas");
    cv.width = w, cv.height = h;
    const ctx2d = cv.getContext("2d"), b = { canvas: cv, ctx: ctx2d, tex: texture(gl.LINEAR), key: "", w, h, drawFn, update(key2, ...args) {
      b.key !== key2 && (b.key = key2, b.drawFn(b.ctx, b.w, b.h, ...args), gl.bindTexture(gl.TEXTURE_2D, b.tex), gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, b.canvas));
    } };
    return signBoards.push(b), b;
  }
  let hudTex, depthTex, fb, rb;
  function targets() {
    hudTex = texture(gl.LINEAR), depthTex = texture(gl.NEAREST), gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1024, 1024, 0, gl.RGBA, gl.UNSIGNED_BYTE, null), fb = gl.createFramebuffer(), rb = gl.createRenderbuffer(), gl.bindFramebuffer(gl.FRAMEBUFFER, fb), gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, depthTex, 0), gl.bindRenderbuffer(gl.RENDERBUFFER, rb), gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, 1024, 1024), gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rb), gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  targets(), canvas.addEventListener && (canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault(), contextLost = !0;
  }), canvas.addEventListener("webglcontextrestored", () => {
    for (const { program, v, f } of programs) Object.assign(program, compile(v, f));
    quadBuffer = buffer(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])), signQuad = buffer(signVerts), targets();
    for (const b of signBoards)
      b.tex = texture(gl.LINEAR), b.key = "";
    for (const [g, fn] of meshes)
      Object.assign(g, uploadMesh(fn));
    first = !0, contextLost = !1, last = 0;
  }));
  const hexCache = {};
  function rgb(s) {
    if (Array.isArray(s)) return s;
    if (!hexCache[s]) {
      let n = parseInt(s.substring(1), 16);
      hexCache[s] = [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
    }
    return hexCache[s];
  }
  function mat(x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, k = 1) {
    return new M().compose(new V(x, y, z), new Q().setFromEuler(new E(rx, ry, rz, "YXZ")), new V(k, k, k));
  }
  function child(m, ...args) {
    return m.clone().multiply(mat(...args));
  }
  const cache = /* @__PURE__ */ new Map();
  function geom(id, make) {
    return cache.has(id) || cache.set(id, make()), cache.get(id);
  }
  let batchData, local = I;
  function batch(fn) {
    const g = uploadMesh(fn);
    return meshes.set(g, fn), g;
  }
  function uploadMesh(fn) {
    batchData = [], local = I, fn();
    let data = new Float32Array(batchData);
    return batchData = null, { b: buffer(data), count: data.length / 9 };
  }
  function group(m, fn) {
    let last2 = local;
    local = last2.clone().multiply(m), fn(), local = last2;
  }
  function mesh(g, x, y, z, w, h, d, color, rx = 0, ry = 0, rz = 0) {
    const m = child(local, x, y, z, ry, rx, rz).scale(new V(w, h, d)), nm = new N().getNormalMatrix(m), pos = g.attributes.position, n = g.attributes.normal, idx = g.index, pt = new V(), norm = new V(), col = rgb(color);
    for (let j = 0; j < (idx ? idx.count : pos.count); j++) {
      let i = idx ? idx.getX(j) : j;
      pt.fromBufferAttribute(pos, i).applyMatrix4(m), norm.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(), batchData.push(pt.x, pt.y, pt.z, norm.x, norm.y, norm.z, ...col);
    }
  }
  function block(x, y, z, w, h, d, f, rx = 0, ry = 0, rz = 0) {
    mesh(geom("box", () => new MeshKit.BoxGeometry()), x, y, z, w, h, d, f, rx, ry, rz);
  }
  function soft(x, y, z, w, h, d, f, rx = 0, ry = 0, rz = 0) {
    mesh(geom("soft", () => new MeshKit.RoundedBoxGeometry(1, 1, 1, 1, 0.21)), x, y, z, w, h, d, f, rx, ry, rz);
  }
  function ball(x, y, z, w, h, d, f, rx = 0, ry = 0, rz = 0) {
    mesh(geom("ball", () => new MeshKit.SphereGeometry(1, 12, 8)), x, y, z, w, h, d, f, rx, ry, rz);
  }
  function rock(x, y, z, w, h, d, f, rx = 0, ry = 0, rz = 0) {
    mesh(geom("gem", () => new MeshKit.DodecahedronGeometry(1)), x, y, z, w, h, d, f, rx, ry, rz);
  }
  function cyl(x, y, z, r, h, t, f, rx = 0, ry = 0, rz = 0, n = 12) {
    mesh(geom("c" + t + ":" + n, () => new MeshKit.CylinderGeometry(t, 1, 1, n)), x, y, z, r, h, r, f, rx, ry, rz);
  }
  function ring(x, y, z, r, t, f) {
    mesh(geom("ring" + t, () => new MeshKit.TorusGeometry(1, t, 6, 36)), x, y, z, r, r, r, f, PI / 2);
  }
  function lathe(profile, color) {
    mesh(new MeshKit.LatheGeometry(profile.map((q) => new V2(...q)), 24), 0, 0, 0, 1, 1, 1, color);
  }
  let yaw = 0, pitch = 0.42, zoom = 11.5, heading = PI, pan = null, pinch = null, camX = 0, camZ = 0, first = !0, camY = 0, draws = 0, tris = 0;
  const vp = new M(), inv = new M(), lightVP = new M(), eye = new V(), look = new V(), skyTint = [0.82, 0.944, 0.985], skyCol = [0.514, 0.847, 1];
  function view(eye2, target) {
    return new M().lookAt(eye2, target, upAxis).setPosition(eye2).invert();
  }
  function blendAtmosphere() {
    const w = zoneAt(P.z), z0 = zoneStart(w), z1 = zoneEnd(w), fogA = w ? rgb(realms[w][2]) : [0.82, 0.944, 0.985], skyA = rgb(w ? realms[w][3] : palettes[0][0]);
    let w2 = w, t = 0;
    w > 0 && P.z - z0 < 6 ? (w2 = w - 1, t = clamp((6 - (P.z - z0)) / 12, 0, 0.5)) : w < 12 && z1 - P.z < 6 && (w2 = w + 1, t = clamp((6 - (z1 - P.z)) / 12, 0, 0.5));
    const fogB = w2 ? rgb(realms[w2][2]) : [0.82, 0.944, 0.985], skyB = rgb(w2 ? realms[w2][3] : palettes[0][0]);
    for (let k = 0; k < 3; k++)
      skyTint[k] = mix(fogA[k], fogB[k], t), skyCol[k] = mix(skyA[k], skyB[k], t);
  }
  function camera(dt) {
    if (camGoal) {
      const cl = 1 - Math.exp(-dt * 7);
      let dy = Math.atan2(sin(camGoal.yaw - yaw), cos(camGoal.yaw - yaw));
      yaw += dy * cl, pitch = mix(pitch, camGoal.pitch, cl), zoom = mix(zoom, camGoal.zoom, cl), Math.abs(dy) < 5e-3 && Math.abs(pitch - camGoal.pitch) < 5e-3 && Math.abs(zoom - camGoal.zoom) < 0.01 && (yaw = camGoal.yaw, pitch = camGoal.pitch, zoom = camGoal.zoom, camGoal = null);
    }
    const lag = first ? 1 : 1 - Math.exp(-dt * 16);
    first = !1;
    const tx = mode === "shop" ? treadmillPos.x : P.x, tz = mode === "shop" ? treadmillPos.z : P.z, ty = mode === "shop" ? -0.05 : P.y * 0.35, tlag = mode === "shop" ? 1 - Math.exp(-dt * 8) : lag;
    camX = mix(camX, tx, tlag), camZ = mix(camZ, tz, tlag), camY = mix(camY, ty, tlag);
    const sx0 = camShake && !mode ? sin(clock * 37) * camShake : 0, sy0 = camShake && !mode ? cos(clock * 43) * camShake * 0.6 : 0;
    look.set(camX + sx0, 0.72 + camY + sy0, -camZ);
    let k = zoom * (carrying && !mode ? 1 - chaseDanger * 0.14 : 1);
    for (const [x, z, r2, h] of blockers) {
      const dx = x - camX, dz = z + camZ, t2 = -dx * sin(yaw) + dz * cos(yaw);
      if (t2 <= 0.1 || t2 > k + r2 + 0.2 || Math.abs(dx * cos(yaw) + dz * sin(yaw)) >= r2 + 0.18 || look.y + t2 * Math.tan(pitch) > h + 0.4) continue;
      const near = t2 - Math.sqrt(Math.max(0, (r2 + 0.18) ** 2 - (dx * cos(yaw) + dz * sin(yaw)) ** 2));
      k = Math.min(k, Math.max(3.2, near / cos(pitch) - 0.1));
    }
    const head2 = cos(pitch) * k;
    eye.set(look.x - sin(yaw) * head2, look.y + sin(pitch) * k, look.z + cos(yaw) * head2);
    const t = 0.085 * Math.tan(0.49) * Math.max(1, 1.35 * H / W), r = t * W / H;
    vp.makePerspective(-r, r, 1.15 * t, -0.85 * t, 0.085, 185).multiply(view(eye, look)), inv.copy(vp).invert();
    const center = new V(Math.round(P.x), 0, -Math.round(P.z));
    lightVP.makeOrthographic(-34, 34, 34, -34, 0.5, 115).multiply(view(center.clone().add(new V(-28, 48, 20)), center));
  }
  function project(x, z, y = 0) {
    const p = new V(x, y + heightAt(z), -z), v = p.clone().applyMatrix4(vp);
    return { x: (v.x + 1) * W / 2, y: (1 - v.y) * H / 2, visible: v.z > -1 && v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1, d: p.distanceTo(eye) };
  }
  function ground(x, y) {
    const a = new V(2 * x / W - 1, 1 - 2 * y / H, 0.8).applyMatrix4(inv).sub(eye);
    return a.y >= -1e-4 ? null : eye.clone().addScaledVector(a, -eye.y / a.y);
  }
  let queue = [], signQueue = [];
  function submit(g, m = I, tint = [1, 1, 1], cast = !0, occlude = !1) {
    queue.push({ g, m, tint, cast, occlude });
  }
  function submitSign(board, m, w, h) {
    signQueue.push({ board, m: m.clone().scale(new V(w, h, 1)) });
  }
  function drawSigns() {
    if (!signQueue.length) return;
    gl.useProgram(signShader.p);
    let u = signShader.u;
    gl.uniformMatrix4fv(u.vp, !1, vp.elements), gl.uniform3f(u.eye, eye.x, eye.y, eye.z), gl.uniform3fv(u.fog, skyTint), gl.enable(gl.BLEND), gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA), gl.enableVertexAttribArray(0), gl.enableVertexAttribArray(1), gl.disableVertexAttribArray(2), gl.bindBuffer(gl.ARRAY_BUFFER, signQuad), gl.vertexAttribPointer(0, 3, gl.FLOAT, !1, 20, 0), gl.vertexAttribPointer(1, 2, gl.FLOAT, !1, 20, 12);
    for (const { board, m } of signQueue)
      gl.bindTexture(gl.TEXTURE_2D, board.tex), gl.uniform1i(u.tex, 0), gl.uniformMatrix4fv(u.m, !1, m.elements), gl.drawArrays(gl.TRIANGLES, 0, 6), draws++, tris += 2;
    gl.disable(gl.BLEND);
  }
  function drawQueue(pass, projection) {
    gl.useProgram(pass.p);
    let u = pass.u;
    gl.uniformMatrix4fv(u.vp, !1, projection.elements), pass === scene && (gl.uniformMatrix4fv(u.sun, !1, lightVP.elements), gl.uniform3f(u.eye, eye.x, eye.y, eye.z), gl.uniform3fv(u.fog, skyTint), gl.bindTexture(gl.TEXTURE_2D, depthTex), gl.uniform1i(u.tex, 0)), gl.enableVertexAttribArray(0);
    for (let i = 1; i < 3; i++) pass === scene ? gl.enableVertexAttribArray(i) : gl.disableVertexAttribArray(i);
    for (let { g, m, tint, cast, occlude } of queue)
      !cast && pass === shadow || (gl.bindBuffer(gl.ARRAY_BUFFER, g.b), gl.vertexAttribPointer(0, 3, gl.FLOAT, !1, 36, 0), pass === scene && (gl.vertexAttribPointer(1, 3, gl.FLOAT, !1, 36, 12), gl.vertexAttribPointer(2, 3, gl.FLOAT, !1, 36, 24), gl.uniform3fv(u.tint, tint), gl.uniform1f(u.bias, occlude ? eye.distanceTo(look) : 0), gl.uniform2f(u.sz, canvas.width, canvas.height)), gl.uniformMatrix4fv(u.m, !1, m.elements), gl.drawArrays(gl.TRIANGLES, 0, g.count), draws++, tris += g.count / 3);
  }
  function screen(p) {
    gl.useProgram(p.p), gl.disable(gl.DEPTH_TEST), gl.disableVertexAttribArray(1), gl.disableVertexAttribArray(2), gl.enableVertexAttribArray(0), gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer), gl.vertexAttribPointer(0, 2, gl.FLOAT, !1, 0, 0), p === layer ? (gl.enable(gl.BLEND), gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA), gl.bindTexture(gl.TEXTURE_2D, hudTex), gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, ui), gl.uniform1i(p.u.tex, 0)) : (gl.uniform3fv(p.u.sky, skyCol), gl.uniform3fv(p.u.fog, skyTint), gl.uniform1f(p.u.pitch, pitch)), gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4), gl.disable(gl.BLEND);
  }
  function worldFrame(dt) {
    ensureWorldMeshes(), blendAtmosphere(), camera(dt), queue = [], signQueue = [], draws = 2, tris = 4, compose(), gl.bindFramebuffer(gl.FRAMEBUFFER, fb), gl.viewport(0, 0, 1024, 1024), gl.clearColor(1, 1, 1, 1), gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT), gl.enable(gl.DEPTH_TEST), drawQueue(shadow, lightVP), gl.bindFramebuffer(gl.FRAMEBUFFER, null), gl.viewport(0, 0, canvas.width, canvas.height), gl.clear(gl.DEPTH_BUFFER_BIT), screen(backdrop), gl.enable(gl.DEPTH_TEST), drawQueue(scene, vp), drawSigns();
  }
  const realms = [
    ["牧羊犬", "风车与苹果林", "#d4f1ff", "#7ccaed", "#8ed35b", "#eaba76", "#8fc857", 0, 0, 0],
    ["金甲蝎", "日落金字塔", "#ffe3a8", "#f5844d", "#efab59", "#ba6539", "#ffdd85", 0.72, -1.7, 8.8],
    ["雪怪", "极光冰堡", "#d2efff", "#679de2", "#edfbff", "#5ab8d6", "#b6eefb", 1.22, 1.25, 6.5],
    ["雨林蛙王", "藤蔓神庙", "#bbefb7", "#47bdbc", "#85c950", "#356f46", "#bfa05f", 0.38, -1.55, 5.9],
    ["红钳蟹", "灯塔栈桥", "#cffffa", "#29bbec", "#ffe09c", "#965b39", "#edb15c", 0.12, 1.15, 3.65],
    ["熔岩巨像", "熔岩石桥", "#fb9453", "#793455", "#633347", "#2b2238", "#675065", 1.16, -1, 3.55],
    ["奶油兔", "糖霜城堡", "#ffe4f2", "#f49bd7", "#ffa8c8", "#ff6c9d", "#ffe7b6", 0.63, 2.05, 7.3],
    ["月晶蝠", "水晶拱门", "#6051a0", "#211644", "#7c70bd", "#432870", "#aa92dd", 0.5, -1.45, 5.4],
    ["巡星机器人", "轨道发射站", "#23224e", "#090b27", "#6972a0", "#25325e", "#97abc9", 0.86, 1.3, 3.55],
    ["南瓜幽灵", "歪屋墓园", "#583b78", "#151637", "#775387", "#463051", "#c68664", 0.44, -1.88, 6.3],
    ["水母女王", "珍珠珊瑚宫", "#259fc0", "#0e548a", "#5ad8c3", "#1d8d9f", "#ffe3b3", 0.31, 1.7, 7.25],
    ["天马", "云上神殿", "#ffe8d4", "#7dacf7", "#b4e3c5", "#dfa75c", "#fff2d5", 1.44, -1.1, 4.1],
    ["赤焰巨龙", "黑曜龙堡", "#ffae69", "#63284d", "#792d40", "#2b1b34", "#96505c", 1.38, 1.6, 4.7]
  ], realm = (w = S.world) => realms[w];
  function route(z) {
    return { x: 0, y: 0, w: WORLD_HALF_W };
  }
  const heightAt = () => 0;
  function confine(x) {
    return clamp(x, -WORLD_HALF_W, WORLD_HALF_W);
  }
  function facet(a, b, c2, f) {
    let ab = new V(...b).sub(new V(...a)), ac2 = new V(...c2).sub(new V(...a)), n = ab.cross(ac2).normalize();
    n.y < 0 && n.negate();
    for (let p of [a, b, c2]) batchData.push(...p, n.x, n.y, n.z, ...rgb(f));
  }
  function panel3(a, b, c2, d, f) {
    facet(a, b, c2, f), facet(a, c2, d, f);
  }
  function beam(a, b, r, f, n = 7) {
    let d = new V(...b).sub(new V(...a)), mid = new V(...a).lerp(new V(...b), 0.5), m = new M().compose(mid, new Q().setFromUnitVectors(upAxis, d.clone().normalize()), new V(1, 1, 1));
    group(m, () => cyl(0, 0, 0, r, d.length(), 1, f, 0, 0, 0, n));
  }
  function place(x, z, k, model, angle = 0, y = 0) {
    group(mat(x, y, -z, angle, 0, 0, k), model);
  }
  function radial(n, fn) {
    for (let i = 0; i < n; i++) group(mat(0, 0, 0, TAU * i / n), () => fn(i));
  }
  const ice = "#9eeaff", aqua = "#42fff6", lava = "#ff5c14", sunny = "#ffde53", night = "#302448", snow = "#fffaff", peach = "#ff8382", berry = "#d5396a";
  function spike(x, y, z, r, h, col, lean = 0, n = 6) {
    cyl(x, y + h * 0.5, z, r, h, 0.015, col, 0, 0, lean, n);
  }
  function crystal(x, y, z, k, f = ice, slant = 0) {
    group(mat(x, y, z, 0, 0, slant, k), () => {
      cyl(0, 0.88, 0, 0.409, 1.76, 0.84, f, 0, 0, 0, 5), spike(0, 1.76, 0, 0.345, 0.67, snow, 0, 5), block(0.06, 0.976, 0.323, 0.052, 1.37, 0.05, white);
    });
  }
  function palm() {
    for (let i = 0; i < 6; i++) cyl(0.5 * sin(i * 0.32), 0.33 + i * 0.59, 0, 0.269 - 0.016 * i, 0.675, 0.84, i % 2 ? "#aa5836" : "#d48645", 0, 0, -0.24 * cos(i * 0.32), 7);
    group(mat(0.5, 3.74, 0), () => {
      radial(8, (i) => {
        let f = i % 2 ? "#1b9e64" : "#69c839";
        rock(0, 0.19, 1.02, 0.488, 0.15, 1.26, f, -0.13), rock(0, 0.02, 1.957, 0.36, 0.113, 0.737, f, 0.63);
      });
      for (let j = -1; j <= 1; j++) rock(0.253 * j, -0.19, 0.25, 0.23, 0.292, 0.26, cocoa);
    });
  }
  function pine() {
    cyl(0, 0.85, 0, 0.211, 1.7, 0.8, bark);
    for (let i = 0; i < 3; i++) {
      const r = 1.56 - i * 0.294;
      spike(0, 0.66 + i * 0.96, 0, r, 2.55, "#267782", 0, 9), spike(0, 1.03 + i * 0.96, 0, r * 0.91, 2.25, "#edfcff", 0, 9);
    }
  }
  function cactus() {
    cyl(0, 1.4, 0, 0.34, 2.8, 1, "#419765"), rock(0, 2.8, 0, 0.35, 0.37, 0.35, "#58ad69");
    for (let j of [-1, 1])
      beam([0, 1.18 + j * 0.26, 0], [0.78 * j, 1.39 + j * 0.26, 0], 0.191, "#3d995c"), cyl(j * 0.74, 1.82 + j * 0.26, 0, 0.21, 1, 0.95, "#68b960"), rock(j * 0.74, 2.36 + j * 0.26, 0, 0.18, 0.108, 0.176, berry);
    for (let j = 0; j < 4; j++) rock(sin(j * PI / 2) * 0.124, 3.14, cos(j * PI / 2) * 0.124, 0.147, 0.142, 0.125, scarlet);
  }
  function coral(f) {
    for (let j = -2; j <= 2; j++) {
      let a = [j * 0.36, 0.56 + 0.11 * (j % 2), 0], b = [j * 0.55, 1.37 + 0.28 * cos(j * 4), 0.16 * sin(j * 3)];
      beam([0, 0, 0], a, 0.134, f), beam(a, b, 0.108, f), rock(...b, 0.146, 0.165, 0.142, cream), j % 2 === 0 && beam(a, [j * 0.54 + 0.23, 1, -0.42], 0.089, f);
    }
  }
  function mushroom(f) {
    cyl(0, 0.75, 0, 0.36, 1.5, 0.69, cream), ball(0, 1.56, 0, 1.04, 0.667, 1.04, f), radial(7, () => rock(0, 1.98, 0.756, 0.142, 0.116, 0.14, white));
  }
  function pumpkin(x, y, z, k) {
    group(mat(x, y, z, 0, 0, 0, k), () => {
      radial(8, (i) => ball(0, 0.48, 0.292, 0.32, 0.48, 0.314, i % 2 ? "#ff8c19" : "#ec6213")), cyl(0, 1, 0, 0.111, 0.313, 0.665, "#49722d", 0, 0, 0.34);
      for (let j of [-1, 1]) ball(j * 0.224, 0.584, 0.533, 0.098, 0.113, 0.047, night, 0, j * 0.52, j * 0.32);
      soft(0, 0.321, 0.574, 0.254, 0.085, 0.039, night);
    });
  }
  function arch(x, z, y, r, f, t = 0.132) {
    group(mat(x, y, -z), () => {
      mesh(geom("arch" + t, () => new MeshKit.TorusGeometry(1, t, 6, 32)), 0, 0, 0, r, r, r, f);
    });
  }
  function fencePost(x, z, postCol = "#915633", capCol = "#fff1c5") {
    block(x, 0.54, z, 0.22, 1.08, 0.22, postCol), block(x, 1.12, z, 0.28, 0.12, 0.28, capCol);
  }
  function fenceRail(x1, z1, x2, z2, col = "#a8663a") {
    const dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz);
    if (len < 0.05) return;
    const ry = Math.atan2(dx, dz);
    group(mat((x1 + x2) * 0.5, 0, (z1 + z2) * 0.5, ry), () => {
      block(0, 0.36, 0, 0.11, 0.15, len, col), block(0, 0.78, 0, 0.11, 0.15, len, col);
    });
  }
  const zoneSignMounts = Array.from({ length: 13 }, () => []);
  function addStandingBoard(w, x, z0, ry, bw, bh, postCol, frameCol, trimCol, style) {
    group(mat(x, 0, -z0, ry), () => {
      for (let j of [-1, 1])
        block(j * bw * 0.41, 1.35, 0, 0.22, 2.7, 0.22, postCol), block(j * bw * 0.41, 2.75, 0, 0.3, 0.14, 0.3, trimCol);
      soft(0, 1.95, 0, bw, bh, 0.22, frameCol), block(0, 1.95, 0, bw - 0.22, bh - 0.22, 0.25, "#f3dfb4"), block(0, 1.95 + bh * 0.5 + 0.07, 0, bw + 0.14, 0.16, 0.3, trimCol);
    }), zoneSignMounts[w].push({ x, y: 1.95, z: z0, ry, w: bw - 0.26, h: bh - 0.26, style });
  }
  function buildZoneEntrance(w, z0) {
    const gw = gateHalfW(w), sides = [-1, 1], sand = "#e9913e", purple = "#824eae", moss = "#588349", lineSpan = Math.floor(gw);
    for (let i = -lineSpan; i < lineSpan; i++)
      block(i + 0.5, 0.028, -z0, 1, 0.034, 0.32, "#13e4f2"), block(i + 0.5, 0.046, -z0, 0.7, 0.014, 0.09, "#c5ffff");
    const fenceStyle = [
      ["#8c512f", "#a8663a", "#fff0c4"],
      ["#b56939", "#d68a4d", "#ffe09c"],
      ["#6ea7c9", "#9fdbf5", white],
      ["#4e6d44", "#7a5838", lime],
      ["#9b633c", "#c98c58", peach],
      ["#332136", "#572a3e", lava],
      ["#f576a8", "#ffb6d2", white],
      ["#4c3880", "#7459b8", aqua],
      ["#2b3a5e", "#486094", aqua],
      ["#342640", "#4c395e", "#ff9a2e"],
      ["#1f7d8f", "#44b3c2", peach],
      ["#d8d1c2", "#f7f1e3", gold],
      ["#2b1b34", "#52253c", lava]
    ][w];
    for (let j of sides) {
      for (let k = 0; k <= 4; k++) {
        const px = j * (gw + k * (FENCE_X - gw) / 4);
        fencePost(px, -z0, fenceStyle[0], fenceStyle[2]);
      }
      fenceRail(j * gw, -z0, j * FENCE_X, -z0, fenceStyle[1]);
    }
    if ([1, 4, 10].includes(w)) {
      const frame2 = w === 1 ? "#8c4f28" : w === 4 ? "#7d4b2d" : "#1a6e82", trim = w === 1 ? gold : w === 4 ? scarlet : peach;
      for (let j of sides)
        addStandingBoard(w, j * 12.2, z0, -j * 0.22, 3.4, 1.76, fenceStyle[0], frame2, trim, w), w === 1 ? place(j * 14.8, z0, 0.75, cactus, 0, 0) : w === 4 ? (cyl(j * 14.6, 0.9, -z0, 0.32, 1.8, 0.82, j > 0 ? scarlet : white), ball(j * 14.6, 1.9, -z0, 0.36, 0.36, 0.36, sunny)) : place(j * 14.6, z0, 0.85, () => coral(j > 0 ? peach : berry), 0, 0);
    } else if (w === 2) {
      for (let j of sides)
        crystal(j * 7.9, 0, -z0, 1.55, ice, -j * 0.15), crystal(j * 8.7, 0, -z0, 0.95, snow, j * 0.2), place(j * 13.6, z0, 0.65, pine, 0, 0);
      addStandingBoard(w, -10.5, z0, 0.24, 3.4, 1.76, "#4d7fa3", "#36648a", ice, w);
    } else if (w === 3) {
      for (let j of sides)
        block(j * 7.9, 1.7, -z0, 1.2, 3.4, 1.2, moss), block(j * 7.9, 3.55, -z0, 1.5, 0.38, 1.5, lime), block(j * 7.9, 2.3, -z0 + 0.62, 0.75, 0.45, 0.15, gold), place(j * 13.6, z0, 0.85, () => mushroom(scarlet), 0, 0);
      addStandingBoard(w, 10.5, z0, -0.24, 3.4, 1.76, "#52634f", "#3b4d38", gold, w);
    } else if (w === 5) {
      for (let j of sides)
        cyl(j * 7.9, 1.8, -z0, 0.68, 3.6, 0.42, "#2d1c30", 0, 0, 0, 7), spike(j * 7.9, 3.55, -z0, 0.52, 1.4, lava), rock(j * 8.7, 0.45, -z0, 0.7, 0.65, 0.7, lava);
      addStandingBoard(w, -10.5, z0, 0.24, 3.4, 1.76, "#2b1c2e", "#462238", lava, w);
    } else if (w === 6) {
      for (let j of sides) {
        for (let k = 0; k < 5; k++) cyl(j * 7.9, 0.38 + k * 0.76, -z0, 0.36, 0.76, 1, k % 2 ? white : scarlet);
        ball(j * 7.9, 4.15, -z0, 0.48, 0.48, 0.48, peach), place(j * 13.8, z0, 0.75, () => {
          cyl(0, 1.1, 0, 0.11, 2.2, 1, white), ball(0, 2.35, 0, 0.75, 0.75, 0.22, j > 0 ? peach : "#38dacf");
        }, 0, 0);
      }
      addStandingBoard(w, 10.5, z0, -0.24, 3.4, 1.76, white, "#d95589", "#ffea8f", w);
    } else if (w === 7) {
      arch(0, z0, 0.4, 8.2, purple, 0.065);
      for (let a = 0; a <= 6; a++) {
        const ang = a * PI / 6;
        crystal(8.2 * cos(ang), 0.4 + 8.2 * sin(ang), -z0, 0.55, a % 2 ? aqua : "#c38cff", ang - PI / 2);
      }
      addStandingBoard(w, -10.5, z0, 0.24, 3.4, 1.76, "#473578", "#5f47a3", aqua, w);
    } else if (w === 8) {
      for (let j of sides)
        block(j * 7.9, 2.1, -z0, 0.65, 4.2, 0.65, "#35446e", 0, 0, -j * 0.12), block(j * 7.9, 2.3, -z0 + 0.35, 0.22, 3.4, 0.12, aqua, 0, 0, -j * 0.12), ring(j * 7.6, 4.2, -z0, 0.55, 0.09, aqua);
      addStandingBoard(w, 10.5, z0, -0.24, 3.4, 1.76, "#35446e", "#25325e", aqua, w);
    } else if (w === 9) {
      for (let j of sides)
        block(j * 7.9, 1.8, -z0, 0.75, 3.6, 0.75, "#3f2b4d", 0, 0, j * 0.09), pumpkin(j * 7.9, 3.7, -z0, 1.05);
      addStandingBoard(w, -10.5, z0, 0.24, 3.4, 1.76, "#32213d", "#4c335e", "#ff8c19", w);
    } else if (w === 11) {
      for (let j of sides) {
        cyl(j * 7.9, 2.1, -z0, 0.5, 4.2, 0.9, white, 0, 0, 0, 10);
        for (let y of [0.25, 4.15]) cyl(j * 7.9, y, -z0, 0.68, 0.28, 1, gold);
        ball(j * 7.9, 4.6, -z0, 0.75, 0.45, 0.65, snow);
      }
      addStandingBoard(w, 10.5, z0, -0.24, 3.4, 1.76, white, "#c99c4a", gold, w);
    } else {
      for (let j of sides)
        block(j * 7.9, 2.4, -z0, 1.15, 4.8, 1.15, "#2b1b34"), spike(j * 7.9, 4.9, -z0, 0.48, 1.5, lava, -j * 0.2), block(j * 7.9, 2.5, -z0 + 0.62, 0.24, 3.8, 0.14, lava);
      block(0, 4.15, -z0, 16.4, 0.34, 0.42, "#201428"), soft(0, 4.15, -z0, 6.6, 1.76, 0.26, "#38203c"), block(0, 4.15, -z0, 6.32, 1.48, 0.28, "#4f273b"), zoneSignMounts[w].push({ x: 0, y: 4.15, z: z0, ry: 0, w: 6.2, h: 1.42, style: w });
    }
  }
  function buildZone(w) {
    return zoneBlockers[w] = [], zoneSignMounts[w] = [], batch(() => {
      let seed = 999 + w;
      const random = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296, z0 = zoneStart(w), z1 = zoneEnd(w), midZ = (z0 + z1) * 0.5, [, , , , groundCol, border, road] = realm(w), gAlt = rgb(groundCol).map((v) => v * 0.955);
      block(0, -0.12, -midZ, 32.8, 0.24, ZONE_LEN, groundCol);
      for (let k = 0; k < 8; k += 2) block(0, 2e-3, -(z0 + (k + 0.5) * (ZONE_LEN / 8)), 32.76, 6e-3, ZONE_LEN / 8, gAlt);
      block(0, 8e-3, -midZ, 7.2, 0.016, ZONE_LEN, road);
      for (let j of [-1, 1])
        block(j * 3.68, 0.012, -midZ, 0.16, 0.018, ZONE_LEN, w === 8 ? aqua : w === 11 ? gold : border), block(j * 16.45, -0.55, -midZ, 0.4, 1.1, ZONE_LEN, border);
      const fPost = [
        "#8c512f",
        "#b56939",
        "#6ea7c9",
        "#4e6d44",
        "#9b633c",
        "#332136",
        "#f576a8",
        "#4c3880",
        "#2b3a5e",
        "#342640",
        "#1f7d8f",
        "#d8d1c2",
        "#2b1b34"
      ][w], fRail = [
        "#a8663a",
        "#d68a4d",
        "#9fdbf5",
        "#7a5838",
        "#c98c58",
        "#572a3e",
        "#ffb6d2",
        "#7459b8",
        "#486094",
        "#4c395e",
        "#44b3c2",
        "#f7f1e3",
        "#52253c"
      ][w], fCap = w === 2 ? ice : w === 8 || w === 7 ? aqua : w === 5 || w === 12 ? lava : w === 11 ? gold : "#fff0c4", step = 2.8;
      for (let j of [-1, 1]) {
        const fx2 = j * FENCE_X;
        for (let z = z0; z < z1 - 0.1; z += step)
          fencePost(fx2, -z, fPost, fCap), fenceRail(fx2, -z, fx2, -Math.min(z1, z + step), fRail);
      }
      w >= 1 && buildZoneEntrance(w, z0);
      const pz0 = z0 + 13, pz1 = z0 + 22.2, pmid = (pz0 + pz1) * 0.5;
      block(0, 0.035, -pmid, 13.6, 0.07, 9.2, "#6f3e22"), block(0, 0.072, -pmid, 12.6, 0.03, 8.2, "#854b29");
      for (let j of [-1, 1]) {
        block(j * 6.65, 0.14, -pmid, 0.34, 0.28, 9.2, "#9b5b34");
        for (let k = 0; k < 7; k++) {
          const bz = pz0 + k * 1.52;
          rock(j * 6.65, 0.34, -bz, 0.38, 0.34, 0.38, k % 2 ? "#44a348" : "#72c949");
        }
      }
      for (let k = -5; k <= 5; k++)
        Math.abs(k) >= 2 && rock(k * 1.12, 0.32, -pz0, 0.38, 0.32, 0.38, k % 2 ? "#44a348" : "#72c949"), rock(k * 1.18, 0.32, -pz1, 0.38, 0.32, 0.38, k % 2 ? "#44a348" : "#72c949");
      for (const m of mud(w)) {
        ball(m.x, 0.018, -m.z, 1.68, 0.06, 0.98, "#7c391d"), ball(m.x, 0.052, -m.z, 1.38, 0.045, 0.76, "#a35526");
        for (let j = 0; j < 5; j++) rock(m.x + sin(j * 2) * 0.95, 0.09, -m.z + cos(j) * 0.42, 0.1, 0.04, 0.09, "#d48a52");
      }
      const obsMain = ["#d69b49", "#cf8d4c", "#96e3ff", "#4b8255", "#b87a46", "#54364a", "#f29bb8", "#6f5bb3", "#6678ad", "#6e4d82", "#46b3bd", "#e6d5b8", "#5c2c3f"][w], obsTrim = ["#8a522c", "#8f5327", "#e6fbff", "#2c5736", "#784826", "#ff6d29", "#fff0c4", "#9beeff", "#42fff6", "#ff942e", "#ffe3b3", "#fff7e0", "#ff5c14"][w];
      for (const o of obstacles(w))
        group(mat(o.x, 0, -o.z), () => {
          soft(0, o.h * 0.5, 0, o.hw * 2, o.h, o.hd * 2, obsMain);
          for (let j of [-1, 1]) block(j * (o.hw * 0.52), o.h * 0.5, 0, 0.13, o.h + 0.05, o.hd * 2 + 0.06, obsTrim);
          block(0, o.h - 0.06, 0, o.hw * 2 + 0.08, 0.11, o.hd * 2 + 0.08, obsTrim);
        });
      for (let k = 0; k < 36; k++) {
        const side = k % 2 ? 1 : -1, gx = side * (4.6 + random() * 10.5), gz = z0 + 1.8 + random() * (ZONE_LEN - 3.6);
        if (!(Math.abs(gx) < 7.5 && gz > pz0 - 1 && gz < pz1 + 1))
          if (w === 1 || w === 4) rock(gx, 0.08, -gz, 0.26 + random() * 0.2, 0.14, 0.22, w === 1 ? "#d98b44" : "#f3c978");
          else if (w === 2 || w === 7 || w === 8) crystal(gx, 0, -gz, 0.28 + random() * 0.15, w === 8 ? aqua : w === 7 ? "#a078ff" : ice, (random() - 0.5) * 0.25);
          else if (w === 9) pumpkin(gx, 0, -gz, 0.45);
          else {
            for (let u of [-1, 1]) rock(gx + 0.08 * u, 0.12, -gz, 0.06, 0.16, 0.05, k % 2 ? groundCol : "#4fa83c", 0, 0, -u * 0.4);
            k % 3 === 0 && rock(gx, 0.26, -gz, 0.11, 0.1, 0.09, [cream, "#ff9b38", "#ff7093"][k % 3]);
          }
      }
      buildZoneLandmarks(w, random);
    });
  }
  const zoneBlockers = Array.from({ length: 13 }, () => []);
  let wheelM = mat(24.5, 0, -18, -0.45);
  function buildZoneLandmarks(w, random) {
    const z0 = zoneStart(w), z1 = zoneEnd(w), midZ = (z0 + z1) * 0.5, sides = [-1, 1], ocean = "#247ea7", moss = "#588349", sand = "#e9913e", purple = "#824eae";
    function at2(x, z, k, fn, y = 0, a = 0, r = 1.1) {
      place(x, z, k, fn, a, y), zoneBlockers[w].push([x, -z, r * k, y + 4.2 * k]);
    }
    function pillar(f, trim) {
      cyl(0, 2.3, 0, 0.48, 4.6, 0.84, f, 0, 0, 0, 9);
      for (let y of [0.24, 0.62, 4.22, 4.59]) cyl(0, y, 0, 0.66, 0.25, 1, trim);
    }
    function spire(f, roof) {
      cyl(0, 2.15, 0, 1.31, 4.3, 0.94, f, 0, 0, 0, 9);
      for (let y of [0.37, 3.9, 4.44]) cyl(0, y, 0, 1.46, 0.31, 1, roof);
      if (radial(6, () => {
        block(0, 2.57, 1.23, 0.4, 1.37, 0.17, w === 12 ? lava : ocean), block(0, 2.84, 1.328, 0.39, 0.08, 0.08, gold);
      }), w === 10)
        ball(0, 5.29, 0, 1.57, 1.54, 1.57, roof), spike(0, 6.1, 0, 0.97, 1.48, gold), ball(0, 7.6, 0, 0.37, 0.37, 0.37, white);
      else {
        if (spike(0, 4.45, 0, 1.66, 3.65, roof), ball(0, 8.08, 0, 0.237, 0.237, 0.237, gold), w === 6) for (let y = 0; y < 3; y++) ring(0, 5 + y, 0, 1.39 - 0.43 * y, 0.12, cream);
        if (w === 12) for (let j of sides) spike(j * 1.27, 4.12, 0, 0.36, 2.3, black, -j * 0.26);
      }
    }
    const side = w % 2 ? -1 : 1, lx = side * 24.5, lz = midZ + 2, rot = -side * 0.36;
    if (w === 0)
      wheelM = mat(lx, 0, -lz, rot), group(wheelM, () => {
        cyl(0, 2.99, 0, 2.123, 5.98, 0.64, "#fff4cd", 0, 0, 0, 16), cyl(0, 6.95, 0, 1.91, 2.32, 0.039, "#df4227", 0, 0, 0, 16);
        for (let h of [0.32, 3.65, 5.73]) cyl(0, h, 0, 2.21 - h * 0.128, 0.186, 1, "#bd6a33", 0, 0, 0, 16);
        soft(0, 1, 2.022, 1.21, 2.17, 0.33, "#663729"), block(0, 3.02, 1.761, 0.7, 0.82, 0.116, "#49829c");
      }), zoneBlockers[w].push([lx, -lz, 2.3, 7.6]);
    else if (w === 1)
      for (let j of sides) at2(j * 25, lz + (j < 0 ? -3 : 4), j < 0 ? 1.35 : 0.95, () => {
        for (let l = 0; l < 11; l++) {
          let bw = 11 - l;
          block(0, l * 0.55, 0, bw, 0.59, bw, l > 8 ? sunny : l % 2 ? sand : "#ffc462");
        }
        block(0, 1, 5.2, 1.9, 2.5, 1.1, cocoa), block(0, 2.3, 5.4, 2.8, 0.36, 0.6, gold);
      }, 0, -j * 0.3, 4);
    else if ([2, 6, 10, 12].includes(w)) {
      let [f, roof, trim] = { 2: [ice, "#4174d5", white], 6: ["#e99461", berry, "#fff9e8"], 10: ["#ffcfab", "#e966a8", aqua], 12: ["#423047", "#201831", lava] }[w];
      const cx = w === 12 ? 0 : lx, cz = w === 12 ? z1 + 12 : lz, crot = w === 12 ? 0 : rot;
      at2(cx, cz, w === 12 ? 1.25 : 0.85, () => {
        block(0, 1.81, 0, 12, 4.45, 3, f), block(0, 4, 0, 12.7, 0.4, 3.46, trim);
        for (let n = -5; n <= 5; n++)
          block(n, 4.47, 0, 0.62, 0.76, 3.15, f), w === 6 && ball(n, 3.84, 1.52, 0.64, 0.47 + 0.33 * cos(n * 2), 0.37, cream);
        block(0, 1.23, 1.59, 3.34, 2.5, 0.32, night), ball(0, 2.38, 1.6, 1.68, 1.56, 0.24, night);
        for (let j of sides) {
          block(j * 1.77, 1.23, 1.82, 0.25, 2.5, 0.24, trim);
          for (let n = 0; n < 4; n++) block(j * (2.5 + n * 0.84), 2.06, 1.58, 0.34, 1.73, 0.21, w === 12 ? lava : ocean);
        }
      }, 0, crot, 2);
      for (let n = -1; n <= 1; n++) {
        const sx0 = cx + Math.cos(crot) * n * 3.6, sz0 = cz - Math.sin(crot) * n * 3.6;
        at2(sx0, sz0, n ? 1 : 1.3, () => spire(f, roof), 0, crot, 1.3);
      }
      if (w === 12) for (let j of sides) at2(j * 5.5, z1 + 4, 1, () => {
        cyl(0, 3, 0, 0.091, 6, 1, gold), block(-0.7 * j, 4.7, 0, 1.31, 2.28, 0.13, scarlet), block(-0.7 * j, 4.69, 0.083, 0.62, 0.62, 0.083, gold, 0, 0, PI / 4);
      });
    } else if (w === 3)
      at2(lx, lz, 0.9, () => {
        for (let l = 0; l < 7; l++)
          block(0, l * 0.64, 0, 15 - l * 1.4, 0.73, 10 - l * 0.91, l % 2 ? moss : "#879453"), block(0, l * 0.64 + 0.28, 0, 15.22 - l * 1.4, 0.14, 10.36 - l * 0.91, lime);
        for (let l = 0; l < 15; l++) block(0, l * 0.28, 5 - l * 0.244, 3.3, 0.35, 1, "#c79d63");
        block(0, 5.83, 0, 5.86, 3.51, 4.22, "#52634f"), block(0, 7.7, 0, 7, 0.56, 5, moss);
        for (let j of sides)
          block(j * 1.36, 6.31, 2.13, 1.36, 0.47, 0.26, aqua, 0, 0, j * 0.22), block(j * 1.36, 6.83, 2.17, 1.88, 0.39, 0.29, gold, 0, 0, j * 0.22);
        block(0, 4.83, 2.12, 2.34, 1.64, 0.32, night), spike(0, 7.94, 0, 1.45, 2, gold);
      }, 0, rot, 4);
    else if (w === 4)
      at2(lx, lz, 1.15, () => {
        for (let n = 0; n < 6; n++) cyl(0, n * 1.04 + 0.52, 0, 1.74 - 0.119 * n, 1.04, 0.918, n % 2 ? scarlet : white);
        cyl(0, 6.33, 0, 1.64, 0.38, 1, night), cyl(0, 7.21, 0, 1, 1.43, 1, sunny), radial(8, () => block(0, 7.22, 1, 0.086, 1.47, 0.086, night)), spike(0, 7.94, 0, 1.5, 1.3, scarlet);
      }, -0.2, rot), at2(-lx, lz + 3, 1.25, () => {
        cyl(0, 0.56, 0, 1.86, 1.27, 1.55, bark, 0, 0, 0, 6), cyl(0, 3.68, 0, 0.097, 6.2, 1, cocoa);
        for (let n = 0; n < 14; n++) block(-0.061 * n, 6.1 - 0.27 * n, 0, 0.27 + n * 0.22, 0.29, 0.18, n % 4 === 1 ? peach : white);
        block(0, 6.5, 0, 1.33, 0.59, 0.14, scarlet);
      }, -0.3, -rot);
    else if (w === 5)
      at2(lx, lz, 0.95, () => {
        cyl(0, 3.8, 0, 7.8, 8, 0.28, "#402538", 0, 0, 0, 11), cyl(0, 7.5, 0, 2.7, 1, 0.79, lava), radial(9, (n) => {
          beam([0, 7.7, 2.2], [0, 3.8, 5.4], 0.23 + n % 3 * 0.11, lava), beam([0, 3.8, 5.4], [0.6, 0, 8.2], 0.24, sunny);
        });
        for (let n = 0; n < 9; n++) rock(sin(n * 7) * 1.5, 8.5 + 0.4 * n, cos(n * 4), 0.85 + n * 0.1, 1.2, 1.4, n < 4 ? "#f67539" : "#70445b");
      }, -0.2, rot, 5);
    else if (w === 7)
      for (let j of sides) at2(j * 22, lz + j * 2, 0.95, () => {
        arch(0, 0, 3.4, 4.2, purple, 0.09);
        for (let n = 0; n < 10; n++) {
          let a = n * PI / 9;
          crystal(4.6 * cos(a), 3.4 + 4.6 * sin(a), 0, 0.85, n % 2 ? ice : "#b579fa", a - PI / 2);
        }
      }, 0, -j * 0.4, 3);
    else if (w === 8)
      at2(lx, lz, 0.95, () => {
        cyl(0, 3.84, 0, 1.44, 6.5, 0.89, snow), spike(0, 7.04, 0, 1.35, 3.2, scarlet), cyl(0, 1.65, 0, 1.48, 0.77, 1, scarlet), ball(0, 5.4, 1.21, 0.66, 0.66, 0.25, night), ball(0, 5.4, 1.37, 0.49, 0.49, 0.21, aqua);
        for (let j of sides)
          cyl(j * 1.52, 1.81, 0, 0.61, 3.75, 0.81, ice), spike(j * 1.52, 3.63, 0, 0.51, 1.3, scarlet);
      }, 0, rot, 2), ball(lx - side * 4, 14, -(lz + 6), 4.2, 4.2, 4.2, "#f5ac71");
    else if (w === 9)
      for (let n = -1; n <= 1; n++) at2(lx + n * 2.8, lz + n * 1.5, 0.9, () => {
        group(mat(0, 0, 0, 0, 0, n * 0.14 - 0.065), () => {
          let y = n ? 4.7 : 7;
          block(0, y / 2, 0, 3.43, y, 3.6, "#493258"), spike(0, y - 0.1, 0, 3.31, 4, night, 0, 4), block(0, y - 0.16, 0, 4, 0.34, 4, berry);
          for (let k = 0; k < 2; k++) for (let j of sides) {
            let b = y - 1 - k * 2.34;
            block(j * 0.84, b, 1.83, 0.8, 1.38, 0.18, sunny), block(j * 0.84, b, 1.97, 0.09, 1.4, 0.11, cocoa);
          }
          n || block(0, 1, 1.89, 1.51, 2.28, 0.35, black);
        });
      }, 0, rot, 1.5);
    else w === 11 && at2(lx, lz, 0.85, () => {
      for (let n = 0; n < 5; n++) block(0, n * 0.23, 0, 15 - n * 0.5, 0.32, 8.5 - n * 0.5, cream);
      for (let n = -3; n <= 3; n++) for (let j of sides) group(mat(n * 2, 1, j * 2.5, 0, 0, 0, 1.15), () => pillar(white, gold));
      block(0, 6.6, 0, 14, 0.55, 7.5, cream);
      for (let n = 0; n < 8; n++) block(0, 7 + n * 0.3, 0, 14.5 - n * 1.6, 0.34, 7.6, n === 0 ? gold : snow);
      ball(0, 8, 3.8, 0.9, 0.9, 0.2, gold);
    }, 0, rot, 3.5);
    for (let j of sides)
      for (let n = 0; n < 6; n++) {
        let z = z0 + 2.5 + n * (ZONE_LEN - 5) / 5 + (j > 0 ? 0.8 : 0), x = j * (18.5 + random() * 5.5), k = 0.85 + random() * 0.55;
        w === 0 ? at2(x, z, k, () => {
          cyl(0, 1, 0, 0.28, 2, 0.66, bark, 0, 0, 0, 7), rock(0, 2.45, 0, 1.7, 1.5, 1.65, "#3d9854", 0.2, 0.3, 0.15), rock(0, 3.6, 0, 1.2, 0.9, 1.2, "#6aba4b");
        }, 0, random() * TAU, 0.9) : w === 1 ? at2(x, z, k, n % 2 ? () => {
          pillar(sand, teal), spike(0, 4.67, 0, 0.8, 1.24, gold);
        } : cactus) : w === 2 ? at2(x, z, k, n % 3 ? pine : () => crystal(0, 0, 0, 1.4, ice, 0.2 * j)) : w === 3 || w === 4 ? at2(x, z, k, w === 3 && n % 3 === 1 ? () => mushroom(scarlet) : palm, 0, j) : w === 5 || w === 12 ? at2(x, z, k, () => {
          pillar(night, lava), rock(0, 5.19, 0, 0.63, 0.98, 0.63, lava), spike(0, 5, 0, 0.53, 1.75, gold);
        }) : w === 6 ? at2(x, z, k, () => {
          let f = [peach, purple, "#38dacf"][n % 3];
          cyl(0, 1.46, 0, 0.13, 3, 1, white), ball(0, 3.02, 0, 1.07, 1.07, 0.29, f), arch(0, 0, 3.02, 0.72, cream, 0.13), arch(0, 0, 3.02, 0.33, cream, 0.24);
        }) : w === 7 ? at2(x, z, k, () => {
          for (let l = -1; l <= 1; l++) crystal(l * 0.42, 0, 0, l === 0 ? 2.3 : 1.48, l ? "#8387ff" : aqua, -0.44 * l);
        }) : w === 8 ? at2(x, z, k, () => {
          cyl(0, 0.6, 0, 1.2, 0.4, 1, "#6b7eb2", 0, 0, 0, 6), crystal(0, 0.8, 0, 1.2, aqua);
        }) : w === 9 ? at2(x, z, k, () => {
          group(mat(0, 0, 0, 0, 0, 0.21 * j), () => {
            soft(0, 0.98, 0, 1.32, 2, 0.54, "#96829e"), block(0, 1, 0.31, 0.14, 1.07, 0.06, night), block(0, 1.21, 0.31, 0.69, 0.12, 0.07, night);
          }), pumpkin(0.57, 0, 0.62, 1.2);
        }) : w === 10 ? at2(x, z, k, () => {
          coral(n % 2 ? peach : berry), rock(0.31, 0.24, 0, 0.77, 0.38, 0.62, purple), ball(-0.56, 0.52, 0.24, 0.37, 0.37, 0.37, cream);
        }) : w === 11 && at2(x, z, k, () => pillar(cream, gold));
      }
  }
  const guardMeshes = new Array(13), guardScale = (w) => 1.24 + w * 0.035;
  function bakeWeapon(w) {
    const steel = "#d8e4f0", darkSteel = "#3c4658";
    return batch(() => {
      if (w === 0) {
        cyl(0, 0.5, 0, 0.06, 1.9, 1, bark), block(0, 1.42, 0.01, 0.88, 0.13, 0.12, gold);
        for (let j = -1; j <= 1; j++)
          cyl(j * 0.34, 1.76, 0.01, 0.052, 0.62, 0.85, steel), spike(j * 0.34, 2.05, 0.01, 0.078, 0.32, gold);
      } else if (w === 1) {
        cyl(0, 0.55, 0, 0.062, 2, 1, "#7d4324"), block(0, 1.52, 0.06, 0.13, 0.95, 0.32, gold);
        for (let j = 0; j < 5; j++) block(0, 1.38 + j * 0.16, 0.28 + sin(j * 0.55) * 0.3, 0.09, 0.26, 0.38, gold, 0.35 * j);
        spike(0, 2.05, 0, 0.14, 0.48, gold), ball(0, 1.54, 0.12, 0.18, 0.18, 0.14, scarlet);
      } else if (w === 2) {
        cyl(0, 0.5, 0, 0.07, 1.8, 1, "#4d6b8a"), cyl(0, 1.55, 0, 0.44, 0.85, 1.22, "#75bfff", 0, 0, 0, 8), ball(0, 2, 0, 0.46, 0.24, 0.46, snow);
        for (let k = 0; k < 6; k++) {
          let a = k * TAU / 6;
          spike(cos(a) * 0.42, 1.55, sin(a) * 0.42, 0.12, 0.45, ice, PI / 2);
        }
      } else if (w === 3) {
        cyl(0, 0.55, 0, 0.06, 2.05, 1, cocoa), cyl(0, 1.42, 0, 0.16, 0.18, 1.1, gold), block(0, 1.75, 0, 0.56, 0.62, 0.11, "#2ae07a"), spike(0, 2.05, 0, 0.18, 0.62, aqua);
        for (let j of [-1, 1]) spike(j * 0.25, 1.62, 0, 0.095, 0.38, gold, -j * 0.65);
      } else if (w === 4) {
        cyl(0, 0.52, 0, 0.072, 1.9, 1, darkSteel), ring(0, 1.52, 0, 0.2, 0.06, gold), block(0, 1.28, 0, 1.08, 0.18, 0.16, darkSteel);
        for (let j of [-1, 1])
          block(j * 0.42, 0.92, 0, 0.23, 0.74, 0.16, steel, 0, 0, -j * 0.42), spike(j * 0.65, 1.15, 0, 0.18, 0.44, scarlet, -j * 0.45);
      } else if (w === 5)
        cyl(0, 0.15, 0, 0.072, 0.8, 1, night), block(0, 0.58, 0, 0.95, 0.2, 0.26, gold), block(0, 1.45, 0, 0.45, 1.65, 0.15, night), block(0, 1.5, 0, 0.31, 1.48, 0.19, lava), spike(0, 2.25, 0, 0.24, 0.55, sunny);
      else if (w === 6) {
        cyl(0, 0.52, 0, 0.068, 1.85, 1, white), cyl(0, 1.62, 0, 0.46, 1.12, 1, peach, 0, 0, PI / 2, 12);
        for (let j of [-1, 1]) cyl(j * 0.55, 1.62, 0, 0.49, 0.16, 1, gold, 0, 0, PI / 2, 12);
        ring(0, 1.62, 0, 0.48, 0.09, cream);
      } else if (w === 7)
        cyl(0, 0.62, 0, 0.062, 2.15, 1, night), group(mat(0, 1.65, 0, 0, 0, -0.28), () => {
          block(0.46, 0, 0, 0.98, 0.2, 0.1, "#875eff"), block(0.95, -0.19, 0, 0.66, 0.18, 0.09, aqua, 0, 0, -0.55), spike(1.3, -0.38, 0, 0.13, 0.46, ice, PI - 0.45);
        });
      else if (w === 8)
        cyl(0, 0.52, 0, 0.068, 1.9, 1, "#475b88"), ring(0, 1.38, 0, 0.24, 0.065, aqua), block(0, 1.86, 0, 0.38, 1.08, 0.12, aqua), block(0, 1.9, 0, 0.16, 0.92, 0.16, scarlet), spike(0, 2.38, 0, 0.16, 0.44, white);
      else if (w === 9)
        cyl(0, 0.62, 0, 0.062, 2.15, 1, "#3a2442"), block(0.42, 1.68, 0, 0.94, 0.2, 0.1, "#b78eff", 0, 0, -0.22), spike(0.95, 1.5, 0, 0.16, 0.54, cream, PI - 0.4), ball(0.88, 1.18, 0, 0.16, 0.2, 0.16, "#ff8c19");
      else if (w === 10) {
        cyl(0, 0.52, 0, 0.064, 1.9, 1, gold), block(0, 1.46, 0, 0.92, 0.16, 0.15, gold);
        for (let j = -1; j <= 1; j++)
          cyl(j * 0.38, 1.82, 0, 0.066, 0.74, 0.85, aqua), spike(j * 0.38, 2.18, 0, 0.11, j === 0 ? 0.56 : 0.4, gold);
      } else if (w === 11) {
        cyl(0, 0.12, 0, 0.075, 0.9, 1, gold), cyl(0, 0.64, 0, 0.32, 0.44, 0.22, white), spike(0, 0.88, 0, 0.29, 1.72, gold);
        for (let k = 0; k < 4; k++) ring(0, 0.95 + k * 0.32, 0, 0.26 - k * 0.05, 0.045, aqua);
      } else {
        cyl(0, 0.62, 0, 0.078, 2.1, 1, night), block(0, 1.58, 0, 1.35, 0.86, 0.16, night);
        for (let j of [-1, 1])
          block(j * 0.62, 1.58, 0, 0.3, 1, 0.19, lava, 0, 0, j * 0.18), spike(j * 0.74, 2.06, 0, 0.16, 0.38, gold, -j * 0.4);
        spike(0, 1.98, 0, 0.19, 0.56, gold);
      }
    });
  }
  function ensureGuardMesh(w) {
    if (guardMeshes[w]) return guardMeshes[w];
    if (w === 0)
      return guardMeshes[0] = { body: dogBody, limbs: [paw, paw], weapon: bakeWeapon(0), y: 0.43, x: 0.36, wing: !1 }, guardMeshes[0];
    const sides = [-1, 1], f = ["", gold, snow, "#60d254", scarlet, "#56465d", cream, "#6553ae", "#d3edff", snow, "#ff89c7", white, "#c93538"][w], eyes = (x, y, z, r = 0.125) => {
      for (let j of sides)
        ball(x * j, y, z, r, r * 1.3, r * 0.76, black), ball(x * j - 0.025, y + 0.045, z + r * 0.65, r * 0.35, r * 0.35, r * 0.29, white);
    }, crown = (y) => {
      cyl(0, y, 0, 0.39, 0.26, 1.23, gold), radial(6, () => spike(0, y + 0.1, 0.4, 0.126, 0.32, gold)), ball(0, y, 0.45, 0.105, 0.106, 0.088, berry);
    }, body = batch(() => {
      if (w === 1 || w === 4) {
        ball(0, 0.69, 0, 0.88, 0.57, 0.73, f), ball(0, 0.56, 0.31, 0.68, 0.34, 0.5, cream);
        for (let j of sides) {
          for (let n = -1; n <= 1; n++) {
            let p = [j * 1.03, 0.53, n * 0.48];
            beam([0, 0.49, 0], p, 0.123, f), beam(p, [j * 1.28, 0.06, n * 0.64], 0.099, f);
          }
          ball(j * 0.34, 1.24, 0.37, 0.225, 0.26, 0.22, white);
        }
        if (eyes(0.34, 1.29, 0.557), w === 1) {
          for (let n = 0; n < 8; n++) rock(0, 0.76 + n * 0.246, -0.48 - 0.85 * sin(n * 0.47), 0.27, 0.28, 0.28, n % 2 ? gold : "#cb6324");
          rock(0, 2.39, 0.18, 0.28, 0.32, 0.42, berry);
        }
      } else if (w === 2 || w === 5) {
        for (let j of sides)
          soft(j * 0.39, 0.42, 0, 0.64, 0.86, 0.74, f), soft(j * 0.39, 0.22, 0.16, 0.76, 0.43, 0.93, w === 2 ? ice : night);
        if (soft(0, 1.23, 0, 1.71, 1.49, 1.15, f), soft(0, 2.13, 0, 1.44, 1.11, 1.07, f), soft(0, 2.11, 0.5, 1.22, 0.62, 0.22, w === 2 ? "#69acd4" : night), w === 2) {
          eyes(0.267, 2.21, 0.619);
          for (let j of sides)
            spike(j * 0.69, 2.4, 0, 0.204, 0.67, ice, -j * 0.51), spike(j * 0.21, 1.83, 0.673, 0.086, 0.23, white);
        } else {
          for (let j of sides)
            block(j * 0.27, 2.2, 0.621, 0.37, 0.134, 0.085, sunny, 0, 0, j * 0.25), crystal(j * 0.74, 1.83, 0, 0.45, lava, -0.4 * j);
          rock(0, 1.28, 0.59, 0.45, 0.49, 0.17, lava), rock(0, 1.28, 0.71, 0.23, 0.26, 0.13, gold);
        }
      } else if (w === 3) {
        ball(0, 0.73, 0, 0.82, 0.78, 0.69, f), ball(0, 0.77, 0.33, 0.66, 0.66, 0.47, cream), ball(0, 1.46, 0, 1.04, 0.65, 0.79, f);
        for (let j of sides)
          ball(j * 0.53, 1.94, 0.18, 0.38, 0.38, 0.38, f), ball(j * 0.53, 1.99, 0.36, 0.308, 0.308, 0.308, white), ball(j * 0.74, 0.35, 0, 0.49, 0.37, 0.59, f);
        eyes(0.53, 2, 0.603, 0.178), soft(0, 1.37, 0.78, 1.02, 0.086, 0.06, green), crown(2.19);
      } else if (w === 6) {
        ball(0, 0.81, 0, 0.64, 0.77, 0.57, f), ball(0, 1.74, 0, 0.83, 0.77, 0.7, f);
        for (let j of sides)
          ball(j * 0.393, 2.75, 0, 0.275, 0.827, 0.237, f, 0, 0, -j * 0.22), ball(j * 0.393, 2.76, 0.117, 0.17, 0.67, 0.146, peach, 0, 0, -j * 0.22), ball(j * 0.33, 0.244, 0.18, 0.345, 0.22, 0.436, peach);
        eyes(0.291, 1.8, 0.643), ball(0, 1.6, 0.692, 0.14, 0.098, 0.091, berry), ring(0, 1.14, 0, 0.54, 0.19, berry);
      } else if (w === 7 || w === 9 || w === 10) {
        if (w === 7) {
          ball(0, 0.86, 0, 0.78, 0.79, 0.59, f);
          for (let j of sides)
            spike(j * 0.52, 1.25, 0, 0.33, 0.73, night, -j * 0.28), spike(j * 0.17, 0.47, 0.589, 0.072, 0.22, white, PI);
          eyes(0.26, 0.96, 0.544), rock(0, 0.31, 0.42, 0.24, 0.25, 0.15, aqua);
        }
        w === 9 && (ball(0, 0.99, 0, 0.82, 0.94, 0.72, snow), radial(8, () => ball(0, 0.38, 0.52, 0.31, 0.364, 0.32, snow)), eyes(0.27, 1.11, 0.667), ball(0, 0.77, 0.703, 0.11, 0.16, 0.08, night), pumpkin(0, 1.77, 0, 0.93)), w === 10 && (ball(0, 1.34, 0, 1.17, 0.91, 1.12, f), ring(0, 1.14, 0, 1.11, 0.134, cream), eyes(0.32, 1.54, 1.041), crown(2.23), radial(9, (n) => {
          let a = [0, 1, 0.72], b = [0, 0.47, 0.88];
          beam(a, b, 0.086, peach), beam(b, [0.22, 0.05 + sin(n) * 0.192, 0.84], 0.069, cream);
        }));
      } else if (w === 8) {
        soft(0, 1.33, 0, 1.93, 1.64, 1.42, f), soft(0, 1.47, 0.69, 1.56, 0.88, 0.27, night);
        for (let j of sides)
          soft(j * 0.33, 1.46, 0.839, 0.19, 0.47, 0.08, aqua), ball(j * 0.96, 1.41, 0, 0.19, 0.49, 0.46, scarlet);
        cyl(0, 2.35, 0, 0.044, 0.56, 1, night), ball(0, 2.66, 0, 0.19, 0.19, 0.19, gold), ring(0, 0.37, 0, 0.59, 0.17, aqua), cyl(0, 0.24, 0, 0.28, 0.47, 1.48, teal);
      } else {
        const dragon = w === 12;
        ball(0, 1.02, -0.12, 0.688, 0.756, 1.04, f), ball(0, 1.32, 0.35, 0.58, 0.89, 0.58, f);
        for (let j of sides) for (let z of [-0.58, 0.51])
          cyl(0.38 * j, 0.49, z, 0.19, 0.91, 1.26, f), soft(0.38 * j, 0.146, z + 0.084, 0.43, 0.29, 0.59, dragon ? night : gold);
        ball(0, 2, 0.61, 0.77, 0.73, 0.72, f), ball(0, 1.79, 1.14, 0.632, 0.426, 0.621, dragon ? "#ff7853" : "#ffd4bd");
        for (let j of sides)
          spike(j * 0.48, 2.41, 0.34, 0.221, 0.84, dragon ? gold : cream, -j * 0.33), ball(j * 0.23, 1.96, 1.66, 0.089, 0.068, 0.082, cocoa), dragon && (spike(j * 0.397, 1.41, 1.491, 0.094, 0.34, white, PI), rock(j * 0.33, 2.37, 1.14, 0.33, 0.115, 0.15, berry, 0, 0, j * 0.33));
        eyes(0.367, 2.18, 1.191, 0.141);
        for (let n = 0; n < 7; n++) {
          let z = -0.88 - 0.256 * n;
          rock(0.116 * n, 0.99 + 0.174 * sin(n), z, 0.38 - 0.036 * n, 0.33 - 0.03 * n, 0.39, dragon ? f : "#ffa9a5"), dragon && spike(0.116 * n, 1.19 + 0.174 * sin(n), z, 0.157, 0.35, gold);
        }
        if (!dragon) {
          for (let n = 0; n < 5; n++) ball(0, 2.49 - 0.15 * n, 0.56 - 0.26 * n, 0.286, 0.38, 0.33, "#ffa7a6");
          spike(0, 2.53, 0.97, 0.149, 0.78, gold);
        }
      }
    }), limbs = sides.map((j) => batch(() => {
      if ([7, 11, 12].includes(w))
        group(mat(0, 0, 0, 0, 0, 0, w === 7 ? 0.72 : w === 11 ? 0.9 : 1.22), () => {
          if (w === 11)
            for (let n = 0; n < 6; n++) ball(j * (0.69 + 0.127 * n), 0.22 + 0.08 * n, 0.44 - 0.173 * n, 1.02, 0.22, 0.205, n % 2 ? ice : white, 0, 0, j * (0.62 - 0.071 * n));
          else {
            let mid = [1.11 * j, 1.04, 0];
            beam([0, 0, 0], mid, 0.133, f), beam(mid, [2.13 * j, 0.64, 0], 0.1, f);
            for (let n = 0; n < 10; n++) {
              let x = 0.1 + 0.196 * n, t = x <= 1.11 ? x * 0.91 : 1.04 - (x - 1.11) * 0.41, len = 0.68 + 0.69 * sin(x * 1.43) + 0.149 * cos(n * 2.1);
              block(j * x, t - len * 0.5, 0, 0.23, len, 0.087, w === 7 ? "#ae76ff" : "#ff8539"), n % 3 === 1 && beam(mid, [j * x, t - len, 0], 0.043, f);
            }
          }
        });
      else if (w === 1 || w === 4) {
        beam([0, 0, 0], [j * 0.63, 0.22, 0.34], 0.139, f), ball(j * 0.751, 0.31, 0.48, 0.425, 0.442, 0.343, f);
        for (let n of sides) rock(j * 0.789 + n * 0.205, 0.71, 0.49, 0.219, 0.359, 0.236, f, 0, 0, -n * 0.33);
      } else w === 2 || w === 5 ? (soft(j * 0.22, -0.271, 0, 0.69, 1.03, 0.87, f), soft(j * 0.26, -0.84, 0.166, 0.719, 0.62, 0.87, w === 2 ? ice : night), w === 5 && block(j * 0.26, -0.72, 0.611, 0.62, 0.11, 0.069, lava)) : ball(0.26 * j, -0.31, 0.13, 0.224, 0.488, 0.245, f, 0, 0, j * 0.48);
    })), ys = [0.43, 0.63, 1.68, 1, 0.68, 1.7, 1, 0.97, 1.2, 1, 1.12, 1.39, 1.42], xs = [0.36, 0.66, 0.89, 0.63, 0.69, 0.9, 0.5, 0.48, 0.86, 0.63, 0.86, 0.45, 0.46];
    return guardMeshes[w] = { body, limbs, weapon: bakeWeapon(w), y: ys[w], x: xs[w], wing: [7, 11, 12].includes(w) }, guardMeshes[w];
  }
  function drawGuard(g) {
    const w = g.w, gm = ensureGuardMesh(w), chasing = g.state === "chase", alerted = g.state === "alert", active2 = chasing || alerted, fly = [7, 8, 9, 10].includes(w), wing = gm.wing, cycle = clock * (chasing ? 13 + chaseDanger * 4 : 3.2 + w * 0.05), bob = fly ? 0.46 + 0.16 * sin(cycle) : 0.04 + Math.abs(sin(cycle)) * (chasing ? 0.22 : 0.055), aim = chasing || alerted ? Math.atan2(P.x - g.x, g.z - P.z) : Math.atan2(P.x - g.x, g.z - P.z) * 0.35, lean = chasing ? 0.24 : alerted ? -0.18 : 0.05 * sin(cycle), sc = guardScale(w), m = mat(g.x, bob, -g.z, aim, lean, chasing ? sin(cycle) * 0.07 : 0, sc);
    submit(gm.body, m);
    for (let n = 0; n < 2; n++) {
      let j = n * 2 - 1;
      submit(gm.limbs[n], child(m, j * gm.x, gm.y, wing ? -0.21 : 0.16, 0, wing ? 0 : j * sin(cycle) * 0.55, j * (wing ? 0.47 * sin(cycle) - 0.06 : 0.18 * sin(cycle))));
    }
    const wx2 = gm.x + 0.16, wy = gm.y + 0.06, wz = 0.26, wRx = alerted ? -0.72 : chasing ? -0.25 + sin(cycle) * 0.78 : 0.12 + sin(clock * 2.2 + w) * 0.1, wRz = chasing ? -0.18 + cos(cycle) * 0.28 : -0.16;
    submit(gm.weapon, child(m, wx2, wy, wz, 0, wRx, wRz)), active2 && submit(halo, mat(g.x, 0.07, -g.z, 0, 0, 0, sc * (1.65 + 0.28 * sin(clock * 12))), [1, 0.18, 0.12], !1);
  }
  const cocoa = "#54352f", black = "#282435", cream = "#fff2cf", fur = "#bd7950", scarlet = "#f04a36", teal = "#157e93", lime = "#9adc35", bark = "#945236";
  function bud(x, y, z, size = 1) {
    group(mat(x, y, z, 0, 0, 0, size), () => {
      cyl(0, 0.12, 0, 0.026, 0.24, 0.8, "#519139"), ball(-0.09, 0.21, 0, 0.145, 0.062, 0.075, "#68be28", 0, 0.3, -0.62), ball(0.081, 0.25, 0, 0.14, 0.06, 0.082, "#a4e437", 0, -0.2, 0.75);
    });
  }
  const hero = batch(() => {
    ball(0, 0.66, 0, 0.347, 0.375, 0.292, "#ffbb24"), soft(0, 0.52, 0, 0.65, 0.4, 0.55, teal);
    for (let j of [-1, 1])
      soft(j * 0.18, 0.72, 0, 0.106, 0.46, 0.56, teal, 0, 0, -j * 0.07), ball(j * 0.18, 0.736, 0.277, 0.046, 0.048, 0.028, gold);
    soft(0, 0.63, -0.287, 0.442, 0.394, 0.18, "#693928"), soft(0, 0.66, -0.34, 0.409, 0.317, 0.167, "#b86931"), soft(0, 0.744, -0.407, 0.425, 0.141, 0.08, "#ec9c43"), soft(0, 0.67, -0.45, 0.09, 0.12, 0.036, gold), ball(0, 0.905, 0, 0.407, 0.132, 0.325, "#c02d29"), ball(0, 0.957, 0, 0.429, 0.117, 0.34, scarlet), soft(0.36, 0.86, -0.26, 0.18, 0.35, 0.083, scarlet, -0.31, -0.2, 0.72), soft(0.46, 0.905, -0.24, 0.15, 0.325, 0.073, "#fa6839", -0.39, -0.3, 0.94);
  }), head = batch(() => {
    ball(0, 0.05, 0, 0.546, 0.445, 0.466, fur);
    for (let j of [-1, 1])
      ball(j * 0.385, 0.33, 0, 0.186, 0.202, 0.131, cocoa, 0, 0, -j * 0.41), ball(j * 0.396, 0.343, 0.078, 0.121, 0.134, 0.07, "#f6ae83"), ball(j * 0.422, -0.09, 0.098, 0.148, 0.123, 0.205, cream, 0, 0, j * 0.18), ball(j * 0.211, -0.08, 0.244, 0.303, 0.19, 0.214, cream, 0, 0, j * 0.12), ball(j * 0.215, 0.046, 0.353, 0.238, 0.148, 0.113, "#463238", 0, j * 0.38, -j * 0.24), ball(j * 0.189, 0.058, 0.446, 0.065, 0.09, 0.039, black), ball(j * 0.177, 0.097, 0.484, 0.024, 0.027, 0.011, white), ball(j * 0.342, -0.061, 0.399, 0.066, 0.028, 0.022, "#ff9480", 0, j * 0.58);
    ball(0, -0.067, 0.425, 0.157, 0.121, 0.1, cream), ball(0, -0.028, 0.52, 0.082, 0.054, 0.045, black), ball(-0.019, -0.013, 0.561, 0.021, 0.01, 6e-3, white), ball(0, -0.144, 0.497, 0.048, 0.022, 0.017, cocoa), group(mat(-0.025, 0.354, -0.047, 0.08, -0.085, 0.055), () => {
      lathe([[0, -0.05], [0.61, -0.05], [0.674, -0.02], [0.696, 0.016], [0.684, 0.045], [0.58, 0.067], [0.448, 0.076], [0.441, 0.19], [0.394, 0.28], [0.305, 0.32], [0, 0.333]], "#ffc039"), cyl(0, 0.13, 0, 0.465, 0.104, 0.982, scarlet, 0, 0, 0, 30), ring(0, 0.01, 0, 0.687, 0.023, "#ffe586"), ring(0, 0.058, 0, 0.61, 0.014, "#e89e2f"), bud(0.07, 0.3, 0, 0.96);
    });
  }), tail = batch(() => {
    for (let i = 0; i < 6; i++) {
      let r = [0.11, 0.143, 0.16, 0.17, 0.157, 0.123][i];
      ball(0.048 * i, i * i * 0.014, -i * 0.112, r, r, r, i === 5 ? cream : i % 2 ? "#c68d5e" : "#4d3436");
    }
  }), arm = batch(() => {
    ball(0, -0.075, 0, 0.131, 0.15, 0.142, "#ffb325"), ball(0, -0.225, 0, 0.102, 0.155, 0.11, fur), ball(0, -0.319, 0.022, 0.116, 0.123, 0.12, cocoa);
  }), foot = batch(() => {
    soft(0, -0.083, 0, 0.223, 0.256, 0.226, teal), soft(0, -0.223, 0.038, 0.238, 0.19, 0.317, cocoa), soft(0, -0.304, 0.042, 0.245, 0.046, 0.32, "#3c3034");
  }), treadmill = mat(treadmillPos.x, 0, -treadmillPos.z, -0.35, 0, 0, 0.85), treadmillSlat = batch(() => block(0, 0, 0, 1.4, 0.021, 0.034, "#73989c")), treadmillLed = batch(() => block(0, 0, 0, 0.091, 0.186, 0.028, white)), bagMesh = batch(() => {
    lathe([[0, 0.025], [0.32, 0.025], [0.457, 0.106], [0.526, 0.33], [0.481, 0.597], [0.29, 0.88], [0.209, 0.963], [0.31, 1.119], [0.337, 1.218], [0.183, 1.185], [0, 1.146]], white), ring(0, 0.949, 0, 0.222, 0.22, "#e8e8e8"), ring(0, 1.014, 0, 0.237, 0.12, white);
    for (let i = 0; i < 2; i++) group(mat(0, 0, 0, i * PI), () => {
      ball(0, 0.49, 0.483, 0.249, 0.25, 0.047, white), bud(0, 0.367, 0.543, 0.88);
      for (let j of [-1, 1]) ball(j * 0.24, 1.15, 0, 0.09, 0.123, 0.139, white, 0, 0, -j * 0.33);
    });
  }), dogBody = batch(() => {
    soft(0, 0.85, 0, 1.12, 1.19, 0.91, "#bb6835"), ball(0, 0.81, 0.344, 0.399, 0.479, 0.181, "#ffdaa0");
    for (let j of [-1, 1])
      ball(j * 0.571, 0.845, 0.054, 0.189, 0.373, 0.22, "#c07538", 0, 0, j * 0.14), ball(j * 0.62, 0.612, 0.168, 0.179, 0.155, 0.217, "#76432b");
    cyl(0, 1.247, 0, 0.653, 0.177, 1, "#e6352b"), ball(0, 1.158, 0.641, 0.153, 0.17, 0.045, "#ffce35"), soft(0, 1.824, 0.04, 1.47, 1.138, 1.136, "#d6853f");
    for (let j of [-1, 1])
      ball(j * 0.733, 2.022, 0.017, 0.246, 0.438, 0.299, "#6e3b2c", 0, 0, j * 0.4), ball(j * 0.316, 1.856, 0.6, 0.137, 0.16, 0.069, cream), ball(j * 0.282, 1.843, 0.658, 0.075, 0.101, 0.036, black), soft(j * 0.292, 2.047, 0.64, 0.426, 0.109, 0.112, cocoa, 0, 0, j * 0.32), ball(j * 0.205, 1.572, 0.563, 0.323, 0.213, 0.185, cream);
    ball(0, 1.706, 0.727, 0.208, 0.128, 0.113, black), cyl(0, 2.401, 0.034, 0.564, 0.217, 0.84, "#346274"), ball(0, 2.336, 0.451, 0.616, 0.058, 0.331, "#234554"), ball(0, 2.46, 0.548, 0.11, 0.102, 0.045, gold);
  }), paw = batch(() => {
    soft(0, -0.145, 0, 0.37, 0.396, 0.35, "#8c492d"), soft(0, -0.305, 0.062, 0.421, 0.224, 0.502, "#694132");
  }), dotMesh = batch(() => rock(0, 0, 0, 0.065, 0.085, 0.065, white)), halo = batch(() => {
    ring(0, 0, 0, 1, 0.044, white), ring(0, 5e-3, 0, 0.904, 0.018, white);
  }), millWheel = batch(() => {
    for (let i = 0; i < 4; i++) group(mat(0, 0, 0, 0, 0, i * PI / 2), () => {
      block(0, 1.68, 0, 0.124, 3.42, 0.144, "#884a2e"), block(0.295, 2.14, 0, 0.524, 2.37, 0.07, "#fff1c5");
      for (let j = 0; j < 6; j++) block(0.27, 1.03 + j * 0.446, 0.044, 0.555, 0.043, 0.05, "#d29451");
    });
    cyl(0, 0, 0.05, 0.352, 0.42, 1, "#c13d25", PI / 2), ball(0, 0, 0.27, 0.192, 0.18, 0.092, gold);
  }), stalk = batch(() => {
    cyl(0, 0.385, 0, 0.042, 0.77, 0.82, "#397e3e");
    for (let j of [-1, 1]) ball(0.198 * j, 0.34, 0.02, 0.273, 0.084, 0.124, j > 0 ? lime : "#58b834", 0, 0, 0.54 * j);
  }), bloom = batch(() => {
    ball(0, 0, 0, 0.33, 0.339, 0.312, white), bud(0, 0.27, 0, 0.98);
  }), petal = batch(() => {
    for (let i = 0; i < 9; i++) rock(0.313 * cos(i * TAU / 9), 0.313 * sin(i * TAU / 9), 0, 0.15, 0.154, 0.105, "#ffb723");
  }), zoneMeshes = new Array(13);
  let homeKey = "", homeMesh = null, farMesh = null, homeBlockers = [], blockers = [];
  function makeHome() {
    homeKey = String(S.land), homeMesh && (gl.deleteBuffer(homeMesh.b), meshes.delete(homeMesh)), homeBlockers = [];
    let seed = 777;
    const random = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
    function tree(x, z, k) {
      homeBlockers.push([x, z, 0.96 * k, 3.95 * k]), group(mat(x, 0, z, random() * TAU, 0, 0, k), () => {
        cyl(0, 1, 0, 0.286, 2, 0.66, bark, 0, 0, 0, 7), rock(0, 2.462, 0, 1.734, 1.526, 1.65, "#3d9854", 0.22, 0.31, 0.15);
        for (let j = 0; j < 4; j++) {
          let a = j * PI / 2;
          rock(0.743 * cos(a), 2.93 + random() * 0.33, 0.743 * sin(a), 1.047, 1.028, 1.071, j % 2 ? "#b2e667" : "#6aba4b", 0.4, a, 0.2);
        }
        rock(0, 3.77, 0, 1.22, 0.934, 1.22, "#b2e667", 0.3, 0.1, 0.2);
        for (let j = 0; j < 6; j++) {
          let a = j * TAU / 6;
          rock(1.536 * cos(a), 2.53 + random() * 0.55, 1.536 * sin(a), 0.162, 0.182, 0.162, j % 3 ? "#ff5431" : "#ffbd28");
        }
      });
    }
    function cottage(x, z, k, rot) {
      homeBlockers.push([x, z, 3.33 * k, 5 * k]), group(mat(x, 0, z, rot, 0, 0, k), () => {
        block(0, 1.43, 0, 5.6, 2.86, 4.22, "#fce2a1"), block(0, 0.28, 0, 5.82, 0.56, 4.38, "#b9784b");
        for (let j of [-1, 1]) {
          block(j * 1.44, 3.65, 0, 3.725, 0.237, 5.16, "#d94b31", 0, 0, -j * 0.57), block(j * 1.44, 3.65, 2.6, 3.77, 0.246, 0.104, cream, 0, 0, -j * 0.57);
          for (let i = 0; i < 4; i++) block(j * (0.415 + i * 0.8), 4.4 - i * 0.509, 0, 0.13, 0.126, 5.12, "#ee6740");
          block(j * 1.72, 1.72, 2.14, 1.124, 1.124, 0.16, "#734435"), block(j * 1.72, 1.73, 2.235, 0.915, 0.9, 0.06, "#66bfd3"), block(j * 1.72, 1.083, 2.297, 1.39, 0.221, 0.48, bark), block(j * 2.77, 1.5, 2.15, 0.21, 3, 0.209, bark);
        }
        for (let i = 0; i < 13; i++) block(0, 2.8 + i * 0.151, 0, Math.max(0.2, 5.6 - i * 0.439), 0.16, 4.17, "#f4bc67");
        block(0, 1.16, 2.19, 1.462, 2.32, 0.18, "#704334"), block(0, 1.1, 2.3, 1.227, 2.19, 0.094, "#398c86"), ball(0.37, 1.04, 2.4, 0.08, 0.08, 0.08, gold), block(1.722, 4.101, -1.16, 0.734, 1.97, 0.712, bark), block(1.722, 5.06, -1.16, 0.91, 0.22, 0.91, cream);
      });
    }
    function signStand(x, z, ry, trimCol) {
      group(mat(x, 0, -z, ry), () => {
        for (let j of [-1, 1])
          block(j * 1.05, 1.2, 0, 0.22, 2.4, 0.22, "#7a4626"), block(j * 1.05, 2.46, 0, 0.3, 0.14, 0.3, trimCol);
        soft(0, 1.78, 0, 2.75, 1.58, 0.22, "#6b3e1f"), block(0, 1.78, 0, 2.48, 1.32, 0.25, "#f7dfad"), block(0, 2.62, 0, 2.92, 0.18, 0.32, trimCol);
      });
    }
    homeMesh = batch(() => {
      block(0, -0.12, 5, 32.8, 0.24, 18, "#8ed35b");
      for (let z = -13; z < 4; z += 2) block(0, 2e-3, -z, 32.76, 5e-3, 1.02, "#88cb56");
      block(0, 8e-3, 4, 7.2, 0.018, 16, "#ffe09c"), block(-6.5, 6e-3, -0.4, 13.5, 0.016, 6.8, "#ffe09c"), block(5.5, 6e-3, -0.5, 10.5, 0.016, 5.2, "#ffe09c");
      for (let j of [-1, 1]) block(j * 16.45, -0.55, 5, 0.4, 1.1, 18, "#6aba4b");
      for (let i = -15; i < 15; i++)
        block(i + 0.5, 0.03, -SAFE_Z, 1, 0.038, 0.36, "#13e4f2"), block(i + 0.5, 0.052, -SAFE_Z, 0.72, 0.016, 0.1, "#c5ffff");
      for (let j of [-1, 1]) {
        const fx2 = j * FENCE_X;
        for (let z = -11.5; z < SAFE_Z; z += 2.6)
          fencePost(fx2, -z, "#8c512f", "#fff1c3"), fenceRail(fx2, -z, fx2, -Math.min(SAFE_Z, z + 2.6), "#a8663a");
      }
      for (let x = -FENCE_X; x < FENCE_X; x += 2.7)
        fencePost(x, 11.5, "#8c512f", "#fff1c3"), fenceRail(x, 11.5, Math.min(FENCE_X, x + 2.7), 11.5, "#a8663a");
      for (let i = 0; i < S.land; i++) {
        let a = plot(i), x = a.x, z = -a.z;
        soft(x, 0.111, z, 2.38, 0.233, 2.24, "#855036"), block(x, 0.211, z, 2.18, 0.092, 2.02, "#9b5432");
        for (let j of [-1, 1]) {
          block(x + j * 1.11, 0.254, z, 0.124, 0.235, 2.22, "#c98342"), block(x, 0.266, z + j * 1.05, 2.32, 0.224, 0.124, "#e6a758");
          for (let k of [-1, 1]) block(x + j * 1.11, 0.267, z + k * 1.05, 0.188, 0.361, 0.188, "#97522f");
        }
        for (let j = -1; j <= 1; j++) soft(x, 0.251, z + 0.6 * j, 1.94, 0.189, 0.44, "#b66c3c");
      }
      group(treadmill, () => {
        soft(0, 0.161, 0, 1.923, 0.318, 2.554, "#244958"), block(0, 0.334, 0, 1.433, 0.092, 2.348, "#445864");
        for (let j of [-1, 1])
          soft(j * 0.852, 0.345, 0, 0.21, 0.252, 2.53, "#fff3cb"), block(j * 0.777, 0.918, -0.86, 0.154, 1.377, 0.156, "#276d7c", -0.19), soft(j * 0.777, 1.521, -0.522, 0.179, 0.163, 1.144, "#20465a");
        soft(0, 1.656, -0.889, 1.622, 0.564, 0.25, "#fff1c9", -0.29), block(0, 1.69, -0.734, 1.287, 0.37, 0.09, "#224550", -0.29);
      }), signStand(landSign.x, landSign.z, 0.32, "#62c954"), signStand(treadmillSign.x, treadmillSign.z, -0.38, "#ff694a"), cottage(-10, 16.5, 1.05, PI), cottage(11.5, 16.2, 0.96, -0.35);
      for (let j of [-1, 1]) {
        for (let i = 0; i < 5; i++) tree(j * (19.5 + random() * 3.5), 10 - i * 4.2, 0.95 + random() * 0.4);
        for (let i = 0; i < 4; i++) tree(j * (4 + i * 3.8), 18 + random() * 3, 1.05 + random() * 0.3);
      }
    });
  }
  function drawRBox(cx, x, y, w, h, r, fill, stroke, lw = 4) {
    cx.beginPath(), cx.moveTo(x + r, y), cx.arcTo(x + w, y, x + w, y + h, r), cx.arcTo(x + w, y + h, x, y + h, r), cx.arcTo(x, y + h, x, y, r), cx.arcTo(x, y, x + w, y, r), cx.closePath(), fill && (cx.fillStyle = fill, cx.fill()), stroke && (cx.lineWidth = lw, cx.strokeStyle = stroke, cx.stroke());
  }
  function drawBoardText(cx, t, x, y, sz, col, border = null, lw = 7) {
    cx.font = "bold " + sz + 'px "PingFang SC","Microsoft YaHei",sans-serif', cx.textAlign = "center", cx.textBaseline = "middle", border && (cx.strokeStyle = border, cx.lineWidth = lw, cx.lineJoin = "round", cx.strokeText(t, x, y)), cx.fillStyle = col, cx.fillText(t, x, y);
  }
  function paintUpgradeBoard(cx, w, h, title, sub, btnText, canBuy, maxed) {
    cx.clearRect(0, 0, w, h), drawRBox(cx, 6, 6, w - 12, h - 12, 24, "#f8e4b6", "#734424", 8), drawBoardText(cx, title, w / 2, 58, 40, "#4a2812"), drawBoardText(cx, sub, w / 2, 114, 28, "#784826");
    const pillCol = maxed ? "#7ecb6e" : canBuy ? "#44cf44" : "#dec898";
    drawRBox(cx, 48, 148, w - 96, 76, 22, pillCol, "#253d36", 5), !maxed && canBuy && (cx.beginPath(), cx.arc(106, 186, 20, 0, TAU), cx.fillStyle = "#ffdc47", cx.fill(), cx.lineWidth = 3.5, cx.strokeStyle = "#713f23", cx.stroke(), drawBoardText(cx, "¥", 106, 187, 22, "#8c4d12")), drawBoardText(cx, btnText, !maxed && canBuy ? w / 2 + 18 : w / 2, 187, 34, maxed || canBuy ? "#fffdf1" : "#5a3319", maxed || canBuy ? "#1f5e24" : null, 6);
  }
  const farmBoard = makeSignBoard(512, 256, (cx, w, h, land, price, canBuy) => {
    paintUpgradeBoard(cx, w, h, "农田  Lv." + (land - 2) + "  (" + land + "/6)", land < 6 ? "升级至 Lv." + (land - 1) + " (+1 块田)" : "已达最高等级", land >= 6 ? "已满级" : num(price) + " 金币", canBuy, land >= 6);
  }), treadmillBoard = makeSignBoard(512, 256, (cx, w, h, lv, curR, nxtR, cost, canBuy) => {
    paintUpgradeBoard(cx, w, h, "跑步机  Lv." + lv, "+" + fmtSpd(curR) + "/秒 → +" + fmtSpd(nxtR) + "/秒", num(cost) + " 金币", canBuy, !1);
  }), zoneBoards = Array.from({ length: 13 }, (_, idx) => idx === 0 ? null : makeSignBoard(512, 256, (cx, w, h, ok, rec, gs) => {
    cx.clearRect(0, 0, w, h);
    const bg = idx === 12 ? "#3d1d2d" : idx === 8 ? "#1b274a" : idx === 7 ? "#2e2257" : idx === 9 ? "#2b1e38" : "#d99f5b", bd = idx === 12 ? "#ff5c14" : idx === 8 ? "#42fff6" : idx === 7 ? "#b579fa" : idx === 9 ? "#ff8c19" : "#6b3e1f", dark = idx === 7 || idx === 8 || idx === 9 || idx === 12;
    drawRBox(cx, 6, 6, w - 12, h - 12, 24, bg, bd, 10), drawBoardText(cx, worlds[idx], w / 2, 58, 48, "#ffe46b", "#3d1d0c", 9), drawRBox(cx, 40, 104, w - 80, 68, 20, ok ? "#1f6127" : "#781915", "#23120a", 5), drawBoardText(cx, "推荐速度 " + rec, w / 2, 139, 34, ok ? "#88ff70" : "#ff6b5e", "#1a0d08", 6), drawBoardText(cx, realms[idx][0] + " · 速度 " + gs, w / 2, 208, 26, dark ? "#fff2cf" : "#4a2812", dark ? "#201228" : null, 5);
  }));
  function submitDoubleSign(board, x, y, z, ry, w, h) {
    const m = mat(x, y, -z, ry);
    submitSign(board, child(m, 0, 0, 0.155), w, h), submitSign(board, child(m, 0, 0, -0.155, PI), w, h);
  }
  function ensureWorldMeshes() {
    farMesh || (farMesh = batch(() => block(0, -0.45, 0, 220, 0.2, 240, white))), homeKey !== String(S.land) && makeHome();
    const cur = zoneAt(P.z), visMin = Math.max(0, cur - 1), visMax = Math.min(12, cur + 2);
    for (let w = visMin; w <= visMax; w++)
      zoneMeshes[w] || (zoneMeshes[w] = buildZone(w)), ensureGuardMesh(w);
    carrying && ensureGuardMesh(carrying.w);
  }
  function bagTint(r) {
    return r === 5 ? [0.58 + 0.42 * sin(clock * 5), 0.58 + 0.42 * sin(clock * 5 + 2.09), 0.58 + 0.42 * sin(clock * 5 + 4.18)] : rgb(rarityBag[r] || rarityBag[0]);
  }
  function compose() {
    const cur = zoneAt(P.z), visMin = Math.max(0, cur - 1), visMax = Math.min(12, cur + 2);
    blockers = P.z < 55 ? homeBlockers.slice() : [];
    for (let w = visMin; w <= visMax; w++) blockers = blockers.concat(zoneBlockers[w]);
    const farBase = rgb(cur ? realm(cur)[4] : palettes[0][1]);
    submit(farMesh, mat(0, 0, -P.z), farBase.map((v) => v * 0.88), !1, !1), P.z < 75 && submit(homeMesh, I, [1, 1, 1], !0, !0);
    for (let w = visMin; w <= visMax; w++) submit(zoneMeshes[w], I, [1, 1, 1], !0, !0);
    visMin === 0 && submit(millWheel, child(wheelM, 0, 5.37, 1.96, 0, 0, clock * 0.48));
    const training = mode === "shop", running = training && mountT >= 1;
    if (P.z < 55) {
      for (let i = 0; i < 12; i++) {
        let z = -1.08 + (i * 0.18 + beltPos) % 2.16;
        submit(treadmillSlat, child(treadmill, 0, 0.388, z));
      }
      let lit = Math.floor(S.train * 8 + (training ? 0.99 : 0));
      for (let j = 0; j < 8; j++) {
        let col = levelFlash > 0 ? [1, 0.88, 0.28] : j < lit ? running && j === lit - 1 ? [0.75 + 0.2 * sin(clock * 14), 1, 0.35] : [0.59, 0.94, 0.2] : [0.23, 0.49, 0.52];
        submit(treadmillLed, child(treadmill, -0.49 + 0.135 * j, 1.706, -0.676, 0, -0.29), col);
      }
      const lp = landPrice(), lOk = S.land < 6 && S.cash >= lp;
      farmBoard.update(S.land + ":" + num(lp) + ":" + (lOk ? 1 : 0), S.land, lp, lOk), submitDoubleSign(farmBoard, landSign.x, 1.78, landSign.z, 0.32, 2.46, 1.3);
      const tc = trainerPrice(), tOk = S.cash >= tc, cr = trainerRate(S.trainer), nr = trainerRate(S.trainer + 1);
      treadmillBoard.update(S.trainer + 1 + ":" + cr + ":" + num(tc) + ":" + (tOk ? 1 : 0), S.trainer + 1, cr, nr, tc, tOk), submitDoubleSign(treadmillBoard, treadmillSign.x, 1.78, treadmillSign.z, -0.38, 2.46, 1.3);
    }
    for (let w = Math.max(1, visMin); w <= visMax; w++) {
      const ok = speedStat() >= recStat(w), zb = zoneBoards[w];
      zb.update(ok ? 1 : 0, ok, fmtSpd(recStat(w)), fmtSpd(guardStat(w)));
      for (const mnt of zoneSignMounts[w]) submitDoubleSign(zb, mnt.x, mnt.y, mnt.z, mnt.ry, mnt.w, mnt.h);
    }
    let run = running ? sin(runPhase) : P.moving ? sin(P.step) : 0, dy = Math.abs(run) * (running ? 0.09 : 0.063) + sin(clock * 3) * 0.014, body;
    if (training && mountT < 1 && mountFrom) {
      let u = mountT * mountT * (3 - 2 * mountT), hop = sin(mountT * PI) * 0.55, endV = new V(0, 0.432, 0.18).applyMatrix4(treadmill), dYaw = Math.atan2(sin(PI - 0.35 - mountFrom.ry), cos(PI - 0.35 - mountFrom.ry));
      body = mat(mix(mountFrom.x, endV.x, u), mix(0.042, endV.y, u) + hop, mix(-mountFrom.z, endV.z, u), mountFrom.ry + dYaw * u, 0.12 * sin(mountT * PI), 0, PLAYER_SCALE);
    } else training ? body = child(treadmill, 0, 0.432 + dy, 0.18, PI + run * 0.08, 0.15 + Math.abs(run) * 0.025, 0, PLAYER_SCALE / 0.85) : body = mat(P.x, P.y + 0.042 + dy, -P.z, heading, P.moving ? 0.103 : 0, stun * 8, PLAYER_SCALE);
    submit(hero, body), submit(head, child(body, 0, 1.249, 0, sin(clock * 1.74) * 0.054, running ? cos(runPhase * 2) * 0.045 : 0, -run * (running ? 0.065 : 0.056))), submit(tail, child(body, 0, 0.433, -0.257, sin(running ? runPhase * 0.5 : clock * 4) * (running ? 0.32 : 0.198) - 0.49, 0.24 + 0.12 * cos(running ? runPhase * 0.5 : clock * 4)));
    for (let j of [-1, 1])
      submit(arm, child(body, j * 0.361, 0.817, 0, 0, carrying ? -1.039 : run * j * (running ? 0.98 : 0.78), j * 0.13)), submit(foot, child(body, j * 0.154, 0.345, 0, 0, -run * j * (running ? 0.94 : 0.773) + (P.y > 0 || training && mountT < 1 ? j * 0.55 : 0)));
    carrying && submit(bagMesh, child(body, 0.284, 0.583, 0.431, 0.26, 0, -0.25, 0.689), bagTint(carrying.r));
    for (let w = visMin; w <= visMax; w++) {
      const bs = fieldBags(w);
      for (const b of bs) {
        if (b.taken) continue;
        let tCol = bagTint(b.r), hs = (0.9 + b.r * 0.11) * (1 + 0.075 * sin(clock * 3.6 + b.id)), sc = 1.18 + b.r * 0.05, spCol = b.r === 5 ? tCol : rgb(hues[b.r] || hues[0]), dots = 2 + b.r * 2;
        if (submit(halo, mat(b.x, 0.079, -b.z, 0, 0, 0, hs), tCol), submit(bagMesh, mat(b.x, 0.233 + 0.087 * sin(clock * 3.8 + b.id), -b.z, 0.35 * sin(clock * 2.5 + b.id), 0, 0, sc), tCol), w <= cur + 1) for (let i = 0; i < dots; i++) {
          let a = clock * (1.5 + b.r * 0.2) + i * TAU / dots;
          submit(dotMesh, mat(b.x + (0.76 + b.r * 0.05) * sin(a), 0.834 + 0.53 * sin(i * 1.8 + clock * 2), -b.z + (0.76 + b.r * 0.05) * cos(a), clock, 0, clock, 0.84), spCol, !1);
        }
      }
      drawGuard(guards[w]);
    }
    if (carrying && (carrying.w < visMin || carrying.w > visMax) && drawGuard(guards[carrying.w]), P.z < 55) for (let i = 0; i < S.land; i++) {
      let a = plot(i), p = S.plots[i];
      if (!p) continue;
      let s = p.open ? 1 : 0.31 + 0.69 * (1 - p.left / (cfg.grow + p.w * 0.45)), m = mat(a.x, 0.329, -a.z, 0.161 * sin(clock + i), 0, 0.07 * sin(clock * 2 + i), s);
      submit(stalk, m);
      let bCol = p.open ? p.mult === 10 || p.k === 5 ? bagTint(5) : p.mult === 3 ? [1, 0.774, 0.112] : rgb(hues[p.k] || hues[0]) : [0.631, 0.873, 0.238];
      submit(bloom, child(m, 0, 0.907, 0), bCol), p.open && p.k >= 2 && submit(petal, child(m, 0, 0.91, 0)), p.open && p.k >= 4 && submit(halo, mat(a.x, 0.34, -a.z, 0, 0, 0, 0.92 + 0.06 * sin(clock * 4 + i)), bCol, !1);
    }
    for (let f of fx) submit(dotMesh, mat(f.x, f.y, -f.z, clock * 6, 0, clock * 5, Math.max(0.1, f.life * 2)), rgb(f.col), !1);
  }
  function label(t, x, y, col = green) {
    let w = t.length * 15 + 26;
    box(x - w / 2, y - 15, w, 30, 14, col, white, 2), text(t, x, y, 15, white);
  }
  function button(x, y, w, h, t, fn, col = white, size = 20, fg = ink) {
    box(x, y + 4, w, h, Math.min(20, h * 0.38), "#275345a8", ink, 2.5), box(x, y, w, h, Math.min(20, h * 0.38), col, ink, 2.6), t && text(t, x + w / 2, y + h / 2 + 1, size, fg), buttons.push({ x, y, w, h, fn });
  }
  function hit(x, y, w, h, fn) {
    buttons.push({ x, y, w, h, fn });
  }
  function icon(x, y, kind) {
    at(x, y, 1, () => {
      if (kind === "sound" && (poly([-13, -5, -7, -5, 1, -12, 1, 12, -7, 5, -13, 5], ink), S.sound ? (c.beginPath(), c.arc(1, 0, 11, -1, 1), path(null, ink, 3)) : line([6, -5, 14, 5, 10, 0, 6, 5, 14, -5], ink, 2)), kind === "pause")
        for (let j of [-1, 1]) box(j * 6 - 3, -11, 6, 22, 2, ink);
      kind === "map" && (poly([-15, -10, -5, -14, 6, -10, 15, -14, 15, 10, 5, 14, -5, 10, -15, 14], "#91d96c", ink, 2), line([-5, -13, -5, 9, 5, 13, 5, -10], ink, 2), dot(5, -5, 5, "#ff7044", ink, 2)), (kind === "shoe" || kind === "shoeRed") && (poly([-13, 3, -5, -10, 3, -6, 7, 0, 15, 3, 15, 9, -14, 9], kind === "shoeRed" ? "#ff4646" : "#ff9854", ink, 2), line([-12, 5, 13, 5], white, 3), line([-14, -5, -9, -5], white, 2)), kind === "refresh" && (c.beginPath(), c.arc(0, 0, 10, 0.35, TAU - 0.55), path(null, "#14768a", 3.2), poly([11, -4, 6, -11, 14, -10], "#14768a"), star(-6, -7, 4.5, gold)), kind === "bag" && (box(-11, -7, 22, 19, 6, "#ed9e39", ink, 2), box(-6, -13, 12, 7, 3, "#ffd673", ink, 2), box(-8, 0, 16, 8, 3, "#ffd673", ink, 1.5)), kind === "home" && poly([-12, 0, 0, -12, 12, 0, 9, 0, 9, 11, -9, 11, -9, 0], "#2e8b57", ink, 2);
    });
  }
  function task() {
    if (mode === "shop") return S.cleared[S.world] && S.world < 12 && speedStat() >= recStat(S.world + 1) ? "下一座花园已解锁，结束训练可前往" : "跑步机自动训练中，速度持续提升";
    if (mode === "bag") return "选择背包种袋排序、播种或出售";
    if (mode === "refresh") return "按稀有度刷新农田种袋，再去采集";
    if (carrying) return "躲开" + realms[carrying.w][0] + "，冲回安全线！";
    let ctx = context();
    return ctx[1] === "steal" ? "长按取袋，放入背包！" : ctx[1] === "train" ? "点击跑步训练，角色自动上机跑步" : ctx[1] === "upTrainer" ? "点击牌子或行动键，升级跑步机" : ctx[1] === "bagfull" ? "背包已满 (" + S.bags.length + "/" + S.bagCap + ")，去播种或扩建" : S.bags.length && inHome() ? free() === void 0 ? "田地已满，卖出或扩建 (" + S.bags.length + "/" + S.bagCap + " 袋)" : "背包有 " + S.bags.length + " 袋，去左侧播种" : ripe() >= 0 && inHome() ? "花苞成熟，去开花领金币" : inHome() ? "向前穿梭各色花园，采集种袋" : "躲避泥坑与守卫，亦可继续向前穿梭";
  }
  function drawPopups() {
    for (const u of popups) {
      let q = project(u.wx, u.wz, u.wy);
      if (!q.visible) continue;
      let t = 1 - u.life / u.maxLife, sc = t < 0.16 ? 0.55 + t / 0.16 * 0.6 : t < 0.28 ? 1.15 - (t - 0.16) / 0.12 * 0.15 : 1, alpha = t < 0.65 ? 1 : clamp((1 - t) / 0.35, 0, 1);
      c.save(), c.globalAlpha = alpha, at(q.x + u.ox + u.vx * t, q.y + u.oy - 74 * t, sc, () => {
        u.kind === "speed" ? (at(-44, 0, 0.95, () => icon(0, 0, "shoeRed")), text(u.text, -22, 1, 24, "#e8f8ff", "#14323d", "left")) : u.kind === "level" ? text(u.text, 0, 0, 26, "#ffe14d", "#5c2c0e") : text(u.text, 0, 0, 22, "#ffdf46", "#4b2e12");
      }), c.restore();
    }
  }
  function chaseTension() {
    if (!carrying || mode) return;
    const cw = carrying.w, g = guards[cw], distG = Math.hypot(P.x - g.x, P.z - g.z), pulse = 0.72 + 0.28 * sin(clock * (6 + chaseDanger * 14)), alpha = (0.14 + chaseDanger * 0.34) * pulse, edge = 72 + chaseDanger * 48;
    let gTop = grad(0, edge, "rgba(235,24,20," + alpha + ")", "rgba(235,24,20,0)");
    c.fillStyle = gTop, c.fillRect(0, 0, W, edge);
    let gBot = grad(H - edge, edge, "rgba(235,24,20,0)", "rgba(235,24,20," + alpha + ")");
    c.fillStyle = gBot, c.fillRect(0, H - edge, W, edge);
    let gL = c.createLinearGradient(0, 0, edge, 0);
    gL.addColorStop(0, "rgba(235,24,20," + alpha + ")"), gL.addColorStop(1, "rgba(235,24,20,0)"), c.fillStyle = gL, c.fillRect(0, 0, edge, H);
    let gR = c.createLinearGradient(W - edge, 0, W, 0);
    if (gR.addColorStop(0, "rgba(235,24,20,0)"), gR.addColorStop(1, "rgba(235,24,20," + alpha + ")"), c.fillStyle = gR, c.fillRect(W - edge, 0, edge, H), chaseDanger > 0.25) {
      c.save(), c.strokeStyle = "rgba(255,235,225," + chaseDanger * 0.38 * pulse + ")", c.lineWidth = 2.4;
      for (let i = 0; i < 16; i++) {
        const ang = i * TAU / 16 + sin(clock * 8 + i) * 0.03, r0 = Math.hypot(W, H) * 0.52, r1 = r0 - (55 + chaseDanger * 75) * (i % 2 ? 0.85 : 1.1);
        c.beginPath(), c.moveTo(W / 2 + cos(ang) * r0, H / 2 + sin(ang) * r0), c.lineTo(W / 2 + cos(ang) * r1, H / 2 + sin(ang) * r1), c.stroke();
      }
      c.restore();
    }
    const bw = Math.min(360, W - 280), bx = W / 2 - bw / 2, by = top + 76;
    box(bx, by, bw, 38, 16, "#2b1214eb", "#ff5544", 2.5);
    const barX = bx + 16, barW = bw - 32, z0 = zoneStart(cw), span = 25;
    box(barX, by + 9, barW, 8, 4, "#4d2224"), box(barX, by + 8, 6, 10, 3, "#13e4f2");
    const pFrac = clamp((P.z - z0) / span, 0, 1), gFrac = clamp((g.z - z0) / span, 0, 1);
    dot(barX + pFrac * barW, by + 13, 6, "#ffe15a", ink, 1.8), dot(barX + gFrac * barW, by + 13, 7.5, "#ff3b2f", white, 1.8);
    const msg = distG < 5.5 ? "⚠ 守卫贴近！快跳跃冲刺！" : "快逃向安全线！还剩 " + Math.max(1, Math.ceil(P.z - z0)) + "m";
    text(msg, W / 2, by + 29, 13, distG < 5.5 ? "#ffda5b" : white);
  }
  function hud() {
    const t = top, l = safe;
    box(l, t, 198, 48, 22, "#203f36eb", "#fff3c5", 2.5), coin(l + 24, t + 24, 0.95), text(num(S.cash), l + 48, t + 25, 22, white, null, "left"), text("+" + num(income()) + "/秒", l + 186, t + 25, 15, "#baf399", null, "right"), box(l, t + 56, 137, 40, 18, speedPillPulse > 0 ? "#28594cef" : "#203f36df", speedPillPulse > 0 ? "#96ef32" : "#fff3c5", speedPillPulse > 0 ? 2.6 : 2), icon(l + 24, t + 76, "shoe");
    const spdTxt = fmtSpd(speedStat());
    text(spdTxt, l + 83, t + 77, spdTxt.length > 5 ? 18 : 22, speedPillPulse > 0 ? "#baf399" : white);
    let m = W / 2;
    if (box(m - 169, t, 338, 67, 24, carrying ? "#4a171ae8" : "#173c36e8", carrying ? "#ff7862" : "#fffbdd", 2.6), text(inHome() ? "安全家园" : S.world + 1 + " / 13   " + worlds[S.world], m, t + 18, 17, "#ffdb73"), text(task(), m, t + 44, 19, white), !mode && !carrying && !inHome() && S.world >= 1 && speedStat() < recStat(S.world)) {
      const bw = Math.min(436, W - 260), bx2 = m - bw / 2, by2 = t + 76;
      box(bx2, by2 + 2, bw, 36, 18, "#9a5508", ink, 2), box(bx2, by2, bw, 36, 18, "#ffcf42", ink, 2.4), dot(bx2 + 20, by2 + 18, 12, white, ink, 2), text("!", bx2 + 20, by2 + 19, 17, "#d92b21"), box(bx2 + 38, by2 + 6, 154, 24, 11, "#e63b32", ink, 1.8), text(fmtSpd(speedStat()) + " / " + fmtSpd(recStat(S.world)) + " 速度", bx2 + 115, by2 + 19, 13, white), text("进入【" + worlds[S.world] + "】速度不足！", bx2 + 200, by2 + 19, 14.5, ink, null, "left");
    }
    let x = W - l;
    if (button(x - 50, t, 49, 46, "", () => panel("pause")), icon(x - 25, t + 23, "pause"), button(x - 108, t, 49, 46, "", () => {
      S.sound = !S.sound, unlock(), sound(650), save();
    }), icon(x - 84, t + 23, "sound"), mode === "shop") return;
    carrying || (button(x - 126, t + 61, 125, 45, "", () => panel("map"), "#ffe395"), icon(x - 100, t + 84, "map"), text("地图", x - 49, t + 85, 20), button(x - 126, t + 117, 125, 45, "", () => {
      shopPage = S.world, panel("atlas");
    }), sprout(x - 101, t + 148, 0.78), text("图鉴", x - 49, t + 141, 20), button(x - 126, t + 173, 125, 45, "", () => panel("refresh"), "#d4f5ff"), icon(x - 100, t + 196, "refresh"), text("刷新", x - 49, t + 197, 20), inHome() || (button(x - 126, t + 229, 125, 44, "", teleportHome, "#c8f5c4"), icon(x - 100, t + 251, "home"), text("回城", x - 49, t + 252, 19)), button(l, t + 111, 137, 45, "训练扩建", () => panel("shop"), "#fff2bb", 19)), button(l, t + 170, 106, 42, "镜头回正", recenter, "#fffce8", 17);
    let jx = l + 102, jy = H - 111;
    dot(jx, jy, 78, "#143f3850", "#fffde4bd", 3), dot(jx, jy, 65, "#2b60433d", "#253c393a", 2);
    for (let i = 0; i < 4; i++) at(jx, jy, 1, () => poly([-7, -55, 0, -64, 7, -55], "#fffbe5bd"), i * PI / 2);
    dot(jx + (joy ? joy.dx * 46 : 0), jy - (joy ? joy.dz * 46 : 0), 32, "#fffbe4e6", "#2b5948", 3);
    let a = context(), ax = x - 84, ay = H - 104;
    if (dot(ax, ay + 6, 71, "#99552c", ink, 3), dot(ax, ay, 71, held ? "#ffc239" : gold, ink, 3.5), dot(ax, ay, 64, null, "#fff091", 3), a[1] === "seek" || a[1] === "steal") {
      let bi = a[2] >= 0 ? fieldBags()[a[2]] : null;
      sack(ax, ay + 3, 0.73, bi ? rarityBag[bi.r] : "#ed9e39", bi ? hues[bi.r] : "#ffd673");
    } else a[1] === "home" ? poly([ax - 20, ay - 18, ax, ay - 35, ax + 20, ay - 18, ax + 14, ay - 18, ax + 14, ay, ax - 14, ay, ax - 14, ay - 18], green) : a[1] === "train" || a[1] === "upTrainer" ? at(ax, ay - 6, 1.35, () => icon(0, 0, "shoe")) : a[1] === "bagfull" ? at(ax, ay - 8, 1.25, () => icon(0, 0, "bag")) : sprout(ax, ay - 4, 1.1);
    text(a[0], ax, ay + 24, 20, "#4b361d"), progress > 0 && (c.beginPath(), c.arc(ax, ay, 76, -PI / 2, TAU * progress - PI / 2), path(null, white, 8)), hit(ax - 77, ay - 77, 154, 154, "act");
    let bx = x - 224, by = H - 80;
    if (dot(bx, by + 5, 48, "#386385", ink, 3), dot(bx, by, 48, "#c9f4ff", ink, 3), line([bx - 12, by - 10, bx, by - 22, bx + 12, by - 10], "#2d6c86", 5), text("跳跃", bx, by + 13, 20), hit(bx - 51, by - 51, 102, 102, jump), !mode) {
      let left = safe + 194, right = W - safe - 278, cx = (left + right) / 2, sz = Math.min(52, Math.floor((right - left - (S.bagCap - 1) * 6) / S.bagCap)), tw = S.bagCap * sz + (S.bagCap - 1) * 6, hx = cx - tw / 2, hy = H - sz - 14;
      button(cx - 58, hy - 29, 116, 24, "", () => panel("bag"), "#203f36eb", 13, white), text("背包 " + S.bags.length + "/" + S.bagCap, cx, hy - 17, 13, "#ffdb73");
      for (let i = 0; i < S.bagCap; i++) {
        let sx0 = hx + i * (sz + 6), item = S.bags[i], sel = i === selectedBag && item;
        box(sx0, hy, sz, sz, 11, item ? "#193d35de" : "#14332d9c", sel ? gold : item ? rarityBag[item.r] : "#fffde466", sel ? 3 : 2), item ? (sack(sx0 + sz / 2, hy + sz - 15, 0.44, rarityBag[item.r], hues[item.r]), text(rarity[item.r], sx0 + sz / 2, hy + sz - 9, 11, white, ink)) : text(i + 1, sx0 + sz / 2, hy + sz / 2, 14, "#fffde455"), hit(sx0, hy, sz, sz, () => {
          S.bags[i] ? selectedBag === i ? panel("bag") : selectedBag = i : panel("bag");
        });
      }
      if (msgT > 0 && !carrying) {
        let w = Math.min(W - 440, message.length * 20 + 48);
        box(m - w / 2, hy - 78, w, 40, 18, "#18382eee"), text(message, m, hy - 58, Math.min(19, (w - 18) / message.length), white);
      }
    }
  }
  function access(i) {
    return i === 0 || S.cleared[i - 1] && speedStat() >= recStat(i);
  }
  function overlay() {
    const bagCosts = [120, 420, 1200], bagPrice = S.bagCap >= 8 ? 0 : bagCosts[S.bagCap - 5];
    if (mode === "shop") {
      let cost = trainerPrice(), price = landPrice(), dw = Math.min(W - 40, 740), dh = 132, dx = (W - dw) / 2, dy = H - dh - 14, bw = (dw - 80) / 4;
      if (box(dx, dy + 5, dw, dh, 24, "#27534588", ink, 3), box(dx, dy, dw, dh, 24, "#fffae5f2", ink, 3), text("跑步训练中  ·  速度 " + fmtSpd(speedStat()) + " (+" + fmtSpd(trainerRate()) + "/秒)", dx + 22, dy + 24, 16, green, null, "left"), text("跑步机 Lv." + (S.trainer + 1) + " (+" + fmtSpd(trainerRate()) + "/秒)  ·  田地 " + S.land + "/6", dx + dw - 22, dy + 24, 15, ink, null, "right"), box(dx + 22, dy + 44, dw - 44, 20, 10, "#dbdbc3"), S.train > 0 && box(dx + 22, dy + 44, Math.max(14, (dw - 44) * S.train), 20, 10, levelFlash > 0 ? "#ffd84d" : "#68bc63"), text(Math.floor(S.train * 100) + "%", dx + dw / 2, dy + 55, 14, ink), button(dx + 22, dy + 74, bw, 46, "升级跑步机 " + num(cost), upgradeTrainer, "#b6e7a3", 16), button(dx + 34 + bw, dy + 74, bw, 46, S.land >= 6 ? "田地已满 6 块" : "扩建田地 " + price, upgradeLand, "#ffd997", 16), button(dx + 46 + bw * 2, dy + 74, bw, 46, S.bagCap >= 8 ? "背包已满 8 格" : "扩建背包 " + num(bagPrice), () => {
        S.bagCap >= 8 || (S.cash >= bagPrice ? (S.cash -= bagPrice, S.bagCap++, sound(720), tell("背包扩建至 " + S.bagCap + " 格！"), save()) : tell("还差 " + Math.ceil(bagPrice - S.cash) + " 金币"));
      }, "#d4ecff", 16), button(dx + 58 + bw * 3, dy + 74, bw, 46, "结束训练", () => panel(""), "#ffda5b", 18), msgT > 0) {
        let mw = Math.min(W - 80, message.length * 20 + 48);
        box(W / 2 - mw / 2, dy - 54, mw, 40, 18, "#18382eee"), text(message, W / 2, dy - 34, Math.min(19, (mw - 18) / message.length), white);
      } else W > 970 && H < 850 && !("ontouchstart" in root) && text("拖动可 360° 观看动画    滚轮缩放    按 E 或移动键结束训练", W / 2, dy - 20, 15, white, "#33594e");
      return;
    }
    buttons = [];
    let x = W / 2, y = H / 2 + Math.max(0, (top - 32) * 0.42), w = mode === "refresh" || mode === "bag" || mode === "atlas" ? 756 : 736, h = mode === "refresh" ? 474 : mode === "map" ? 488 : mode === "atlas" ? 446 : mode === "bag" ? 436 : 300;
    c.fillStyle = "rgba(14,38,42,.53)", c.fillRect(0, 0, W, H), box(x - w / 2, y - h / 2 + 7, w, h, 32, "#876339", ink, 4), box(x - w / 2, y - h / 2, w, h, 32, "#fffae5", ink, 4);
    let t = y - h / 2, titles = { map: "花园地图", atlas: "我的植物图鉴", refresh: "农田种袋刷新", bag: "我的背包  (" + S.bags.length + "/" + S.bagCap + ")", pause: "休息一下", lost: "种袋掉啦！", win: "龙息秘境通关！" };
    if (text(titles[mode], x, t + 40, 30, green), ["lost", "win"].includes(mode) || button(x + w / 2 - 66, t + 16, 46, 43, "×", () => panel(""), "#ffe6b2", 30), mode === "map")
      text("也可直接向前奔跑穿梭各区  ·  已解锁区域可一键传送 (当前速度 " + fmtSpd(speedStat()) + ")", x, t + 80, 16.5), button(x - 337, t + 98, 210, 36, "返回安全家园", teleportHome, "#c8f5c4", 15), worlds.forEach((n, i) => {
        let a = x - 337 + i % 4 * 171, b = t + 144 + Math.floor(i / 4) * 78, ok = access(i);
        button(a, b, 159, 65, "", () => {
          ok && !carrying ? teleportZone(i) : (panel(""), tell(ok ? "请先把手中种袋带回安全线" : "先在上一园开花，并将速度练到 " + fmtSpd(recStat(i))));
        }, S.world === i ? "#ffe283" : ok ? "#c1ec9a" : "#e1e2d5"), text(i + 1 + "  " + n, a + 79, b + 21, 17), text(realms[i][0] + " " + fmtSpd(guardStat(i)) + " · " + (S.world === i ? "当前" : S.cleared[i] ? "已开花" : ok ? "传送" : "需 " + fmtSpd(recStat(i))), a + 79, b + 47, 12.5, ok ? green : "#67756e");
      });
    else if (mode === "refresh") {
      text("当前 " + worlds[S.world] + " 5 处种袋   ·   点击卡片直接前往采集", x, t + 76, 17, ink);
      const bs = fieldBags();
      for (let i = 0; i < bs.length; i++) {
        let b = bs[i], bx = x - 350 + i * 142, by = t + 96;
        button(bx, by, 132, 136, "", () => {
          b.taken || (panel(""), seekBag(i));
        }, b.taken ? "#e2dfd0" : "#fffdf0", 14), b.taken || box(bx + 2, by + 2, 128, 132, 18, null, rarityBag[b.r], 3), sack(bx + 66, by + 62, 0.68, b.taken ? "#9ea39d" : rarityBag[b.r], b.taken ? "#c2c7c0" : hues[b.r]), text(rarity[b.r] + " · " + crops[b.r], bx + 66, by + 84, 15, b.taken ? "#7b827d" : rarityBg[b.r]), text("×" + rarityMult[b.r] + " (+" + num(bagValue(b.w, b.r)) + "/秒)", bx + 66, by + 105, 13, ink), text(b.taken ? "已采集" : "去采集", bx + 66, by + 124, 13, b.taken ? "#7b827d" : green);
      }
      text("按保底稀有度刷新当前区域种袋   ·   当前金币 " + num(S.cash), x, t + 252, 18, green);
      const tierLabels = ["普通刷新", "稀有+ 刷新 (×3+)", "史诗+ 刷新 (×10+)", "传说+ 刷新 (×35+)", "神话+ 刷新 (×120+)", "至尊刷新 (×450!)"];
      for (let tier = 0; tier < 6; tier++) {
        let gx = x - 348 + tier % 3 * 236, gy = t + 272 + Math.floor(tier / 3) * 68, rc = refreshCost(tier);
        button(gx, gy, 224, 58, "", () => {
          S.cash >= rc ? (S.cash -= rc, spawnField(tier, S.world), sound(760), tell("已刷新" + rarity[tier] + "级农田种袋！")) : tell("金币不足，还差 " + Math.ceil(rc - S.cash) + " 金币");
        }, tier === 0 ? "#e4f2d8" : S.cash >= rc ? rarityBag[tier] : "#e4e2d6"), text(tierLabels[tier], gx + 112, gy + 20, 16, ink), text(rc === 0 ? "免费刷新" : num(rc) + " 金币", gx + 112, gy + 42, 14, tier >= 3 && S.cash >= rc ? "#43200a" : "#2d4a40");
      }
      button(x - 160, t + 414, 320, 44, "前往采集最高稀有度", () => {
        panel(""), seekBag(bestBag());
      }, "#ffda5b", 19);
    } else if (mode === "bag") {
      text("点击选择种袋（播种时优先使用选中项）   ·   金币 " + num(S.cash), x, t + 78, 17, ink);
      for (let i = 0; i < S.bagCap; i++) {
        let bx = x - 350 + i % 4 * 178, by = t + 102 + Math.floor(i / 4) * 126, item = S.bags[i], sel = i === selectedBag && item;
        item ? (button(bx, by, 166, 114, "", () => {
          selectedBag = i;
        }, sel ? "#fff1b8" : "#f9f8eb"), box(bx + 2, by + 2, 162, 110, 18, null, sel ? gold : rarityBag[item.r], sel ? 3.5 : 2.5), sack(bx + 42, by + 74, 0.68, rarityBag[item.r], hues[item.r]), text(rarity[item.r] + "·" + crops[item.r], bx + 112, by + 34, 15, rarityBg[item.r]), text(worlds[item.w], bx + 112, by + 58, 13, ink), text("+" + num(bagValue(item.w, item.r)) + "/秒", bx + 112, by + 82, 15, green)) : (box(bx, by, 166, 114, 18, "#edead8", "#d4d0be", 2), text("空位 " + (i + 1), bx + 83, by + 57, 17, "#9a9984"));
      }
      button(x - 350, t + 362, 166, 52, "按稀有度排序", () => {
        S.bags.sort((a, b) => b.r - a.r || b.w - a.w), selectedBag = 0, save(), tell("已按稀有度排序");
      }, "#d4f5ff", 17), button(x - 172, t + 362, 166, 52, "立刻播种选中", () => {
        if (!S.bags.length) {
          tell("背包是空的，先去采种袋吧");
          return;
        }
        let fi = free();
        if (fi === void 0) {
          tell("田地已满，先卖出或扩建田地");
          return;
        }
        let q = plot(fi);
        teleportHome(), go(q.x + 1.25, q.z - 0.26, "plant:" + fi);
      }, "#b6e7a3", 17), button(x + 6, t + 362, 166, 52, "出售选中", () => {
        if (!S.bags.length) {
          tell("没有可出售的种袋");
          return;
        }
        selectedBag = clamp(selectedBag, 0, S.bags.length - 1);
        let item = S.bags.splice(selectedBag, 1)[0], price = bagValue(item.w, item.r) * 6;
        selectedBag = clamp(selectedBag, 0, Math.max(0, S.bags.length - 1)), S.cash += price, sound(740), save(), tell("出售得 +" + num(price) + " 金币");
      }, "#ffd997", 17), button(x + 184, t + 362, 166, 52, S.bagCap >= 8 ? "背包已满级" : "扩建背包 " + num(bagPrice), () => {
        S.bagCap >= 8 || (S.cash >= bagPrice ? (S.cash -= bagPrice, S.bagCap++, sound(720), save(), tell("背包扩建至 " + S.bagCap + " 格！")) : tell("还差 " + Math.ceil(bagPrice - S.cash) + " 金币"));
      }, "#e6dcff", 17);
    } else if (mode === "atlas") {
      text(worlds[shopPage] + "    " + (shopPage + 1) + "/13", x, t + 88, 21);
      for (let i = 0; i < 6; i++) {
        let a = x + (i - 2.5) * 114, p = S.seen[shopPage + "-" + i];
        box(a - 52, t + 126, 104, 158, 18, p ? "#e1f2bf" : "#edead8", p ? hues[i] : null, p ? 2.5 : 0), p ? at(a, t + 195, 0.98, () => plant({ open: !0, k: i, mult: 1 })) : text("?", a, t + 170, 40, "#b0af98"), text(p ? crops[i] : "未发现", a, t + 225, 16), text(rarity[i] + " ×" + rarityMult[i], a, t + 252, 13, p ? rarityBg[i] : "#7b827d");
      }
      button(x - 325, t + 61, 94, 44, "上一园", () => shopPage = (shopPage + 12) % 13), button(x + 231, t + 61, 94, 44, "下一园", () => shopPage = (shopPage + 1) % 13), text("发现 " + Object.keys(S.seen).length + "/78   ·   永久产金 +" + Object.keys(S.seen).length * 3 + "%", x, t + 328, 21), text("金色 ×3   彩虹 ×10     ·     靠近已开花植物，长按卖出", x, t + 382, 18);
    } else {
      let lost = mode === "lost", win = mode === "win";
      text(lost ? "守卫追上了你，已种下的植物都还在。" : win ? "转生保留图鉴，永久提升 25% 产金和 15% 训练效率。" : "找到种袋，长按取走，再冲回安全线内存入背包。", x, t + 104, 21), text(lost ? "试试早点往回跑，或先升级跑步机提升速度！" : "带回 " + S.delivered + " 袋   ·   发现 " + Object.keys(S.seen).length + " 种植物   ·   转生 " + S.stars + " 次", x, t + 148, 18, green), button(x - 282, t + 198, 264, 62, lost ? "再试一次" : "继续游戏", () => lost ? reset(!0) : panel(""), "#ffda5b", 23), button(x + 18, t + 198, 264, 62, win ? "转生并重新出发" : lost ? "回家去训练" : "回到家园", () => {
        win && Object.assign(S, { cash: 0, speed: 0, spd: 0, trainer: 0, land: 3, bagCap: 5, world: 0, bags: [], plots: [], field: null, fields: {}, cleared: {}, train: 0, stars: S.stars + 1 }), reset(!1), lost && panel("shop");
      }, "#c0e8aa", 20);
    }
    if (msgT > 0) {
      let mw = Math.min(W - 80, message.length * 20 + 48);
      box(x - mw / 2, t + h + 10, mw, 38, 17, "#18382eee"), text(message, x, t + h + 29, Math.min(18, (mw - 18) / message.length), white);
    }
  }
  function recenter() {
    camGoal = null, mode === "shop" ? (yaw = 2.25, pitch = 0.28, zoom = 6.2) : (yaw = 0, pitch = 0.42, zoom = 11.5), pan = pinch = null;
  }
  let worldHits = [];
  function markers() {
    if (worldHits = [], mode === "shop") return;
    function marker(t, x, z, height, col, fn) {
      let q = project(x, z, height);
      for (let k = 0; k < 4 && worldHits.some((u) => Math.abs(q.x - u.x) < 96 && Math.abs(q.y - u.y) < 32); k++) q.y -= 34;
      return !q.visible || q.y < top + 87 || q.y > H - 80 || q.x < 90 || q.x > W - 90 || q.x < safe + 165 && q.y < top + 225 || q.x > W - safe - 147 && q.y < top + 265 ? !1 : (label(t, q.x, q.y, col), poly([q.x - 7, q.y + 16, q.x + 7, q.y + 16, q.x, q.y + 24], white), fn && worldHits.push({ x: q.x, y: q.y, fn }), !0);
    }
    const bs = fieldBags();
    if (carrying) {
      const safeZ = zoneStart(carrying.w);
      let d = Math.max(1, Math.ceil(P.z - safeZ));
      if (!marker("安全线  " + d + "m", 0, safeZ, 1.08, "#057e86", () => go(0, safeZ - 1.8, "home")) && d > 1) {
        const a = Math.atan2(-P.x, safeZ - P.z) - yaw, bx = W / 2, by = H - 135;
        box(bx - 86, by - 20, 172, 40, 20, "#153932dd", white, 2), at(bx - 61, by, 1, () => poly([0, -13, 10, 10, 0, 6, -10, 10], gold), a), text("安全线 " + d + "m", bx + 13, by, 18, white);
      }
    } else {
      let anyVis = !1;
      for (let i = 0; i < bs.length; i++) {
        const b = bs[i];
        if (b.taken) continue;
        let hh = 2.05 + 0.055 * sin(clock * 4 + b.id);
        marker(rarity[b.r] + " ×" + rarityMult[b.r], b.x, b.z, hh, rarityBg[b.r], () => seekBag(i)) && (anyVis = !0);
      }
      let bi = bestBag();
      if (!anyVis && bi >= 0) {
        let b = bs[bi], d = Math.ceil(dist(b.x, b.z));
        if (d > 1) {
          const a = Math.atan2(b.x - P.x, b.z - P.z) - yaw, bx = W / 2, by = H - 135;
          box(bx - 94, by - 20, 188, 40, 20, "#153932dd", white, 2), at(bx - 69, by, 1, () => poly([0, -13, 10, 10, 0, 6, -10, 10], rarityBag[b.r]), a), text(rarity[b.r] + "种袋 " + d + "m", bx + 13, by, 17, white);
        }
      }
    }
    if (!carrying && P.z < 12) {
      marker("我的田园", -8.8, 1.45, 1.98, green, () => {
        S.bags.length || ripe() >= 0 ? action() : panel("bag");
      }), marker("跑步训练", treadmillPos.x, treadmillPos.z, 2.3, "#215c77", () => {
        dist(treadmillPos.x, treadmillPos.z) < 2.5 ? panel("shop") : go(treadmillPos.x - 1.45, treadmillPos.z - 0.7, "train");
      });
      for (let i = 0; i < S.land; i++) {
        let p = S.plots[i];
        if (!p) continue;
        let a = plot(i), q = project(a.x, a.z, 1.82);
        q.visible && q.y > top + 90 && q.y < H - 115 && text(p.open ? "+" + num(p.value) + "/秒" : p.left > 0 ? Math.ceil(p.left) + "s" : "开花！", q.x, q.y, 17, white, ink);
      }
    }
    const gObj = carrying ? guards[carrying.w] : guards[S.world], gLabelH = 3.5 + gObj.w * 0.14;
    let gq = project(gObj.x, gObj.z, gLabelH);
    for (let k = 0; k < 3 && worldHits.some((u) => Math.abs(gq.x - u.x) < 104 && Math.abs(gq.y - u.y) < 32); k++)
      gq.y - 34 > top + 86 ? gq.y -= 34 : gq.y += 34;
    if (gq.visible && gq.y > top + 80 && gq.y < H - 80)
      if (carrying) {
        const distG = Math.hypot(P.x - gObj.x, P.z - gObj.z), jx = distG < 6 ? sin(clock * 35) * 3 : 0;
        label("! 追击中 " + Math.max(1, Math.ceil(distG)) + "m", gq.x + jx, gq.y, "#e62218"), text("!", gq.x + jx, gq.y - 28, 28, "#ff3528", white);
      } else
        label(realms[gObj.w][0] + " " + fmtSpd(guardStat(gObj.w)), gq.x, gq.y, speedStat() < recStat(gObj.w) ? "#b83227" : "#4e3d36");
    chaseTension(), flash > 0 && (c.fillStyle = "rgba(255,65,42," + flash * 0.37 + ")", c.fillRect(0, 0, W, H));
  }
  function render(dt) {
    worldFrame(dt), c.setTransform(scale * ratio, 0, 0, scale * ratio, 0, 0), c.clearRect(0, 0, W + 2, H + 2), c.lineJoin = "round", c.lineCap = "round", buttons = [], markers(), hud(), drawPopups(), mode && overlay(), screen(layer);
  }
  function groundTap(x, y) {
    for (let b of worldHits) if (Math.abs(x - b.x) < (b.hw || 68) && Math.abs(y - b.y) < (b.hh || 19)) {
      b.fn();
      return;
    }
    const q = ground(x, y);
    if (!q) return;
    const near = (a, z, h, r) => {
      let p = project(a, z, h);
      return p.visible && Math.hypot(p.x - x, p.y - y) < r;
    };
    if (!carrying) {
      const bs = fieldBags();
      for (let i = 0; i < bs.length; i++) if (!bs[i].taken && near(bs[i].x, bs[i].z, 0.98, 48)) {
        seekBag(i);
        return;
      }
    }
    if (!carrying && near(landSign.x, landSign.z, 1.78, 68)) {
      upgradeLand();
      return;
    }
    if (!carrying && near(treadmillSign.x, treadmillSign.z, 1.78, 68)) {
      upgradeTrainer();
      return;
    }
    if (!carrying) {
      for (let w = Math.max(1, S.world); w <= Math.min(12, S.world + 2); w++)
        for (const mnt of zoneSignMounts[w]) if (near(mnt.x, mnt.z, mnt.y, 68)) {
          go(0, zoneStart(w) + 3.5, "");
          return;
        }
    }
    if (!carrying && (near(treadmillPos.x, treadmillPos.z, 0.6, 68) || near(treadmillPos.x, treadmillPos.z, 1.5, 58))) {
      dist(treadmillPos.x, treadmillPos.z) < 2.5 ? panel("shop") : go(treadmillPos.x - 1.45, treadmillPos.z - 0.7, "train");
      return;
    }
    if (!carrying) for (let i = 0; i < S.land; i++) {
      let a = plot(i), p = S.plots[i];
      if (Math.abs(q.x - a.x) < 1.2 && Math.abs(-q.z - a.z) < 1.2 || p && near(a.x, a.z, 1, 33)) {
        go(a.x + 1.25, a.z - 0.26, p ? p.open ? "" : "open:" + i : "plant:" + i), p && p.open && tell("靠近后长按卖出，可得 " + p.value * 12 + " 金币");
        return;
      }
    }
    go(clamp(q.x, -WORLD_HALF_W, WORLD_HALF_W), clamp(-q.z, -10.2, zoneEnd(12) - 1.5));
  }
  function down(id, px, py) {
    unlock();
    let x = px / scale, y = py / scale;
    for (let i = buttons.length - 1; i >= 0; i--) {
      let b = buttons[i];
      if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
        b.fn === "act" ? (actId = id, action()) : (sound(540, 0.075, 0.028), b.fn());
        return;
      }
    }
    if (!(mode && mode !== "shop") && !(mode === "shop" && y > H - 148 && Math.abs(x - W / 2) < Math.min(W - 40, 740) / 2)) {
      if (!mode && x < safe + 230 && y > H - 232 && !joy) {
        joy = { id, dx: 0, dz: 0 }, move(id, px, py);
        return;
      }
      pan ? pinch || (pan.drag = !0, camGoal = null, pinch = { id, x, y, base: Math.max(1, Math.hypot(x - pan.x, y - pan.y)), zoom }) : pan = { id, x, y, x0: x, y0: y, drag: !1 };
    }
  }
  function move(id, px, py) {
    const x = px / scale, y = py / scale;
    if (joy && joy.id === id) {
      let dx = x - safe - 102, dz = H - 111 - y, n = Math.max(47, Math.hypot(dx, dz));
      joy.dx = dx / n, joy.dz = dz / n;
      return;
    }
    if (pan) {
      if (pinch) {
        let p = id === pinch.id ? pinch : id === pan.id ? pan : null;
        if (!p) return;
        p.x = x, p.y = y, camGoal = null, zoom = clamp(pinch.zoom * pinch.base / Math.max(1, Math.hypot(pinch.x - pan.x, pinch.y - pan.y)), 4.5, 18);
        return;
      }
      pan.id === id && (!pan.drag && Math.hypot(x - pan.x0, y - pan.y0) < 5 || (pan.drag = !0, camGoal = null, yaw -= (x - pan.x) * 6e-3, pitch = clamp(pitch + (y - pan.y) * 4e-3, 0.075, 1.27), pan.x = x, pan.y = y));
    }
  }
  function up(id, cancel = !1) {
    if (joy && joy.id === id && (joy = null), actId === id && (actId = null, held = !1, progress = 0), pinch && pinch.id === id) {
      pinch = null;
      return;
    }
    pan && pan.id === id && (!cancel && !pan.drag && !mode && groundTap(pan.x, pan.y), pan = pinch = null);
  }
  function keyboard(k, on) {
    if (k = k.toLowerCase(), !on) {
      delete keys[k], k === "e" && (held = !1, progress = 0);
      return;
    }
    if (!keys[k]) {
      if (keys[k] = 1, unlock(), k === "p" || k === "escape") {
        mode === "lost" || mode === "win" ? reset(mode === "lost") : panel(mode ? "" : "pause");
        return;
      }
      if (mode === "shop") {
        k === "c" ? camGoal = { yaw: 2.25, pitch: 0.28, zoom: 6.2 } : ["enter", "e", "w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(k) && panel("");
        return;
      }
      if (mode) {
        k === "enter" && (mode === "lost" ? reset(!0) : panel(""));
        return;
      }
      k === "c" && recenter(), k === "e" && action(), k === " " && jump(), k === "m" && !carrying && panel("map"), k === "b" && !carrying && panel("bag"), k === "f" && !carrying && panel("refresh"), k >= "1" && k <= "8" && S.bags[+k - 1] && (selectedBag = +k - 1);
    }
  }
  function state() {
    return { camera: { yaw, pitch, zoom, eye: [eye.x, eye.y, eye.z] }, selfId: "player-1", players: { "player-1": { connected: !0, x: P.x, y: P.y, z: P.z } }, phase: contextLost ? "loading" : mode === "lost" ? "lost" : mode === "win" ? "won" : mode || "playing", result: mode || null, carrying: !!carrying, carriedBag: carrying, bag: S.bags.length ? S.bags[clamp(selectedBag, 0, S.bags.length - 1)].w : null, bags: S.bags.slice(), bagCap: S.bagCap, selectedBag, fieldBags: fieldBags().map((b) => ({ ...b })), popups: popups.length, world: S.world, guardian: realms[S.world][0], guardSpeed: guardStat(), recSpeed: recStat(S.world), trainRate: trainerRate(), obstacles: obstacles().length, land: S.land, landCost: landPrice(), trainer: S.trainer, trainerCost: trainerPrice(), tooSlow: !inHome() && S.world >= 1 && speedStat() < recStat(S.world), chaseDanger, zoneStart: zoneStart(S.world), inHome: inHome(), landmark: realms[S.world][1], elevation: 0, cash: S.cash, plots: S.plots, level: S.speed, delivered: S.delivered, action: context()[0], income: income(), sound: S.sound, train: S.train, training: mode === "shop", speed: speedStat() };
  }
  const api = { getState: state, getStats: () => ({ fps: Math.round(1 / dtAvg), drawCalls: draws, triangles: tris, entities: 50 + fx.length, tick }), sendAction: (a) => (a.type === "restart" && reset(), a.type === "act" && action(), a.type === "release" && (held = !1), a.type === "jump" && jump(), state()), runSelfTests: () => ({ finite: [P.x, P.z, S.cash, heightAt(P.z), eye.x, eye.y, eye.z].every(Number.isFinite), bounded: Math.abs(P.x) <= WORLD_HALF_W + 0.5, validLand: S.land >= 3 && S.land <= 6, validBag: S.bags.length <= S.bagCap, validField: fieldBags().length === 5, noDoubleBag: !carrying || S.bags.length < S.bagCap }), tuning: { get: () => ({ ...cfg }), set: (v) => {
    for (let k in cfg) Number.isFinite(v[k]) && v[k] > 0 && (cfg[k] = v[k]);
  } } };
  function hide() {
    pan = pinch = null, active = !1, save(), held = !1, keys = {}, joy = null, ac && ac.suspend && ac.suspend();
  }
  function show() {
    active = !0, last = 0, resize(), ac && ac.resume && ac.resume();
  }
  root.__omGame = api, location.protocol !== "file:" && fetch("./tuning.json").then((r) => r.ok ? r.json() : {}).then((o) => api.tuning.set(o)).catch(() => {
  }), canvas.onpointerdown = (e) => {
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (_) {
    }
    down(e.pointerId, e.clientX, e.clientY);
  }, canvas.oncontextmenu = (e) => e.preventDefault(), canvas.onwheel = (e) => {
    e.preventDefault(), (!mode || mode === "shop") && (camGoal = null, zoom = clamp(zoom * Math.exp(clamp(e.deltaY, -100, 100) * 18e-4), 4.5, 18));
  }, canvas.onpointermove = (e) => move(e.pointerId, e.clientX, e.clientY), canvas.onpointerup = (e) => up(e.pointerId), canvas.onpointercancel = (e) => up(e.pointerId, !0), document.addEventListener("gesturestart", (e) => e.preventDefault(), { passive: !1 }), root.addEventListener("touchend", unlock, { passive: !0 }), root.visualViewport && root.visualViewport.addEventListener("resize", resize), root.addEventListener("orientationchange", () => setTimeout(resize, 120)), root.onkeydown = (e) => {
    e.repeat || keyboard(e.key, !0), [" ", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key) && e.preventDefault();
  }, root.onkeyup = (e) => keyboard(e.key, !1), root.onresize = resize, root.onpagehide = save, root.onblur = () => {
    pan = pinch = null, keys = {}, held = !1, joy = null, save();
  }, document.addEventListener("visibilitychange", () => document.hidden ? hide() : show());
  let last = 0;
  function frame(ms) {
    try {
      if (Number.isFinite(ms) || (ms = Date.now()), active && !contextLost) {
        let dt = last ? clamp((ms - last) / 1e3, 1e-3, 0.075) : 0.016666666666666666;
        last = ms, dtAvg = mix(dtAvg, dt, 0.08), update(dt), render(dt);
      }
      requestAnimationFrame(frame);
    } catch (e) {
      console.error(e), c.setTransform(1, 0, 0, 1, 0, 0), c.fillStyle = green, c.fillRect(0, 0, canvas.width, canvas.height), text("哎呀，出错了，请重启试试吧~", canvas.width / 2, canvas.height / 2, 24, white), screen(layer);
    }
  }
  save(), requestAnimationFrame(frame);
})();
