(()=>{var na={ident(){let n=new Float32Array(16);return n[0]=n[5]=n[10]=n[15]=1,n},mul(n,f,d=new Float32Array(16)){for(let t=0;t<4;t++)for(let c=0;c<4;c++)d[t*4+c]=n[c]*f[t*4]+n[4+c]*f[t*4+1]+n[8+c]*f[t*4+2]+n[12+c]*f[t*4+3];return d},persp(n,f,d,t){let c=1/Math.tan(n/2),L=new Float32Array(16);return L[0]=c/f,L[5]=c,L[10]=(t+d)/(d-t),L[11]=-1,L[14]=2*t*d/(d-t),L},ortho(n,f,d,t,c,L){let g=new Float32Array(16);return g[0]=2/(f-n),g[5]=2/(t-d),g[10]=-2/(L-c),g[12]=-(f+n)/(f-n),g[13]=-(t+d)/(t-d),g[14]=-(L+c)/(L-c),g[15]=1,g},lookAt(n,f,d){let t=n[0]-f[0],c=n[1]-f[1],L=n[2]-f[2],g=Math.hypot(t,c,L)||1;t/=g,c/=g,L/=g;let v=d[1]*L-d[2]*c,i=d[2]*t-d[0]*L,u=d[0]*c-d[1]*t;g=Math.hypot(v,i,u)||1,v/=g,i/=g,u/=g;let _=c*u-L*i,S=L*v-t*u,H=t*i-c*v,M=new Float32Array(16);return M[0]=v,M[1]=_,M[2]=t,M[4]=i,M[5]=S,M[6]=c,M[8]=u,M[9]=H,M[10]=L,M[12]=-(v*n[0]+i*n[1]+u*n[2]),M[13]=-(_*n[0]+S*n[1]+H*n[2]),M[14]=-(t*n[0]+c*n[1]+L*n[2]),M[15]=1,M},invert(n){let f=new Float32Array(16),d=n[0],t=n[1],c=n[2],L=n[3],g=n[4],v=n[5],i=n[6],u=n[7],_=n[8],S=n[9],H=n[10],M=n[11],U=n[12],K=n[13],N=n[14],F=n[15],j=d*v-t*g,D=d*i-c*g,q=d*u-L*g,y=t*i-c*v,I=t*u-L*v,z=c*u-L*i,P=_*K-S*U,tt=_*N-H*U,st=_*F-M*U,et=S*N-H*K,at=S*F-M*K,Et=H*F-M*N,Ft=j*Et-D*at+q*et+y*st-I*tt+z*P;return Ft?(Ft=1/Ft,f[0]=(v*Et-i*at+u*et)*Ft,f[1]=(c*at-t*Et-L*et)*Ft,f[2]=(K*z-N*I+F*y)*Ft,f[3]=(H*I-S*z-M*y)*Ft,f[4]=(i*st-g*Et-u*tt)*Ft,f[5]=(d*Et-c*st+L*tt)*Ft,f[6]=(N*q-U*z-F*D)*Ft,f[7]=(_*z-H*q+M*D)*Ft,f[8]=(g*at-v*st+u*P)*Ft,f[9]=(t*st-d*at-L*P)*Ft,f[10]=(U*I-K*q+F*j)*Ft,f[11]=(S*q-_*I-M*j)*Ft,f[12]=(v*tt-g*et-i*P)*Ft,f[13]=(d*et-t*tt+c*P)*Ft,f[14]=(K*D-U*y-N*j)*Ft,f[15]=(_*y-S*D+H*j)*Ft,f):na.ident()},proj(n,f,d,t){return[n[0]*f+n[4]*d+n[8]*t+n[12],n[1]*f+n[5]*d+n[9]*t+n[13],n[2]*f+n[6]*d+n[10]*t+n[14],n[3]*f+n[7]*d+n[11]*t+n[15]]}};function bn(n,f,d,t=""){let c=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DShadow;
`+t+`
`,L=(S,H)=>{let M=n.createShader(S);if(n.shaderSource(M,c+H),n.compileShader(M),!n.getShaderParameter(M,n.COMPILE_STATUS)){let U=n.getShaderInfoLog(M),K=(c+H).split(`
`).map((N,F)=>F+1+": "+N).join(`
`);throw new Error("shader: "+U+`
`+K.slice(0,6e3))}return M},g=n.createProgram();if(n.attachShader(g,L(n.VERTEX_SHADER,f)),n.attachShader(g,L(n.FRAGMENT_SHADER,d)),n.linkProgram(g),!n.getProgramParameter(g,n.LINK_STATUS))throw new Error("link: "+n.getProgramInfoLog(g));let v={},i=n.getProgramParameter(g,n.ACTIVE_UNIFORMS);for(let S=0;S<i;S++){let H=n.getActiveUniform(g,S),M=H.name.replace(/\[0\]$/,"");v[M]=n.getUniformLocation(g,H.name)}let u={},_=n.getProgramParameter(g,n.ACTIVE_ATTRIBUTES);for(let S=0;S<_;S++){let H=n.getActiveAttrib(g,S);u[H.name]=n.getAttribLocation(g,H.name)}return{p:g,u:v,a:u}}function Qa(n,f,d,t,c,L,g,v=null,i){let u=n.createTexture();return n.bindTexture(n.TEXTURE_2D,u),n.texImage2D(n.TEXTURE_2D,0,t,f,d,0,c,L,v),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,g),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,g),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,i||n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,i||n.CLAMP_TO_EDGE),u}function Pa(n,f,d){let t=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,t),f&&n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,f,0),d&&n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,d,0),t}var ae=(n,f,d)=>Math.max(f,Math.min(d,n)),ue=(n,f,d)=>n+(f-n)*d;var We={lat:26.0325,lon:50.5106,start:{day:2,min:1105},hero:{tall:{tx:150,tz:560,dist:1650,yaw:.55,pitch:.66},wide:{tx:110,tz:430,dist:980,yaw:.9,pitch:.33}},land:[.6,.53,.41],desert:!0,fascia:"pit",dayTrail:!1,page:{title:"\uBC14\uB808\uC778 GP 3D \uC11C\uD0B7 \uB9F5",race:"\uBC14\uB808\uC778 \uADF8\uB791\uD504\uB9AC",circuit:"\uBC14\uB808\uC778 \uC778\uD130\uB0B4\uC154\uB110 \uC11C\uD0B7",eyebrow:"F1 R1 \xB7 2027\uB144 3\uC6D4 12\uC77C\u201314\uC77C",lead:"\uBC14\uB808\uC778 \uC778\uD130\uB0B4\uC154\uB110 \uC11C\uD0B7\uC744 \uC785\uCCB4\uB85C \uB458\uB7EC\uBCF4\uACE0, \uAD00\uB78C\uC11D\uC5D0\uC11C \uBCF4\uC774\uB294 \uBAA8\uC2B5\uC744 \uD655\uC778\uD574\uC694."},sources:n=>[["\uAC74\uBB3C",`OpenStreetMap\uC5D0 \uC62C\uB77C\uC628 \uAC74\uBB3C ${n.counts.buildings.toLocaleString("ko-KR")}\uAC1C\uC758 \uC724\uACFD\uC744 \uADF8\uB300\uB85C \uC138\uC6E0\uC5B4\uC694. \uC774 \uC9C0\uC5ED\uC740 \uC9C0\uB3C4\uC5D0 \uAC74\uBB3C \uB192\uC774\uAC00 \uC5C6\uC5B4 \uB192\uC774\uB294 \uC885\uB958\uBCC4 \uCD94\uC815\uC774\uC5D0\uC694. \uCC3D\uBB38\uC740 \uADF8\uB9BC\uC774\uC5D0\uC694.`],["\uD2B8\uB799","\uC571\uC758 \uC11C\uD0B7 \uB9F5\uACFC \uAC19\uC740 \uC2E4\uCE21 \uC88C\uD45C\uC608\uC694. \uD3ED\uC740 \uACF5\uC2DD \uBC94\uC704 14~22m \uAC00\uC6B4\uB370 14m\uB85C \uADF8\uB838\uC5B4\uC694. \uC2E4\uC81C \uC11C\uD0B7\uC758 \uACE0\uC800\uCC28 18m\uB294 \uB123\uC9C0 \uC54A\uC544 \uBC14\uB2E5\uC774 \uD3C9\uD3C9\uD574\uC694."],["\uAD00\uB78C\uC11D","OpenStreetMap\uC758 \uAC74\uBB3C \uC724\uACFD\uACFC \uC790\uB9AC\uC608\uC694. \uC88C\uC11D \uB192\uC774\uC640 \uAE30\uC6B8\uAE30, \uC9C0\uBD95 \uB192\uC774\uB294 \uCD94\uC815\uC774\uC5D0\uC694."],["\uCC9C\uB9C9 \uC9C0\uBD95\uACFC \uC0AC\uD0A4\uB974 \uD0C0\uC6CC","\uAD00\uB78C\uC11D\uACFC \uD53C\uD2B8 \uBE4C\uB529\uC758 \uCC9C\uB9C9 \uC9C0\uBD95, 8\uCE35 \uD0C0\uC6CC\uC758 \uBAA8\uC591\uC740 \uACF5\uAC1C\uB41C \uC124\uBA85\uC744 \uB530\uB77C \uADF8\uB9B0 \uADF8\uB9BC\uC774\uC5D0\uC694."],["\uC870\uBA85",`OpenStreetMap\uC5D0 \uC62C\uB77C\uC628 \uC870\uBA85\uD0D1 \uAC00\uC6B4\uB370 \uD2B8\uB799 \uB458\uB808 ${n.counts.pylons}\uAC1C\uB97C \uADF8 \uC790\uB9AC\uC5D0 \uC138\uC6E0\uC5B4\uC694. \uC2E4\uC81C \uC11C\uD0B7\uC5D0\uB294 495\uAC1C\uAC00 \uC788\uC5B4\uC694. \uB192\uC774 25m\uB294 \uCD94\uC815\uC774\uC5D0\uC694.`],["\uB2E4\uB978 \uB808\uC774\uC544\uC6C3","\uC544\uC6B0\uD130, \uC774\uB108, \uC778\uB4C0\uC5B4\uB7F0\uC2A4, \uD328\uB3C5 \uC11C\uD0B7\uACFC \uC624\uBC8C, \uB4DC\uB798\uADF8 \uC2A4\uD2B8\uB9BD, \uCE74\uD305 \uC11C\uD0B7\uC758 \uD3EC\uC7A5\uBA74\uC740 OpenStreetMap \uC9C0\uB3C4 \uADF8\uB9BC\uC5D0\uC11C \uC911\uC2EC\uC120\uC744 \uC77D\uC5B4 \uADF8\uB838\uC5B4\uC694. \uD3ED\uC740 \uCD94\uC815\uC774\uC5D0\uC694."],["\uB545","\uBAA8\uB798\uBC2D, \uC8FC\uCC28\uC7A5, \uC5F0\uBABB, \uD480\uBC2D\uC740 OpenStreetMap\uC5D0 \uC62C\uB77C\uC628 \uBAA8\uC591\uC774\uC5D0\uC694. \uD328\uB3C5 \uD3EC\uC7A5\uBA74\uACFC \uBA54\uC778 \uADF8\uB79C\uB4DC\uC2A4\uD0E0\uB4DC \uB4A4 \uAD11\uC7A5\uC758 \uD14C\uB450\uB9AC\uB294 \uAC74\uBB3C \uC120\uC5D0 \uB9DE\uCDB0 \uADF8\uB838\uC5B4\uC694."],["\uD574\uC640 \uD558\uB298","\uC0AC\uD0A4\uB974\uC758 \uADF8 \uB0A0\uC9DC\uC640 \uC2DC\uAC01\uC73C\uB85C \uD574\uC758 \uC704\uCE58\uB97C \uACC4\uC0B0\uD588\uC5B4\uC694. \uAD6C\uB984\uC740 \uADF8\uB9BC\uC774\uACE0, \uB0A0\uC528\uC640 \uB2EC\uC740 \uB123\uC9C0 \uC54A\uC558\uC5B4\uC694."],["\uC138\uC158 \uC2DC\uAC01","formula1.com 2027 \uACBD\uAE30 \uD398\uC774\uC9C0\uC758 \uBC14\uB808\uC778 \uC2DC\uAC04\uC774\uC5D0\uC694. \uBC14\uB014 \uC218 \uC788\uC5B4\uC694."],["\uC2A4\uD06C\uB9B0, \uB9E4\uC810, \uAC8C\uC774\uD2B8","2027 \uAD00\uB78C \uC548\uB0B4\uB3C4\uAC00 \uC544\uC9C1 \uC5C6\uC5B4 \uB123\uC9C0 \uC54A\uC558\uC5B4\uC694."],["\uB7F0\uC624\uD504\uC640 \uBC29\uD638\uBCBD",`\uCF54\uB108 \uBC14\uAE65 \uD3EC\uC7A5\uBA74\uC740 \uCD94\uC815\uC774\uC5D0\uC694. \uC9C0\uB3C4\uC5D0 \uADF8\uB824\uC9C4 \uD480\uBC2D, \uBAA8\uB798\uBC2D, \uB3C4\uB85C, \uAC74\uBB3C\uC744 \uB9CC\uB0A0 \uB54C\uAE4C\uC9C0 \uCD5C\uB300 48m\uB85C \uADF8\uB838\uC5B4\uC694. \uB113\uC740 \uACF3 \uB05D\uC758 \uD0C0\uC774\uC5B4 \uBC29\uD638\uBCBD ${(n.counts.runoff?n.counts.runoff.barrier_m:0).toLocaleString("ko-KR")}m\uC640 \uADF8 \uB4A4 \uAD11\uACE0\uD310\uB3C4 \uADF8\uB9BC\uC774\uC5D0\uC694.`],["\uCC28 \uBAA8\uD615","F1 2026 concept \xB7 polygon model \xB7 \uB9CC\uB4E0 \uC774 Qvist_designs \xB7 CC BY 4.0 \xB7 sketchfab.com/3d-models/ea3bde709b1e4dc9b0ec8557d106ed42 \xB7 \uBD80\uD488 \uB098\uB204\uAE30 filan214 \xB7 \uC904\uC774\uAE30 BadCodes \xB7 Gantry\uC5D0\uC11C \uC88C\uD45C\uC640 \uB3C4\uC0C9\uC744 \uBC14\uAFB8\uACE0 \uBA3C \uCC28\uC6A9\uC73C\uB85C \uB354 \uC904\uC600\uC5B4\uC694."],["\uCC28, \uAD00\uC911, \uB098\uBB34","\uB2EC\uB9AC\uB294 \uCC28\uC758 \uC6C0\uC9C1\uC784\uACFC \uAD00\uC911, \uAC78\uC5B4 \uB2E4\uB2C8\uB294 \uC0AC\uB78C, \uD2B8\uB799 \uC606 \uBCBD\uACFC \uD39C\uC2A4, \uAD11\uACE0\uD310\uC740 \uADF8\uB9BC\uC774\uC5D0\uC694. \uC2E4\uC81C \uAE30\uB85D\uC774\uB098 \uC704\uCE58\uAC00 \uC544\uB2C8\uC5D0\uC694. \uB098\uBB34\uB294 OpenStreetMap\uC5D0 \uC62C\uB77C\uC628 \uC790\uB9AC\uC5D0 \uC138\uC6E0\uACE0 \uB300\uCD94\uC57C\uC790 \uBAA8\uC591\uC740 \uADF8\uB9BC\uC774\uC5D0\uC694. \uAD11\uACE0\uD310\uC5D0\uB294 Gantry \uB85C\uACE0\uC640 \uBB38\uAD6C\uB97C \uB123\uC5C8\uC5B4\uC694."],["\uC9C0\uB3C4 \uC790\uB8CC","\xA9 OpenStreetMap \uAE30\uC5EC\uC790 \xB7 OpenFreeMap 2026\uB144 11\uC6D4 22\uC77C\uD310 \xB7 openstreetmap.org \uC9C0\uB3C4 \uADF8\uB9BC 2026\uB144 12\uC6D4 17\uC77C"]]};var vs=`
uniform mat4 uVP;
uniform vec3 uCam;
uniform vec3 uSunDir;
uniform vec3 uSunCol;
uniform vec3 uAmbSky;
uniform vec3 uAmbGnd;
uniform vec3 uFogCol;
uniform float uFogDen;
uniform float uFogFar;
uniform float uNight;
uniform float uFlood;
uniform float uTime;
uniform float uMirY;
uniform sampler2D uLight;
uniform vec4 uBox;
uniform sampler2DShadow uShadow;
uniform mat4 uShadowMat;
uniform vec2 uShadowP;
uniform vec3 uSkyZen;
uniform vec3 uSkyHor;
uniform vec3 uSkyHor2;
uniform vec3 uSunGlow;

const vec3 FLOODC = vec3(1.0, 0.975, 0.93);
const vec3 STREETC = vec3(1.0, 0.83, 0.62);

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
vec3 toLin(vec3 c){ return c * (c * (c * 0.305306011 + 0.682171111) + 0.012522878); }

// x: flood, y: street glow, z: ground AO, w: inside-the-map mask
vec4 lightField(vec2 xz){
  vec2 uv = (xz - uBox.xy) * uBox.zw;
  vec2 e = smoothstep(vec2(0.0), vec2(0.04), uv) * smoothstep(vec2(0.0), vec2(0.04), 1.0 - uv);
  float m = e.x * e.y;
  vec4 t = texture(uLight, uv);
  return vec4(t.r * m, t.g * m, mix(1.0, t.b, m), m);
}
float shadowAt(vec3 wp, vec3 n){
  if (uShadowP.x < 0.5) return 1.0;
  vec4 sp = uShadowMat * vec4(wp + n * uShadowP.y * 1.6, 1.0);
  vec3 s = sp.xyz * 0.5 + 0.5;
  if (s.x < 0.002 || s.x > 0.998 || s.y < 0.002 || s.y > 0.998 || s.z > 1.0) return 1.0;
  s.z -= 0.00035;
  float t = uShadowP.x > 1.5 ? 0.7 / 4096.0 : 0.7 / 2048.0;
#ifdef HQ
  float r = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) r += texture(uShadow, vec3(s.xy + vec2(float(x), float(y)) * t, s.z));
  return r / 9.0;
#else
  return 0.25 * (texture(uShadow, vec3(s.xy + vec2(-t, -t), s.z)) + texture(uShadow, vec3(s.xy + vec2(t, -t), s.z)) + texture(uShadow, vec3(s.xy + vec2(-t, t), s.z)) + texture(uShadow, vec3(s.xy + vec2(t, t), s.z)));
#endif
}
// horizon colour: warm toward the sun, cool on the far side
vec3 horAt(vec3 d){
  vec2 a = normalize(d.xz + vec2(1e-5)), b = normalize(uSunDir.xz + vec2(1e-5));
  float s = max(dot(a, b), 0.0);
  return mix(uSkyHor2, uSkyHor, s * s);
}
vec3 skyColor(vec3 d){
  float h = max(d.y, 0.0);
  vec3 c = mix(horAt(d), uSkyZen, 1.0 - exp(-h * 3.2));
  float sd = max(dot(d, uSunDir), 0.0);
  c += uSunGlow * (pow(sd, 6.0) * 0.22 + pow(sd, 48.0) * 0.55);
  c += vec3(0.30, 0.19, 0.11) * uNight * exp(-h * 7.0) * 0.10;
  return c;
}
vec3 fog(vec3 c, vec3 wp){
  float d = distance(wp, uCam);
  float f = max(1.0 - exp(-d * uFogDen), smoothstep(7000.0 * uFogFar, 13000.0 * uFogFar, d));   // uFogFar > 1 when the camera looks down from far above
  return mix(c, mix(horAt(wp - uCam), uSkyZen, 0.20), f);
}
`,Vn=`
layout(location=0) in vec4 aPos;
layout(location=1) in vec3 aNrm;
layout(location=2) in float aKind;
layout(location=3) in vec4 aCol;
out vec3 vW; out vec3 vN; out vec3 vC; out float vU; out vec2 vRaw;
flat out float vKind; flat out float vSeed;
invariant gl_Position;
void main(){
  vec3 p = aPos.xyz * 0.1;
  p.y *= uMirY;
  vW = p; vN = vec3(aNrm.x, aNrm.y * uMirY, aNrm.z); vC = toLin(aCol.rgb); vU = aPos.w * 0.1; vRaw = aCol.rg;
  vKind = aKind; vSeed = aCol.a;
  gl_Position = uVP * vec4(p, 1.0);
}`,Hn=`
in vec3 vW; in vec3 vN; in vec3 vC; in float vU; in vec2 vRaw;
flat in float vKind; flat in float vSeed;
uniform float uCrowd;
uniform float uStand[17];
uniform float uRowH[17];
uniform vec4 uNear;        // xyz: where the 3D seats are centred, w: their radius (0 = none)
uniform float uStage[7];   // 1 while an act is on that stage
uniform vec2 uSig;         // x: start lights on, y: track is live (marshal lights green)
uniform sampler2D uAds;    // Gantry boards: 8 rows, each 12 m x 0.9 m
out vec4 o;
vec3 adTex(float row, float u, float v){ return toLin(texture(uAds, vec2(u, (row + 1.0 - clamp(v, 0.035, 0.965)) / 8.0)).rgb); }
float aaStep(float e, float x){ float w = fwidth(x) * 0.7 + 1e-5; return smoothstep(e - w, e + w, x); }
float bandf(float a, float b, float x){ return aaStep(a, x) * (1.0 - aaStep(b, x)); }
vec3 hue(float h){ return clamp(abs(fract(h + vec3(0.0, 0.6667, 0.3333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0); }
void main(){
  vec3 N = normalize(vN);
  float y = abs(vW.y);
  vec4 lf = lightField(vW.xz);
  vec3 alb = vC; vec3 emis = vec3(0.0); vec3 specW = vec3(0.0);
  float ao = mix(lf.z, 1.0, clamp(y / 24.0, 0.0, 1.0));
  float floodK = 1.0;
  if (vKind < 0.5) {
    float seed = vSeed;
    vec2 wuv = vec2(vU / 3.0, y / 3.6);
    float flr = floor(wuv.y); vec2 f = fract(wuv);
    float fwx = fwidth(wuv.x), fwy = fwidth(wuv.y);
    float d1 = 1.0 - smoothstep(0.14, 0.42, max(fwx, fwy));
    float dB = 1.0 - smoothstep(0.30, 0.85, fwy);
    float wmask = smoothstep(0.10, 0.17, f.x) * smoothstep(0.90, 0.83, f.x);
    float band = smoothstep(0.24, 0.32, f.y) * smoothstep(0.88, 0.80, f.y);
    float gl = mix(0.34, mix(0.66, wmask, d1) * band, dB);
    alb = mix(alb, alb * vec3(0.40, 0.48, 0.58), gl * 0.7);
    // night: runs of lit rooms along each floor (long runs = offices, single bays = flats)
    float office = step(0.45, fract(seed * 7.31));
    float segLen = mix(1.0, 5.0, office);
    float sg = floor((floor(wuv.x) + floor(hash(vec2(flr, seed * 19.3)) * 16.0)) / segLen);   // whole windows: a run of lit rooms never cuts a pane in two
    float r = hash(vec2(sg, flr) + seed * 91.7);
    float floorOn = mix(1.0, step(0.38, hash(vec2(flr * 1.37, seed * 57.3))), office);
    float litFrac = mix(0.20, 0.50, fract(seed * 3.17));
    float lit = step(1.0 - litFrac, r) * floorOn;
    float eMean = litFrac * mix(1.0, 0.62, office) * 0.52 * 0.72;
    float eFine = lit * band * mix(0.72, wmask, d1);
    float dS = 1.0 - smoothstep(0.35, 1.0, fwx / segLen);
    // far away: no flat fill, a slow patchwork instead (still far below pixel size when it fades out)
    float dM = 1.0 - smoothstep(0.08, 0.40, fwy);
    float patchK = 0.45 + 1.1 * hash(floor(vec2(wuv.x / 9.0, wuv.y / 5.0)) + seed * 41.0);
    float e = mix(eMean * mix(0.85, patchK, dM), eFine, dB * dS);
    vec3 wc = mix(vec3(1.0, 0.80, 0.56), vec3(0.80, 0.90, 1.0), step(0.6, fract(seed * 13.7)));
    wc = mix(wc, vec3(1.0, 0.70, 0.40), step(0.85, fract(r * 5.3)) * 0.6);
#ifdef HQ
    // rooms behind the lit windows (a box per window, seen through the glass), and the sky in the dark panes
    vec3 Vd = normalize(vW - uCam); vec3 Tw = normalize(vec3(N.z, 0.0, -N.x));
    vec3 dr = vec3(dot(Vd, Tw) / 3.0, Vd.y * uMirY / 3.6, max(-dot(Vd, N), 0.02) / 4.5);
    vec2 tx = (step(0.0, dr.xy) - f) / (dr.xy + sign(dr.xy) * 1e-4 + 1e-5);
    float tr = min(min(tx.x, tx.y), 1.0 / dr.z);
    vec3 hp = vec3(f + dr.xy * tr, dr.z * tr);
    float back = step(0.999, hp.z), ceilK = step(0.999, hp.y) * (1.0 - back), floorK = step(hp.y, 0.001) * (1.0 - back);
    float rh = hash(vec2(floor(wuv.x), flr) + seed * 3.0);
    vec3 room = mix(vec3(0.82, 0.78, 0.70), vec3(0.60, 0.66, 0.74), step(0.5, rh));   // walls
    room *= mix(0.55, 1.0, back) * (1.0 - 0.35 * hp.z) * mix(0.42, 1.0, smoothstep(0.0, 0.85, hp.y));
    room *= mix(1.0, 0.55, step(0.72, fract(rh * 13.0)) * step(hp.x, 0.5 + 0.3 * (fract(rh * 29.0) - 0.5)));   // a blind half down, a dark corner
    room = mix(room, vec3(1.25), ceilK * (1.0 - smoothstep(0.15, 0.45, abs(hp.x - 0.5))) * smoothstep(0.15, 0.3, hp.z) * (1.0 - smoothstep(0.6, 0.8, hp.z)));   // ceiling light
    room = mix(room, room * 0.45, floorK);
    room = mix(room, room * 0.62, back * step(hp.y, 0.38) * step(0.5, fract(rh * 7.0)));   // furniture along the back wall
    float roomK = d1 * dB * (1.0 - smoothstep(0.02, 0.10, max(fwx, fwy))) * (1.0 - smoothstep(0.55, 0.85, abs(dot(Vd, Tw))));
    emis = mix(emis, wc * room * lit * band * wmask * uNight * (0.55 + 0.6 * fract(r * 7.7)) * 0.85, roomK);
    float fresW = 0.04 + 0.96 * pow(clamp(1.0 - dot(-Vd, N), 0.0, 1.0), 5.0);   // clamped: two unit vectors can multiply to a hair over 1, and pow of a negative number is not a number
    vec3 Rw = reflect(Vd, N); Rw.y = abs(Rw.y);
    specW = skyColor(Rw) * fresW * gl * (1.0 - lit * uNight * 0.7) * 0.85;
#endif
    float pitB = step(0.99, vSeed);   // the pit building: dark cladding, a lit band of suites on every floor, garages open below
    emis = wc * e * uNight * (0.55 + 0.6 * fract(r * 7.7));
    if (pitB > 0.5) {
      float mul = smoothstep(0.015, 0.045, f.x) * smoothstep(0.985, 0.955, f.x);
      float strip = smoothstep(0.30, 0.36, f.y) * smoothstep(0.84, 0.78, f.y);
      float suite = 0.42 + 0.50 * hash(vec2(floor(wuv.x / 2.0), flr + 3.0));
      alb = mix(vec3(0.15, 0.16, 0.18), vec3(0.05, 0.07, 0.10), mix(0.5, strip * mix(0.9, mul, d1), dB));
      emis = vec3(1.0, 0.84, 0.62) * suite * mix(0.40, strip * mix(0.9, mul, d1), dB) * uNight * 0.85;
    }
    ao *= mix(0.78, 1.0, smoothstep(0.0, 9.0, y));
    // street level: shop fronts under a fascia, some bays plain wall (a drawing, like the window lights)
    float bay = vU / 5.2, bfw = fwidth(bay);
    if (y < 4.6 && bfw < 0.6) {
      float bf = fract(bay), bi = floor(bay);
      float sl = (1.0 - smoothstep(0.25, 0.6, bfw)) * (1.0 - smoothstep(4.2, 4.5, y));
      float open = max(step(0.38, hash(vec2(bi, seed * 31.0))), pitB);
      float glass = bandf(0.07, 0.93, bf) * smoothstep(0.35, 0.55, y) * (1.0 - smoothstep(3.25, 3.40, y)) * open;
      float mull = 1.0 - 0.6 * bandf(0.48, 0.52, fract(bf * 3.0));
      vec3 shop = mix(mix(vec3(1.0, 0.80, 0.55), vec3(0.78, 0.90, 1.0), step(0.72, hash(vec2(bi, seed * 77.0)))), vec3(0.95, 0.93, 0.88), pitB);
      alb = mix(alb, mix(alb, vec3(0.045, 0.055, 0.065), glass * 0.85), sl);
      float fascia = smoothstep(3.42, 3.50, y) * (1.0 - smoothstep(4.02, 4.10, y)) * open;
      alb = mix(alb, mix(alb, hue(hash(vec2(bi, seed * 5.0))) * mix(0.22, 0.45, pitB) + 0.04, fascia * 0.8${We.fascia==="pit"?" * pitB), sl);   // coloured fronts on the pit garages only: this is not a shopping street":"), sl);"}
      emis = mix(emis, shop * glass * mix(mull, 1.0, pitB) * uNight * 0.50 * mix(0.55 + 0.45 * hash(vec2(bi * 3.0, seed)), 1.0, pitB), sl);
    }
  } else if (vKind < 1.5) {
    ao = mix(lf.z, 1.0, 0.7);
    float rl = 1.0 - smoothstep(0.10, 0.45, fwidth(vW.x / 3.0));
    alb *= 0.92 + 0.10 * vnoise(vW.xz * 0.21) + 0.05 * rl * (hash(floor(vW.xz / 3.0)) - 0.5);
  } else if (vKind < 2.5) {
    ao = 0.5;
  } else if (vKind < 4.5) {
    int si = int(vSeed * 255.0 + 0.5);
    float st = uStand[si];
    if (vKind < 3.5) {
      vec3 seatCol = vec3(0.035, 0.050, 0.085), deckCol = vec3(0.30, 0.31, 0.33);
      float nearK = uNear.w > 0.5 ? smoothstep(uNear.w - 1.2, uNear.w + 1.2, distance(vW, uNear.xyz)) : 1.0;
      float su = vU / 0.52, sf = fract(su), sid = floor(su);
      float rowI = floor(vRaw.y * 255.0 + 0.5);   // whole number: a hash of an interpolated value would flicker
      float aisle = step(mod(sid + 9.0, 18.0), 1.5);
      if (N.y * uMirY > 0.5) {
        float t = vRaw.x;
        float dS = 1.0 - smoothstep(0.30, 0.90, fwidth(su));
        float seat = smoothstep(0.10, 0.16, t) * smoothstep(0.99, 0.95, t) * mix(0.86, smoothstep(0.06, 0.12, sf) * smoothstep(0.94, 0.88, sf), dS);
        seat *= (1.0 - aisle) * nearK;
        // worn concrete deck with a painted nosing on every step, brighter in the aisles
        float grain = hash(vec2(floor(vU * 6.0), rowI));
        deckCol *= 0.93 + 0.12 * grain;
        float nose = (1.0 - smoothstep(0.05, 0.09, t)) * (1.0 - smoothstep(0.03, 0.12, fwidth(t)));
        deckCol = mix(deckCol, mix(vec3(0.46, 0.47, 0.48), vec3(0.80, 0.80, 0.78), aisle), nose * mix(0.35, 0.9, aisle) * mix(1.0, aisle, nearK));
        alb = mix(deckCol, seatCol, seat);
        float h = hash(vec2(sid, rowI + float(si) * 13.0));
        float occ = step(1.0 - mix(0.10, 0.90, uCrowd), h);
        vec3 shirt = mix(vec3(0.42, 0.07, 0.06), vec3(0.62, 0.62, 0.66), step(0.35, fract(h * 7.0)));
        shirt = mix(shirt, vec3(0.05, 0.10, 0.30), step(0.70, fract(h * 13.0)));
        shirt = mix(shirt, vec3(0.62, 0.36, 0.05), step(0.90, fract(h * 29.0)));
        float person = occ * smoothstep(0.22, 0.30, t) * smoothstep(0.98, 0.92, t) * mix(0.84, smoothstep(0.10, 0.18, sf) * smoothstep(0.90, 0.82, sf), dS);
        shirt = mix(shirt, vec3(0.05, 0.035, 0.03), smoothstep(0.66, 0.72, t) * (1.0 - smoothstep(0.90, 0.96, t)) * 0.75 * dS);   // heads
        float farK = uNear.w > 0.5 ? nearK : smoothstep(14.0, 40.0, distance(vW, uCam));
        float calm = smoothstep(0.45, 1.6, fwidth(su));
        shirt = mix(shirt, vec3(0.30, 0.20, 0.20) * (0.8 + 0.4 * hash(vec2(floor(sid / 5.0), floor(rowI / 3.0)))), calm * 0.75);
        alb = mix(alb, shirt, mix(person, occ * 0.62, calm) * farK * (1.0 - aisle) * 0.92);
      } else {
        // riser: seat backs seen from the front once the 3D seats end, bare concrete in the aisles and up close
        alb = mix(deckCol * 0.72, seatCol * 0.8, (1.0 - aisle) * nearK);
        float h = hash(vec2(sid, rowI + float(si) * 13.0));
        float occ = step(1.0 - mix(0.10, 0.90, uCrowd), h);
        vec3 shirt = mix(vec3(0.42, 0.07, 0.06), vec3(0.62, 0.62, 0.66), step(0.35, fract(h * 7.0)));
        shirt = mix(shirt, vec3(0.05, 0.10, 0.30), step(0.70, fract(h * 13.0)));
        shirt = mix(shirt, vec3(0.62, 0.36, 0.05), step(0.90, fract(h * 29.0)));
        float dS = 1.0 - smoothstep(0.30, 0.90, fwidth(su));
        float calm = smoothstep(0.45, 1.6, fwidth(su));
        shirt = mix(shirt, vec3(0.30, 0.20, 0.20) * (0.8 + 0.4 * hash(vec2(floor(sid / 5.0), floor(rowI / 3.0)))), calm * 0.75);
        // seen from the front: a body below, a head above, the seat back showing between people
        float rv = fract((y - 1.6) / uRowH[si]);
        float isHead = step(0.64, rv);
        vec3 pc = mix(shirt * (0.50 + 0.50 * rv / 0.64), mix(vec3(0.030, 0.024, 0.020), vec3(0.20, 0.13, 0.10), step(0.6, fract(h * 53.0))), isHead);
        float pm = mix(smoothstep(0.10, 0.18, sf) * smoothstep(0.90, 0.82, sf), smoothstep(0.28, 0.36, sf) * smoothstep(0.72, 0.64, sf), isHead);
        alb = mix(alb, mix(pc, shirt * 0.8, calm), mix(occ, occ * 0.62, calm) * (1.0 - aisle) * nearK * mix(0.80, pm, dS) * 0.92);
      }
      ao = 1.0;
    }
    if (vKind > 3.5) {
      // back and side walls: cladding panels over the scaffold, a darker band under the top row
      vec2 q = vec2(vU / 2.4, y / 2.0); vec2 g = abs(fract(q) - 0.5); float fw = max(fwidth(q.x), fwidth(q.y));
      float lod = 1.0 - smoothstep(0.05, 0.35, fw);
      alb *= 1.0 - lod * (0.30 * smoothstep(0.47 - fw, 0.49, max(g.x, g.y)) - 0.10 * (hash(floor(q) + float(si)) - 0.5));
      alb = mix(alb, vec3(0.045, 0.065, 0.12), 0.72 * smoothstep(1.2, 1.5, y));
      alb = mix(alb, vec3(0.30, 0.31, 0.33), step(y, 1.2) * 0.5);
    }
    if (st > 1.5) alb *= 0.45;
    else if (st > 0.5) { alb = mix(alb, vec3(1.0, 0.80, 0.36), 0.45); emis += vec3(1.0, 0.80, 0.42) * (0.06 + 0.16 * uNight); }
    floodK = 1.1;
  } else if (vKind < 5.5) {
    // concrete blocks: a joint every 4 m, dirt creeping up from the road, scuffs
    float bl = 1.0 - smoothstep(0.10, 0.5, fwidth(vU));
    alb *= 0.92 + 0.08 * step(0.5, fract(vU / 8.0));
    alb *= 1.0 - bl * 0.45 * bandf(0.0, 0.012, fract(vU / 4.0));
    alb *= mix(0.70, 1.0, smoothstep(0.0, 0.35, y)) * (0.90 + 0.14 * vnoise(vec2(vU * 0.9, y * 5.0)));
    alb = mix(alb, vec3(0.03), bl * 0.35 * smoothstep(0.62, 0.70, vnoise(vec2(vU * 0.35, 3.0))) * bandf(0.25, 0.55, y));
    floodK = 1.3;
  } else if (vKind < 6.5) {
    floodK = 0.9;
  } else if (vKind < 7.5) {
    // the wheel: rim and capsules carry their own lights
    float rim = step(vSeed, 0.002) + 0.5 * step(0.002, vSeed) * step(vSeed, 0.006);
    emis = vec3(0.55, 0.72, 1.0) * uNight * rim * 1.6;
    floodK = 0.0; ao = 1.0;
  } else if (vKind < 8.5) {
    float lane = 1.0 - smoothstep(0.0, 0.25, abs(fract(vU / 9.0) - 0.5) - 0.44);
    alb *= 0.96 + 0.04 * lane;
    emis = alb * vec3(1.0, 0.90, 0.74) * uNight * 0.85;
    floodK = 0.0; ao = 1.0;
  } else if (vKind < 9.5) {
    floodK = 0.4; ao = mix(0.6, 1.0, clamp(N.y + 1.0, 0.0, 1.0));
  } else if (vKind < 10.5) {
    // printed trackside board: Gantry lock-up and lines (12 m per panel group)
    float sty = floor(vSeed * 255.0 + 0.5);
    float v = clamp((y - vRaw.x * 25.5) / max(vRaw.y * 25.5, 0.1), 0.0, 1.0);   // colour.r/g carry the board's base height and height
    alb = adTex(sty, fract(vU / 12.0), v) * 0.92 + 0.012;
    float lod = 1.0 - smoothstep(0.10, 0.45, fwidth(vU / 2.4));
    alb *= 1.0 - 0.35 * bandf(0.0, 0.012, fract(vU / 4.0)) * lod;   // panel joints
    floodK = 1.25; ao = 1.0;
  } else if (vKind < 11.5) {
    float sd = floor(vSeed * 255.0 + 0.5);
    alb = vec3(0.012);
    vec3 led;
    if (sd < 6.5) {
      // LED perimeter board: every board shows the same Gantry spot, drifting slowly; a new one wipes up every 7 s
      float tt = uTime / 7.0 + 0.3, ci = mod(floor(tt), 6.0), ph = fract(tt);
      float v = clamp((y - 1.0) / 0.9, 0.0, 1.0), u = fract(vU / 12.0 - uTime * 0.012);
      vec3 cur = adTex(ci, u, v), prev = adTex(mod(ci + 5.0, 6.0), u, v);
      led = mix(prev, cur, 1.0 - aaStep(smoothstep(0.0, 0.09, ph) * 1.04, v)) * 0.80 + 0.004;
    } else if (sd < 7.5) {
      // big screen: a picture area and a timing tower, shapes only
      float u = vU / 10.0, v = clamp((y - 4.2) / 5.6, 0.0, 1.0);
      float t = uTime * 0.07;
      // the picture: sky, a stand, the track with a kerb, a car going past
      vec3 pic = mix(vec3(0.42, 0.52, 0.66), vec3(0.16, 0.30, 0.58), smoothstep(0.55, 1.0, v));
      pic = mix(pic, vec3(0.16, 0.17, 0.20) + 0.10 * hash(floor(vec2(u * 60.0 + t * 30.0, v * 40.0))), bandf(0.44, 0.60, v));
      pic = mix(pic, vec3(0.075, 0.078, 0.085), 1.0 - aaStep(0.44, v));
      pic = mix(pic, mix(vec3(0.70, 0.07, 0.05), vec3(0.80), step(0.5, fract(u * 14.0 + t * 30.0))), bandf(0.40, 0.44, v));
      float cx = fract(t * 1.7) * 1.5 - 0.25, cu = (u - cx) * 4.2, cv = (v - 0.27) * 9.0;
      float car = (1.0 - smoothstep(0.80, 0.95, max(abs(cu), abs(cv) * 2.2))) + (1.0 - smoothstep(0.20, 0.28, length(vec2(abs(cu) - 0.55, cv + 0.42))));
      pic = mix(pic, mix(vec3(0.72, 0.06, 0.05), vec3(0.02), step(cv, -0.36)), clamp(car, 0.0, 1.0) * step(0.22, u));
      float rowv = fract(v * 12.0), ri = floor(v * 12.0);
      vec3 tower = vec3(0.02, 0.025, 0.035);
      tower = mix(tower, hue(hash(vec2(ri, 5.0))) * 0.7, bandf(0.035, 0.055, u) * bandf(0.2, 0.8, rowv));
      tower = mix(tower, vec3(0.60), bandf(0.07, 0.07 + 0.10 * (0.5 + 0.5 * hash(vec2(ri, 9.0))), u) * bandf(0.35, 0.65, rowv));
      led = mix(pic, tower, step(u, 0.22) * bandf(0.08, 0.92, v)) * mix(0.55, 1.0, uSig.y);
      // between pictures: the Gantry spot (lock-up, then a line of copy under it)
      float st = uTime / 8.0, sp = step(2.0, mod(floor(st), 3.0));
      if (sp > 0.5 || uSig.y < 0.5) {
        vec3 spot = vec3(0.0013);
        float lu = (u - 0.5) / 0.86 * 0.56 + 0.5, lv = (v - 0.50) / 0.20;
        if (lv > 0.0 && lv < 1.0 && lu > 0.22 && lu < 0.78) spot = adTex(0.0, lu, lv);
        float cu = (u - 0.5) / 0.92 * 0.80 + 0.5, cv2 = (v - 0.27) / 0.13;
        float which = mod(floor(st / 3.0), 2.0) < 0.5 ? 2.0 : 3.0;
        if (cv2 > 0.0 && cv2 < 1.0 && cu > 0.10 && cu < 0.90) spot = max(spot, adTex(which, cu, cv2) * 0.8);
        led = spot;
      }
    } else {
      // stage wall: off between acts, a moving wash of colour while one is on
      int ix = int(clamp(sd - 8.0, 0.0, 6.0));
      float on = uStage[ix];
      float t = uTime * 0.25 + float(ix) * 1.7;
      float bars = 0.5 + 0.5 * sin(vU * 0.9 + sin(t * 2.0 + y * 0.35) * 2.2);
      vec3 wash = mix(hue(t * 0.21 + 0.55), hue(t * 0.21 + 0.92), bars) * (0.55 + 0.45 * sin(y * 0.8 - t * 5.0));
      led = mix(vec3(0.010, 0.014, 0.030), wash * 1.25, on);
    }
    float px = 1.0 - smoothstep(0.25, 0.6, fwidth(vU * 6.0));
    led *= mix(1.0, 0.78 + 0.22 * step(0.25, fract(vU * 6.0)) * step(0.25, fract(y * 6.0)), px);
    emis = led * (0.9 + 0.35 * uNight);
    floodK = 0.15; ao = 1.0;
  } else if (vKind < 12.5) {
    // tent roof: daylight on the outside, the stall lights glow through it at night
    float inner = step(0.002, vSeed);
    alb *= mix(1.0, 0.82, inner);
    emis = vec3(1.0, 0.86, 0.64) * uNight * mix(0.16, 0.50, inner);
    floodK = 0.8; ao = 1.0;
  } else if (vKind < 13.5) {
    emis = alb * STREETC * uNight * 0.55 * smoothstep(4.5, 0.5, y);
    floodK = 0.9; ao = mix(0.75, 1.0, clamp(y / 2.5, 0.0, 1.0));
  } else if (vKind < 14.5) {
    float rp = sin(dot(vW.xz, vec2(5.1, 4.3)) + y * 2.2 - uTime * 5.5 + vSeed * 900.0);
    alb *= 0.80 + 0.20 * rp;
    floodK = 1.2; ao = 1.0;
  } else {
    float sd = floor(vSeed * 255.0 + 0.5);
    alb = vec3(0.02);
    if (sd < 0.5) {
      float v = fract((y - 5.65) / 0.85 * 2.0);
      emis = vec3(1.0, 0.045, 0.02) * (0.03 + 3.2 * uSig.x) * smoothstep(0.46, 0.34, abs(v - 0.5));
    } else {
      emis = mix(vec3(0.02), vec3(0.08, 1.0, 0.25) * 2.4, uSig.y);
    }
    floodK = 0.0; ao = 1.0;
  }
  float ndl = max(dot(N, uSunDir), 0.0);
  float sh = ndl > 0.0 ? shadowAt(vW, N) : 1.0;
  vec3 hemi = mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5);
  vec3 col = alb * (uSunCol * ndl * sh + hemi * ao * mix(0.82, 1.0, sh));
  float fl = lf.x * uFlood * exp(-max(y - 3.0, 0.0) / 15.0) * (0.50 + 0.50 * max(N.y, 0.0)) * floodK;
  col += alb * FLOODC * fl * 2.6;
  float stl = lf.y * uNight * exp(-y / 11.0) * (0.55 + 0.45 * max(N.y, 0.0));
  col += alb * STREETC * stl * 0.55;
  col += emis + specW;
  o = vec4(fog(col, vW), 1.0);
}`,bs=`
layout(location=0) in vec2 aPos;
layout(location=1) in vec4 aCol;
out vec3 vW; out vec3 vC; flat out float vKind;
uniform float uY;
void main(){
  vec3 p = vec3(aPos.x * 0.1, uY, aPos.y * 0.1);
  vW = p; vC = toLin(aCol.rgb); vKind = aCol.a * 255.0;
  gl_Position = uVP * vec4(p, 1.0);
}`,co=`
layout(location=0) in vec2 aPos;
out vec3 vW; out vec3 vC; flat out float vKind;
uniform vec3 uLand;
void main(){
  vec3 p = vec3(aPos.x, 0.0, aPos.y);
  vW = p; vC = uLand; vKind = 9.0;
  gl_Position = uVP * vec4(p, 1.0);
}`,Wn=`
in vec3 vW; in vec3 vC; flat in float vKind;
uniform vec3 uOut;
out vec4 o;
void main(){
  vec4 lf = lightField(vW.xz);
  vec3 alb = vC;
  float big = vnoise(vW.xz * 0.045);
  if (vKind < 0.5) {
    // grass: patchy at two scales
    alb *= 0.80 + 0.26 * big + 0.16 * vnoise(vW.xz * 0.6);
    float gl = 1.0 - smoothstep(0.08, 0.5, fwidth(vW.x * 4.0));
    alb *= 1.0 + gl * 0.16 * (hash(floor(vW.xz * 4.0)) - 0.5);
${We.desert?`  } else if (vKind > 8.5 || (vKind > 3.5 && vKind < 4.5)) {
    // desert ground and sand: wind-blown patches at three scales, no joints
    float fwd = fwidth(vW.x);
    alb *= 0.84 + 0.20 * big + 0.12 * vnoise(vW.xz * 0.31);
    alb *= 1.0 + 0.07 * (vnoise(vW.xz * 1.7) - 0.5) * (1.0 - smoothstep(0.10, 0.45, fwd)) + 0.05 * (vnoise(vW.xz * 6.0) - 0.5) * (1.0 - smoothstep(0.03, 0.12, fwd));
  } else if (vKind < 1.5) {
`:`  } else if (vKind < 1.5 || vKind > 8.5) {
`}    // paving slabs (smaller on the footpaths than on the open ground)
    float sz = vKind < 1.5 ? 1.2 : 3.0;
    vec2 q = vW.xz / sz; vec2 g = abs(fract(q) - 0.5); float fw = max(fwidth(q.x), fwidth(q.y));
    float lod = 1.0 - smoothstep(0.06, 0.40, fw);
    float joint = smoothstep(0.485 - fw, 0.495, max(g.x, g.y));
    alb *= 1.0 - lod * (0.20 * joint - 0.09 * (hash(floor(q)) - 0.5));
    alb *= 0.90 + 0.16 * big;
  } else if (vKind < 2.5) {
    // asphalt: patches, and grain close up
    alb *= 0.86 + 0.22 * vnoise(vW.xz * 0.23);
    float gl = 1.0 - smoothstep(0.08, 0.5, fwidth(vW.x * 5.0));
    alb *= 1.0 + gl * 0.14 * (hash(floor(vW.xz * 5.0)) - 0.5);
  }
  vec3 up = vec3(0.0, 1.0, 0.0);
  float ndl = pow(max(uSunDir.y, 0.0), 0.62);
  float sh = ndl > 0.0 ? shadowAt(vW, up) : 1.0;
  vec3 col = alb * (uSunCol * ndl * sh + uAmbSky * lf.z * mix(0.80, 1.0, sh));
  col += alb * FLOODC * lf.x * uFlood * (vKind < 0.5 ? 1.1 : (${We.desert?"vKind > 8.5 || (vKind > 3.5 && vKind < 4.5)":"vKind > 8.5"} ? 0.6 : (vKind < 1.5 ? 0.9 : 1.4)));
  float road = step(1.5, vKind) * step(vKind, 2.5);
  col += alb * STREETC * uNight * (lf.y * 0.75 + road * 0.30);
  col = mix(uOut, col, lf.w);
  o = vec4(fog(col, vW), 1.0);
}`,po=`
layout(location=0) in vec2 aPos;
layout(location=1) in float aS;
layout(location=2) in vec2 aAC;
layout(location=3) in float aKind;
out vec3 vW; out float vS; out float vA; out float vCurv; flat out float vKind;
void main(){
  vec3 p = vec3(aPos.x * 0.1, 0.0, aPos.y * 0.1);
  vW = p; vS = aS * 0.1; vA = aAC.x / 127.0; vCurv = aAC.y; vKind = aKind;
  gl_Position = uVP * vec4(p, 1.0);
}`,fo=`
in vec3 vW; in float vS; in float vA; in float vCurv; flat in float vKind;
uniform vec3 uMarks;   // start line s, finish line s, track length
uniform float uHalf;
out vec4 o;
void main(){
  vec4 lf = lightField(vW.xz);
  float aw = fwidth(vA) * 1.2;
  vec3 alb; float gloss = 0.0;
  if (vKind < 0.5) {
    float gl = 1.0 - smoothstep(0.08, 0.5, fwidth(vW.x * 6.0));
    alb = vec3(0.060) * (0.88 + 0.16 * vnoise(vW.xz * 0.7) + gl * 0.10 * (vnoise(vW.xz * 9.0) - 0.5));
    // rubbered-in line through the middle
    alb *= 1.0 - 0.22 * exp(-vA * vA * 9.0);
    // white edge lines
    float lw = max(0.055, aw * 1.1);
    float edge = smoothstep(0.955 - lw - aw, 0.955 - lw, abs(vA)) * (1.0 - smoothstep(0.955, 0.955 + aw, abs(vA)));
    alb = mix(alb, vec3(0.62), edge * (1.0 - smoothstep(0.02, 0.10, aw)));
    // start/finish line and grid slots
    float ds = vS - uMarks.x; ds -= uMarks.z * floor(ds / uMarks.z + 0.5);
    float sw = fwidth(vS) * 1.2;
    float line = 1.0 - smoothstep(0.35, 0.35 + sw, abs(ds));
    alb = mix(alb, vec3(0.82), line * step(abs(vA), 0.90));
    float back = -ds;
    if (back > 6.0 && back < 190.0) {
      float k = (back - 6.0) / 8.0; float ki = floor(k); float kf = (k - ki) * 8.0;
      float sideSel = mod(ki, 2.0) < 0.5 ? 1.0 : -1.0;
      float lat = vA * sideSel;
      float box = step(0.18, lat) * step(lat, 0.72);
      float mark = box * (1.0 - smoothstep(0.30, 0.30 + sw, kf));
      float ends = (step(0.18, lat) * step(lat, 0.24) + step(0.66, lat) * step(lat, 0.72)) * step(kf, 1.6);
      alb = mix(alb, vec3(0.80), max(mark, ends) * step(ki, 21.5));
    }
    gloss = 0.25;
  } else if (vKind < 1.5) {
    alb = vec3(0.085);
    float edge = smoothstep(0.86 - aw, 0.86, abs(vA)) * (1.0 - smoothstep(0.93, 0.93 + aw, abs(vA)));
    alb = mix(alb, vec3(0.70), edge);
  } else {
    // apron: kerbs on the inside of corners, painted run-off elsewhere
    float inside = step(0.0, vA * vCurv);
    float tight = smoothstep(9.0, 16.0, abs(vCurv));
    float stripe = step(0.5, fract(vS / 3.0));
    vec3 kerb = mix(vec3(0.72, 0.06, 0.05), vec3(0.85), stripe);
    alb = mix(vec3(0.10, 0.105, 0.11), kerb, inside * tight * (1.0 - smoothstep(0.05, 0.20, aw)));
  }
  vec3 up = vec3(0.0, 1.0, 0.0);
  float ndl = pow(max(uSunDir.y, 0.0), 0.62);
  float sh = ndl > 0.0 ? shadowAt(vW, up) : 1.0;
  vec3 col = alb * (uSunCol * ndl * sh + uAmbSky * mix(lf.z, 1.0, 0.5) * mix(0.80, 1.0, sh));
  col += alb * FLOODC * (0.35 + 0.65 * lf.x) * uFlood * 2.6;
  // the floodlights' sheen on the polished racing surface: brightest looking toward the lamp rows at a low angle
  vec3 V = normalize(uCam - vW);
  vec2 dh = normalize(vW.xz - uCam.xz + vec2(1e-4));
  float acc = 0.0;
#ifdef HQ
  for (int i = 0; i < 5; i++) { float d = 4.0 + float(i) * float(i) * 5.0; acc += lightField(vW.xz + dh * d).x * (1.0 - float(i) * 0.12); }
  acc *= 0.26;
#else
  acc = (lightField(vW.xz + dh * 6.0).x + lightField(vW.xz + dh * 30.0).x) * 0.5;
#endif
  float graze = pow(clamp(1.0 - V.y, 0.0, 1.0), 4.0);
  float rough = 0.75 + 0.5 * vnoise(vW.xz * 1.3);
  col += FLOODC * uFlood * gloss * (0.05 * pow(max(1.0 - V.y, 0.0), 3.0) + acc * graze * rough * 1.1);
  col += skyColor(reflect(-V, up)) * gloss * graze * 0.35;
  o = vec4(fog(col, vW), 1.0);
}`,mo=`
layout(location=0) in vec2 aPos;
out vec3 vW;
void main(){
  vec3 p = vec3(aPos.x * 0.1, 0.0, aPos.y * 0.1);
  vW = p;
  gl_Position = uVP * vec4(p, 1.0);
}`,uo=`
in vec3 vW;
uniform vec3 uOut;
uniform vec2 uInvRes;
uniform sampler2D uRefl;
out vec4 o;
vec2 wave(vec2 p, vec2 d, float k, float w, float a){ return d * (a * cos(dot(d, p) * k + uTime * w)); }
void main(){
  vec3 toC = uCam - vW; float dist = length(toC); vec3 V = toC / dist;
  vec2 p = vW.xz;
  float amp = 1.0 / (1.0 + dist * 0.0030);
  vec2 g = wave(p, vec2(0.80, 0.60), 0.90, 1.1, 0.020) + wave(p, vec2(-0.55, 0.83), 1.37, 1.5, 0.018)
         + wave(p, vec2(0.25, -0.97), 2.30, 2.1, 0.014) + wave(p, vec2(-0.92, -0.39), 0.41, 0.7, 0.016)
         + wave(p, vec2(0.62, -0.78), 3.70, 2.9, 0.010) + wave(p, vec2(-0.17, 0.98), 5.90, 3.6, 0.007);
  g *= amp;
  vec3 N = normalize(vec3(g.x, 1.0, g.y));
  float fres = 0.02 + 0.98 * pow(clamp(1.0 - dot(N, V), 0.0, 1.0), 5.0);
  vec3 R = reflect(-V, N); R.y = abs(R.y);
  vec3 refl = skyColor(R); vec3 smear = vec3(0.0);
#ifdef REFL
  vec2 suv = gl_FragCoord.xy * uInvRes + vec2(g.x * 0.10, g.y * 0.22 + abs(g.x) * 0.10);
  vec4 rt = texture(uRefl, suv);
  refl = mix(refl, rt.rgb, rt.a);
  smear = rt.rgb * rt.a * 0.9 * uNight;
  vec4 r2 = texture(uRefl, suv + vec2(g.y * 0.05, 0.035 + g.x * 0.12)), r3 = texture(uRefl, suv + vec2(-g.x * 0.05, 0.085 + g.y * 0.16));
  smear += (max(r2.rgb - 0.2, 0.0) * r2.a + max(r3.rgb - 0.2, 0.0) * r3.a * 0.7) * uNight;
#else
  // no mirror pass: stretch the glow of the shore lights toward the viewer
  vec2 dh = normalize(vW.xz - uCam.xz + vec2(1e-4));
  vec3 acc = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float d = 22.0 + float(i) * float(i) * 20.0;
    vec4 l = lightField(p + dh * d);
    acc += (STREETC * l.y * uNight * 0.9 + FLOODC * l.x * uFlood * 1.3) * (1.0 - float(i) * 0.15);
  }
  // the glow breaks up into glints on the ripples
  float glint = clamp(0.55 + (g.y + g.x) * 9.0 / max(amp, 0.05), 0.0, 1.6);
  refl += acc * 0.26 * glint;
#endif
  vec4 lf = lightField(p);
  vec3 deep = vec3(0.012, 0.045, 0.060) * (uAmbSky * 1.2 + uSunCol * max(uSunDir.y, 0.0) * 0.25);
  vec3 col = mix(deep, refl, fres) + smear * 0.22;
  float sd = max(dot(R, uSunDir), 0.0);
  col += uSunCol * pow(sd, 700.0) * 0.30 * step(0.0, uSunDir.y);
  col = mix(uOut, col, lf.w);
  o = vec4(fog(col, vW), 1.0);
}`,ho=`
out vec2 vP;
void main(){
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)) * 2.0 - 1.0;
  vP = p; gl_Position = vec4(p, 1.0, 1.0);   // at the far end of depth: drawn only where nothing stands in front
}`,xo=`
in vec2 vP;
uniform mat4 uInvVP;
out vec4 o;
void main(){
  vec4 a = uInvVP * vec4(vP, -1.0, 1.0); vec4 b = uInvVP * vec4(vP, 1.0, 1.0);
  vec3 d = normalize(b.xyz / b.w - a.xyz / a.w);
  d.y *= uMirY;
  vec3 c = skyColor(d);
  vec3 fc = mix(horAt(d), uSkyZen, 0.20);
  c = mix(c, fc, exp(-max(d.y, 0.0) * 34.0));
  if (d.y < 0.0) c = fc;
  float sd = dot(d, uSunDir);
  c += uSunCol * smoothstep(0.99990, 0.99996, sd) * 4.0 * step(-0.02, uSunDir.y);
  // clouds: a thin broken layer, lit by the sky, the low sun and the city below (a drawing, not the weather)
  float cl = 0.0;
  if (d.y > 0.015) {
    vec2 q = d.xz / (d.y + 0.16) * 1.15 + vec2(uTime * 0.0035, 0.0);
#ifdef HQ
    float n = vnoise(q) * 0.52 + vnoise(q * 2.13 + 7.3) * 0.27 + vnoise(q * 4.37 + 1.7) * 0.14 + vnoise(q * 9.1 + 4.1) * 0.07;
#else
    float n = vnoise(q) * 0.56 + vnoise(q * 2.13 + 7.3) * 0.30 + 0.07;
#endif
    cl = smoothstep(0.55, 0.80, n) * smoothstep(0.015, 0.14, d.y);
    float thick = smoothstep(0.62, 0.90, n);
    vec2 sa = normalize(d.xz + vec2(1e-5)), sb = normalize(uSunDir.xz + vec2(1e-5));
    float toward = 0.5 + 0.5 * dot(sa, sb);
    vec3 lit = uAmbSky * mix(1.55, 1.05, thick) * mix(1.0, 0.42, uNight) + uSunCol * (0.20 + 0.55 * toward * toward) * mix(1.0, 0.55, thick) + vec3(0.016, 0.011, 0.007) * uNight;
    c = mix(c, lit, cl * mix(0.82, 0.62, uNight));
  }
  // stars: fixed cells on the sky sphere, fade in with night, hidden near the horizon haze
  vec3 q = d * 420.0; vec3 ci = floor(q);
  float h = hash(ci.xy + ci.z * 17.0);
  float st = step(0.9965, h) * smoothstep(0.75, 0.0, length(fract(q) - 0.5) * 2.0);
  c += vec3(0.8, 0.85, 1.0) * st * uNight * smoothstep(0.08, 0.35, d.y) * 0.035 * (0.4 + fract(h * 91.0)) * (1.0 - cl);
  o = vec4(c, 0.0);
}`,gs=`
layout(location=0) in vec2 aQ;
layout(location=1) in vec3 aP;
layout(location=2) in vec2 aD;
uniform vec2 uPx;       // viewport size in px
uniform float uSize;    // world radius
uniform float uMinPx;
out vec2 vQ; out float vI;
void main(){
  vec3 p = aP; p.y *= uMirY;
  vec4 c = uVP * vec4(p, 1.0);
  vec4 c2 = uVP * vec4(p + vec3(0.0, uSize, 0.0), 1.0);
  float rpx = abs(c2.y / c2.w - c.y / c.w) * 0.5 * uPx.y;
  float k = max(rpx, uMinPx);
  float dim = min(1.0, (rpx * rpx) / (uMinPx * uMinPx) + 0.25);
  vec2 toC = normalize(uCam.xz - p.xz);
  float aim = 0.30 + 0.70 * smoothstep(-0.35, 0.55, dot(toC, aD));
  vI = dim * aim;
  vQ = aQ;
  c.xy += aQ * k * 2.0 / uPx * c.w;
  gl_Position = c;
}`,ys=`
in vec2 vQ; in float vI;
uniform vec3 uColor;
out vec4 o;
void main(){
  float r2 = dot(vQ, vQ);
  if (r2 > 1.0) discard;
  float core = exp(-r2 * 9.0);
  float halo = (1.0 - r2) * (1.0 - r2) * 0.10;
  vec3 c = uColor * (core + halo) * vI;
  o = vec4(c, clamp(max(c.r, c.g), 0.0, 1.0));
}`,Gn=`
layout(location=0) in vec3 aPos;
layout(location=1) in float aPart;     // 0 crown, 1 trunk and branches
layout(location=2) in vec4 aInst;      // x, z, scale, rnd
layout(location=3) in vec4 aCen;       // centre of the lobe this vertex belongs to, shade
out vec3 vW; out vec3 vN; out vec3 vC; out float vH; out vec3 vL;
void main(){
  float s = aInst.z;
  float ang = aInst.w * 6.2831;
  float cs = cos(ang), sn = sin(ang);
  vec3 shape = vec3(mix(0.84, 1.16, fract(aInst.w * 7.31)), mix(0.86, 1.18, fract(aInst.w * 13.7)), 1.0); shape.z = shape.x;
  vec3 lp = aPos * shape, lc = aCen.xyz * shape;
  vec3 ln = lp - lc; ln = aPart < 0.5 ? normalize(ln + vec3(0.0, 0.35 * length(ln), 0.0)) : normalize(ln + vec3(1e-4, 0.0, 0.0));
  lp.xz = vec2(lp.x * cs - lp.z * sn, lp.x * sn + lp.z * cs);
  ln.xz = vec2(ln.x * cs - ln.z * sn, ln.x * sn + ln.z * cs);
  vec3 p = vec3(aInst.x, 0.0, aInst.y) + lp * s;
  p.y *= uMirY; ln.y *= uMirY;
  vW = p; vN = ln; vH = clamp((aPos.y - 4.4) / 4.2, 0.0, 1.0); vL = aPos * 1.0 + aInst.w * 31.0;
  vec3 g = mix(vec3(0.034, 0.088, 0.036), vec3(0.090, 0.155, 0.050), fract(aInst.w * 3.7)) * aCen.w;
  vC = aPart < 0.5 ? g : vec3(0.085, 0.066, 0.050);
  gl_Position = uVP * vec4(p, 1.0);
}`,Kn=`
in vec3 vW; in vec3 vN; in vec3 vC; in float vH; in vec3 vL;
out vec4 o;
void main(){
  vec3 N = normalize(vN);
  vec4 lf = lightField(vW.xz);
  // clumps of leaves: light and dark patches that hold still on the crown
  float lod = 1.0 - smoothstep(0.15, 0.7, fwidth(vL.x * 1.7));
  float n = vnoise(vL.xz * 1.7 + vL.y * 1.3) * 0.6 + vnoise(vL.xy * 4.1 + vL.z * 2.9) * 0.4;
  vec3 alb = vC * mix(1.0, 0.62 + 0.80 * n, lod);
  float ndl = max(dot(N, uSunDir) * 0.62 + 0.38, 0.0);
  float sh = uSunDir.y > 0.0 ? shadowAt(vec3(vW.x, abs(vW.y), vW.z), N) : 1.0;
  float ao = (0.34 + 0.66 * vH) * mix(1.0, 0.70 + 0.5 * n, lod);
  vec3 hemi = mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5);
  vec3 col = alb * (uSunCol * ndl * mix(0.35, 1.0, sh) + hemi * ao);
  col += alb * FLOODC * lf.x * uFlood * 2.0 * (0.4 + 0.6 * vH);
  col += alb * STREETC * lf.y * uNight * 1.25 * (1.0 - 0.55 * vH) * (0.6 + 0.4 * max(-N.y, 0.0) + 0.3);
  o = vec4(fog(col, vW), 1.0);
}`,ws=`
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNrm;
layout(location=2) in vec2 aPA;       // part (+ a quarter step per group: .25 left arm, .5 right arm, .75 head and neck), shade
layout(location=3) in vec4 aI0;       // x, y, z, facing
layout(location=4) in vec2 aI1;       // rnd, 0 seat that may be taken / 1 seat kept empty / 2 on foot / 3 nothing
uniform float uOcc;
uniform float uLive;                  // 1 while cars are on track: heads follow them, some people clap
out vec3 vW; out vec3 vN; out vec3 vC; out vec3 vC2; out float vHair; out float vAO; out vec3 vL; flat out vec3 vInfo;
vec2 rot(vec2 p, float a){ float c = cos(a), s = sin(a); return vec2(p.x * c - p.y * s, p.x * s + p.y * c); }
void main(){
  float aPart = floor(aPA.x + 0.01), grp = floor(fract(aPA.x + 0.01) * 4.0 + 0.5);
  float rnd = aI1.x, h1 = fract(rnd * 57.31), h2 = fract(rnd * 113.7), h3 = fract(rnd * 331.3), h4 = fract(rnd * 719.3), h5 = fract(rnd * 1291.7);
  bool body = aPart > 0.5 && abs(aPart - 5.0) > 0.5;
  bool foot = abs(aI1.y - 2.0) < 0.5;
  bool show = body ? (foot || (aI1.y < 0.5 && rnd >= 1.0 - uOcc)) : !foot;
  if (aI1.y > 2.5) show = false;   // the viewer's own seat
  float cap = step(0.70, fract(rnd * 3571.0));
  float longHair = step(0.62, fract(rnd * 5381.0)) * (1.0 - cap);
  if (abs(aPart - 8.0) < 0.5 && cap < 0.5) show = false;
  if (abs(aPart - 9.0) < 0.5 && longHair < 0.5) show = false;
  vec3 lp = aPos, ln = aNrm; float yaw = aI0.w;
  if (body) {
    float sh = foot ? 1.365 : 0.925, nz = foot ? 0.0 : -0.096;   // shoulder height, neck line
    float pose = fract(rnd * 9973.0);
    if (grp > 0.5 && grp < 2.5) {
      // arms swing from the shoulder: a phone held up, or clapping while the cars are out
      float a = 0.0;
      if (pose < 0.10) a = -1.35 - 0.25 * h1;
      else if (pose < 0.24) a = uLive * (-1.15 + 0.22 * sin(uTime * 7.5 + rnd * 40.0)) * step(0.0, sin(uTime * 0.35 + rnd * 30.0));
      else if (foot && pose < 0.40) a = -0.35;
      if (a != 0.0) {
        vec2 q = rot(vec2(lp.y - sh, lp.z - nz), a); lp.y = sh + q.x; lp.z = nz + q.y;
        vec2 qn = rot(ln.yz, a); ln.yz = qn;
        if (pose < 0.10) lp.x *= 0.72;   // both hands on the phone
      }
    } else if (grp > 2.5) {
      // heads: everyone looks somewhere slightly different; with cars out they turn with the cars going by
      float along = dot(aI0.xz, vec2(cos(aI0.w), -sin(aI0.w)));
      float turn = (h2 - 0.5) * 0.9;
      turn = mix(turn, 0.75 * sin(uTime * 0.85 - along * 0.045) + (h2 - 0.5) * 0.3, uLive * 0.85);
      vec2 q = rot(vec2(lp.x, lp.z - nz), -turn); lp.x = q.x; lp.z = nz + q.y;
      vec2 qn = rot(ln.xz, -turn); ln.xz = qn;
    }
    if (foot) {
      lp *= 0.92 + 0.13 * h1;
      lp.x += max(lp.y - 0.1, 0.0) * 0.012 * sin(uTime * 0.7 + rnd * 60.0);   // weight shifting from foot to foot
    } else {
      // taller and shorter people, a little lean and a turn of the shoulders, breathing
      float up = max(lp.y - 0.47, 0.0);
      lp.y = min(lp.y, 0.47) + up * (0.88 + 0.14 * h1);
      lp.z += up * ((fract(rnd * 911.0) - 0.45) * 0.16 + 0.010 * sin(uTime * 0.9 + rnd * 50.0));
      yaw += (h2 - 0.5) * 0.30 * step(0.47, lp.y);
    }
  }
  float cs = cos(yaw), sn = sin(yaw);
  vec3 p = aI0.xyz + vec3(lp.x * cs + lp.z * sn, lp.y, -lp.x * sn + lp.z * cs);
  vec3 n = vec3(ln.x * cs + ln.z * sn, ln.y, -ln.x * sn + ln.z * cs);
  vec3 shirt = h3 < 0.22 ? vec3(0.50, 0.045, 0.04) : h3 < 0.40 ? vec3(0.56, 0.56, 0.58) : h3 < 0.54 ? vec3(0.03, 0.07, 0.22) : h3 < 0.66 ? vec3(0.022, 0.022, 0.026)
             : h3 < 0.76 ? vec3(0.58, 0.25, 0.03) : h3 < 0.86 ? vec3(0.02, 0.24, 0.25) : h3 < 0.93 ? vec3(0.40, 0.46, 0.58) : vec3(0.52, 0.48, 0.36);
  shirt = mix(vec3(dot(shirt, vec3(0.3, 0.5, 0.2))), shirt, 0.82) * (0.70 + 0.25 * fract(rnd * 173.0));
  vec3 skin = mix(vec3(0.60, 0.41, 0.31), vec3(0.17, 0.10, 0.065), h4 * h4);
  vec3 legs = h5 < 0.40 ? vec3(0.035, 0.055, 0.11) : h5 < 0.68 ? vec3(0.02, 0.02, 0.024) : h5 < 0.86 ? vec3(0.40, 0.34, 0.24) : vec3(0.22, 0.23, 0.25);
  vec3 hair = mix(vec3(0.012, 0.011, 0.010), vec3(0.085, 0.050, 0.028), fract(rnd * 2311.0) * fract(rnd * 2311.0));
  vec3 capCol = mix(shirt, fract(rnd * 4127.0) < 0.5 ? vec3(0.03, 0.05, 0.13) : vec3(0.42, 0.05, 0.04), step(0.45, fract(rnd * 6007.0)));
  vC = aPart < 0.5 ? vec3(0.035, 0.050, 0.085) : aPart < 1.5 ? shirt : aPart < 3.5 ? skin : aPart < 4.5 ? legs : aPart < 5.5 ? vec3(0.07, 0.075, 0.08) : aPart < 6.5 ? mix(vec3(0.03), vec3(0.6), step(0.7, h1)) : aPart < 7.5 ? hair : aPart < 8.5 ? capCol : aPart < 9.5 ? hair : skin;
  // lo head: skin with a painted hairline (or the cap); hi hair: hair with the cap painted over its top
  bool lo = abs(aPart - 2.0) < 0.5, hr = abs(aPart - 7.0) < 0.5;
  vC2 = lo ? mix(hair, capCol, cap) : capCol;
  vHair = lo ? mix(max(aNrm.y - 0.22, -aNrm.z * 1.2 - 0.30), aNrm.y - 0.30, cap) : hr ? mix(-1.0, aNrm.y - 0.42, cap) : -1.0;
  vAO = aPA.y;
  vW = p; vN = n; vL = aPos; vInfo = vec3(aPart, rnd, foot ? 1.0 : 0.0);
  gl_Position = show ? uVP * vec4(p, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`,ks=`
in vec3 vW; in vec3 vN; in vec3 vC; in vec3 vC2; in float vHair; in float vAO; in vec3 vL; flat in vec3 vInfo;
uniform vec4 uStageL[7];   // x, z, 1 while an act is on, a number for its colour
out vec4 o;
vec3 hue3(float h){ return clamp(abs(fract(h + vec3(0.0, 0.6667, 0.3333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0); }
void main(){
  vec3 N = normalize(vN);
  vec4 lf = lightField(vW.xz);
  vec3 alb = mix(vC, vC2, smoothstep(-0.03, 0.03, vHair));
  if (abs(vInfo.x - 10.0) < 0.5) {
    // a face is only hinted: shade where the eyes sit and under the nose
    vec2 e = vec2(abs(vL.x) - 0.034, vL.y - 1.140);
    float eye = (1.0 - smoothstep(0.008, 0.026, length(e * vec2(1.0, 1.5)))) * step(-0.02, vL.z);
    float mouth = (1.0 - smoothstep(0.004, 0.012, abs(vL.y - 1.072))) * (1.0 - smoothstep(0.018, 0.030, abs(vL.x))) * step(-0.02, vL.z);
    alb *= 1.0 - 0.55 * eye - 0.30 * mouth;
  }
  if (abs(vInfo.x - 1.0) < 0.5) {
    // shirts: some carry a chest band or darker sleeves, all have a little weave so they are not flat paint
    float k = fract(vInfo.y * 811.0);
    float yb = (vL.y - mix(0.46, 0.88, vInfo.z)) / 0.52;
    if (k < 0.30) alb = mix(alb, mix(vec3(0.62), vec3(0.03), step(0.35, dot(alb, vec3(0.33)))), smoothstep(0.70, 0.73, yb) * (1.0 - smoothstep(0.84, 0.87, yb)) * 0.85);
    else if (k < 0.50) alb *= mix(1.0, 0.55, step(0.175, abs(vL.x)));
    alb *= 0.94 + 0.10 * vnoise(vL.xy * 90.0 + vL.z * 55.0);
  }
  float ndl = max(dot(N, uSunDir) * 0.75 + 0.25, 0.0);
  float sh = uSunDir.y > 0.0 ? shadowAt(vW, N) : 1.0;
  vec3 hemi = mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5);
  vec3 col = alb * (uSunCol * ndl * sh + hemi * vAO * mix(0.82, 1.0, sh));
  // floodlight comes from where the light field gets brighter (the trusses over the track), from above
  float fK = lf.x * uFlood * exp(-max(vW.y - 3.0, 0.0) / 15.0);
  if (fK > 0.002) {
#ifdef HQ
    float gx = lightField(vW.xz + vec2(6.0, 0.0)).x - lightField(vW.xz - vec2(6.0, 0.0)).x;
    float gz = lightField(vW.xz + vec2(0.0, 6.0)).x - lightField(vW.xz - vec2(0.0, 6.0)).x;
    vec3 L = normalize(vec3(gx * 7.0, 0.55, gz * 7.0));
#else
    vec3 L = vec3(0.0, 1.0, 0.0);
#endif
    float fd = max(dot(N, L) * 0.62 + 0.38, 0.0);
    col += alb * FLOODC * fK * fd * mix(0.75, 1.0, vAO) * 2.5;
  }
  col += alb * STREETC * lf.y * uNight * exp(-vW.y / 11.0) * (0.55 + 0.45 * max(N.y, 0.0)) * vAO * 0.75;
  // a crowd in front of a stage catches its light
  for (int i = 0; i < 7; i++) {
    vec4 sl = uStageL[i]; if (sl.z < 0.5) continue;
    vec3 d = vec3(sl.x - vW.x, 7.0 - vW.y, sl.y - vW.z); float dl = length(d);
    if (dl > 130.0) continue;
    vec3 wash = mix(vec3(1.0, 0.92, 0.82), hue3(uTime * 0.045 + sl.w), 0.55);
    col += alb * wash * uNight * (0.35 + 0.65 * max(dot(N, d / dl), 0.0)) * 22.0 / (40.0 + dl * dl * 0.06);
  }
  vec3 V = normalize(uCam - vW);
  float rim = pow(clamp(1.0 - dot(N, V), 0.0, 1.0), 3.0);
  col += alb * hemi * rim * 0.6;
  o = vec4(fog(col, vW), 1.0);
}`,As=`
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aCol;
layout(location=2) in vec2 aUV;
out vec3 vC; out vec2 vUV; out vec3 vW;
void main(){ vW = aPos; vC = aCol; vUV = aUV; gl_Position = uVP * vec4(aPos, 1.0); }`,Es=`
in vec3 vC; in vec2 vUV; in vec3 vW;
out vec4 o;
void main(){
  float a = 1.0 - abs(vUV.x); a = a * a * (1.0 - vUV.y) * (1.0 - vUV.y) * smoothstep(0.0, 0.04, vUV.y);
  float f = exp(-distance(vW, uCam) * uFogDen);
  o = vec4(vC * a * f, 0.0);
}`,Fs=`
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNrm;
layout(location=2) in float aPart;    // 0 paint, 1 tyre, 2 rear light, 3 carbon, 4 wheel face, 5 helmet
layout(location=3) in vec4 aInst;     // x, z, heading cos, heading sin
layout(location=4) in vec3 aTint;
out vec3 vW; out vec3 vN; out vec3 vC; out vec3 vL; flat out float vPart;
void main(){
  vec3 lp = aPos;
  vec3 p = vec3(aInst.x + lp.x * aInst.z - lp.z * aInst.w, lp.y, aInst.y + lp.x * aInst.w + lp.z * aInst.z);
  vec3 n = vec3(aNrm.x * aInst.z - aNrm.z * aInst.w, aNrm.y, aNrm.x * aInst.w + aNrm.z * aInst.z);
  p.y *= uMirY; n.y *= uMirY;
  vW = p; vN = n; vPart = aPart; vL = aPos;
  vec3 second = mix(vec3(0.75), vec3(0.03), step(0.45, dot(aTint, vec3(0.33))));
  vC = aPart < 0.5 ? aTint : aPart < 1.5 ? vec3(0.012) : aPart < 2.5 ? vec3(1.0, 0.05, 0.03) : aPart < 3.5 ? vec3(0.018, 0.019, 0.022) : aPart < 4.5 ? vec3(0.05) : mix(second, aTint, 0.35);
  gl_Position = uVP * vec4(p, 1.0);
}`,Ms=`
in vec3 vW; in vec3 vN; in vec3 vC; in vec3 vL; flat in float vPart;
out vec4 o;
void main(){
  vec3 N = normalize(vN);
  vec4 lf = lightField(vW.xz);
  vec3 alb = vC; float gloss = 0.0;
  if (vPart < 0.5) {
    // livery on the real car shape: the team colour, a second colour on the wing end plates, the engine cover fin and the nose tip;
    // what faces the road and the floor edge are bare carbon
    vec3 second = mix(vec3(0.78), vec3(0.03), step(0.45, dot(vC, vec3(0.33))));
    float az = abs(vL.z);
    float wingEnd = step(2.0, vL.x) * step(0.80, az) + step(vL.x, -1.8) * step(0.47, az);
    float fin = step(vL.x, -0.2) * step(-1.95, vL.x) * (1.0 - smoothstep(0.05, 0.08, az)) * step(0.74, vL.y);
    float nose = step(2.55, vL.x) * step(az, 0.26);
    alb = mix(alb, second, clamp(wingEnd + fin + nose, 0.0, 1.0) * 0.92);
    float under = max(smoothstep(-0.25, -0.60, N.y), 1.0 - smoothstep(0.100, 0.125, vL.y));
    alb = mix(alb, vec3(0.018, 0.019, 0.022), under);
    gloss = 1.0 - 0.8 * under;
  } else if (vPart > 0.5 && vPart < 1.5) {
    // tyre: a compound ring on the outer side wall
    float r = length(vec2(vL.x - (vL.x > 0.0 ? 1.70 : -1.70), vL.y - 0.359));
    float ring = step(0.915, abs(vL.z)) * smoothstep(0.283, 0.290, r) * (1.0 - smoothstep(0.306, 0.313, r));
    alb = mix(alb, vec3(0.85, 0.66, 0.05), ring * 0.9);
  } else if (vPart > 3.5 && vPart < 4.5) {
    float r = length(vec2(vL.x - (vL.x > 0.0 ? 1.70 : -1.70), vL.y - 0.359)) / 0.236;
    alb = mix(vec3(0.03), vec3(0.15, 0.15, 0.16), smoothstep(0.50, 0.58, r) * (1.0 - smoothstep(0.88, 0.96, r)));
    gloss = 0.35;
  } else if (vPart > 4.5) gloss = 1.0;
  float ndl = max(dot(N, uSunDir), 0.0);
  vec3 hemi = mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5);
  vec3 col = alb * (uSunCol * ndl + hemi);
  float fl = (0.35 + 0.65 * lf.x) * uFlood;
  col += alb * FLOODC * fl * 3.0 * (0.40 + 0.60 * max(N.y, 0.0));
  // paint shines: the sky and the lamp rows show on the surfaces that face up
  vec3 V = normalize(uCam - vW); vec3 R = reflect(-V, N); R.y = abs(R.y);
  float fres = 0.04 + 0.96 * pow(clamp(1.0 - dot(N, V), 0.0, 1.0), 5.0);
  col += gloss * fres * (skyColor(R) * 0.6 + FLOODC * fl * 0.9 * smoothstep(0.55, 0.95, R.y));
  col += gloss * FLOODC * fl * 0.6 * pow(max(R.y, 0.0), 24.0);
  if (vPart > 1.5 && vPart < 2.5) col += vec3(1.0, 0.06, 0.03) * (0.6 + 2.4 * uNight);
  o = vec4(fog(col, vW), 1.0);
}`,Ts=`
layout(location=0) in vec4 aPos;   // xyz, t (1 at the car, 0 at the tail)
out float vT; out vec3 vW;
void main(){ vec3 p = aPos.xyz; p.y *= uMirY; vW = p; vT = aPos.w; gl_Position = uVP * vec4(p, 1.0); }`,Rs=`
in float vT; in vec3 vW;
uniform float uK;
out vec4 o;
void main(){
  vec3 c = mix(vec3(1.0, 0.10, 0.04), vec3(1.0, 0.55, 0.30), vT * vT * vT) * vT * vT * uK;
  float f = exp(-distance(vW, uCam) * uFogDen);
  o = vec4(c * f, 0.0);
}`,$s=`
layout(location=0) in vec3 aPos;
layout(location=1) in float aS;
layout(location=2) in float aT;
out vec3 vW; out vec2 vUV;
void main(){
  vec3 p = aPos * 0.1;
  vW = p; vUV = vec2(aS * 0.1, aT * 2.5);
  gl_Position = uVP * vec4(p, 1.0);
}`,Ss=`
in vec3 vW; in vec2 vUV;
out vec4 o;
void main(){
  vec4 lf = lightField(vW.xz);
  vec2 q = vUV / 0.16;
  float fw = max(fwidth(q.x), fwidth(q.y));
  float d = 1.0 - smoothstep(0.25, 0.8, fw);
  vec2 f = abs(fract(vec2(q.x + q.y, q.x - q.y) * 0.5) - 0.5);
  float wire = 1.0 - smoothstep(0.03, 0.09, min(f.x, f.y));
  float a = mix(0.12, wire * 0.42, d);
  vec3 col = vec3(0.34, 0.35, 0.37) * (uSunCol * max(uSunDir.y, 0.0) * 0.6 + uAmbSky) + vec3(0.30) * FLOODC * lf.x * uFlood * 2.0;
  o = vec4(fog(col, vW), a);
}`,vo=`
layout(location=0) in vec4 aPos;
uniform mat4 uLVP;
invariant gl_Position;
void main(){ vec3 p = aPos.xyz * 0.1; gl_Position = uLVP * vec4(p, 1.0); }`,bo=`
layout(location=0) in vec3 aPos;
layout(location=2) in vec4 aInst;
uniform mat4 uLVP;
void main(){
  float s = aInst.z; float ang = aInst.w * 6.2831; float cs = cos(ang), sn = sin(ang);
  vec3 shape = vec3(mix(0.84, 1.16, fract(aInst.w * 7.31)), mix(0.86, 1.18, fract(aInst.w * 13.7)), 1.0); shape.z = shape.x;
  vec3 lp = aPos * shape; lp.xz = vec2(lp.x * cs - lp.z * sn, lp.x * sn + lp.z * cs);
  gl_Position = uLVP * vec4(vec3(aInst.x, 0.0, aInst.y) + lp * s, 1.0);
}`,jn="void main(){}",go=`
layout(location=0) in vec2 aPos;
uniform mat4 uLVP; uniform float uY;
void main(){ gl_Position = uLVP * vec4(aPos.x, uY, aPos.y, 1.0); }`,zs=`
layout(location=0) in vec2 aQ;
layout(location=1) in vec4 aI;
uniform float uCar;
out vec2 vQ; out vec3 vW;
void main(){
  vec2 c, ax, sz;
  if (uCar > 0.5) { c = aI.xy; ax = aI.zw; sz = vec2(3.1, 1.25); }
  else { c = aI.xz; ax = vec2(sin(aI.w), cos(aI.w)); sz = vec2(0.36, 0.44); }
  vec2 p = c + ax * aQ.x * sz.x + vec2(-ax.y, ax.x) * aQ.y * sz.y;
  vQ = aQ; vW = vec3(p.x, 0.0, p.y);
  gl_Position = uVP * vec4(vW, 1.0);
}`,Ls=`
in vec2 vQ; in vec3 vW;
uniform float uCar; uniform float uK;
out vec4 o;
void main(){
  float r = uCar > 0.5 ? max(abs(vQ.x), abs(vQ.y)) : length(vQ);
  float a = (1.0 - smoothstep(uCar > 0.5 ? 0.55 : 0.15, 1.0, r)) * uK;
  a *= 1.0 - smoothstep(120.0, 260.0, distance(vW, uCam));
  o = vec4(0.0, 0.0, 0.0, a);
}`,Ds=`
in vec2 vUV;
uniform sampler2D uDepth; uniform vec4 uProj; uniform vec2 uNF; uniform vec2 uRes;
out vec4 o;
float lin(float d){ float z = d * 2.0 - 1.0; return 2.0 * uNF.x * uNF.y / (uNF.y + uNF.x - z * (uNF.y - uNF.x)); }
vec3 vpos(vec2 uv){ float z = lin(texture(uDepth, uv).r); vec2 n = uv * 2.0 - 1.0; return vec3((n.x + uProj.z) / uProj.x * z, (n.y + uProj.w) / uProj.y * z, -z); }
void main(){
  float d0 = texture(uDepth, vUV).r;
  if (d0 > 0.99999) { o = vec4(1.0); return; }
  vec3 p = vpos(vUV);
  vec2 t = 1.0 / uRes;
  vec3 px = vpos(vUV + vec2(t.x, 0.0)) - p, mx = p - vpos(vUV - vec2(t.x, 0.0));
  vec3 py = vpos(vUV + vec2(0.0, t.y)) - p, my = p - vpos(vUV - vec2(0.0, t.y));
  vec3 dx = abs(px.z) < abs(mx.z) ? px : mx, dy = abs(py.z) < abs(my.z) ? py : my;
  vec3 n = normalize(cross(dx, dy));
  vec2 c = floor(mod(gl_FragCoord.xy, 4.0));
  float ang = (c.x + c.y * 4.0) / 16.0 * 6.2832 * 2.6;
  float occ = 0.0;
  for (int i = 0; i < 10; i++) {
    float fi = (float(i) + 0.5) / 10.0;
    float rad = (i < 5 ? 0.45 : 1.5) * (0.35 + 0.65 * fi);      // two scales: contact, then wall-sized
    float a = ang + float(i) * 2.39996;
    vec2 off = vec2(cos(a), sin(a)) * min(rad * vec2(uProj.x, uProj.y) * 0.5 / -p.z, vec2(0.03));
    vec3 v = vpos(vUV + off) - p;
    float l2 = dot(v, v), R2 = (i < 5 ? 0.45 * 0.45 : 1.5 * 1.5) * 1.6;
    occ += max(dot(v, n) - 0.03 - 0.002 * -p.z, 0.0) / (l2 + 0.02) * max(1.0 - l2 / R2, 0.0) * (i < 5 ? 0.8 : 1.6);
  }
  float ao = clamp(1.0 - occ * 0.24, 0.45, 1.0);
  ao = mix(ao, 1.0, smoothstep(180.0, 420.0, -p.z));
  ao = mix(1.0, ao, smoothstep(1.0, 3.5, -p.z));   // what is right in front of the lens is out of focus anyway
  o = vec4(ao);
}`,yo=`
out vec2 vUV;
void main(){
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUV = p; gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,_s=`
in vec2 vUV; uniform sampler2D uTex; uniform vec2 uTexel; uniform float uFirst; uniform float uExposure; uniform float uKnee;
out vec4 o;
vec3 pre(vec3 c){
  if (!(c.r + c.g + c.b < 1.0e6)) c = vec3(0.0);   // a pixel that is not a number would spread through every blur below and black out half the picture: drop it here
  if (uFirst < 0.5) return c;
  c *= uExposure;
  float l = max(c.r, max(c.g, c.b));
  float k = max(l - uKnee, 0.0); k = k * k / (k + 0.5);
  return c * (k / max(l, 1e-4));
}
void main(){
  vec2 t = uTexel;
  vec3 a = pre(texture(uTex, vUV + t * vec2(-1.0, -1.0)).rgb), b = pre(texture(uTex, vUV + t * vec2(1.0, -1.0)).rgb);
  vec3 c = pre(texture(uTex, vUV + t * vec2(-1.0, 1.0)).rgb), d = pre(texture(uTex, vUV + t * vec2(1.0, 1.0)).rgb);
  vec3 e = pre(texture(uTex, vUV).rgb);
  o = vec4((a + b + c + d) * 0.2 + e * 0.2, 1.0);
}`,wo=`
in vec2 vUV; uniform sampler2D uTex; uniform vec2 uTexel;
out vec4 o;
void main(){
  vec2 t = uTexel;
  vec3 s = texture(uTex, vUV).rgb * 4.0;
  s += (texture(uTex, vUV + vec2(t.x, 0.0)).rgb + texture(uTex, vUV - vec2(t.x, 0.0)).rgb + texture(uTex, vUV + vec2(0.0, t.y)).rgb + texture(uTex, vUV - vec2(0.0, t.y)).rgb) * 2.0;
  s += texture(uTex, vUV + t).rgb + texture(uTex, vUV - t).rgb + texture(uTex, vUV + vec2(t.x, -t.y)).rgb + texture(uTex, vUV + vec2(-t.x, t.y)).rgb;
  o = vec4(s / 16.0, 1.0);
}`,ko=`
in vec2 vUV; uniform sampler2D uTex; uniform sampler2D uBloom; uniform sampler2D uAo; uniform vec2 uAoT; uniform float uAoK; uniform sampler2D uBlurA; uniform sampler2D uBlurB; uniform sampler2D uDepthC; uniform vec3 uDof; uniform float uExposure; uniform float uBloomK; uniform float uVig;
out vec4 o;
vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
float n2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float linZ(float d){ float z = d * 2.0 - 1.0; return 2.0 * uDof.y * uDof.z / (uDof.z + uDof.y - z * (uDof.z - uDof.y)); }
void main(){
  vec3 c = texture(uTex, vUV).rgb * uExposure;
  if (uDof.x > 0.0) {
    // from a seat the lens is on the track: the heads right in front fall out of focus, as they do in a photograph
    vec2 r = uAoT * 5.0; float z = linZ(texture(uDepthC, vUV).r);
    z = min(z, min(min(linZ(texture(uDepthC, vUV + vec2(r.x, 0.0)).r), linZ(texture(uDepthC, vUV - vec2(r.x, 0.0)).r)), min(linZ(texture(uDepthC, vUV + vec2(0.0, r.y)).r), linZ(texture(uDepthC, vUV - vec2(0.0, r.y)).r))));
    float coc = (1.0 - smoothstep(0.8, 4.2, z)) * uDof.x;
    vec3 b1 = texture(uBlurA, vUV).rgb, b2 = texture(uBlurB, vUV).rgb;
    c = mix(c, mix(b1, b2, smoothstep(0.35, 0.9, coc)), smoothstep(0.0, 0.35, coc));
  }
  if (uAoK > 0.0) {
    vec2 t = uAoT * 1.5; float a = 0.0;   // nine bilinear taps: wide enough to smooth the 4 x 4 sampling pattern away
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) a += texture(uAo, vUV + vec2(float(x), float(y)) * t).r * (2.0 - abs(float(x))) * (2.0 - abs(float(y)));
    c *= mix(1.0, a / 16.0, uAoK);
  }
  c += texture(uBloom, vUV).rgb * uBloomK;
  vec2 q = vUV - 0.5;
  c *= 1.0 - uVig * dot(q, q) * 1.5;
  c = aces(c);
  c = pow(c, vec3(1.0 / 2.2));
  o = vec4(c, 1.0);
}`,Ao=`
in vec2 vUV; uniform sampler2D uTex; uniform vec2 uTexel; uniform float uSharp;
out vec4 o;
float n2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec3 c = texture(uTex, vUV).rgb;
  vec3 n = texture(uTex, vUV + vec2(0.0, uTexel.y)).rgb, s = texture(uTex, vUV - vec2(0.0, uTexel.y)).rgb;
  vec3 e = texture(uTex, vUV + vec2(uTexel.x, 0.0)).rgb, w = texture(uTex, vUV - vec2(uTexel.x, 0.0)).rgb;
  vec3 mn = min(c, min(min(n, s), min(e, w))), mx = max(c, max(max(n, s), max(e, w)));
  vec3 amp = sqrt(clamp(min(mn, 1.0 - mx) / max(mx, vec3(1e-3)), 0.0, 1.0));
  vec3 wgt = amp * (-1.0 / mix(8.0, 5.0, uSharp));
  c = clamp((c + (n + s + e + w) * wgt) / (1.0 + 4.0 * wgt), 0.0, 1.0);
  c += (n2(gl_FragCoord.xy) - 0.5) / 255.0;
  o = vec4(c, 1.0);
}`;var da=n=>{let f=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/f,n[1]/f,n[2]/f]},La=(n,f)=>[n[0]-f[0],n[1]-f[1],n[2]-f[2]],Ja=(n,f)=>[n[1]*f[2]-n[2]*f[1],n[2]*f[0]-n[0]*f[2],n[0]*f[1]-n[1]*f[0]];function zn(){let n=[],f=1,d=0,t=(S,H,M,U,K,N,F)=>{let j=Ja(La(H,S),La(M,S)),D=j[0]*(U[0]+K[0]+N[0])+j[1]*(U[1]+K[1]+N[1])+j[2]*(U[2]+K[2]+N[2]),q=F+d*.25;D<0?n.push(...S,...U,q,f,...M,...N,q,f,...H,...K,q,f):n.push(...S,...U,q,f,...H,...K,q,f,...M,...N,q,f)},c=(S,H,M,U)=>{let K=da(Ja(La(H,S),La(M,S)));t(S,H,M,K,K,K,U)},L=(S,H,M,U,K)=>{c(S,H,M,K),c(S,M,U,K)};return{out:n,box:(S,H,M,U="")=>{let K=(F,j,D)=>[S[0]+F*H[0],S[1]+j*H[1],S[2]+D*H[2]],N={"x+":[[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1]],"x-":[[-1,-1,1],[-1,1,1],[-1,1,-1],[-1,-1,-1]],"y+":[[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1]],"y-":[[-1,-1,1],[-1,-1,-1],[1,-1,-1],[1,-1,1]],"z+":[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],"z-":[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]]};for(let F in N){if(U.includes(F))continue;let j=N[F].map(D=>K(...D));L(j[0],j[1],j[2],j[3],M)}},limb:(S,H,M,U,K,N=4)=>{let F=da(La(H,S)),j=Math.abs(F[1])>.9?[1,0,0]:[0,1,0],D=da(Ja(F,j)),q=Ja(F,D),y=(P,tt)=>Array.from({length:N},(st,et)=>{let at=et/N*Math.PI*2,Et=[D[0]*Math.cos(at)+q[0]*Math.sin(at),D[1]*Math.cos(at)+q[1]*Math.sin(at),D[2]*Math.cos(at)+q[2]*Math.sin(at)];return[[P[0]+Et[0]*tt,P[1]+Et[1]*tt,P[2]+Et[2]*tt],Et]}),I=y(S,M),z=y(H,U);for(let P=0;P<N;P++){let tt=(P+1)%N;t(I[P][0],z[P][0],z[tt][0],I[P][1],z[P][1],z[tt][1],K),t(I[P][0],z[tt][0],I[tt][0],I[P][1],z[tt][1],I[tt][1],K)}},ball:(S,H,M,U=1,K=null)=>{let N=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],F=[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]].map(y=>y.map(I=>N[I])),j=(y,I)=>da([(y[0]+I[0])/2,(y[1]+I[1])/2,(y[2]+I[2])/2]);for(let y=0;y<U;y++){let I=[];for(let[z,P,tt]of F){let st=j(z,P),et=j(P,tt),at=j(tt,z);I.push([z,st,at],[st,P,et],[at,et,tt],[st,et,at])}F=I}let D=y=>[S[0]+y[0]*H[0],S[1]+y[1]*H[1],S[2]+y[2]*H[2]],q=y=>da([y[0]/H[0],y[1]/H[1],y[2]/H[2]]);for(let y of F)K&&!K(da([y[0][0]+y[1][0]+y[2][0],y[0][1]+y[1][1]+y[2][1],y[0][2]+y[1][2]+y[2][2]]))||t(D(y[0]),D(y[1]),D(y[2]),q(y[0]),q(y[1]),q(y[2]),M)},torso:(S,H,M,U,K,N,F,j=8)=>{let D=(z,P,tt)=>Array.from({length:j},(st,et)=>{let at=et/j*Math.PI*2;return[[Math.cos(at)*tt[0],z,P+Math.sin(at)*tt[1]],da([Math.cos(at)/tt[0],0,Math.sin(at)/tt[1]])]}),q=D(S,M,K),y=D(H,M+U,N),I=[0,H+.075,M+U];for(let z=0;z<j;z++){let P=(z+1)%j;t(q[z][0],y[P][0],y[z][0],q[z][1],y[P][1],y[z][1],F),t(q[z][0],q[P][0],y[P][0],q[z][1],q[P][1],y[P][1],F);let tt=da([y[z][1][0]*.5,.86,y[z][1][2]*.5]),st=da([y[P][1][0]*.5,.86,y[P][1][2]*.5]);t(y[z][0],y[P][0],I,tt,st,[0,1,0],F)}},lathe:(S,H,M,U)=>{let K=S.map((N,F)=>{let j=S[Math.max(0,F-1)],D=S[Math.min(S.length-1,F+1)],q=-(D[2]+D[3]-(j[2]+j[3]))*.5/Math.max(D[0]-j[0],1e-4);return Array.from({length:H},(y,I)=>{let z=I/H*Math.PI*2;return[[Math.cos(z)*N[2],N[0],N[1]+Math.sin(z)*N[3]],da([Math.cos(z)/N[2]*N[3],q,Math.sin(z)])]})});for(let N=0;N<K.length-1;N++)for(let F=0;F<H;F++){let j=(F+1)%H,D=K[N],q=K[N+1],y=f;U&&(f=(U[N]+U[N+1])/2),t(D[F][0],q[j][0],q[F][0],D[F][1],q[j][1],q[F][1],M),t(D[F][0],D[j][0],q[j][0],D[F][1],D[j][1],q[j][1],M),f=y}},quad:L,ao:S=>{f=S},grp:S=>{d=S}}}var Wa=8;function Eo(n){n.ao(.78),n.box([0,.435,.01],[.215,.022,.2],0),n.box([0,.64,-.215],[.215,.2,.02],0,"y-"),n.ao(.6),n.box([0,.37,-.12],[.26,.028,.028],5,"x+x-"),n.box([.2,.185,-.12],[.022,.185,.022],5,"y+y-"),n.ao(1)}function Fo(){let n=zn();Eo(n);let f=n.out.length/Wa;n.ao(.9),n.torso(.46,.97,-.085,-.02,[.165,.105],[.195,.095],1),n.ao(1),n.grp(3),n.ball([0,1.125,-.095],[.098,.118,.108],2),n.grp(0),n.ao(.75),n.grp(3),n.limb([0,.99,-.1],[0,1.06,-.1],.05,.045,3,4),n.grp(0);for(let d of[-1,1])n.ao(.95),n.grp(d<0?1:2),n.limb([d*.215,.935,-.1],[d*.235,.67,-.03],.052,.042,1,5),n.grp(0),n.ao(.9),n.grp(d<0?1:2),n.limb([d*.235,.67,-.03],[d*.1,.6,.15],.04,.034,3,5),n.grp(0),n.ao(.85),n.limb([d*.095,.52,-.08],[d*.105,.535,.3],.078,.062,4,5),n.ao(.7),n.limb([d*.105,.535,.3],[d*.105,.06,.33],.058,.045,4,5),n.ao(.6),n.box([d*.105,.035,.37],[.045,.035,.1],6,"y-z-");return{v:new Float32Array(n.out),seatVerts:f,verts:n.out.length/Wa}}function Mo(){let n=zn();Eo(n);let f=n.out.length/Wa;n.lathe([[.45,-.07,.165,.118],[.6,-.082,.15,.1],[.8,-.092,.178,.108],[.925,-.096,.192,.098],[.985,-.096,.118,.074],[1.012,-.096,.052,.05]],12,1,[.72,.82,.95,1,1,.9]),n.ao(.74),n.grp(3),n.lathe([[1.005,-.096,.047,.047],[1.075,-.094,.044,.046]],8,3),n.grp(0),n.ao(1),n.grp(3),n.ball([0,1.128,-.09],[.094,.116,.104],10,2),n.grp(0),n.grp(3),n.ball([0,1.112,.012],[.014,.022,.02],10,1),n.grp(0);let d=t=>(t[1]>.16||t[2]<-.28)&&!(t[2]>.48&&t[1]<.66);n.grp(3),n.ball([0,1.137,-.098],[.101,.119,.11],7,2,d),n.grp(0),n.ao(.85),n.grp(3),n.ball([0,1.035,-.168],[.088,.115,.046],9,1),n.grp(0),n.ao(1),n.grp(3),n.box([0,1.168,.035],[.078,.007,.062],8),n.grp(0);for(let t of[-1,1])n.ao(1),n.ball([t*.196,.926,-.096],[.054,.052,.054],1,1),n.ao(.95),n.grp(t<0?1:2),n.limb([t*.212,.925,-.096],[t*.238,.675,-.03],.051,.043,1,8),n.grp(0),n.ao(.9),n.grp(t<0?1:2),n.ball([t*.238,.675,-.03],[.043,.043,.043],3,1),n.grp(0),n.grp(t<0?1:2),n.limb([t*.238,.675,-.03],[t*.105,.603,.145],.04,.031,3,8),n.grp(0),n.grp(t<0?1:2),n.ball([t*.085,.6,.168],[.042,.024,.046],3,1),n.grp(0),n.ao(.86),n.limb([t*.095,.525,-.07],[t*.105,.535,.295],.082,.066,4,8),n.ball([t*.105,.535,.3],[.066,.066,.066],4,1),n.ao(.72),n.limb([t*.105,.535,.3],[t*.105,.075,.33],.058,.044,4,8),n.ao(.62),n.ball([t*.105,.042,.372],[.047,.042,.112],6,1);return{v:new Float32Array(n.out),seatVerts:f,verts:n.out.length/Wa}}function To(){let n=zn();n.ao(.78),n.box([0,.435,.01],[.215,.022,.2],0,"y-"),n.box([0,.64,-.215],[.215,.2,.02],0,"y-");let f=n.out.length/Wa;return n.ao(.9),n.torso(.46,.97,-.085,-.02,[.2,.105],[.235,.095],1,6),n.ao(1),n.grp(3),n.ball([0,1.125,-.095],[.098,.118,.108],2),n.grp(0),n.ao(.82),n.box([0,.525,.11],[.165,.07,.2],4,"y-z-"),n.ao(.7),n.box([0,.26,.315],[.155,.26,.05],4,"y+y-"),{v:new Float32Array(n.out),seatVerts:f,verts:n.out.length/Wa}}function Ro(){let n=zn();return n.ao(.95),n.torso(.88,1.4,0,0,[.21,.1],[.24,.095],1,6),n.ao(1),n.grp(3),n.ball([0,1.565,0],[.098,.118,.108],2,0),n.grp(0),n.ao(.75),n.box([0,.45,0],[.15,.45,.07],4,"y+y-"),{v:new Float32Array(n.out),seatVerts:0,verts:n.out.length/Wa}}function $o(){let n=zn();n.ao(.95),n.torso(.88,1.4,0,0,[.165,.1],[.195,.095],1),n.ao(1),n.grp(3),n.ball([0,1.565,0],[.098,.118,.108],2),n.grp(0),n.ao(.75),n.grp(3),n.limb([0,1.42,0],[0,1.49,0],.05,.045,3,4),n.grp(0);for(let f of[-1,1])n.ao(.95),n.grp(f<0?1:2),n.limb([f*.215,1.365,0],[f*.245,1.09,.01],.052,.042,1,5),n.grp(0),n.ao(.9),n.grp(f<0?1:2),n.limb([f*.245,1.09,.01],[f*.235,.84,.07],.04,.034,3,5),n.grp(0),n.ao(.8),n.limb([f*.085,.9,0],[f*.095,.48,.02],.082,.06,4,5),n.ao(.68),n.limb([f*.095,.48,.02],[f*.095,.06,0],.058,.045,4,5),n.ao(.55),n.box([f*.095,.035,.04],[.045,.035,.1],6,"y-");return{v:new Float32Array(n.out),seatVerts:0,verts:n.out.length/Wa}}function So(){let n=[],f=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],d=[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]],t=(i,u)=>da([(i[0]+u[0])/2,(i[1]+u[1])/2,(i[2]+u[2])/2]),c=7,L=()=>(c=c*16807%2147483647,c/2147483647),g=(i,u,_)=>{for(let[S,H,M]of d){let U=f[S],K=f[H],N=f[M],F=t(U,K),j=t(K,N),D=t(N,U);for(let q of[[U,F,D],[F,K,j],[D,j,N],[F,j,D]])for(let y of q){let I=1+.16*Math.sin(y[0]*7.1+y[1]*5.3+y[2]*6.7+i[0]),z=y[1]<0?y[1]*.55:y[1];n.push(i[0]+y[0]*u[0]*I,i[1]+z*u[1]*I,i[2]+y[2]*u[2]*I,0,i[0],i[1]-u[1]*.3,i[2],_)}}};g([0,7,0],[2.1,1.9,2.1],1);for(let i=0;i<5;i++){let u=i/5*Math.PI*2+.4,_=1.45+L()*.35;g([Math.cos(u)*_,5.7+L()*.9,Math.sin(u)*_],[1.4+L()*.3,1.25+L()*.3,1.4+L()*.3],.8+L()*.25)}let v=(i,u,_,S)=>{let M=da(La(u,i)),U=Math.abs(M[1])>.9?[1,0,0]:[0,1,0],K=da(Ja(M,U)),N=Ja(M,K),F=(j,D,q)=>{let y=q/5*Math.PI*2;return[j[0]+(K[0]*Math.cos(y)+N[0]*Math.sin(y))*D,j[1]+(K[1]*Math.cos(y)+N[1]*Math.sin(y))*D,j[2]+(K[2]*Math.cos(y)+N[2]*Math.sin(y))*D]};for(let j=0;j<5;j++){let D=(j+1)%5,q=[F(i,_,j),F(u,S,j),F(u,S,D),F(i,_,j),F(u,S,D),F(i,_,D)],y=[(i[0]+u[0])/2,(i[1]+u[1])/2,(i[2]+u[2])/2];for(let I=0;I<6;I+=3){let z=Ja(La(q[I+1],q[I]),La(q[I+2],q[I])),P=La(q[I],y),tt=La(P,[M[0]*(P[0]*M[0]+P[1]*M[1]+P[2]*M[2]),M[1]*(P[0]*M[0]+P[1]*M[1]+P[2]*M[2]),M[2]*(P[0]*M[0]+P[1]*M[1]+P[2]*M[2])]),st=z[0]*tt[0]+z[1]*tt[1]+z[2]*tt[2]<0?[q[I],q[I+2],q[I+1]]:[q[I],q[I+1],q[I+2]];for(let et of st){let at=(et[0]-i[0])*M[0]+(et[1]-i[1])*M[1]+(et[2]-i[2])*M[2];n.push(et[0],et[1],et[2],1,i[0]+M[0]*at,i[1]+M[1]*at,i[2]+M[2]*at,1)}}}};v([0,0,0],[0,4.3,0],.3,.2);for(let i=0;i<3;i++){let u=i/3*Math.PI*2+1.1;v([0,3.9,0],[Math.cos(u)*1.4,5.7,Math.sin(u)*1.4],.15,.07)}return new Float32Array(n)}function zo(){let n=[],f=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],d=[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]],t=(v,i)=>da([(v[0]+i[0])/2,(v[1]+i[1])/2,(v[2]+i[2])/2]);for(let[v,i,u]of d){let _=f[v],S=f[i],H=f[u],M=t(_,S),U=t(S,H),K=t(H,_);for(let N of[[_,M,K],[M,S,U],[K,U,H],[M,U,K]])for(let F of N)n.push(F[0]*3,(F[1]<0?F[1]*1.5:F[1]*2.6)+6.3,F[2]*3,0,0,5.6,0,.92)}let c=.28,L=4.4,g=[[c,c],[-c,c],[-c,-c],[c,-c]];for(let v=0;v<4;v++){let i=g[v],u=g[(v+1)%4];for(let _ of[[i[0],0,i[1]],[u[0],L,u[1]],[u[0],0,u[1]],[i[0],0,i[1]],[i[0],L,i[1]],[u[0],L,u[1]]])n.push(_[0],_[1],_[2],1,0,_[1],0,1)}return new Float32Array(n)}function Lo(n,f,d){let t=[],L=[.22,.1],g=[L[0],6.6,L[1]];for(let u=0;u<d;u++){let _=u/d*Math.PI*2,S=(u+1)/d*Math.PI*2,H=(U,K)=>{let N=.24-.09*(K/6.6),F=K/6.6;return[L[0]*F*F+Math.cos(U)*N,K,L[1]*F*F+Math.sin(U)*N]},M=[H(_,0),H(S,0),H(S,6.6),H(_,0),H(S,6.6),H(_,6.6)];for(let U of[M[0],M[2],M[1],M[3],M[5],M[4]]){let K=U[1]/6.6;t.push(U[0],U[1],U[2],1,L[0]*K*K,U[1],L[1]*K*K,1)}}let v=11,i=()=>(v=v*16807%2147483647,v/2147483647);for(let u=0;u<n;u++){let _=u/n*Math.PI*2+i()*.5,S=u%3===0?1.15:u%3===1?.55:.05,H=2.7+i()*.7,M=.78+i()*.34,U=Math.cos(_),K=Math.sin(_),N=-K,F=U,j=D=>{let q=H*D,y=6.6+.25+S*H*.55*D-(.75+.35*S)*H*D*D;return[g[0]+U*q,y,g[2]+K*q]};for(let D=0;D<f;D++){let q=D/f,y=(D+1)/f,I=.42*Math.sin(Math.PI*(.12+.88*q))+.04,z=D+1===f?.02:.42*Math.sin(Math.PI*(.12+.88*y))+.04,P=j(q),tt=j(y),st=[P[0]-N*I,P[1]-.1*I,P[2]-F*I],et=[P[0]+N*I,P[1]-.1*I,P[2]+F*I],at=[tt[0]+N*z,tt[1]-.1*z,tt[2]+F*z],Et=[tt[0]-N*z,tt[1]-.1*z,tt[2]-F*z];for(let Ft of[[st,et,at],[st,at,Et],[st,at,et],[st,Et,at]])for(let Nt of Ft)t.push(Nt[0],Nt[1],Nt[2],0,Nt[0]-U*.25,Nt[1]-1,Nt[2]-K*.25,M)}}return new Float32Array(t)}function Do(){return Lo(13,4,6)}function _o(){return Lo(7,2,3)}function zr(){let n=[],f=(v,i)=>[v[0]-i[0],v[1]-i[1],v[2]-i[2]],d=(v,i)=>[v[1]*i[2]-v[2]*i[1],v[2]*i[0]-v[0]*i[2],v[0]*i[1]-v[1]*i[0]],t=v=>{let i=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/i,v[1]/i,v[2]/i]},c=(v,i,u,_,S)=>{let H=d(f(i,v),f(u,v)),M=H[0]*_[0]+H[1]*_[1]+H[2]*_[2]<0;for(let U of M?[v,u,i]:[v,i,u])n.push(U[0],U[1],U[2],_[0],_[1],_[2],S)},L=(v,i,u,_,S)=>{let H=(F,j,D,q)=>[F,D?j[1]:j[0],j[2]+q*j[3]],M=[(v+u)/2,(i[0]+i[1]+_[0]+_[1])/4,(i[2]+_[2])/2],U=(F,j,D,q)=>{let y=t(d(f(j,F),f(D,F))),I=[(F[0]+D[0])/2-M[0],(F[1]+D[1])/2-M[1],(F[2]+D[2])/2-M[2]],z=y[0]*I[0]+y[1]*I[1]+y[2]*I[2]<0?[-y[0],-y[1],-y[2]]:y;c(F,j,D,z,S),c(F,D,q,z,S)},K=[H(v,i,0,-1),H(v,i,0,1),H(v,i,1,1),H(v,i,1,-1)],N=[H(u,_,0,-1),H(u,_,0,1),H(u,_,1,1),H(u,_,1,-1)];U(K[0],K[1],K[2],K[3]),U(N[0],N[1],N[2],N[3]);for(let F=0;F<4;F++){let j=(F+1)%4;U(K[F],K[j],N[j],N[F])}},g=(v,i,u,_)=>{let H=Math.sign(i);for(let M=0;M<14;M++){let U=M/14*Math.PI*2,K=(M+1)/14*Math.PI*2,N=(z,P)=>[v+Math.cos(z)*u,.02+u+Math.sin(z)*u,P],F=z=>[Math.cos(z),Math.sin(z),0],j=i-_/2,D=i+_/2;for(let[z,P,tt]of[[N(U,j),N(K,j),N(K,D)],[N(U,j),N(K,D),N(U,D)]]){let st=F((U+K)/2);c(z,P,tt,st,1)}let q=H>0?D:j,y=[v,.02+u,q];c(y,N(U,q),N(K,q),[0,0,H],1);let I=z=>[v+Math.cos(z)*u*.62,.02+u+Math.sin(z)*u*.62,q+H*.012];c([v,.02+u,q+H*.012],I(U),I(K),[0,0,H],4)}};L(-2.25,[.09,.14,0,.72],1.45,[.09,.14,0,.42],3),L(.35,[.16,.6,0,.3],2.62,[.2,.33,0,.09],0),L(-2.05,[.18,.48,0,.13],.35,[.16,.62,0,.33],0),L(-1.35,[.46,.6,0,.07],-.25,[.6,.98,0,.12],0);for(let v of[-1,1]){L(-1.75,[.14,.32,v*.4,.14],.3,[.14,.52,v*.55,.21],0),L(.3,[.14,.5,v*.55,.21],.55,[.2,.44,v*.5,.14],3),L(-.25,[.66,.7,v*.26,.022],.62,[.6,.64,v*.1,.022],3),L(2.22,[.07,.3,v*.93,.015],2.78,[.07,.2,v*.93,.015],0),L(-2.72,[.34,.98,v*.5,.015],-2.22,[.34,.98,v*.5,.015],0);for(let[i,u]of[[1.72,.8],[-1.7,.8]])L(i-.28,[.3,.33,v*.5,.3],i-.2,[.3,.33,v*.5,.3],3),L(i+.12,[.4,.43,v*.5,.3],i+.2,[.4,.43,v*.5,.3],3);g(1.72,v*.82,.345,.33),g(-1.7,v*.8,.345,.4)}L(.5,[.6,.64,0,.022],.68,[.42,.46,0,.022],3),L(2.28,[.085,.115,0,.93],2.78,[.085,.115,0,.93],0),L(2.24,[.15,.2,0,.9],2.52,[.13,.17,0,.9],3),L(-2.7,[.86,.9,0,.5],-2.3,[.8,.84,0,.5],3),L(-2.66,[.94,.98,0,.5],-2.42,[.91,.95,0,.5],0),L(-2.6,[.38,.42,0,.5],-2.34,[.36,.4,0,.5],3),L(-2.52,[.4,.82,0,.025],-2.36,[.4,.82,0,.025],3),L(-2.76,[.36,.48,0,.07],-2.72,[.36,.48,0,.07],2);{let v=[.02,.7,0],i=.125,u=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],_=[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]],S=(H,M)=>t([(H[0]+M[0])/2,(H[1]+M[1])/2,(H[2]+M[2])/2]);for(let[H,M,U]of _){let K=u[H],N=u[M],F=u[U],j=S(K,N),D=S(N,F),q=S(F,K);for(let y of[[K,j,q],[j,N,D],[q,D,F],[j,D,q]]){let I=y.map(st=>[v[0]+st[0]*i,v[1]+st[1]*i,v[2]+st[2]*i]),z=d(f(I[1],I[0]),f(I[2],I[0])),tt=z[0]*y[0][0]+z[1]*y[0][1]+z[2]*y[0][2]<0?[0,2,1]:[0,1,2];for(let st of tt)n.push(I[st][0],I[st][1],I[st][2],y[st][0],y[st][1],y[st][2],5)}}}return new Float32Array(n)}var Oo=[[.85,.06,.05],[.02,.35,.33],[.95,.45,.02],[.05,.12,.45],[.02,.28,.16],[.8,.8,.82],[.05,.25,.75],[.9,.25,.45],[.1,.1,.11],[.55,.75,.1],[.95,.95,.92]];async function Co(n,f,d){let t=n.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!t)throw new Error("nowebgl2");let L=!!(t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float")),g=t.getParameter(t.MAX_SAMPLES)||0,v=async r=>{let k=await fetch(r);if(!k.ok)throw new Error("load "+r);let R=+k.headers.get("Content-Length")||0;if(!k.body||!k.body.getReader)return new Uint8Array(await k.arrayBuffer());let E=k.body.getReader(),Y=[],yt=0;for(;;){let{done:ht,value:St}=await E.read();if(ht)break;Y.push(St),yt+=St.length,d&&d(yt,R)}let nt=new Uint8Array(yt),Gt=0;for(let ht of Y)nt.set(ht,Gt),Gt+=ht.length;return nt},i=async(r,k)=>{let R=new DataView(r.buffer,r.byteOffset,r.byteLength),E=8,Y=0,yt=0,nt=[];for(;E<r.length;){let St=R.getUint32(E),Kt=String.fromCharCode(r[E+4],r[E+5],r[E+6],r[E+7]);if(Kt==="IHDR")Y=R.getUint32(E+8),yt=R.getUint32(E+12);else if(Kt==="IDAT")nt.push(r.subarray(E+8,E+8+St));else if(Kt==="IEND")break;E+=12+St}let Gt=St=>{if(!k)return!0;if(St.length<k.len)return!1;let Kt=0;for(let zt=0;zt<k.len;zt++)Kt=Kt+St[zt]>>>0;return Kt===k.sum};if(typeof DecompressionStream<"u"&&new Blob([]).stream)try{let St=new Uint8Array(await new Response(new Blob(nt).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),Kt=new Uint8Array(Y*yt);for(let zt=0;zt<yt;zt++)Kt.set(St.subarray(zt*(Y+1)+1,(zt+1)*(Y+1)),zt*Y);if(Gt(Kt))return Kt}catch{}let ht=URL.createObjectURL(new Blob([r],{type:"image/png"}));try{let St=await new Promise((te,Te)=>{let de=new Image;de.onload=()=>te(de),de.onerror=()=>Te(new Error("scene image")),de.src=ht}),Kt=document.createElement("canvas");Kt.width=Y,Kt.height=yt;let zt=Kt.getContext("2d",{willReadFrequently:!0});zt.drawImage(St,0,0);let ke=zt.getImageData(0,0,Y,yt).data,Ut=new Uint8Array(Y*yt);for(let te=0;te<Y*yt;te++)Ut[te]=ke[te*4];if(!Gt(Ut))throw new Error("scene data");return Ut}finally{URL.revokeObjectURL(ht)}},[u,_,S]=await Promise.all([fetch(f+"scene.json").then(r=>r.json()),v(f+"scene.png"),new Promise((r,k)=>{let R=new Image;R.onload=()=>r(R),R.onerror=()=>k(new Error("light")),R.src=f+"light.jpg"})]),H=(await i(_,u.bin)).subarray(0,u.bin.len),M=H.buffer.slice(H.byteOffset,H.byteOffset+H.byteLength),U=u.sections,K=r=>new Uint8Array(M,U[r].off,U[r].len),N=(r,k=t.ARRAY_BUFFER,R=t.STATIC_DRAW)=>{let E=t.createBuffer();return t.bindBuffer(k,E),t.bufferData(k,r,R),E},F=r=>{let k=t.createVertexArray();return t.bindVertexArray(k),r(),t.bindVertexArray(null),k},j=F(()=>{N(K("solid_v")),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.SHORT,!1,16,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.BYTE,!0,16,8),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,1,t.UNSIGNED_BYTE,!1,16,11),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.UNSIGNED_BYTE,!0,16,12),N(K("solid_i"),t.ELEMENT_ARRAY_BUFFER)}),D=(r,k)=>F(()=>{N(K(r)),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.SHORT,!1,8,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.UNSIGNED_BYTE,!0,8,4),N(K(k),t.ELEMENT_ARRAY_BUFFER)}),q=D("g1_v","g1_i"),y=D("g2_v","g2_i"),I=F(()=>{N(K("water_v")),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.SHORT,!1,4,0),N(K("water_i"),t.ELEMENT_ARRAY_BUFFER)}),z=F(()=>{N(K("track_v")),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.SHORT,!1,12,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,1,t.UNSIGNED_SHORT,!1,12,4),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.BYTE,!1,12,6),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,1,t.UNSIGNED_BYTE,!1,12,8),N(K("track_i"),t.ELEMENT_ARRAY_BUFFER)}),P=U.fence_v.count,tt=new Uint32Array(P/4*6);for(let r=0,k=0;r<P/4;r++){let R=r*4;tt[k++]=R,tt[k++]=R+1,tt[k++]=R+2,tt[k++]=R,tt[k++]=R+2,tt[k++]=R+3}let st=F(()=>{N(K("fence_v")),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.SHORT,!1,12,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,1,t.UNSIGNED_SHORT,!1,12,6),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,1,t.UNSIGNED_BYTE,!1,12,8),N(tt,t.ELEMENT_ARRAY_BUFFER)}),et=3e4,at=F(()=>{N(new Float32Array([-et,-et,et,-et,et,et,-et,-et,et,et,-et,et])),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,8,0)}),Et=new Float32Array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1]),Ft=U.lamps.count,Nt=F(()=>{N(Et),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,8,0),N(K("lamps")),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,20,0),t.vertexAttribDivisor(1,1),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.FLOAT,!1,20,12),t.vertexAttribDivisor(2,1)}),ne=U.vlamps?U.vlamps.count:0,pt=ne?F(()=>{N(Et),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,8,0),N(K("vlamps")),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,20,0),t.vertexAttribDivisor(1,1),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.FLOAT,!1,20,12),t.vertexAttribDivisor(2,1)}):null,xt=u.solidChunks||[{o:0,n:U.solid_i.count,b:[-1e5,0,-1e5,1e5,500,1e5]}],se=(r,k,R)=>{let E=R?-k[4]:k[1],Y=R?-k[1]:k[4],yt=0,nt=0,Gt=0,ht=0,St=0;for(let Kt=0;Kt<8;Kt++){let zt=Kt&1?k[3]:k[0],ke=Kt&2?Y:E,Ut=Kt&4?k[5]:k[2],te=r[0]*zt+r[4]*ke+r[8]*Ut+r[12],Te=r[1]*zt+r[5]*ke+r[9]*Ut+r[13],de=r[3]*zt+r[7]*ke+r[11]*Ut+r[15];te<-de&&yt++,te>de&&nt++,Te<-de&&Gt++,Te>de&&ht++,de<=0&&St++}return!(yt===8||nt===8||Gt===8||ht===8||St===8)},Z=[],ut=[];function kt(r,k,R){R.length=0;for(let E of xt)if(se(r,E.b,k)){let Y=R.length;Y&&R[Y-2]+R[Y-1]===E.o?R[Y-1]+=E.n:R.push(E.o,E.n)}return R}function lt(r,k=!0){t.bindVertexArray(j);for(let R=0;R<r.length;R+=2)t.drawElements(t.TRIANGLES,r[R+1],t.UNSIGNED_INT,r[R]*4),ce.draws++,k&&(ce.tris+=r[R+1]/3)}let At=(()=>{let r=new Int16Array(M.slice(U.water_v.off,U.water_v.off+U.water_v.count*4)),k=new Uint32Array(M.slice(U.water_i.off,U.water_i.off+U.water_i.count*4)),R=[];for(let E=0;E<k.length;E+=3){let Y=r[k[E]*2]*.1,yt=r[k[E]*2+1]*.1,nt=r[k[E+1]*2]*.1,Gt=r[k[E+1]*2+1]*.1,ht=r[k[E+2]*2]*.1,St=r[k[E+2]*2+1]*.1,Kt=Math.abs((nt-Y)*(St-yt)-(ht-Y)*(Gt-yt))/2,zt=Math.min(40,Math.max(1,Math.round(Kt/1500)));for(let ke=0;ke<zt;ke++){let Ut=(ke*.61803+.21)%1,te=(ke*.75487+.37)%1;Ut+te>1&&(Ut=1-Ut,te=1-te),R.push(Y+(nt-Y)*Ut+(ht-Y)*te,yt+(Gt-yt)*Ut+(St-yt)*te)}}return new Float32Array(R)})();function Rt(r){for(let k=0;k<At.length;k+=2){let R=At[k],E=At[k+1],Y=r[3]*R+r[11]*E+r[15];if(Y<=.5||Y>6e3)continue;let yt=r[0]*R+r[8]*E+r[12],nt=r[1]*R+r[9]*E+r[13];if(Math.abs(yt)<Y*1.08&&Math.abs(nt)<Y*1.08)return!0}return!1}let Ct=U.trees.count,Wt=u.treeCells||[{off:0,n:Ct,x:0,z:0,r:1e6}],Lt=N(K("trees")),oe=r=>F(()=>{N(r),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,32,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,1,t.FLOAT,!1,32,12),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.FLOAT,!1,32,16),t.bindBuffer(t.ARRAY_BUFFER,Lt),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,4,t.FLOAT,!1,16,0),t.vertexAttribDivisor(2,1)}),me=u.treeKind==="palm",$e=me?Do():So(),Pt=me?_o():zo(),Ke=$e.length/8,Ce=Pt.length/8,Q=oe($e),mt=oe(Pt),$t=(r,k,R,E)=>{let Y=r[0]*k+r[8]*R+r[12],yt=r[1]*k+r[9]*R+r[13],nt=r[3]*k+r[11]*R+r[15],Gt=Math.hypot(r[0],r[4],r[8])*E,ht=Math.hypot(r[1],r[5],r[9])*E,St=Math.hypot(r[3],r[7],r[11])*E;return!(nt<-St||Y-Gt>nt+St||Y+Gt<-(nt+St)||yt-ht>nt+St||yt+ht<-(nt+St))};function le(r,k,R,E){let Y=[],yt=[];for(let nt of Wt){let Gt=Math.min(nt.n,Math.max(1,Math.round(nt.n*R)));if(!Gt||r&&!fn&&!$t(r,nt.x,nt.z,nt.r+14))continue;((k?Math.hypot(nt.x-k[0],nt.z-k[2],k[1])-nt.r:1e9)<E?yt:Y).push(nt.off,Gt)}t.bindBuffer(t.ARRAY_BUFFER,Lt);for(let[nt,Gt,ht]of[[yt,Q,Ke],[Y,mt,Ce]])if(nt.length){t.bindVertexArray(Gt);for(let St=0;St<nt.length;St+=2)t.vertexAttribPointer(2,4,t.FLOAT,!1,16,nt[St]*16),t.drawArraysInstanced(t.TRIANGLES,0,ht,nt[St+1]),ce.draws++,ce.tris+=ht/3*nt[St+1]}}let qt=Fo(),ve=Mo(),qe=To(),b=$o(),C=Ro(),T=3200,it=2200,dt=new Float32Array(T*6),h=new Float32Array(it*6),X=0,J=0,ot=0,G=0,rt=0,vt=new Float32Array(4),Vt=N(dt,t.ARRAY_BUFFER,t.DYNAMIC_DRAW),Mt=N(h,t.ARRAY_BUFFER,t.DYNAMIC_DRAW),Bt=(r,k)=>F(()=>{N(r.v),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,32,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,32,12),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.FLOAT,!1,32,24),t.bindBuffer(t.ARRAY_BUFFER,k),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.FLOAT,!1,24,0),t.vertexAttribDivisor(3,1),t.enableVertexAttribArray(4),t.vertexAttribPointer(4,2,t.FLOAT,!1,24,16),t.vertexAttribDivisor(4,1)}),he=Bt(qt,Vt),re=Bt(ve,Vt),Qt=Bt(qe,Vt),xe=Bt(b,Mt),sa=Bt(C,Mt),Ee=null,be=null,ge=new Uint8Array(12);function Ze(r,k,R,E=0,Y=1e9,yt=null){Ee=yt,X=Math.min(k,T),J=Math.min(E,X),ot=Math.min(Y,X-J),vt.set(R),X&&(t.bindBuffer(t.ARRAY_BUFFER,Vt),t.bufferSubData(t.ARRAY_BUFFER,0,r,0,X*6))}function Fa(r,k,R=1e9,E=null){be=E,G=Math.min(k,it),rt=Math.min(R,G),G&&(t.bindBuffer(t.ARRAY_BUFFER,Mt),t.bufferSubData(t.ARRAY_BUFFER,0,r,0,G*6))}let ka=64,m,jt=0,ye=F(()=>{m=N(new Float32Array(ka*6*8),t.ARRAY_BUFFER,t.DYNAMIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,32,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,32,12),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.FLOAT,!1,32,24)}),Ae=zr(),Ie=Ae.length/7,Qe=24,Ve=new Float32Array(Qe*7),Pe,Le=F(()=>{N(Ae),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,28,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,28,12),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,1,t.FLOAT,!1,28,24),Pe=N(Ve,t.ARRAY_BUFFER,t.DYNAMIC_DRAW),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.FLOAT,!1,28,0),t.vertexAttribDivisor(3,1),t.enableVertexAttribArray(4),t.vertexAttribPointer(4,3,t.FLOAT,!1,28,16),t.vertexAttribDivisor(4,1)}),Zt=U.car_v&&U.carf_v?{}:null;if(Zt){let r=(k,R)=>{let E={inst:new Float32Array(Qe*7),n:0,count:U[R].count};return E.vao=F(()=>{E.vbuf=N(new Float32Array(M.slice(U[k].off,U[k].off+U[k].len))),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,28,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,28,12),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,1,t.FLOAT,!1,28,24),E.buf=N(E.inst,t.ARRAY_BUFFER,t.DYNAMIC_DRAW),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.FLOAT,!1,28,0),t.vertexAttribDivisor(3,1),t.enableVertexAttribArray(4),t.vertexAttribPointer(4,3,t.FLOAT,!1,28,16),t.vertexAttribDivisor(4,1),E.ibuf=N(new Uint16Array(M.slice(U[R].off,U[R].off+U[R].len)),t.ELEMENT_ARRAY_BUFFER)}),E};Zt.near=r("car_v","car_i"),Zt.far=r("carf_v","carf_i"),Zt.frame=null,Zt.all={count:Zt.far.count,vao:F(()=>{t.bindBuffer(t.ARRAY_BUFFER,Zt.far.vbuf),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,28,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,28,12),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,1,t.FLOAT,!1,28,24),t.bindBuffer(t.ARRAY_BUFFER,Pe),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.FLOAT,!1,28,0),t.vertexAttribDivisor(3,1),t.enableVertexAttribArray(4),t.vertexAttribPointer(4,3,t.FLOAT,!1,28,16),t.vertexAttribDivisor(4,1),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,Zt.far.ibuf)})}}function pe(r,k,R){if(Zt.frame===r)return;Zt.frame=r;let E=r.cars.data,Y=r.cars.n,yt=[];for(let ht=0;ht<Y;ht++){let St=E[ht*7]-r.eye[0],Kt=E[ht*7+1]-r.eye[2];yt.push([Math.sqrt(St*St+r.eye[1]*r.eye[1]+Kt*Kt),ht])}yt.sort((ht,St)=>ht[0]-St[0]);let nt=Zt.near,Gt=Zt.far;nt.n=0,Gt.n=0;for(let[ht,St]of yt){let Kt=ht<R&&nt.n<k?nt:Gt;Kt.inst.set(E.subarray(St*7,St*7+7),Kt.n*7),Kt.n++}for(let ht of[nt,Gt])ht.n&&(t.bindBuffer(t.ARRAY_BUFFER,ht.buf),t.bufferSubData(t.ARRAY_BUFFER,0,ht.inst,0,ht.n*7))}let xa=8,rn=new Float32Array(Qe*(xa+1)*2*4),Aa,va=new Uint16Array(Qe*xa*6);for(let r=0,k=0;r<Qe;r++)for(let R=0;R<xa;R++){let E=r*(xa+1)*2+R*2;va[k++]=E,va[k++]=E+1,va[k++]=E+2,va[k++]=E+1,va[k++]=E+3,va[k++]=E+2}let _a=F(()=>{Aa=N(rn,t.ARRAY_BUFFER,t.DYNAMIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.FLOAT,!1,16,0),N(va,t.ELEMENT_ARRAY_BUFFER)});function Je(r,k){if(!r.cars||!r.cars.n||!r.cars.trail)return;let R=ie("trail",Ts,Rs);Xe(R,r,k),t.uniform1f(R.u.uK,(We.dayTrail?.25:0)+1.6*r.env.night),t.enable(t.BLEND),t.blendFuncSeparate(t.ONE,t.ONE,t.ONE,t.ONE),t.depthMask(!1),t.bindVertexArray(_a),t.drawElements(t.TRIANGLES,r.cars.n*xa*6,t.UNSIGNED_SHORT,0),ce.draws++,t.disable(t.BLEND),t.depthMask(!0)}let V=t.createVertexArray(),Fe=t.createTexture();t.bindTexture(t.TEXTURE_2D,Fe),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.NONE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,S),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);let ta=t.createTexture();t.bindTexture(t.TEXTURE_2D,ta),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([11,12,14,255]));let pa=t.getExtension("EXT_texture_filter_anisotropic");function ln(r){t.bindTexture(t.TEXTURE_2D,ta),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,r),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.REPEAT),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),pa&&t.texParameterf(t.TEXTURE_2D,pa.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,t.getParameter(pa.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}let ba={},ie=(r,k,R,E="")=>{let Y=r+"|"+E;return ba[Y]||(ba[Y]=bn(t,vs+k,vs+R,E)),ba[Y]},ga=(r,k)=>(ba[r]||(ba[r]=bn(t,yo,k)),ba[r]),ra=bn(t,vo,jn),_n=bn(t,bo,jn),He=bn(t,go,jn),Na=F(()=>{N(Et),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,8,0),t.bindBuffer(t.ARRAY_BUFFER,Mt),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,24,0),t.vertexAttribDivisor(1,1)}),cn=F(()=>{N(Et),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,8,0),t.bindBuffer(t.ARRAY_BUFFER,Pe),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,28,0),t.vertexAttribDivisor(1,1)}),gt={w:0,h:0,ok:!0};function es(r,k){if(!gt.ok)return!1;if(gt.w===r&&gt.h===k)return!0;gt.depthTex&&(t.deleteTexture(gt.depthTex),t.deleteFramebuffer(gt.depthFbo),t.deleteTexture(gt.tex),t.deleteFramebuffer(gt.fbo)),gt.w=r,gt.h=k,gt.hw=Math.max(2,r>>1),gt.hh=Math.max(2,k>>1),gt.depthTex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,gt.depthTex),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,r,k,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),gt.depthFbo=Pa(t,null,gt.depthTex),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE);let R=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE;gt.tex=Qa(t,gt.hw,gt.hh,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,t.LINEAR),gt.fbo=Pa(t,gt.tex);for(let E of["bA","bB"])gt[E]&&(t.deleteTexture(gt[E].t),t.deleteFramebuffer(gt[E].f));gt.bA={w:gt.hw,h:gt.hh},gt.bB={w:Math.max(2,gt.hw>>1),h:Math.max(2,gt.hh>>1)};for(let E of[gt.bA,gt.bB])E.t=Qa(t,E.w,E.h,ya,Ia,Ma,t.LINEAR),E.f=Pa(t,E.t);return R=R&&t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),gt.ok=R,gt.checked=!1,R}let ft={w:0,h:0,samples:0},we={hdr:L,msaa:g,r11:L&&!!t.getExtension("EXT_color_buffer_float")},ya,Ia,Ma,dn,gn,Va=()=>{dn=we.hdr?t.RGBA16F:t.RGBA8,gn=we.hdr?t.HALF_FLOAT:t.UNSIGNED_BYTE,we.hdr&&we.r11?(ya=t.R11F_G11F_B10F,Ia=t.RGB,Ma=t.UNSIGNED_INT_10F_11F_11F_REV):(ya=dn,Ia=t.RGBA,Ma=gn)};Va();function as(){for(let r of["msFbo","resFbo","reflFbo","ldrFbo"])ft[r]&&t.deleteFramebuffer(ft[r]);for(let r of["msColor","msDepth","reflDepth"])ft[r]&&t.deleteRenderbuffer(ft[r]);for(let r of["resTex","reflTex","ldrTex"])ft[r]&&t.deleteTexture(ft[r]);if(ft.bloom)for(let r of ft.bloom)t.deleteFramebuffer(r.f),t.deleteTexture(r.t)}function je(r,k,R,E,Y){as(),Object.assign(ft,{w:r,h:k,samples:R,refl:E,bl:Y}),ft.msFbo=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,ft.msFbo),ft.msColor=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,ft.msColor),R>1?t.renderbufferStorageMultisample(t.RENDERBUFFER,R,ya,r,k):t.renderbufferStorage(t.RENDERBUFFER,ya,r,k),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ft.msColor),ft.msDepth=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,ft.msDepth),R>1?t.renderbufferStorageMultisample(t.RENDERBUFFER,R,t.DEPTH_COMPONENT24,r,k):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,r,k),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,ft.msDepth);let yt=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE;if(ft.resTex=Qa(t,r,k,ya,Ia,Ma,t.LINEAR),ft.resFbo=Pa(t,ft.resTex),yt=yt&&t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE,E){let ht=Math.max(2,r>>1),St=Math.max(2,k>>1);ft.reflTex=Qa(t,ht,St,dn,t.RGBA,gn,t.LINEAR),ft.reflFbo=Pa(t,ft.reflTex),ft.reflDepth=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,ft.reflDepth),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,ht,St),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,ft.reflDepth),ft.rw=ht,ft.rh=St}else ft.reflTex=ft.reflFbo=ft.reflDepth=null;ft.ldrTex=Qa(t,r,k,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,t.LINEAR),ft.ldrFbo=Pa(t,ft.ldrTex),ft.bloom=[];let nt=r,Gt=k;for(let ht=0;ht<Y;ht++){nt=Math.max(2,nt>>1),Gt=Math.max(2,Gt>>1);let St=Qa(t,nt,Gt,ya,Ia,Ma,t.LINEAR);ft.bloom.push({t:St,f:Pa(t,St),w:nt,h:Gt}),yt=yt&&t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE}return t.bindFramebuffer(t.FRAMEBUFFER,null),yt}function yn(r,k,R,E,Y){if(R=Math.min(R,we.msaa),ft.w===r&&ft.h===k&&ft.samples===R&&ft.refl===E&&ft.bl===Y)return;let yt=R;for(let nt=0;nt<6;nt++){if(je(r,k,R,E,Y))return;we.r11?(we.r11=!1,Va()):R>1&&we.hdr&&!we.triedNoMs?(we.triedNoMs=!0,we.msaa=0,R=0):we.hdr?(we.hdr=!1,Va(),we.msaa=g,R=Math.min(yt,g)):(we.msaa=0,R=0)}}let Jt={size:0,tex:null,fbo:null,mat:na.ident(),key:""};function ia(r){Jt.size!==r&&(Jt.tex&&(t.deleteTexture(Jt.tex),t.deleteFramebuffer(Jt.fbo)),Jt.size=r,Jt.key="",Jt.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,Jt.tex),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,r,r,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL),Jt.fbo=Pa(t,null,Jt.tex),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE),t.bindFramebuffer(t.FRAMEBUFFER,null))}let[ea,fa,Me,Ta]=u.bbox;function ns(r,k){let R=r.map(Kt=>Kt.toFixed(4)).join(",")+"|"+k.toFixed(3)+"|"+Jt.size;if(R===Jt.key)return;let E=performance.now();if(Jt.key&&E-(Jt.t||0)<80)return;Jt.t=E,Jt.key=R;let Y=[(ea+Me)/2,0,(fa+Ta)/2],yt=[Y[0]+r[0]*4e3,Y[1]+r[1]*4e3,Y[2]+r[2]*4e3],nt=na.lookAt(yt,Y,Math.abs(r[1])>.99?[0,0,-1]:[0,1,0]),Gt=[1e9,1e9,1e9],ht=[-1e9,-1e9,-1e9];for(let Kt of[ea,Me])for(let zt of[0,300])for(let ke of[fa,Ta]){let Ut=na.proj(nt,Kt,zt,ke);for(let te=0;te<3;te++)Gt[te]=Math.min(Gt[te],Ut[te]),ht[te]=Math.max(ht[te],Ut[te])}let St=na.ortho(Gt[0],ht[0],Gt[1],ht[1],-ht[2]-10,-Gt[2]+10);Jt.mat=na.mul(St,nt),Jt.texel=Math.max(ht[0]-Gt[0],ht[1]-Gt[1])/Jt.size,t.bindFramebuffer(t.FRAMEBUFFER,Jt.fbo),t.viewport(0,0,Jt.size,Jt.size),t.enable(t.DEPTH_TEST),t.depthMask(!0),t.depthFunc(t.LEQUAL),t.clearDepth(1),t.clear(t.DEPTH_BUFFER_BIT),t.colorMask(!1,!1,!1,!1),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(1.5,2),t.disable(t.CULL_FACE),t.disable(t.BLEND),t.useProgram(ra.p),t.uniformMatrix4fv(ra.u.uLVP,!1,Jt.mat),t.bindVertexArray(j),t.drawElements(t.TRIANGLES,U.solid_i.count,t.UNSIGNED_INT,0),k>0&&(t.useProgram(_n.p),t.uniformMatrix4fv(_n.u.uLVP,!1,Jt.mat),le(null,null,k,-1)),t.disable(t.POLYGON_OFFSET_FILL),t.colorMask(!0,!0,!0,!0),t.bindFramebuffer(t.FRAMEBUFFER,null)}let ce={draws:0,tris:0},wn=new Float32Array(17),kn={};function Xe(r,k,R){let E=r.u,Y=k.env;t.useProgram(r.p),E.uVP&&t.uniformMatrix4fv(E.uVP,!1,k.vp),E.uCam&&t.uniform3fv(E.uCam,k.eye),E.uSunDir&&t.uniform3fv(E.uSunDir,Y.sunDir),E.uSunCol&&t.uniform3fv(E.uSunCol,Y.sunCol),E.uAmbSky&&t.uniform3fv(E.uAmbSky,Y.ambSky),E.uAmbGnd&&t.uniform3fv(E.uAmbGnd,Y.ambGnd),E.uFogCol&&t.uniform3fv(E.uFogCol,Y.fogCol),E.uFogDen&&t.uniform1f(E.uFogDen,Y.fogDen),E.uFogFar&&t.uniform1f(E.uFogFar,Y.fogFar||1),E.uNight&&t.uniform1f(E.uNight,Y.night),E.uFlood&&t.uniform1f(E.uFlood,Y.flood),E.uTime&&t.uniform1f(E.uTime,k.time),E.uMirY&&t.uniform1f(E.uMirY,R),E.uPreExp&&t.uniform1f(E.uPreExp,L?1:Y.exposure),E.uSkyZen&&t.uniform3fv(E.uSkyZen,Y.skyZen),E.uSkyHor&&t.uniform3fv(E.uSkyHor,Y.skyHor),E.uSkyHor2&&t.uniform3fv(E.uSkyHor2,Y.skyHor2),E.uSunGlow&&t.uniform3fv(E.uSunGlow,Y.sunGlow),E.uBox&&t.uniform4f(E.uBox,ea,fa,1/(Me-ea),1/(Ta-fa)),E.uLight&&(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,Fe),t.uniform1i(E.uLight,0)),E.uShadow&&(t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,Jt.tex),t.uniform1i(E.uShadow,1)),E.uShadowMat&&t.uniformMatrix4fv(E.uShadowMat,!1,Jt.mat),E.uShadowP&&t.uniform2f(E.uShadowP,k.shadowOn?Jt.size>2048?2:1:0,Jt.texel||1)}let Oa=(r,k)=>{t.bindVertexArray(r),t.drawElements(t.TRIANGLES,k,t.UNSIGNED_INT,0),ce.draws++,ce.tris+=k/3},An=new Float32Array(4),pn=new Float32Array(7),ja=new Float32Array(2),Ha=new Float32Array(28);(u.stageMeta||[]).slice(0,7).forEach((r,k)=>{Ha[k*4]=r.x+r.fx*r.d*.5,Ha[k*4+1]=r.z+r.fz*r.d*.5,Ha[k*4+3]=k*.31});let aa=new Float32Array(17).fill(.4);Object.values(u.stands).forEach((r,k)=>{k<17&&(aa[k]=Math.max(r.rr,.05))});function la(r,k,R,E){let Y=ie("solid",Vn,Hn,E);if(Xe(Y,r,R),t.uniform1f(Y.u.uCrowd,r.crowd),t.uniform1fv(Y.u.uStand,wn),Y.u.uNear&&t.uniform4fv(Y.u.uNear,X?vt:An),Y.u.uStage&&t.uniform1fv(Y.u.uStage,r.stage||pn),Y.u.uSig&&t.uniform2fv(Y.u.uSig,r.sig||ja),Y.u.uAds&&(t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ta),t.uniform1i(Y.u.uAds,3)),Y.u.uRowH&&t.uniform1fv(Y.u.uRowH,aa),R>0&&t.depthMask(!1),lt(R>0?Z:ut),t.depthMask(!0),R>0&&(X||G)){if(Y=ie("people",ws,ks,E),Xe(Y,r,R),t.uniform1f(Y.u.uOcc,.1+.8*r.crowd),Y.u.uLive&&t.uniform1f(Y.u.uLive,r.sig?r.sig[1]:0),Y.u.uStageL){let Re=r.stage||pn;for(let fe=0;fe<7;fe++)Ha[fe*4+2]=Re[fe];t.uniform4fv(Y.u.uStageL,Ha)}let yt=k.people==null?1:k.people,nt=Math.floor(X*yt),Gt=Math.floor(G*yt),ht=Math.min(J,nt),St=(Re,fe,De,Ra,Ca)=>{Ca<=0||(t.bindVertexArray(Re),t.bindBuffer(t.ARRAY_BUFFER,De),t.vertexAttribPointer(3,4,t.FLOAT,!1,24,Ra*24),t.vertexAttribPointer(4,2,t.FLOAT,!1,24,Ra*24+16),t.drawArraysInstanced(t.TRIANGLES,0,fe.verts,Ca),ce.draws++,ce.tris+=fe.verts/3*Ca)},Kt=Math.min(ot,nt-ht),zt=Math.min(rt,Gt),ke=r.sector,Ut=!1;if(ke&&ke.half<3){Ut=!0;for(let Re=0;Re<12;Re++){let fe=-Math.PI+(Re+.5)*Math.PI/6-ke.az;fe=Math.atan2(Math.sin(fe),Math.cos(fe)),ge[Re]=Math.abs(fe)<=ke.half+Math.PI/12?1:0}}let te=(Re,fe,De,Ra,Ca,En)=>{if(Ca<=0)return;if(!Ut||!En)return St(Re,fe,De,Ra,Ca);let _e=-1,Ya=-1;for(let ma=0;ma<13;ma++)ma===0||ge[ma-1]?(_e<0&&(_e=En[ma]),Ya=En[ma+1]):_e>=0&&(St(Re,fe,De,_e,Ya-_e),_e=-1);_e>=0&&St(Re,fe,De,_e,Ya-_e)},Te=Ee&&nt===X?Ee:null,de=be&&Gt===G?be:null;te(re,ve,Vt,0,ht,Te&&Te[0]),te(he,qt,Vt,ht,Kt,Te&&Te[1]),te(Qt,qe,Vt,ht+Kt,nt-ht-Kt,Te&&Te[2]),te(xe,b,Mt,0,zt,de&&de[0]),te(sa,C,Mt,zt,Gt-zt,de&&de[1])}if(k.trees>0&&(Y=ie("tree",Gn,Kn,E),Xe(Y,r,R),le(r.vp,r.eye,k.trees,R>0?k.treeHi||0:-1)),r.cars&&r.cars.n)if(Y=ie("car",Fs,Ms,E),Xe(Y,r,R),Zt&&R<0){let yt=Zt.all;t.bindVertexArray(yt.vao),t.drawElementsInstanced(t.TRIANGLES,yt.count,t.UNSIGNED_SHORT,0,r.cars.n),ce.draws++,ce.tris+=yt.count/3*r.cars.n}else if(Zt){pe(r,k.carNear||4,k.carReach||90);for(let yt of[Zt.near,Zt.far])yt.n&&(t.bindVertexArray(yt.vao),t.drawElementsInstanced(t.TRIANGLES,yt.count,t.UNSIGNED_SHORT,0,yt.n),ce.draws++,ce.tris+=yt.count/3*yt.n)}else t.bindVertexArray(Le),t.drawArraysInstanced(t.TRIANGLES,0,Ie,r.cars.n),ce.draws++,ce.tris+=Ie/3*r.cars.n}function Xa(r){if(!jt)return;let k=ie("beam",As,Es);Xe(k,r,1),t.enable(t.BLEND),t.blendFuncSeparate(t.ONE,t.ONE,t.ONE,t.ONE),t.depthMask(!1),t.bindVertexArray(ye),t.drawArrays(t.TRIANGLES,0,jt),ce.draws++,t.disable(t.BLEND),t.depthMask(!0)}function oa(r,k,R,E){let Y=ie("lamp",gs,ys);Xe(Y,r,k),t.uniform2f(Y.u.uPx,R,E),t.uniform1f(Y.u.uSize,.45),t.uniform1f(Y.u.uMinPx,1.25);let yt=r.env.flood*5;if(t.uniform3f(Y.u.uColor,1*yt,.97*yt,.9*yt),t.enable(t.BLEND),t.blendFuncSeparate(t.ONE,t.ONE,t.ONE,t.ONE),t.depthMask(!1),t.bindVertexArray(Nt),t.drawArraysInstanced(t.TRIANGLES,0,6,Ft),ce.draws++,pt){let nt=r.env.night*3.2;t.uniform3f(Y.u.uColor,1*nt,.86*nt,.62*nt),t.uniform1f(Y.u.uSize,.6),t.bindVertexArray(pt),t.drawArraysInstanced(t.TRIANGLES,0,6,ne),ce.draws++}t.disable(t.BLEND),t.depthMask(!0)}let fn=!1;function mn(r,k){fn=!!r.noCull,ce.draws=0,ce.tris=0;let R=Math.max(2,Math.round(r.width*k.scale)),E=Math.max(2,Math.round(r.height*k.scale));yn(R,E,k.msaa,!!k.refl,k.bloom);let Y=(k.hq?`#define HQ
`:"")+`#define X 1
`;r.cars&&r.cars.n&&(Ve.set(r.cars.data.subarray(0,r.cars.n*7)),t.bindBuffer(t.ARRAY_BUFFER,Pe),t.bufferSubData(t.ARRAY_BUFFER,0,Ve,0,r.cars.n*7),r.cars.trail&&(t.bindBuffer(t.ARRAY_BUFFER,Aa),t.bufferSubData(t.ARRAY_BUFFER,0,r.cars.trail,0,r.cars.n*(xa+1)*8))),jt=0,r.beams&&r.beams.n&&(jt=Math.min(r.beams.n,ka*6),t.bindBuffer(t.ARRAY_BUFFER,m),t.bufferSubData(t.ARRAY_BUFFER,0,r.beams.data,0,jt*8)),r.shadowOn=k.shadow>0&&r.env.sunDir[1]>.035&&r.env.sunK>.02,r.shadowOn?(ia(k.shadow),ns(r.env.sunDir,k.trees)):Jt.tex||ia(16),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.disable(t.BLEND),r.noCull?(Z.length=0,Z.push(0,U.solid_i.count)):kt(r.vp,!1,Z);let yt=k.refl&&ft.reflFbo&&(r.noCull||Rt(r.vp));yt&&(r.noCull?(ut.length=0,ut.push(0,U.solid_i.count)):kt(r.vp,!0,ut),t.bindFramebuffer(t.FRAMEBUFFER,ft.reflFbo),t.viewport(0,0,ft.rw,ft.rh),t.clearColor(0,0,0,0),t.clearDepth(1),t.depthMask(!0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.disable(t.CULL_FACE),la(r,k,-1,`#define X 1
`),r.env.flood>.01&&oa(r,-1,ft.rw,ft.rh),Je(r,-1)),t.bindFramebuffer(t.FRAMEBUFFER,ft.msFbo),t.viewport(0,0,R,E),t.clearColor(0,0,0,0),t.clearDepth(1),t.depthMask(!0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.enable(t.DEPTH_TEST),t.depthMask(!0),t.enable(t.CULL_FACE),t.cullFace(t.BACK),t.colorMask(!1,!1,!1,!1),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(2,6),t.disable(t.CULL_FACE),t.useProgram(He.p),t.uniformMatrix4fv(He.u.uLVP,!1,r.vp),t.uniform1f(He.u.uY,-.6),t.bindVertexArray(at),t.drawArrays(t.TRIANGLES,0,6),ce.draws++,t.enable(t.CULL_FACE),t.polygonOffset(1,2),t.useProgram(ra.p),t.uniformMatrix4fv(ra.u.uLVP,!1,r.vp),lt(Z,!1),t.disable(t.POLYGON_OFFSET_FILL),t.colorMask(!0,!0,!0,!0),t.depthMask(!1),t.depthFunc(t.LEQUAL),t.disable(t.CULL_FACE);let nt=ie("sky",ho,xo,Y);Xe(nt,r,1),t.uniformMatrix4fv(nt.u.uInvVP,!1,r.invVp),t.bindVertexArray(V),t.drawArrays(t.TRIANGLES,0,3),ce.draws++,nt=ie("ground",co,Wn,Y),Xe(nt,r,1),t.uniform3fv(nt.u.uLand,r.env.land),t.uniform3fv(nt.u.uOut,r.env.outCol),t.bindVertexArray(at),t.drawArrays(t.TRIANGLES,0,6),ce.draws++,nt=ie("flat",bs,Wn,Y),Xe(nt,r,1),t.uniform1f(nt.u.uY,0),t.uniform3fv(nt.u.uOut,r.env.outCol),Oa(q,U.g1_i.count);let Gt=Y+(k.refl?`#define REFL
`:"");nt=ie("water",mo,uo,Gt),Xe(nt,r,1),t.uniform3fv(nt.u.uOut,r.env.outCol),nt.u.uInvRes&&t.uniform2f(nt.u.uInvRes,1/R,1/E),nt.u.uRefl&&(t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,ft.reflTex),t.uniform1i(nt.u.uRefl,2)),Oa(I,U.water_i.count),nt=ie("flat",bs,Wn,Y),Xe(nt,r,1),Oa(y,U.g2_i.count),nt=ie("track",po,fo,Y),Xe(nt,r,1),t.uniform3f(nt.u.uMarks,u.marks.start,u.marks.finish,u.trackLen),Oa(z,U.track_i.count),(G||r.cars&&r.cars.n)&&k.blobs!==!1&&(nt=ie("blob",zs,Ls),Xe(nt,r,1),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),G&&(t.uniform1f(nt.u.uCar,0),t.uniform1f(nt.u.uK,.4),t.bindVertexArray(Na),t.drawArraysInstanced(t.TRIANGLES,0,6,G),ce.draws++),r.cars&&r.cars.n&&(t.uniform1f(nt.u.uCar,1),t.uniform1f(nt.u.uK,.55),t.bindVertexArray(cn),t.drawArraysInstanced(t.TRIANGLES,0,6,r.cars.n),ce.draws++),t.disable(t.BLEND)),t.colorMask(!1,!1,!1,!1),t.depthMask(!0),t.depthFunc(t.LESS),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(2,6),t.useProgram(He.p),t.uniformMatrix4fv(He.u.uLVP,!1,r.vp),t.uniform1f(He.u.uY,0),t.bindVertexArray(at),t.drawArrays(t.TRIANGLES,0,6),ce.draws++,t.disable(t.POLYGON_OFFSET_FILL),t.colorMask(!0,!0,!0,!0),t.depthFunc(t.LEQUAL),t.enable(t.DEPTH_TEST),t.depthMask(!0),t.enable(t.CULL_FACE),t.cullFace(t.BACK),la(r,k,1,Y),t.disable(t.CULL_FACE),k.fence&&(nt=ie("fence",$s,Ss,Y),Xe(nt,r,1),t.enable(t.BLEND),t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE),t.depthMask(!1),Oa(st,tt.length),t.disable(t.BLEND),t.depthMask(!0)),r.env.flood>.01&&oa(r,1,R,E),Xa(r),Je(r,1),t.bindFramebuffer(t.READ_FRAMEBUFFER,ft.msFbo),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,ft.resFbo),t.blitFramebuffer(0,0,R,E,0,0,R,E,t.COLOR_BUFFER_BIT,t.NEAREST);let ht=!1;if(k.ao&&r.proj&&es(R,E)){if(t.bindFramebuffer(t.READ_FRAMEBUFFER,ft.msFbo),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,gt.depthFbo),!gt.checked)for(let Ut=0;Ut<8&&t.getError()!==t.NO_ERROR;Ut++);if(t.blitFramebuffer(0,0,R,E,0,0,R,E,t.DEPTH_BUFFER_BIT,t.NEAREST),!gt.checked){gt.checked=!0;let Ut=t.getError();Ut!==t.NO_ERROR&&(gt.ok=!1,gt.err=Ut)}ht=gt.ok}if(t.disable(t.DEPTH_TEST),t.depthMask(!1),t.bindVertexArray(V),ht){let Ut=ga("ao",Ds);t.useProgram(Ut.p),t.bindFramebuffer(t.FRAMEBUFFER,gt.fbo),t.viewport(0,0,gt.hw,gt.hh),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,gt.depthTex),t.uniform1i(Ut.u.uDepth,0),t.uniform4f(Ut.u.uProj,r.proj[0],r.proj[5],r.proj[8],r.proj[9]),t.uniform2f(Ut.u.uNF,r.near,r.far),t.uniform2f(Ut.u.uRes,gt.hw,gt.hh),t.drawArrays(t.TRIANGLES,0,3),ce.draws++}let St=1,Kt=ht&&r.dof>0;if(Kt){let Ut=ga("down",_s);t.useProgram(Ut.p),t.activeTexture(t.TEXTURE0),t.uniform1i(Ut.u.uTex,0),t.uniform1f(Ut.u.uFirst,0),t.uniform1f(Ut.u.uExposure,1),t.uniform1f(Ut.u.uKnee,1);let te=ft.resTex,Te=R,de=E;for(let Re of[gt.bA,gt.bB])t.bindFramebuffer(t.FRAMEBUFFER,Re.f),t.viewport(0,0,Re.w,Re.h),t.bindTexture(t.TEXTURE_2D,te),t.uniform2f(Ut.u.uTexel,1/Te,1/de),t.drawArrays(t.TRIANGLES,0,3),te=Re.t,Te=Re.w,de=Re.h}if(ft.bloom.length){let Ut=ga("down",_s),te=ga("up",wo);t.useProgram(Ut.p),t.activeTexture(t.TEXTURE0),t.uniform1i(Ut.u.uTex,0),t.uniform1f(Ut.u.uExposure,St),t.uniform1f(Ut.u.uKnee,we.hdr?1:.78);let Te=ft.resTex,de=R,Re=E;for(let fe=0;fe<ft.bloom.length;fe++){let De=ft.bloom[fe];t.bindFramebuffer(t.FRAMEBUFFER,De.f),t.viewport(0,0,De.w,De.h),t.bindTexture(t.TEXTURE_2D,Te),t.uniform2f(Ut.u.uTexel,1/de,1/Re),t.uniform1f(Ut.u.uFirst,fe===0?1:0),t.drawArrays(t.TRIANGLES,0,3),Te=De.t,de=De.w,Re=De.h}t.useProgram(te.p),t.uniform1i(te.u.uTex,0),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE);for(let fe=ft.bloom.length-1;fe>0;fe--){let De=ft.bloom[fe],Ra=ft.bloom[fe-1];t.bindFramebuffer(t.FRAMEBUFFER,Ra.f),t.viewport(0,0,Ra.w,Ra.h),t.bindTexture(t.TEXTURE_2D,De.t),t.uniform2f(te.u.uTexel,1/De.w,1/De.h),t.drawArrays(t.TRIANGLES,0,3)}t.disable(t.BLEND)}t.bindFramebuffer(t.FRAMEBUFFER,ft.ldrFbo),t.viewport(0,0,R,E);let zt=ga("comp",ko);t.useProgram(zt.p),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,ft.resTex),t.uniform1i(zt.u.uTex,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,ft.bloom.length?ft.bloom[0].t:ft.resTex),t.uniform1i(zt.u.uBloom,1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,ht?gt.tex:ft.resTex),t.uniform1i(zt.u.uAo,2),t.uniform1f(zt.u.uAoK,ht?.9:0),ht&&t.uniform2f(zt.u.uAoT,1/gt.hw,1/gt.hh),t.uniform3f(zt.u.uDof,Kt?r.dof:0,r.near||1,r.far||14e3),Kt?(t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,gt.bA.t),t.uniform1i(zt.u.uBlurA,3),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,gt.bB.t),t.uniform1i(zt.u.uBlurB,4),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,gt.depthTex),t.uniform1i(zt.u.uDepthC,5)):(t.uniform1i(zt.u.uBlurA,0),t.uniform1i(zt.u.uBlurB,0),t.uniform1i(zt.u.uDepthC,0)),t.uniform1f(zt.u.uExposure,St),t.uniform1f(zt.u.uBloomK,ft.bloom.length?r.env.bloomK/Math.max(1,ft.bloom.length*.55):0),t.uniform1f(zt.u.uVig,r.vignette),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,n.width,n.height);let ke=ga("sharp",Ao);t.useProgram(ke.p),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,ft.ldrTex),t.uniform1i(ke.u.uTex,0),t.uniform2f(ke.u.uTexel,1/R,1/E),t.uniform1f(ke.u.uSharp,ae(.3+(n.width/R-1)*1.1,.3,.9)),t.drawArrays(t.TRIANGLES,0,3),kn={ao:ht,dof:Kt,r11:we.r11,out:n.width+"x"+n.height,mirror:!!yt,chunks:Z.length/2,w:R,h:E,samples:ft.samples,hdr:we.hdr,draws:ce.draws,tris:Math.round(ce.tris),carShapes:Zt?r.cars&&r.cars.n?[Zt.near.n,Zt.far.n]:[0,0]:null}}function ss(r){let k=(r?`#define HQ
`:"")+`#define X 1
`;ie("solid",Vn,Hn,k),ie("people",ws,ks,k),ie("tree",Gn,Kn,k),ie("car",Fs,Ms,k),ie("blob",zs,Ls),ie("beam",As,Es),ie("trail",Ts,Rs),ie("lamp",gs,ys),ie("fence",$s,Ss,k),r&&(ga("ao",Ds),ie("solid",Vn,Hn,`#define X 1
`),ie("tree",Gn,Kn,`#define X 1
`))}return{gl:t,meta:u,HDR:L,maxSamples:g,render:mn,warm:ss,standState:wn,TR_N:xa,setSeats:Ze,setWalkers:Fa,setAds:ln,MAXSEAT:T,MAXWALK:it,MAXBEAM:ka,walkers:new Float32Array(M.slice(U.walkers.off,U.walkers.off+U.walkers.count*16)),heights:{d:new Uint8Array(M,U.heights.off,U.heights.len),w:U.heights.w,h:U.heights.h,cell:U.heights.cell,step:U.heights.step},info:()=>kn,trackline:new Float32Array(M,U.trackline.off,U.trackline.count*4),binBytes:H.length}}var Lr=n=>{for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return n},Os=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Ga={pitch:1.5693,fov:20,yaw:0},tn=34;function Uo(n,f,d){let[t,c,L,g]=f,v={tx:1150,tz:720,dist:1560,yaw:2.15,pitch:.3,fov:34},i={...v},u={on:!1,eye:[0,0,0],yaw:0,pitch:0,fov:62,gyaw:0,gpitch:0,gfov:62},_=null,S=-1e9,H=!0,M=0,U=!1,K=()=>{i.pitch=ae(i.pitch,.14,U?Ga.pitch:1.5),i.dist=ae(i.dist,45,U?16e3:3600),i.tx=ae(i.tx,t+100,L-100),i.tz=ae(i.tz,c+100,g-100),u.gpitch=ae(u.gpitch,-.9,.7),u.gfov=ae(u.gfov,28,80)},N=()=>{S=M,_=null,d.onInput&&d.onInput()},F=new Map,j=0,D=0,q=null,y=0;n.addEventListener("contextmenu",Z=>Z.preventDefault()),n.addEventListener("pointerdown",Z=>{n.setPointerCapture(Z.pointerId),F.set(Z.pointerId,{x:Z.clientX,y:Z.clientY,b:Z.button,shift:Z.shiftKey}),j=0,D=performance.now(),q=null,N()}),n.addEventListener("pointermove",Z=>{let ut=F.get(Z.pointerId);if(!ut)return;let kt=Z.clientX-ut.x,lt=Z.clientY-ut.y;ut.x=Z.clientX,ut.y=Z.clientY,j+=Math.abs(kt)+Math.abs(lt);let At=n.clientHeight||1;if(F.size===1)if(u.on){let Rt=u.fov/62*.0042;u.gyaw+=kt*Rt,u.gpitch+=lt*Rt}else ut.b===2||ut.b===1||ut.shift?z(kt,lt,At):(i.yaw-=kt*.0055,i.pitch+=lt*.0045);else if(F.size===2){let[Rt,Ct]=[...F.values()],Wt=Math.hypot(Rt.x-Ct.x,Rt.y-Ct.y),Lt=(Rt.x+Ct.x)/2,oe=(Rt.y+Ct.y)/2;if(q){let me=q.d/Math.max(Wt,1);u.on?u.gfov*=me:(i.dist*=me,z(Lt-q.cx,oe-q.cy,At))}q={d:Wt,cx:Lt,cy:oe}}K(),N()});let I=Z=>{let ut=F.get(Z.pointerId);if(F.delete(Z.pointerId),q=null,!!ut&&j<6&&performance.now()-D<350&&F.size===0){let kt=performance.now(),lt=kt-y<320;y=kt,d.onTap&&d.onTap(Z.clientX,Z.clientY,lt)}};n.addEventListener("pointerup",I),n.addEventListener("pointercancel",I),n.addEventListener("wheel",Z=>{Z.preventDefault();let ut=Math.exp(ae(Z.deltaY,-240,240)*(Z.ctrlKey?.006:.0016));u.on?u.gfov*=ut:i.dist*=ut,K(),N()},{passive:!1});function z(Z,ut,kt){let lt=i.dist*2*Math.tan(v.fov*Math.PI/360)/kt,At=Math.sin(v.yaw),Rt=Math.cos(v.yaw),Ct=lt/Math.max(Math.sin(v.pitch),.35);i.tx+=-Z*lt*Rt-ut*Ct*At,i.tz+=Z*lt*At-ut*Ct*Rt}function P(Z,ut=1.5){u.on=!1;let kt={...v},lt={...i,...Z};lt.yaw=kt.yaw+Lr(lt.yaw-kt.yaw),Object.assign(i,lt),K(),Object.assign(lt,i),_={from:kt,to:lt,t:0,dur:ut},S=M}function tt(Z,ut,kt=1.6){let lt=ut[0]-Z[0],At=ut[1]-Z[1],Rt=ut[2]-Z[2],Ct=Math.atan2(-lt,-Rt),Wt=Math.atan2(At,Math.hypot(lt,Rt)),Lt=Nt();u.tw={fromEye:Lt.eye.slice(),fromDir:Lt.dir.slice(),fromFov:Lt.fov,t:0,dur:kt},u.on=!0,u.eye=Z.slice(),u.yaw=u.gyaw=Ct,u.pitch=u.gpitch=Wt,u.fov=u.gfov=62,S=M}function st(Z){if(!u.on)return;let ut=Nt();u.on=!1,u.tw=null,et={fromEye:ut.eye.slice(),fromDir:ut.dir.slice(),fromFov:ut.fov,t:0,dur:1.3},Z&&(Object.assign(i,Z),K(),Object.assign(v,i))}let et=null;function at(Z){let ut=Math.cos(Z.pitch),kt=Math.sin(Z.pitch),lt=[Z.tx+Z.dist*ut*Math.sin(Z.yaw),Z.dist*kt,Z.tz+Z.dist*ut*Math.cos(Z.yaw)],At=[Z.tx-lt[0],-lt[1],Z.tz-lt[2]],Rt=Math.hypot(...At);return{eye:lt,dir:[At[0]/Rt,At[1]/Rt,At[2]/Rt],fov:Z.fov}}function Et(){let Z=Math.cos(u.pitch);return{eye:u.eye,dir:[-Math.sin(u.yaw)*Z,Math.sin(u.pitch),-Math.cos(u.yaw)*Z],fov:u.fov}}let Ft={eye:[0,1e3,1e3],dir:[0,-.7,-.7],fov:34};function Nt(){return Ft}let ne=(Z,ut,kt)=>{let lt=[ue(Z.dir[0],ut.dir[0],kt),ue(Z.dir[1],ut.dir[1],kt),ue(Z.dir[2],ut.dir[2],kt)],At=Math.hypot(...lt)||1;return{eye:[ue(Z.eye[0],ut.eye[0],kt),ue(Z.eye[1],ut.eye[1],kt),ue(Z.eye[2],ut.eye[2],kt)],dir:[lt[0]/At,lt[1]/At,lt[2]/At],fov:ue(Z.fov,ut.fov,kt)}},pt={x:0,y:0};function xt(Z,ut,kt,lt,At){M=ut;let Rt=!1;if(_){_.t+=Z/_.dur;let mt=Os(ae(_.t,0,1));for(let $t of["tx","tz","yaw","pitch","fov"])v[$t]=ue(_.from[$t],_.to[$t],mt);v.dist=Math.exp(ue(Math.log(_.from.dist),Math.log(_.to.dist),mt)),_.t>=1&&(_=null),Rt=!0}else{!u.on&&!U&&H&&!lt&&ut-S>6&&F.size===0&&(i.yaw+=Z*.018);let mt=1-Math.exp(-Z*9);for(let qt of["tx","tz","pitch","fov"]){let ve=i[qt]-v[qt];Math.abs(ve)>1e-4&&(Rt=!0),v[qt]+=ve*mt}let $t=i.yaw-v.yaw;Math.abs($t)>1e-5&&(Rt=!0),v.yaw+=$t*mt;let le=Math.log(i.dist/v.dist);Math.abs(le)>1e-4&&(Rt=!0),v.dist*=Math.exp(le*mt)}let Ct;if(u.on){let mt=1-Math.exp(-Z*12);if(u.yaw+=(u.gyaw-u.yaw)*mt,u.pitch+=(u.gpitch-u.pitch)*mt,u.fov+=(u.gfov-u.fov)*mt,Ct=Et(),u.tw){u.tw.t+=Z/u.tw.dur;let $t=Os(ae(u.tw.t,0,1));Ct=ne({eye:u.tw.fromEye,dir:u.tw.fromDir,fov:u.tw.fromFov},Ct,$t),u.tw.t>=1&&(u.tw=null)}Rt=!0}else if(Ct=at(v),et){et.t+=Z/et.dur;let mt=Os(ae(et.t,0,1));Ct=ne({eye:et.fromEye,dir:et.fromDir,fov:et.fromFov},Ct,mt),et.t>=1&&(et=null),Rt=!0}Ft=Ct;let Wt=Math.max(Ct.eye[1],1),Lt=u.on&&!u.tw?.45:ae(Wt*.04,.6,60),oe=Math.max(14e3,Wt*2.4),me=na.lookAt(Ct.eye,[Ct.eye[0]+Ct.dir[0],Ct.eye[1]+Ct.dir[1],Ct.eye[2]+Ct.dir[2]],[0,1,0]),$e=Po(Ct.fov,kt),Pt=na.persp($e,kt,Lt,oe),Ke=At||{x:0,y:0},Ce=1-Math.exp(-Z*5);Math.abs(Ke.x-pt.x)+Math.abs(Ke.y-pt.y)>1e-4&&(pt.x+=(Ke.x-pt.x)*Ce,pt.y+=(Ke.y-pt.y)*Ce,Rt=!0),Pt[8]=-pt.x,Pt[9]=-pt.y;let Q=na.mul(Pt,me);return{eye:new Float32Array(Ct.eye),dir:Ct.dir,vp:Q,invVp:na.invert(Q),moving:Rt,fovy:$e,aspect:kt,seat:u.on,settled:u.on&&!u.tw,near:Lt,far:oe,proj:Pt}}return{cur:v,goal:i,seat:u,flatDist:(Z,ut,kt)=>ut/2/(Math.tan(Po(Ga.fov,kt)/2)*Z),setFlat:Z=>{U=!!Z},isFlat:()=>U,flying:()=>!!_,flyTo:P,enterSeat:tt,leaveSeat:st,update:xt,snap:Z=>{Object.assign(i,Z),K(),Object.assign(v,i),_=null},setAuto:Z=>{H=Z},poke:()=>{S=M}}}function Po(n,f){let d=n*Math.PI/180;return f<1&&(d=2*Math.atan(Math.tan(d/2)/Math.max(f,.45)*.72)),d}function Bo(n,f,d,t,c){let L=f/t*2-1,g=1-d/c*2,v=na.proj(n,L,g,-1),i=na.proj(n,L,g,1),u=[v[0]/v[3],v[1]/v[3],v[2]/v[3]],_=[i[0]/i[3],i[1]/i[3],i[2]/i[3]],S=[_[0]-u[0],_[1]-u[1],_[2]-u[2]],H=Math.hypot(...S);return{o:u,d:[S[0]/H,S[1]/H,S[2]/H]}}function No(n,f,d){"use strict";let t=n.root||document.getElementById("cm"),c=(e,a)=>(a||t).querySelector(e),L=(e,a)=>Array.from((a||t).querySelectorAll(e)),g=e=>String(e).replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),v=(e,a,s)=>Math.max(a,Math.min(s,e)),i=(e,a)=>`<svg class="ico ${a||""}" aria-hidden="true"><use href="#i-${e}"/></svg>`,u=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,_=window.matchMedia("(min-width:900px)"),S=n.store,H=[],M=(e,a,s,o)=>{e.addEventListener(a,s,o),H.push(()=>e.removeEventListener(a,s,o))},U=d.proj.lon0,K=d.proj.lat0,N=Math.cos(d.proj.kxLat*Math.PI/180)*111320,F=110574,j=(e,a)=>({x:(e-U)*N,y:(K-a)*F}),D=f.track.pts,q=f.track.L,y=[0];for(let e=1;e<D.length;e++)y.push(y[e-1]+Math.hypot(D[e][0]-D[e-1][0],D[e][1]-D[e-1][1]));let I=y[y.length-1];function z(e){e=(e%I+I)%I;let a=0,s=y.length-1;for(;s-a>1;){let p=a+s>>1;y[p]<=e?a=p:s=p}let o=(e-y[a])/(y[s]-y[a]||1);return{x:D[a][0]+(D[s][0]-D[a][0])*o,y:D[a][1]+(D[s][1]-D[a][1])*o}}function P(e,a){a=a||6;let s=z(e-a),o=z(e+a),p=Math.hypot(o.x-s.x,o.y-s.y)||1;return{x:(o.x-s.x)/p,y:(o.y-s.y)/p}}let tt=4,st=Math.floor(I/tt),et=[];for(let e=0;e<st;e++){let a=z(e*tt);et.push([a.x,a.y,e*tt])}let at=e=>"M"+e.map(a=>(a[0]!=null?a[0]:a.x).toFixed(1)+" "+(a[1]!=null?a[1]:a.y).toFixed(1)).join("L"),Et=at(D)+"Z";function Ft(e,a){let s=[];a<e&&(a+=I);for(let o=e;o<=a;o+=tt)s.push(z(o));return s.push(z(a)),s}let Nt=d.overtake,ne=Object.keys(f.track.turns).map(e=>{let a=+e,s=f.track.turns[e],o=z(s),p=P(s-22,8),x=P(s+22,8),l=p.x*x.y-p.y*x.x,w={x:p.x+x.x,y:p.y+x.y},B=Math.hypot(w.x,w.y)||1;w.x/=B,w.y/=B;let O=l>0?{x:w.y,y:-w.x}:{x:-w.y,y:w.x};return{n:a,s,x:o.x,y:o.y,nx:O.x,ny:O.y,ot:Nt.includes(a)}}),pt=f.bm||null,xt=f.evt||null,se=pt&&pt.pit?at(pt.pit):(()=>{let e=d.pitFallback[0],a=I+d.pitFallback[1],s=[];for(let o=e;o<=a;o+=tt){let p=o-e,x=a-o,l=24*Math.min(1,p/70,x/70),w=z(o),B=P(o);s.push({x:w.x+B.y*l,y:w.y-B.x*l})}return at(s)})(),Z=d.spots.map(e=>Object.assign({},e)),ut=d.stages.map(e=>Object.assign({},e)),kt=d.gates.map(e=>Object.assign({},e)),lt=e=>/^\d/.test(e)?e+"\uBC88":e;kt.forEach(e=>{e.n=e.n||"",e.name=e.name||"",e.gname=e.name||(e.n?lt(e.n):e.st?e.st+" \uCABD":"\uC785\uC7A5"),e.short=e.n&&e.name?lt(e.n)+" \xB7 "+e.name:e.gname});let At=d.transit.items.map(e=>Object.assign({},e)),Rt=d.village.items.map(e=>Object.assign({},e)),Ct=d.landmarks.map(e=>Object.assign({},e)),Wt=d.transit,Lt=d.zones||null;[Z,ut,kt,At,Rt,Ct].forEach(e=>e.forEach(a=>Object.assign(a,a.xy?{x:a.xy[0],y:a.xy[1]}:a.ll?j(a.ll[0],a.ll[1]):{})));let oe=d.standOf||{},me=d.extraStands||[],$e=Wt.xy||{};if(xt){Z.forEach(a=>{let s=xt.stands[oe[a.id]];s&&(a.x=s.c[0],a.y=s.c[1],a.official=s)});let e=(a,s)=>(a||[]).find(o=>o.id===s);ut.forEach(a=>{let s=e(xt.stages,a.id);s&&(a.x=s.xy[0],a.y=s.xy[1])}),Rt.forEach(a=>{let s=e(xt.villages,a.id);s&&(a.x=s.xy[0],a.y=s.xy[1])}),kt.forEach(a=>{let s=e(xt.gates,a.id);s&&(a.x=s.xy[0],a.y=s.xy[1])})}At.forEach(e=>{let a=$e[e.id];a&&(e.x=a[0],e.y=a[1])});let Pt={};Z.forEach(e=>Pt["spot:"+e.id]=Object.assign(e,{type:"spot"})),ut.forEach(e=>Pt["stage:"+e.id]=Object.assign(e,{type:"stage"})),kt.forEach(e=>Pt["gate:"+e.id]=Object.assign(e,{type:"gate"})),At.forEach(e=>Pt["mrt:"+e.id]=Object.assign(e,{type:"mrt"})),Rt.forEach(e=>Pt["village:"+e.id]=Object.assign(e,{type:"village"})),ne.forEach(e=>Pt["turn:"+e.n]=Object.assign(e,{type:"turn",id:String(e.n),name:e.n+"\uBC88 \uCF54\uB108"}));let Ke=e=>{let a=Pt["stage:"+e];return a.short||a.name};Z.forEach(e=>{if(e.official){e.standD=e.official.d,e.ends=e.official.ends.map($=>({x:$[0],y:$[1]}));return}let a=0,s=1e12;et.forEach(($,bt)=>{let wt=($[0]-e.x)**2+($[1]-e.y)**2;wt<s&&(s=wt,a=bt)});let o=P(et[a][2],14),p=e.L,x=10,l=o.x,w=o.y,B=-o.y,O=o.x,W=($,bt)=>(e.x+l*$+B*bt).toFixed(1)+" "+(e.y+w*$+O*bt).toFixed(1);e.standD=`M${W(-p/2,-x/2)}L${W(p/2,-x/2)}L${W(p/2,x/2)}L${W(-p/2,x/2)}Z`,e.ends=[{x:e.x-l*p/2,y:e.y-w*p/2},{x:e.x+l*p/2,y:e.y+w*p/2}]}),Z.forEach(e=>{let a=et.map(x=>Math.hypot(x[0]-e.x,x[1]-e.y)<=e.R),s=[],o=-1;for(let x=0;x<=a.length;x++){let l=x<a.length&&a[x];l&&o<0&&(o=x),!l&&o>=0&&(s.push([o*tt,(x-1)*tt]),o=-1)}if(s.length>1&&s[0][0]===0&&s[s.length-1][1]>=I-tt*2){let x=s.pop();s[0]=[x[0],s[0][1]+I]}e.cov=s,e.covLen=Math.round(s.reduce((x,l)=>x+(l[1]-l[0]),0));let p=x=>s.some(l=>x>=l[0]&&x<=l[1]||x+I>=l[0]&&x+I<=l[1]);if(e.turns=ne.filter(x=>p(x.s)).map(x=>x.n),!e.turns.length){let x=0,l=1e12;et.forEach((W,$)=>{let bt=(W[0]-e.x)**2+(W[1]-e.y)**2;bt<l&&(l=bt,x=$)});let w=et[x][2],B=null,O=1e9;ne.forEach(W=>{let $=Math.abs(((W.s-w)%I+I*1.5)%I-I/2);$<O&&(O=$,B=W)}),e.turns=[B.n]}});let Ce=36e5,Q=6e4,mt=d.tz.off,$t="\uD604\uC9C0",le=Date.UTC(d.day0[0],d.day0[1],d.day0[2])-mt*Ce,qt=d.days,ve=qt.length,qe=qt.map((e,a)=>a),b=(e,a)=>{let[s,o]=a.split(":").map(Number);return le+e*864e5+(s*60+o)*Q},C=e=>new Date(e+mt*Ce),T=e=>{let a=C(e);return String(a.getUTCHours()).padStart(2,"0")+":"+String(a.getUTCMinutes()).padStart(2,"0")},it=e=>T(e)+":"+String(C(e).getUTCSeconds()).padStart(2,"0"),dt=e=>T(e+(9-mt)*Ce),h=e=>Math.floor((e-le)/864e5),X=e=>qt[e]?qt[e].d+" "+qt[e].w:"";function J(e){if(e=Math.max(0,Math.round(e)),e<60)return e+"\uBD84";let a=Math.floor(e/60),s=e%60;return a+"\uC2DC\uAC04"+(s?" "+s+"\uBD84":"")}function ot(e,a){let s=(e-a)/Q;if(s<1)return"1\uBD84 \uC548\uC5D0";if(s>=1440){let o=h(e)-h(a);return o===1?"\uB0B4\uC77C":o+"\uC77C \uB4A4"}return J(Math.ceil(s))+" \uB4A4"}let G=e=>qt[e]?qt[e].w:"",rt=d.track,vt=d.acts||[],Vt=[].concat(d.tba||[]),Mt=e=>Vt.find(a=>a.stage===e)||null,Bt=[];rt.forEach((e,a)=>Bt.push({id:"t"+a,kind:"track",day:e[0],s:b(e[0],e[1]),e:b(e[0],e[2]),series:e[3],en:e[4],title:e[5],note:e[6],endMax:!!e[7]})),vt.forEach((e,a)=>{let s=e[4]==null||e[4]==="";Bt.push({id:"a"+a,kind:"act",day:e[0],stage:e[1],title:e[2],s:b(e[0],e[3]),e:b(e[0],s?e[3]:e[4]),approx:!!e[5],open:s})}),Bt.sort((e,a)=>e.s-a.s||e.e-a.e);let he={};Bt.forEach(e=>he[e.id]=e);let re=e=>{let a=Bt.find(s=>s.kind==="act"&&s.stage===e.stage&&s.day===e.day&&s.s>e.s);return a?Math.max(20,Math.min(60,(a.s-e.s)/Q)):45},Qt=Bt.filter(e=>e.kind==="track"),xe=b(0,"00:00"),sa=b(ve-1,"23:59")+Q,Ee=d.quietTitles||[],be=e=>Ee.includes(e.title),ge=(e,a)=>a<e.s?"next":e.open?"open":a<e.e?"live":"past",Ze=e=>e.kind==="act"?Pt["stage:"+e.stage]:m.seat?Pt["spot:"+m.seat]:null,Fa=e=>e.kind==="act"?Ke(e.stage):m.seat?Pt["spot:"+m.seat].name+" (\uB0B4 \uC790\uB9AC)":"\uD2B8\uB799",ka=d.tickets,m={tab:"now",detail:null,stack:[],sel:null,ticket:S.get("ticket",null),seat:null,me:S.get("me",null),saved:new Set(S.get("saved",[])),layers:Object.assign({spot:1,stage:1,village:1,mrt:1,gate:1,turn:1,amen:1},S.get("layers",{})),schedDay:null,planDay:null,intent:"all",q:"",sheet:"peek",placing:!1},jt=()=>ka.find(e=>e.id===m.ticket)||null;m.seat=S.get("seat",void 0),m.seat===void 0&&(m.seat=jt()?jt().seat:null);function ye(e){let a=jt();return e==null||!a||!a.zones?null:a.zones.includes(e)}let Ae=n.CK;function Ie(){return n.now?n.now():Date.now()}function Qe(e,a,s){n.setClock(e,a,s)}{let e=n.onClock(()=>{vn=null,ps="",fs=-1,Nn(!0),n.active()&&R()});typeof e=="function"&&H.push(e)}function Ve(e,a,s,o){let p=(a.x-e.x)*(s.y-e.y)-(a.y-e.y)*(s.x-e.x),x=(a.x-e.x)*(o.y-e.y)-(a.y-e.y)*(o.x-e.x),l=(o.x-s.x)*(e.y-s.y)-(o.y-s.y)*(e.x-s.x),w=(o.x-s.x)*(a.y-s.y)-(o.y-s.y)*(a.x-s.x);return p*x<0&&l*w<0}function Pe(e,a){let s=0;for(let o=1;o<D.length;o++)Ve(e,a,{x:D[o-1][0],y:D[o-1][1]},{x:D[o][0],y:D[o][1]})&&s++;return Math.min(s,2)}function Le(e,a){if(!e||!a)return null;let s=Math.hypot(e.x-a.x,e.y-a.y),o=Pe(e,a);return{m:Math.max(1,Math.round(s*1.35/72+o*3)),cr:o,d:s}}let Zt=(e,a,s)=>a.map(o=>({o,w:Le(e,o)})).sort((o,p)=>o.w.d-p.w.d).slice(0,s||1),pe=c("#mapwrap"),xa=c("#world"),rn=c("#ov-g"),Aa=c("#pins"),va="http://www.w3.org/2000/svg",_a=(()=>{let e=c("#bmap");if(e)return e;let a=c("#map"),s=document.createElementNS(va,"svg");s.id="mbg",s.setAttribute("aria-hidden","true");let o=a.querySelector("defs");o&&s.appendChild(o);let p=c("#m-dots");p&&s.appendChild(p);let x=a.querySelector(".m-land");x&&x.remove(),e=document.createElementNS(va,"svg"),e.id="bmap",e.setAttribute("aria-hidden","true");let l=c("#base");return l&&e.appendChild(l),pe.insertBefore(s,a),pe.insertBefore(e,a),e})(),Je={k0:0,x0:0,y0:0,t:0},V={k:.3,tx:0,ty:0,w:1,h:1,kMin:.1,kMax:3.2},Fe=(()=>{let e=1e9,a=1e9,s=-1e9,o=-1e9;return D.forEach(p=>{e=Math.min(e,p[0]),a=Math.min(a,p[1]),s=Math.max(s,p[0]),o=Math.max(o,p[1])}),{x0:e,y0:a,x1:s,y1:o}})(),ta=(e,a)=>[e*V.k+V.tx,a*V.k+V.ty],pa=(e,a)=>[(e-V.tx)/V.k,(a-V.ty)/V.k];function ln(){let e=f;if(pt&&!c("#cm-attr")){let s=document.createElement("div");s.id="cm-attr",s.setAttribute("aria-hidden","true"),s.textContent="\xA9 OpenStreetMap \uAE30\uC5EC\uC790",c("#mapui").appendChild(s)}let a="";if(pt){let s=pt.roads||{},o=pt.rbridge||{},p=(w,B,O)=>B[w]?`<path class="${O} r-${w}" d="${B[w]}"/>`:"",x=["path","step","svc","min","ter","sec","pri","hw"],l=xt&&xt.zones?Object.keys(xt.zones).map(w=>`<path class="m-zone" data-z="${ke(w)}" d="${xt.zones[w]}"/>`).join(""):"";a+=`<defs><clipPath id="cm-land"><path clip-rule="evenodd" d="M-6000 -6000H9000V9000H-6000Z${pt.water}"/></clipPath><pattern id="cm-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect class="m-hatch" width="3" height="9"/></pattern></defs>`,a+=`<path class="m-green" d="${pt.green}"/>`,a+=`<g id="m-zones">${l}</g>`,a+=`<path class="m-water" d="${pt.water}"/><path class="m-shore" d="${pt.shore}"/>`,a+=`<path class="m-pier" d="${pt.pier}"/><path class="m-deck" d="${pt.deck}"/>`,a+=`<g class="m-rcase">${x.map(w=>p(w,s,"rc")).join("")}</g>`,a+=`<g class="m-roads">${x.map(w=>p(w,s,"rd")).join("")}</g>`,a+=`<path class="m-bldg b0" d="${pt.b0}"/><path class="m-bldg b1" d="${pt.b1}"/><path class="m-bldg b2" d="${pt.b2}"/>`,a+=`<g class="m-bridges">${x.map(w=>p(w,o,"bc")).join("")}${x.map(w=>p(w,o,"rd")).join("")}</g>`,a+=`<g class="m-exits">${(pt.exits||[]).map(w=>`<rect x="${w[0]-2.6}" y="${w[1]-2.6}" width="5.2" height="5.2" rx="1"/>`).join("")}</g>`,xt&&xt.zones&&(a+=`<g id="m-zline" clip-path="url(#cm-land)">${Object.keys(xt.zones).map(w=>`<path class="m-zline" d="${xt.zones[w]}"/>`).join("")}</g>`),xt&&(a+=`<g class="m-xstand">${me.map(w=>xt.stands[w]?`<path class="m-stand x" d="${xt.stands[w].d}"/>`:"").join("")}</g>`),xt&&(a+=`<g class="m-plat">${(xt.platforms||[]).map(w=>`<circle cx="${w.xy[0]}" cy="${w.xy[1]}" r="5"/>`).join("")}</g>`)}else a=`<path class="m-river" d="${e.river}"/><path class="m-water" d="${e.water}"/>`,e.parks.forEach(s=>a+=`<path class="m-park" d="${s}"/>`),e.bridges.forEach(s=>a+=`<path class="m-bridge" d="${s}"/>`),e.bld.forEach(s=>a+=s.t==="e"?`<ellipse class="m-bldg" cx="${s.cx}" cy="${s.cy}" rx="${s.rx}" ry="${s.ry}"/>`:`<rect class="m-bldg" x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" rx="3"/>`);c("#base").innerHTML=a,c("#stands").innerHTML=Z.map(s=>`<path class="m-stand" data-k="spot:${s.id}" d="${s.standD}" rx="2"/>`).join(""),c("#t-case").setAttribute("d",Et),c("#t-main").setAttribute("d",Et),c("#t-live").setAttribute("d",Et),c("#t-pit").setAttribute("d",se)}function ba(){let a=V.k,s=V.w/a,o=V.h/a,p=-V.tx/a-s*.4,x=-V.ty/a-o*.4,l=s*(1+2*.4),w=o*(1+2*.4),B=4096;if(l*a>B){let W=(l-B/a)/2;p+=W,l=B/a}if(w*a>B){let W=(w-B/a)/2;x+=W,w=B/a}_a.setAttribute("viewBox",`${p.toFixed(2)} ${x.toFixed(2)} ${l.toFixed(2)} ${w.toFixed(2)}`),_a.setAttribute("width",(l*a).toFixed(0)),_a.setAttribute("height",(w*a).toFixed(0)),_a.style.setProperty("--px",(1/a).toFixed(4));let O=a<.42?0:a<1.05?1:2;pe.dataset.lod!==String(O)&&(pe.dataset.lod=O),Object.assign(Je,{k0:a,x0:p,y0:x,w:l,h:w,t:performance.now()}),ie()}function ie(){if(!Je.k0){ba();return}let e=V.k/Je.k0;_a.style.transform=`matrix(${e.toFixed(5)},0,0,${e.toFixed(5)},${(Je.x0*V.k+V.tx).toFixed(2)},${(Je.y0*V.k+V.ty).toFixed(2)})`;let a=-V.tx/V.k<Je.x0||-V.ty/V.k<Je.y0||(V.w-V.tx)/V.k>Je.x0+Je.w||(V.h-V.ty)/V.k>Je.y0+Je.h,s=Math.abs(e-1)>1e-4;clearTimeout(ie._t),(s||a)&&(ie._t=setTimeout(ba,a&&!s?60:140))}let ga=(f.roadlab||[]).map(e=>({t:e[0],x:e[1],y:e[2],a:e[3],p:e[4],w:e[0].length*6.1+6})),ra=xt&&xt.trackmarks?xt.trackmarks:{start:0,finish:0},_n=xt&&xt.overpass?xt.overpass:[];function He(){let e=pe.getBoundingClientRect();if(_.matches)return{x0:24,y0:24,x1:e.width-84,y1:e.height-24};let a=He.fit,s=c("#cap").getBoundingClientRect().bottom-e.top+10,o=e.height-Xa(m.sheet)-14;return{x0:a?4:14,y0:s,x1:e.width-(a?4:66),y1:Math.max(s+120,o)}}function Na(e){He.fit=!0;let a=He();He.fit=!1;let s=_.matches?28:10,o=Fe.x1-Fe.x0,p=Fe.y1-Fe.y0,x=Math.min((a.x1-a.x0-s*2)/o,(a.y1-a.y0-s*2)/p),l=(Fe.x0+Fe.x1)/2,w=(Fe.y0+Fe.y1)/2,B={k:x,tx:(a.x0+a.x1)/2-l*x,ty:(a.y0+a.y1)/2-w*x};V.kMin=x*.65,V.kMax=Math.max(3.2,x*9),ft(B,e)}function cn(e,a,s,o){let p=He();s=v(s||Math.max(V.k,.9),V.kMin,V.kMax),ft({k:s,tx:(p.x0+p.x1)/2-e*s,ty:(p.y0+p.y1)/2-a*s},o)}let gt=null;function es(e){let a=0,s=1,o=e;for(let p=0;p<14;p++)o=(a+s)/2,3*(1-o)*(1-o)*o*.2+3*(1-o)*o*o*.25+o*o*o<e?a=o:s=o;return 3*(1-o)*(1-o)*o*.8+3*(1-o)*o*o+o*o*o}function ft(e,a){if(gt&&(cancelAnimationFrame(gt.raf),gt=null),!a||u){Object.assign(V,e),we(),ia();return}let s={k:V.k,tx:V.tx,ty:V.ty},o=performance.now(),p=340,x=l=>{let w=Math.min(1,(l-o)/p),B=es(w),O=He(),W=(O.x0+O.x1)/2,$=(O.y0+O.y1)/2,bt=[(W-s.tx)/s.k,($-s.ty)/s.k],wt=[(W-e.tx)/e.k,($-e.ty)/e.k],Ue=Math.exp(Math.log(s.k)+(Math.log(e.k)-Math.log(s.k))*B),ca=bt[0]+(wt[0]-bt[0])*B,A=bt[1]+(wt[1]-bt[1])*B;V.k=Ue,V.tx=W-ca*Ue,V.ty=$-A*Ue,ia(),w<1?gt={raf:requestAnimationFrame(x)}:(gt=null,Object.assign(V,e),we(),ia())};gt={raf:requestAnimationFrame(x)}}function we(){V.k=v(V.k,V.kMin,V.kMax);let e=260,[a,s]=pa(0,0),[o,p]=pa(V.w,V.h),x=(a+o)/2,l=(s+p)/2,w=v(x,Fe.x0-e,Fe.x1+e),B=v(l,Fe.y0-e-200,Fe.y1+e+200);V.tx-=(w-x)*V.k,V.ty-=(B-l)*V.k}function ya(e,a,s,o){let p=v(V.k*e,V.kMin,V.kMax),[x,l]=pa(a,s),w={k:p,tx:a-x*p,ty:s-l*p};o?ft(w,!0):(Object.assign(V,w),we(),Jt())}let Ia=[];function Ma(e){return e.type==="spot"||e.type==="stage"||e.type==="village"?ye(e.zone)===!1:!1}function dn(e,a){return Bt.find(s=>s.kind==="act"&&s.stage===e&&ge(s,a)==="live")}function gn(e,a,s){let o=Bt.find(p=>p.kind==="act"&&p.stage===e&&p.s>a&&p.day===h(a));return o&&(!s||o.s-a<=s)?o:null}function Va(e){return Qt.find(a=>ge(a,e)==="live")}function as(e){return Qt.find(a=>a.s>e)}function je(){let e=Ie(),a=[];Aa.innerHTML="";let s=(l,w,B,O,W)=>{let $=document.createElement(l==="lm"||l==="sf"||l==="live"||l==="zn"||l==="stl"||l==="am"?"div":"button");$.tagName==="BUTTON"&&($.type="button"),$.className="pin k-"+l+(W&&W.cls?" "+W.cls:""),$.innerHTML=B,W&&W.aria&&$.setAttribute("aria-label",W.aria),w&&w.type&&($.dataset.key=w.type+":"+w.id),Aa.appendChild($);let bt={el:$,lb:$.querySelector(".lb"),x:w.x,y:w.y,kind:l,pri:O,minK:W&&W.minK||0,lw:0,lh:0,off:W&&W.off||null,o:w};return $.style.transform=`translate(${bt.x}px,${bt.y}px) scale(var(--inv))`+(bt.off?` translate(${bt.off.x*bt.off.px}px,${bt.off.y*bt.off.px}px)`:""),a.push(bt),bt},o=m.sel?m.sel.type+":"+m.sel.id:"",p=`<span class="lk">${i("lock")}</span>`;if(Ct.forEach(l=>s("lm",l,`<span class="lb">${g(l.w&&l.en||l.t)}</span>`,10-l.r,{cls:l.w?"water":"",minK:l.r===1?0:l.r===2?.4:.7})),ra.finish&&Math.abs(ra.finish-ra.start)>40){let l=z(ra.start),w=z(ra.finish);s("sf",{x:l.x+18,y:l.y},'<span class="lb">START</span>',30,{minK:.7}),s("sf",{x:w.x+18,y:w.y},'<span class="lb">FINISH</span>',30,{minK:.9})}else{let l=z(0);s("sf",{x:l.x+18,y:l.y},'<span class="lb">START \xB7 FINISH</span>',30,{minK:.7})}xt&&(Object.keys(xt.zlab||{}).forEach(l=>{let w=xt.zlab[l],B=ke(l),O=ye(B)===!1;s("zn",{x:w[0],y:w[1]},`<span class="lb">${O?i("lock"):""}${Ut(B)}</span>`,12,{cls:O?"lock":"",minK:.22})}),me.forEach(l=>{let w=xt.stands[l];w&&s("stl",{x:w.c[0],y:w.c[1]},`<span class="lb">${g(w.name)}</span>`,8,{minK:.95})}),(xt.platforms||[]).forEach(l=>s("stl",{x:l.xy[0],y:l.xy[1]},`<span class="lb">${g(l.name)}</span>`,7,{minK:1.3})));let x=Va(e);if(x&&!be(x)){let l=z(I-150);s("live",{x:l.x,y:l.y},`<span class="lb">${Gt(0,"live","s")}\uC9C0\uAE08 \uC9C4\uD589 \uC911 \xB7 ${g(x.title)}</span>`,95)}if(m.layers.turn&&ne.forEach(l=>{let w=m.sel&&m.sel.type==="spot"&&Pt["spot:"+m.sel.id].turns.includes(l.n),B=o==="turn:"+l.n;s("turn",l,`<span class="b">${l.n}</span>`,20,{cls:(l.ot?"ot ":"")+(w?"vis ":"")+(B?"sel":""),minK:w||B?0:.5,off:{x:l.nx,y:l.ny,px:16},aria:l.n+"\uBC88 \uCF54\uB108"+(l.ot?", \uC8FC\uC694 \uCD94\uC6D4 \uC9C0\uC810":"")})}),m.layers.gate&&kt.forEach(l=>{let w=o==="gate:"+l.id;s("gate",l,`<span class="b">${i("gate")}</span><span class="lb">${l.n?`<b class="gn">${l.n}</b>`:""}${g(l.name||(l.n?"":l.gname))}</span>`,30,{cls:w?"sel":"",minK:w?0:.5,aria:l.n&&l.name?lt(l.n)+" \uAC8C\uC774\uD2B8 "+l.name:l.gname+" \uAC8C\uC774\uD2B8"})}),m.layers.mrt&&At.forEach(l=>{let w=o==="mrt:"+l.id;s("mrt",l,`<span class="b">${i(Wt.icon||"train")}${l.codes.join(" \xB7 ")}</span><span class="lb">${g(l.name)}</span>`,40,{cls:w?"sel":"",minK:w?0:.34,aria:l.name+Wt.aria+l.codes.join(" ")})}),m.layers.village&&Rt.forEach(l=>{let w=o==="village:"+l.id,B=Ma(l);s("village",l,`<span class="b">${i("village")}${B?p:""}</span><span class="lb">${g(l.label||d.village.label)}${l.zone!=null?`<small>${Te(l.zone)}</small>`:""}</span>`,50,{cls:(w?"sel ":"")+(B?"lock":""),aria:l.name,minK:.3})}),m.layers.spot&&Z.forEach(l=>{let w=o==="spot:"+l.id,B=Ma(l),O=m.seat===l.id;s("spot",l,`<span class="b"></span><span class="lb">${O?'<span class="me-tag">\uB0B4 \uC88C\uC11D</span>':""}${g(l.name)}</span>`,O?85:w?99:58,{cls:(w?"sel ":"")+(B?"lock ":"")+(O?"seat":""),minK:O||w?0:.45,aria:l.name+" "+(l.kind||"\uADF8\uB79C\uB4DC\uC2A4\uD0E0\uB4DC")+(l.zone!=null?", "+Te(l.zone):"")+(O?", \uB0B4 \uC790\uB9AC":"")})}),m.layers.stage&&ut.forEach(l=>{let w=o==="stage:"+l.id,B=Ma(l),O=dn(l.id,e),W=!O&&gn(l.id,e,30*Q),$;O?$=`<span class="tg tl">\uC9C4\uD589 \uC911</span><b>${g(O.title)}</b><small>${g(l.short||l.name)}</small>`:W?$=`<span class="tg tn">${T(W.s)}</span>${g(W.title)}<small>${g(l.short||l.name)}</small>`:$=`${g(l.short||l.name)}`,s("stage",l,`<span class="b">${i("music")}${B?p:""}</span><span class="lb">${$}</span>`,O?90:W?70:55,{cls:(w?"sel ":"")+(B?"lock ":"")+(O?"live":""),aria:l.name+(O?", \uC9C0\uAE08 "+O.title+" \uACF5\uC5F0 \uC911":W?", "+T(W.s)+" "+$t+" "+W.title:"")})}),m.layers.amen&&xt&&xt.amen){let l=d.amen;Object.keys(l).forEach(w=>(xt.amen[w]||[]).forEach(B=>s("am",{x:B[0],y:B[1]},`<span class="b">${i(l[w][0])}</span>`,4,{cls:"am-"+w,minK:1.25})))}m.me&&s("me",m.me,'<span class="me"></span>',100,{aria:"\uB0B4 \uC704\uCE58"}).el.setAttribute("aria-label","\uB0B4 \uC704\uCE58"),L("#m-zones .m-zone").forEach(l=>l.classList.toggle("lock",ye(ke("z"+l.dataset.z))===!1)),L("#stands .m-stand").forEach(l=>{let w=l.dataset.k.split(":")[1],B=Pt[l.dataset.k];l.setAttribute("class","m-stand"+(m.seat===w?" seat":"")+(o===l.dataset.k?" sel":"")+(Ma(B)?" lock":""))}),a.forEach(l=>{l.lb&&(l.lw=l.lb.offsetWidth,l.lh=l.lb.offsetHeight)}),Ia=a,Jt()}let yn=!1;function Jt(){yn||(yn=!0,requestAnimationFrame(()=>{yn=!1,ia()}))}function ia(){xa.setAttribute("transform",`matrix(${V.k} 0 0 ${V.k} ${V.tx} ${V.ty})`),Aa.style.transform=`matrix(${V.k},0,0,${V.k},${V.tx},${V.ty})`,Aa.style.setProperty("--inv",1/V.k);let e=V.k<.42?0:V.k<1.05?1:2;ie();let a=c("#mbg");a&&(a.style.transform=`translate(${(V.tx%12).toFixed(1)}px,${(V.ty%12).toFixed(1)}px)`);let s=v(V.k*12,4.4,17)+Math.max(0,V.k-1.45)*10.5,o=V.k<.42;Aa.classList.toggle("compact",o),c("#t-case").style.strokeWidth=s+3.5,c("#t-main").style.strokeWidth=s,c("#t-pit").style.strokeWidth=Math.max(1.6,s*.32),c("#t-live").style.strokeWidth=Math.max(2,s*.34),L("#t-hi path").forEach(A=>A.style.strokeWidth=s+2.5),c("#t-route").style.strokeWidth=2.5;let p="";if(s>=6){let A=s*.42;for(let It=120;It<I;It+=260){let Dt=z(It),_t=P(It,10),[Ot,ee]=ta(Dt.x,Dt.y);if(Ot<-20||ee<-20||Ot>V.w+20||ee>V.h+20)continue;let ze=-_t.y,Ht=_t.x;p+=`<path class="ov-chev" d="M${(Ot-_t.x*A+ze*A).toFixed(1)} ${(ee-_t.y*A+Ht*A).toFixed(1)}L${(Ot+_t.x*A*.4).toFixed(1)} ${(ee+_t.y*A*.4).toFixed(1)}L${(Ot-_t.x*A-ze*A).toFixed(1)} ${(ee-_t.y*A-Ht*A).toFixed(1)}" style="stroke-width:${Math.max(1.4,s*.14)}"/>`}}if(s>=7&&_n.forEach(A=>{let It=z(A),Dt=P(A,8),[_t,Ot]=ta(It.x,It.y);if(_t<-30||Ot<-30||_t>V.w+30||Ot>V.h+30)return;let ee=s/2+5,ze=Math.max(2.2,s*.26),Ht=-Dt.y,Xt=Dt.x,Yt=(Ye,za)=>(_t+Ht*Ye+Dt.x*za).toFixed(1)+" "+(Ot+Xt*Ye+Dt.y*za).toFixed(1);p+=`<path class="ov-op" d="M${Yt(-ee,-ze)}L${Yt(ee,-ze)}L${Yt(ee,ze)}L${Yt(-ee,ze)}Z"/>`}),[ra.start,ra.finish].filter((A,It,Dt)=>Dt.indexOf(A)===It).forEach(A=>{let It=z(A),Dt=P(A,6),[_t,Ot]=ta(It.x,It.y),ee=(s+3)/2,ze=-Dt.y*ee,Ht=Dt.x*ee;p+=`<line class="ov-sf-a" x1="${_t-ze}" y1="${Ot-Ht}" x2="${_t+ze}" y2="${Ot+Ht}" style="stroke-width:${Math.max(3,s*.32)}"/><line class="ov-sf-b" x1="${_t-ze}" y1="${Ot-Ht}" x2="${_t+ze}" y2="${Ot+Ht}" style="stroke-width:${Math.max(3,s*.32)};stroke-dasharray:${Math.max(2,s*.18)} ${Math.max(2,s*.18)}"/>`}),e>=1&&ga.length){let A=e===1?3:1,It=[];ga.forEach(_t=>{if(_t.p<A)return;let[Ot,ee]=ta(_t.x,_t.y);Ot<20||ee<20||Ot>V.w-20||ee>V.h-20||It.push({r:_t,x:Ot,y:ee})}),It.sort((_t,Ot)=>Ot.r.p-_t.r.p);let Dt=[];It.forEach(_t=>{let Ot=_t.r.w,ee=_t.r.a*Math.PI/180,ze=Math.abs(Math.cos(ee))*Ot/2+6,Ht=Math.abs(Math.sin(ee))*Ot/2+6,Xt={x:_t.x-ze,y:_t.y-Ht,w:ze*2,h:Ht*2};Dt.some(Yt=>!(Xt.x+Xt.w<Yt.x||Yt.x+Yt.w<Xt.x||Xt.y+Xt.h<Yt.y||Yt.y+Yt.h<Xt.y))||(Dt.push(Xt),_t.ok=1)}),ia._rl=Dt,It.forEach(_t=>{_t.ok&&(p+=`<text class="ov-rd" transform="translate(${_t.x.toFixed(1)} ${_t.y.toFixed(1)}) rotate(${_t.r.a})">${g(_t.r.t)}</text>`)})}rn.innerHTML=p;let x=pe.getBoundingClientRect(),l=[],w=A=>{if(!A||A.offsetParent===null)return;let It=A.getBoundingClientRect();It.width&&It.height&&l.push({x:It.left-x.left-4,y:It.top-x.top-4,w:It.width+8,h:It.height+8})};L("#ctrl .cgrp").forEach(w),["#clock","#cap",".tbar"].forEach(A=>w(c(A))),c("#layerpop").classList.contains("on")&&w(c("#layerpop"));let B=-8;if(!_.matches){let A=c("#sheet").getBoundingClientRect();l.push({x:0,y:A.top-x.top,w:V.w,h:V.h})}let O=[],W=[];Ia.forEach(A=>{let[It,Dt]=ta(A.x,A.y);A.off&&(It+=A.off.x*A.off.px,Dt+=A.off.y*A.off.px);let _t=V.k>=A.minK&&It>4&&It<V.w-4&&Dt>B&&Dt<V.h+20&&(A.kind!=="live"||_.matches),Ot=null;if(_t&&A.kind!=="lm"&&A.kind!=="sf"&&A.kind!=="live"&&A.kind!=="zn"&&A.kind!=="stl"){let ee=A.el.classList.contains("live")||A.el.classList.contains("sel")||A.el.classList.contains("seat"),ze=A.kind==="spot"?8:A.kind==="am"?11:o&&!ee&&A.kind!=="mrt"?6:A.kind==="turn"?9:A.kind==="gate"?10:15,Ht=A.kind==="mrt"?A._bw||(A._bw=A.el.querySelector(".b").offsetWidth)||40:ze*2;Ot={x:It-ze,y:Dt-ze,w:Ht,h:ze*2,p:A},!A.el.classList.contains("sel")&&l.some(Xt=>!(Ot.x+Ot.w<Xt.x||Xt.x+Xt.w<Ot.x||Ot.y+Ot.h<Xt.y||Xt.y+Xt.h<Ot.y))&&(_t=!1)}A._hid!==!_t&&(A._hid=!_t,A.el.hidden=!_t),_t&&(A.sx=It,A.sy=Dt,W.push(A),Ot&&O.push(Ot))});{let A=Dt=>{let _t=Dt.p.el.classList;return _t.contains("sel")||Dt.p.kind==="me"?200:_t.contains("live")?95:_t.contains("seat")?90:Dt.p.kind==="turn"?45:Dt.p.pri},It=[];O.filter(Dt=>Dt.p.kind!=="spot").sort((Dt,_t)=>A(_t)-A(Dt)).forEach(Dt=>{if(It.some(Ot=>!(Dt.p.kind==="turn"&&Ot.p.kind==="turn")&&!(Dt.x+Dt.w<Ot.x+2||Ot.x+Ot.w<Dt.x+2||Dt.y+Dt.h<Ot.y+2||Ot.y+Ot.h<Dt.y+2))&&A(Dt)<200){Dt.p.el.hidden=!0,Dt.p._hid=!0;let Ot=W.indexOf(Dt.p);Ot>=0&&W.splice(Ot,1),Dt.dead=!0}else It.push(Dt)});for(let Dt=O.length-1;Dt>=0;Dt--)O[Dt].dead&&O.splice(Dt,1)}let $=[];for(let A=0;A<et.length;A+=4)$.push(et[A][0]*V.k+V.tx,et[A][1]*V.k+V.ty);let bt=[],wt=(A,It)=>!(A.x+A.w<It.x||It.x+It.w<A.x||A.y+A.h<It.y||It.y+It.h<A.y);W.slice().sort((A,It)=>It.pri-A.pri).forEach(A=>{if(!A.lb)return;let It=A.el.classList,Dt=It.contains("sel")||A.kind==="live",_t=It.contains("live"),Ot;if(A.kind==="lm"||A.kind==="zn"||A.kind==="stl")Ot=[{x:A.sx-A.lw/2,y:A.sy-A.lh/2,w:A.lw,h:A.lh}];else if(A.kind==="live"){let Ht=v(A.sx-A.lw/2,8,V.w-A.lw-8);Ot=[{x:Ht,y:A.sy-A.lh*1.4,w:A.lw,h:A.lh}];let Xt=Math.round(Ht-(A.sx-A.lw/2));A._dx!==Xt&&(A._dx=Xt,A.lb.style.marginLeft=Xt+"px")}else if(A.kind==="sf")Ot=[{x:A.sx+10,y:A.sy-A.lh/2,w:A.lw,h:A.lh}];else if(A.kind==="mrt"){let Ht=A._bw||40,Xt=A.lb.offsetWidth||A.lw;Ot=[{x:A.sx-11+Ht+4,y:A.sy-9,w:Xt,h:A.lh,l:-11+Ht+4,t:-9},{x:A.sx-11-Xt-4,y:A.sy-9,w:Xt,h:A.lh,l:-11-Xt-4,t:-9}]}else if(A.kind==="spot"){let Ht=A.lb.offsetWidth||A.lw,Xt=A.lb.offsetHeight||A.lh,Yt=A.o,Ye=ta(Yt.ends[0].x,Yt.ends[0].y),za=ta(Yt.ends[1].x,Yt.ends[1].y),eo=Math.min(Ye[0],za[0])-4,ao=Math.max(Ye[0],za[0])+4,no=Math.min(Ye[1],za[1])-4,so=Math.max(Ye[1],za[1])+4,oo=(eo+ao)/2,ro=(no+so)/2,In=(io,lo)=>({x:io,y:lo,w:Ht,h:Xt,l:io-A.sx,t:lo-A.sy});Ot=[In(ao+4,ro-Xt/2),In(eo-4-Ht,ro-Xt/2),In(oo-Ht/2,no-2-Xt),In(oo-Ht/2,so+2)]}else{let Ht=_t||It.contains("sel")||It.contains("seat"),Xt=A.kind==="spot"?10:It.contains("sel")?24:o&&!Ht?10:A.kind==="gate"?13:18,Yt=A.lb.offsetWidth||A.lw,Ye=A.lb.offsetHeight||A.lh;Ot=[{x:A.sx+Xt,y:A.sy-9,w:Yt,h:Ye,l:Xt,t:-9},{x:A.sx-Xt-Yt,y:A.sy-9,w:Yt,h:Ye,l:-Xt-Yt,t:-9},{x:A.sx-Yt/2,y:A.sy-Xt-Ye-2,w:Yt,h:Ye,l:-Yt/2,t:-Xt-Ye-2},{x:A.sx-Yt/2,y:A.sy+Xt+2,w:Yt,h:Ye,l:-Yt/2,t:Xt+2}]}let ee=null,ze=1e9;for(let Ht of Ot){if(Ht.x<2||Ht.x+Ht.w>V.w-2||bt.some(Yt=>wt(Ht,Yt))||l.some(Yt=>wt(Ht,Yt))||O.some(Yt=>Yt.p!==A&&(!_t||Yt.p.el.classList.contains("live"))&&wt(Ht,Yt)))continue;let Xt=_t?O.filter(Yt=>Yt.p!==A&&wt(Ht,Yt)).length*100:0;for(let Yt=0;Yt<$.length;Yt+=2){let Ye=$[Yt],za=$[Yt+1];Ye>=Ht.x-2&&Ye<=Ht.x+Ht.w+2&&za>=Ht.y-2&&za<=Ht.y+Ht.h+2&&Xt++}if(Xt<ze&&(ze=Xt,ee=Ht,!Xt))break}if(!ee&&Dt&&(ee=Ot[0]),A.lb.classList.toggle("off",!ee),ee){if(bt.push(ee),ee.l!=null){let Ht=ee.l+","+ee.t;A._lp!==Ht&&(A._lp=Ht,A.lb.style.left=ee.l+"px",A.lb.style.top=ee.t+"px")}else if(ee.dx!=null){let Ht="m"+ee.dx;A._lp!==Ht&&(A._lp=Ht,A.lb.style.transform=ee.dx?`translateX(${ee.dx}px)`:"")}}});let Ue=100*Math.pow(2,Math.round(Math.log2(90/(V.k*100)))),ca=v(Ue,25,800);if(c("#scale-b").style.width=(ca*V.k).toFixed(0)+"px",c("#scale-t").textContent=(ca>=1e3?ca/1e3+" km":ca+" m")+" \xB7 \uB3C4\uBCF4 \uC57D "+Math.max(1,Math.round(ca*1.35/72))+"\uBD84",ia._k!==void 0&&Math.abs(ia._k-V.k)>1e-6){let A=c("#scale");A.classList.add("on"),clearTimeout(ia._st),ia._st=setTimeout(()=>A.classList.remove("on"),1200)}ia._k=V.k,n.onView&&n.onView(V)}function ea(){let e=c("#t-hi"),a="",s="",o=m.sel&&Pt[m.sel.type+":"+m.sel.id];o&&o.type==="spot"?o.cov.forEach(x=>{let l=Ft(x[0],x[1]);a+=`<path class="t-hi" d="${at(l)}"/>`;let w=l.filter((B,O)=>O%3===0);w.push(l[l.length-1]),s+="M"+o.x.toFixed(1)+" "+o.y.toFixed(1)+"L"+w.map(B=>B.x.toFixed(1)+" "+B.y.toFixed(1)).join("L")+"Z"}):o&&o.type==="turn"&&(a=`<path class="t-hi" d="${at(Ft(o.s-70,o.s+70))}"/>`),e.innerHTML=a,c("#t-wedge").setAttribute("d",s);let p=c("#t-route");m.me&&o&&o.type!=="turn"?p.setAttribute("d",`M${m.me.x} ${m.me.y}L${o.x} ${o.y}`):p.setAttribute("d",""),Jt()}let fa=new Map,Me=null,Ta=!1,ns=0;pe.addEventListener("pointerdown",e=>{e.button!==0&&e.pointerType==="mouse"||(fa.set(e.pointerId,{x:e.clientX,y:e.clientY}),Ta=!1,ns=performance.now(),gt&&(cancelAnimationFrame(gt.raf),gt=null),ce())});function ce(){let e=pe.getBoundingClientRect(),a=[...fa.values()];if(a.length===1)Me={mode:"pan",x:a[0].x,y:a[0].y,tx:V.tx,ty:V.ty,r:e};else if(a.length>=2){let[s,o]=a;Me={mode:"pinch",d:Math.hypot(s.x-o.x,s.y-o.y),cx:(s.x+o.x)/2-e.left,cy:(s.y+o.y)/2-e.top,k:V.k,tx:V.tx,ty:V.ty,r:e}}}M(window,"pointermove",e=>{if(!fa.has(e.pointerId)||!Me)return;fa.set(e.pointerId,{x:e.clientX,y:e.clientY});let a=[...fa.values()];if(Me.mode==="pan"&&a.length===1){let s=a[0].x-Me.x,o=a[0].y-Me.y;if(!Ta&&Math.hypot(s,o)<6)return;Ta||(Ta=!0,pe.classList.add("dragging")),V.tx=Me.tx+s,V.ty=Me.ty+o,we(),Jt()}else if(Me.mode==="pinch"&&a.length>=2){Ta=!0;let[s,o]=a,p=Math.hypot(s.x-o.x,s.y-o.y),x=(s.x+o.x)/2-Me.r.left,l=(s.y+o.y)/2-Me.r.top,w=v(Me.k*p/Me.d,V.kMin,V.kMax),B=(Me.cx-Me.tx)/Me.k,O=(Me.cy-Me.ty)/Me.k;V.k=w,V.tx=x-B*w,V.ty=l-O*w,we(),Jt()}},{passive:!0});function wn(e){fa.has(e.pointerId)&&(fa.delete(e.pointerId),pe.classList.remove("dragging"),fa.size?ce():Me=null,m.placing&&Xe())}M(window,"pointerup",wn),M(window,"pointercancel",wn),pe.addEventListener("click",e=>{if(Ta){e.stopPropagation(),e.preventDefault();return}if(m.placing)return;let a=e.target.closest&&e.target.closest(".m-stand");if(a){let[o,p]=a.dataset.k.split(":");ja(o,p,{fly:!1});return}let s=e.target.closest(".pin[data-key]");if(s){let[o,p]=s.dataset.key.split(":");ja(o,p,{fly:!1});return}if(e.target.closest(".pin.k-me")){kn();return}m.sel&&Ha()},!0),pe.addEventListener("dblclick",e=>{let a=pe.getBoundingClientRect();ya(2,e.clientX-a.left,e.clientY-a.top,!0)}),pe.addEventListener("wheel",e=>{e.preventDefault();let a=pe.getBoundingClientRect(),s=Math.exp(-e.deltaY*(e.ctrlKey?.012:.0022));ya(s,e.clientX-a.left,e.clientY-a.top,!1)},{passive:!1}),c("#b-zin").onclick=()=>{let e=He();ya(1.8,(e.x0+e.x1)/2,(e.y0+e.y1)/2,!0)},c("#b-zout").onclick=()=>{let e=He();ya(1/1.8,(e.x0+e.x1)/2,(e.y0+e.y1)/2,!0)},c("#b-fit").onclick=()=>Na(!0),c("#b-me").onclick=()=>{m.me?(cn(m.me.x,m.me.y,Math.max(V.k,1.1),!0),kn()):Oa()};function kn(){Sa("locate","<b>\uB0B4 \uC704\uCE58</b><span>\uB3C4\uBCF4 \uC2DC\uAC04\uC744 \uC774 \uC704\uCE58 \uAE30\uC900\uC73C\uB85C \uACC4\uC0B0\uD574\uC694</span>",'<button class="btn sm ghost" data-act="place">\uB2E4\uC2DC \uC9C0\uC815</button>')}function Xe(){let e=He(),a=c("#cross");a.style.left=(e.x0+e.x1)/2+"px",a.style.top=(e.y0+e.y1)/2+"px"}function Oa(){m.placing=!0,c("#cmapp").classList.add("placing"),Rn(),m.sheet!=="peek"&&oa("peek"),setTimeout(()=>{Xe(),m.me&&cn(m.me.x,m.me.y,Math.max(V.k,1),!0)},30);try{navigator.geolocation&&navigator.geolocation.getCurrentPosition(e=>{if(!m.placing)return;let a=j(e.coords.longitude,e.coords.latitude),s=d.geoBox;a.x>s[0]&&a.x<s[1]&&a.y>s[2]&&a.y<s[3]?(pn(a),Sa("check","<b>\uD604\uC7AC \uC704\uCE58\uB97C \uCC3E\uC558\uC5B4\uC694</b>")):Sa("locate","<b>\uC9C0\uAE08\uC740 \uC11C\uD0B7 \uBC16\uC5D0 \uC788\uC5B4\uC694</b><span>\uC9C0\uB3C4\uB97C \uC6C0\uC9C1\uC5EC \uC704\uCE58\uB97C \uC9C1\uC811 \uC9C0\uC815\uD574 \uC8FC\uC138\uC694</span>")},()=>{},{timeout:5e3,maximumAge:6e4})}catch{}}function An(){m.placing=!1,c("#cmapp").classList.remove("placing")}function pn(e){m.me={x:Math.round(e.x),y:Math.round(e.y)},S.set("me",m.me),An(),je(),ea(),R(),c("#b-me").setAttribute("aria-pressed","true")}c("#b-place-ok").onclick=()=>{let e=He(),[a,s]=pa((e.x0+e.x1)/2,(e.y0+e.y1)/2);pn({x:a,y:s}),Sa("check","<b>\uB0B4 \uC704\uCE58\uB97C \uC9C0\uC815\uD588\uC5B4\uC694</b><span>\uC774\uC81C \uB3C4\uBCF4 \uC2DC\uAC04\uACFC \uCD9C\uBC1C \uC2DC\uAC01\uC744 \uD568\uAED8 \uBCF4\uC5EC\uB4DC\uB824\uC694</span>")},c("#b-place-cancel").onclick=()=>An();function ja(e,a,s){s=s||{},m.sel={type:e,id:a};let o=Pt[e+":"+a];if(mn({type:e,id:a},s.keepStack),je(),ea(),s.fly!==!1){let p=e==="turn"||e==="gate"?Math.max(V.k,1.05):Math.max(V.k,.7);cn(o.x,o.y,p,!0)}else{let[p,x]=ta(o.x,o.y),l=He();(x>l.y1-10||x<l.y0||p<l.x0||p>l.x1)&&cn(o.x,o.y,V.k,!0)}}function Ha(){m.sel=null,m.detail&&m.detail.type!=="item"&&m.detail.type!=="search"&&(m.detail=null,m.stack=[]),je(),ea(),R()}let aa=c("#sheet"),la=c("#body");function Xa(e){let a=aa.offsetHeight,s=parseFloat(getComputedStyle(aa).getPropertyValue("--peek"))||196;return e==="full"?a:e==="half"?a*.54:s}function oa(e){m.sheet=e,aa.classList.toggle("half",e==="half"),aa.classList.toggle("full",e==="full")}let fn=0;(()=>{let e=null,a=p=>{_.matches||p.target.closest(".tab,.srch")&&p.pointerType==="mouse"||(e={y:p.clientY,t0:performance.now(),base:aa.getBoundingClientRect().top,moved:!1,id:p.pointerId,el:p.currentTarget})},s=p=>{if(!e||p.pointerId!==e.id)return;let x=p.clientY-e.y;if(!e.moved&&Math.abs(x)<8)return;e.moved||(e.moved=!0,aa.classList.add("nodrag"));let l=window.innerHeight,w=v(e.base+x,l-aa.offsetHeight,l-120);aa.style.transform=`translateY(${w-(l-aa.offsetHeight)}px)`},o=p=>{if(!(!e||p.pointerId!==e.id)){if(e.moved){let x=p.clientY-e.y,l=x/(performance.now()-e.t0);aa.classList.remove("nodrag"),aa.style.transform="";let w=window.innerHeight,B=e.base+x,O=["full","half","peek"],W={full:w-Xa("full"),half:w-Xa("half"),peek:w-Xa("peek")},$=O.reduce((bt,wt)=>Math.abs(W[bt]-B)<Math.abs(W[wt]-B)?bt:wt);l>.6?$=m.sheet==="full"?"half":"peek":l<-.6&&($=m.sheet==="peek"?"half":"full"),oa($),fn=performance.now()}e=null}};[c("#grip"),c("#tabs")].forEach(p=>p.addEventListener("pointerdown",a)),M(window,"pointermove",s),M(window,"pointerup",o),M(window,"pointercancel",o),c("#grip").addEventListener("click",()=>performance.now()-fn>350&&oa(m.sheet==="peek"?"half":m.sheet==="half"?"full":"peek")),c("#grip").addEventListener("keydown",p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),c("#grip").click())})})(),c("#tabs").addEventListener("click",e=>{if(performance.now()-fn<350)return;let a=e.target.closest(".tab");a&&(m.detail=null,m.stack=[],m.tab===a.dataset.tab&&m.sheet==="peek"&&oa("half"),m.tab=a.dataset.tab,m.sel&&(m.sel=null,je(),ea()),m.sheet==="peek"&&oa("half"),R(!0))}),c("#b-search").onclick=()=>{mn({type:"search"}),m.sheet!=="full"&&oa("full"),setTimeout(()=>{let e=c("#q");e&&e.focus()},60)};function mn(e,a){m.detail&&!a&&!(m.detail.type===e.type&&m.detail.id===e.id)&&m.stack.push(m.detail),!a&&!m.detail&&(m.stack=[]),m.detail=e,m.sheet==="peek"&&!_.matches&&oa("half"),R(!0)}function ss(){m.detail=m.stack.pop()||null,m.detail&&m.detail.type!=="item"&&m.detail.type!=="search"?m.sel={type:m.detail.type,id:m.detail.id}:m.sel=null,je(),ea(),R(!0)}let r="",k={};la.addEventListener("scroll",e=>{let a=e.target;a.dataset&&a.dataset.keep&&(k[r+"|"+a.dataset.keep]=a.scrollLeft)},!0);function R(e){let a=Ie(),s,o;m.detail?(o="d:"+m.detail.type+":"+(m.detail.id||""),s=mr(m.detail,a)):(o="t:"+m.tab+":"+(m.tab==="sched"?m.schedDay:m.tab==="plan"?m.planDay:m.tab==="guide"?m.intent:""),s={now:ir,sched:cr,guide:pr,plan:fr}[m.tab](a));let p=o===r&&!e,x=la.scrollTop,l=document.activeElement&&document.activeElement.id==="q",w=l?[document.activeElement.selectionStart,document.activeElement.selectionEnd]:null;la.innerHTML=`<div class="view${p?"":" anim"}">${s}</div>`,r=o;let B=!1;if(L("[data-keep]",la).forEach(W=>{let $=k[o+"|"+W.dataset.keep];$!=null&&(W.scrollLeft=$,B=!0)}),p?la.scrollTop=x:(la.scrollTop=0,B||yt(a)),Y(),l){let W=c("#q");if(W){W.focus();try{W.setSelectionRange(w[0],w[1])}catch{}}}L(".tab").forEach(W=>W.setAttribute("aria-selected",String(!m.detail&&W.dataset.tab===m.tab)));let O=m.saved.size;c('.tab[data-tab="plan"]').innerHTML="\uB0B4 \uACC4\uD68D"+(O?`<span class="bdg">${O}</span>`:""),nt()}function E(e){let a=e.scrollLeft+On;L(".blk",e).forEach(s=>{let o=s.offsetLeft,p=s.offsetWidth,x=o<a&&o+p>a?Math.min(a-o,Math.max(0,p-64)):0;x!==(+s.dataset.sh||0)&&(s.dataset.sh=x,s.style.setProperty("--sh",x+"px")),s.classList.toggle("tiny",o<a&&o+p-a<60)})}function Y(){let e=c(".tl-sc",la);e&&(E(e),e.addEventListener("scroll",()=>E(e),{passive:!0}))}function yt(e){let a=c(".tl-sc",la);if(a){let s=c(".nowl",a),o=s?parseFloat(s.style.left)-On-100:0;a.scrollLeft=Math.max(0,o)}}function nt(){let e=c("#thumb"),a=c(`.tab[data-tab="${m.tab}"]`);!a||!e||(e.style.opacity=m.detail?"0":"1",e.style.width=a.offsetWidth+"px",e.style.transform=`translateX(${a.offsetLeft-3}px)`)}function Gt(e,a,s){let o="";for(let p=0;p<5;p++)o+=`<i class="${p<e?"on":""}"></i>`;return`<span class="lr ${s||""} ${a||""}" aria-hidden="true">${o}</span>`}let ht=e=>`<svg class="sym ${e||""}" viewBox="0 0 1330 708" aria-hidden="true"><use href="#g-sym"/></svg>`,St=d.series,Kt=e=>{let a=St[e.series];return`<span class="stag ${a.cls}">${a.code}${a.noRound?"":` <span class="rd">${d.round}</span>`}</span>`},zt=(e,a)=>`<div class="sh"><h2>${e}</h2>${a?`<span class="aux">${a}</span>`:""}</div>`,ke=e=>{let a=String(e).replace(/^z/,"");return/^\d+$/.test(a)?+a:a},Ut=e=>Lt&&Lt[e]?Lt[e].badge:"ZONE "+e,te=e=>Lt&&Lt[e]?Lt[e].short:"Z"+e,Te=e=>Lt&&Lt[e]?Lt[e].name:"Zone "+e,de=e=>{if(e==null)return"";let a=ye(e);return`<span class="zb ${a?"ok":a===!1?"no":""}">${a===!1?i("lock"):""}${Ut(e)}</span>`},Re=e=>`<button class="star" data-act="save" data-id="${e}" aria-pressed="${m.saved.has(e)}" aria-label="${m.saved.has(e)?"\uB0B4 \uACC4\uD68D\uC5D0\uC11C \uBE7C\uAE30":"\uB0B4 \uACC4\uD68D\uC5D0 \uB2F4\uAE30"}">${i("star")}</button>`,fe=(e,a)=>`<span class="tz">${T(e)}<small>${a||$t}</small></span>`,De=e=>e.kind==="act"&&ye(Pt["stage:"+e.stage].zone)===!1,Ra=e=>e.kind==="track"&&/스프린트$|결승/.test(e.title),Ca=e=>qt[e]?`${qt[e].d} (${qt[e].w})`:"",En=`${(Fe.x0-60).toFixed(0)} ${(Fe.y0-60).toFixed(0)} ${(Fe.x1-Fe.x0+120).toFixed(0)} ${(Fe.y1-Fe.y0+120).toFixed(0)}`;function _e(e){e=e||{};let a=`<svg class="mt" viewBox="${En}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path class="a" d="${Et}"/>`;if(e.live&&(a+=`<path class="lv" d="${Et}"/>`),(e.arcs||[]).forEach(o=>a+=`<path class="h" d="${at(Ft(o[0],o[1]))}"/>`),e.turn){let o=Pt["turn:"+e.turn];a+=`<path class="h" d="${at(Ft(o.s-70,o.s+70))}"/>`}let s=z(0);return a+=`<circle class="sf" cx="${s.x}" cy="${s.y}" r="34"/>`,e.dot&&(a+=`<circle class="d" cx="${e.dot.x}" cy="${e.dot.y}" r="46"/>`),a+"</svg>"}function Ya(e){let a=Qt.filter(x=>x.series==="f1"),s=a.find(x=>ge(x,e)==="live");if(s)return{state:"live",it:s,on:0,mode:"live",text:`\uC9C0\uAE08 \uC9C4\uD589 \uC911 \xB7 ${s.title}`};let o=a.find(x=>x.s>e);if(!o)return{state:"done",it:null,on:0,mode:"",text:"\uB808\uC774\uC2F1 \uC704\uCF04\uB4DC \uC885\uB8CC"};if(o.s-e<=24*Ce){let x=h(o.s)===h(e);return{state:"soon",it:o,on:5,mode:"soon",text:`${x?"\uC624\uB298 ":""}${ot(o.s,e)} \xB7 ${o.title}`}}let p=h(o.s)-h(e);return{state:"upcoming",it:o,on:v(5-p,0,5),mode:"",text:`\uCCAB \uC138\uC158\uAE4C\uC9C0 ${p}\uC77C`}}function ma(e,a,s){s=s||{};let o=ge(e,a),p=De(e),x=o==="live"?"live":o==="past"?"past":s.nextId===e.id?"next":"",l=Ze(e),w=m.me&&l&&!s.noWalk?Le(m.me,l):null,B=s.meta!=null?s.meta:g(Fa(e));p&&!s.noLock?B=`${i("lock","s")} ${B} \xB7 ${Te(Pt["stage:"+e.stage].zone)} \uD544\uC694`:w&&s.meta==null&&(B+=` \xB7 \uB3C4\uBCF4 ${w.m}\uBD84`);let O=o==="live"?'<span class="tlive">\uC9C4\uD589 \uC911</span>':e.open?`<small>${s.showDay?G(e.day)+" \xB7 ":""}\uC2DC\uC791</small>`:`<small>${s.showDay?G(e.day)+" \xB7 ":""}${e.approx?"\uC57D ":""}\u2013${e.endMax?"\uCD5C\uB300 ":""}${T(e.e)}</small>`,W=e.kind==="track"?e.series:"";return`<div class="row ${x}"><button class="main" data-act="item" data-id="${e.id}" aria-label="${g(e.title)}, ${T(e.s)} ${$t}${o==="live"?", \uC9C4\uD589 \uC911":o==="past"?", \uC885\uB8CC":""}">
      <span class="bar ${W}"></span>
      <span class="tx"><b>${g(e.title)}</b><span class="m">${B}</span></span>
      <span class="tm">${T(e.s)}${O}</span></button>${Re(e.id)}</div>`}let Ns=(e,a)=>{let s=e.find(o=>o.s>a);return s?s.id:null},$a=(e,a,s)=>`<div><span class="k">${e}</span><span class="v">${a}${s?`<small>${s}</small>`:""}</span></div>`;function ir(e){if(e<xe){let W=Qt[0],$=h(W.s)-h(e);return`<div class="sec"><div class="hero">
        <div class="top">${Gt(v(5-$,0,5),"","m")}<span style="font-size:13px;font-weight:600;color:var(--text2)">\uCCAB \uC138\uC158\uAE4C\uC9C0 ${$}\uC77C</span></div>
        <div class="ttl">${g(d.title)}</div>
        <div class="main"><div><span class="lbl">\uCCAB \uC138\uC158</span>${fe(W.s)}</div>${_e({})}</div>
        <div class="stats" style="--n:2">${$a("\uB0A0\uC9DC",X(0))}${$a("\uD55C\uAD6D \uC2DC\uAC04",dt(W.s))}</div>
        <button class="hint" data-act="demo">${i("clock")}<span>\uB808\uC774\uC2F1 \uC704\uCF04\uB4DC\uAC00 \uC2DC\uC791\uB418\uBA74 \uD2B8\uB799\uACFC \uBB34\uB300 \uC0C1\uD669\uC744 \uC9C0\uB3C4\uC5D0 \uBC14\uB85C \uBCF4\uC5EC\uB4DC\uB824\uC694. <b>\uB370\uBAA8 \uC2DC\uACC4\uB85C \uBBF8\uB9AC \uBCF4\uAE30</b></span>${i("next")}</button>
      </div></div>`+Is(e,!0)}if(e>=sa)return`<div class="empty">${ht()}<b>\uB808\uC774\uC2F1 \uC704\uCF04\uB4DC\uAC00 \uB05D\uB0AC\uC5B4\uC694</b>\uB2E4\uC74C \uB808\uC774\uC2F1 \uC704\uCF04\uB4DC\uC5D0\uC11C \uB2E4\uC2DC \uBD88\uC744 \uCF24\uAC8C\uC694.<div class="acts"><button class="btn" data-act="demo">\uB370\uBAA8 \uC2DC\uACC4\uB85C \uB2E4\uC2DC \uBCF4\uAE30</button></div></div>`;let a="",s=Va(e),o=as(e),p=m.seat&&Pt["spot:"+m.seat],x=p?p.cov:[],l=`<button class="hint" data-act="tab" data-id="guide">${i("seat")}<span><b>\uC5B4\uB514\uC11C \uBCFC\uC9C0 \uACE0\uB974\uAE30</b> \xB7 \uCD94\uC6D4, \uCD9C\uBC1C, \uBB34\uB300 \uADFC\uCC98 \uAD00\uB78C\uC11D</span>${i("next")}</button>`;if(s&&!be(s)){let W=(e-s.s)/(s.e-s.s)*100;a+=`<div class="sec"><div class="hero live">
      <div class="top">${Kt(s)}<span class="st live">\uC9C4\uD589 \uC911</span></div>
      <div class="ttl">${g(s.title)}</div>
      ${s.note?`<div class="en">${g(s.note)}</div>`:""}
      <div class="main"><div><span class="lbl">\uC885\uB8CC\uAE4C\uC9C0</span><span class="tz">${J((s.e-e)/Q)}</span></div>${_e({live:!0,arcs:x,dot:p})}</div>
      <div class="prog" role="progressbar" aria-label="\uC138\uC158 \uC9C4\uD589" aria-valuenow="${Math.round(W)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${W.toFixed(1)}%"></i></div>
      <div class="stats" style="--n:2">${$a("\uC9C4\uD589 \uC2DC\uAC04",`${T(s.s)}\u2013${T(s.e)}`,$t)}${$a("\uD55C\uAD6D \uC2DC\uAC04",`${dt(s.s)}\u2013${dt(s.e)}`)}</div>
      ${p?`<div class="hint">${i("eye")}<span>\uB0B4 \uC790\uB9AC <b>${g(p.name)}</b>\uC5D0\uC11C\uB294 ${p.turns.map($=>$+"\uBC88").join("\xB7")} \uCF54\uB108\uAC00 \uBCF4\uC5EC\uC694</span></div>`:l}
    </div></div>`}else if(o){let W=o.day===h(e),$=p&&m.me?Le(m.me,p):null,bt="";if(p&&W)if($){let Ue=o.s-($.m+5)*Q;bt=Ue-e<=0?`<div class="hint">${i("walk")}<span><b>\uC9C0\uAE08 \uCD9C\uBC1C\uD558\uBA74 \uB9DE\uCDB0 \uB3C4\uCC29\uD574\uC694</b> \xB7 ${g(p.name)}\uAE4C\uC9C0 \uB3C4\uBCF4 \uC57D ${$.m}\uBD84</span></div>`:`<div class="hint">${i("walk")}<span><b>${T(Ue)} ${$t}\uAE4C\uC9C0 \uCD9C\uBC1C</b>\uD558\uBA74 ${g(p.name)}\uC5D0 5\uBD84 \uC5EC\uC720 \uC788\uAC8C \uB3C4\uCC29\uD574\uC694</span></div>`}else bt=`<button class="hint" data-act="place">${i("locate")}<span><b>\uB0B4 \uC704\uCE58 \uC9C0\uC815\uD558\uAE30</b> \xB7 \uC5B8\uC81C \uCD9C\uBC1C\uD560\uC9C0 \uC54C\uB824\uB4DC\uB824\uC694</span>${i("next")}</button>`;else!p&&W&&(bt=l);let wt=m.saved.has(o.id);a+=`<div class="sec"><div class="hero">
      <div class="top">${Kt(o)}<span class="st next">\uB2E4\uC74C</span><span class="sp"></span>${W?"":`<span class="lbl" style="color:var(--text3)">${Ca(o.day)}</span>`}</div>
      <div class="ttl">${g(o.title)}</div>
      ${o.note?`<div class="en">${g(o.note)}</div>`:""}
      <div class="main"><div><span class="lbl">${Ra(o)?"\uB808\uC774\uC2A4 \uC2DC\uC791":"\uC138\uC158 \uC2DC\uC791"}</span>${fe(o.s)}</div>${_e({arcs:x,dot:p})}</div>
      <div class="stats" style="--n:2">${$a("\uC2DC\uC791\uAE4C\uC9C0",ot(o.s,e).replace(" \uB4A4",""))}${$a("\uD55C\uAD6D \uC2DC\uAC04",dt(o.s))}</div>
      ${bt}
      <div class="acts"><button class="btn ${wt?"":"pri"} flex" data-act="save" data-id="${o.id}" aria-pressed="${wt}">${i(wt?"check":"bell")}${wt?"\uB2F4\uC558\uC5B4\uC694 \xB7 30\uBD84 \uC804 \uC54C\uB9BC":"\uB0B4 \uACC4\uD68D\uC5D0 \uB2F4\uAE30 \xB7 30\uBD84 \uC804 \uC54C\uB9BC"}</button><button class="link" data-act="item" data-id="${o.id}">\uC0C1\uC138</button></div>
    </div></div>`}else a+=`<div class="sec"><div class="empty" style="padding:26px 16px 20px">${ht()}<b>\uC624\uB298 \uD2B8\uB799 \uC77C\uC815\uC774 \uBAA8\uB450 \uB05D\uB0AC\uC5B4\uC694</b>\uBB34\uB300 \uACF5\uC5F0\uC740 \uC544\uB798\uC5D0\uC11C \uC774\uC5B4\uC838\uC694.</div></div>`;let w=Bt.find(W=>m.saved.has(W.id)&&W.e>e&&W.day===h(e)&&W.id!==(s||o||{}).id);if(w){let W=Ze(w),$=m.me&&W?Le(m.me,W):null,bt=g(Fa(w));if(ge(w,e)!=="live"&&$){let wt=w.s-($.m+5)*Q;bt+=wt-e<=0?" \xB7 \uC9C0\uAE08 \uCD9C\uBC1C\uD558\uC138\uC694":` \xB7 ${T(wt)}\uAE4C\uC9C0 \uCD9C\uBC1C`}a+=`<div class="sec">${zt("\uB0B4 \uB2E4\uC74C \uC77C\uC815",'<button data-act="tab" data-id="plan">\uC804\uCCB4 \uBCF4\uAE30</button>')}<div class="grp">${ma(w,e,{meta:bt,nextId:w.id})}</div></div>`}let B=Bt.filter(W=>W.kind==="act"&&ge(W,e)==="live"),O=W=>m.me?Le(m.me,Pt["stage:"+W.stage]):null;if(B.sort((W,$)=>{let bt=De(W),wt=De($);if(bt!==wt)return bt?1:-1;let Ue=O(W),ca=O($);return Ue&&ca?Ue.m-ca.m:0}),a+=`<div class="sec">${zt(B.length?"\uC9C0\uAE08 \uBB34\uB300":"\uBB34\uB300",B.length?`${B.length}\uACF3\uC5D0\uC11C \uACF5\uC5F0 \uC911`:"")}`,B.length)a+='<div class="hs" data-keep="live">'+B.map(W=>{let $=Pt["stage:"+W.stage],bt=De(W),wt=O(W),Ue=(e-W.s)/(W.e-W.s)*100;return`<button class="lv${bt?" lock":""}" data-act="sel" data-type="stage" data-id="${W.stage}">
        <div class="hd">${bt?`<span class="zb no">${i("lock")}${Ut($.zone)}</span>`:'<span class="st live">\uC9C4\uD589 \uC911</span>'}<span class="sp"></span><span>${g($.short||$.name)}</span></div>
        <div class="ar">${g(W.title)}</div>
        <div class="prog"><i style="width:${Ue.toFixed(1)}%"></i></div>
        <div class="ft"><span>\uC885\uB8CC\uAE4C\uC9C0 ${J((W.e-e)/Q)}</span><span class="sp"></span>${!bt&&wt?`${i("walk","s")} ${wt.m}\uBD84`:""}</div></button>`}).join("")+"</div>";else{let W=Bt.find(bt=>bt.kind==="act"&&bt.s>e&&bt.day===h(e)),$=W&&W.s<=e+2*Ce;a+=W?$?'<p class="note" style="margin-top:0">\uC9C0\uAE08 \uACF5\uC5F0 \uC911\uC778 \uBB34\uB300\uB294 \uC5C6\uC5B4\uC694.</p>':`<div class="grp">${ma(W,e,{nextId:W.id})}</div>`:'<p class="note" style="margin-top:0">\uC624\uB298 \uB0A8\uC740 \uACF5\uC5F0\uC774 \uC5C6\uC5B4\uC694.</p>'}return a+="</div>",a+Is(e,!1,[(s||o||{}).id,w&&w.id])}function Is(e,a,s){let o=a?xe:e,p=Bt.filter(x=>x.s>o&&x.s<=o+(a?864e5:2*Ce)&&!(s||[]).includes(x.id)).slice(0,6);return p.length?`<div class="sec">${zt(a?"\uCCAB\uB0A0 \uC77C\uC815":"2\uC2DC\uAC04 \uC548\uC5D0 \uC2DC\uC791","\uD604\uC9C0 \uC2DC\uAC01")}<div class="grp">${p.map(x=>ma(x,e,{nextId:p[0].id})).join("")}
    <button class="more" data-act="tab" data-id="sched">\uC804\uCCB4 \uC77C\uC815 \uBCF4\uAE30 ${i("next","s")}</button></div></div>`:""}let Fn=d.tl.from,un=d.tl.to,os=3.6,On=104,lr=d.tl.names;function Vs(){return v(h(Ie()),0,ve-1)}function Hs(e,a){let s=h(Ie());return`<div class="seg" role="tablist" aria-label="\uB0A0\uC9DC">${qt.map((o,p)=>`<button role="tab" data-act="${a}" data-id="${p}" aria-selected="${p===e}"><span class="dt">${o.d}</span>${o.w}${p===s?'<span class="td" aria-label="\uC624\uB298"></span>':""}</button>`).join("")}</div>`}function cr(e){let a=m.schedDay==null?Vs():m.schedDay,s=[{id:"track"}].concat(d.tl.rows.map(O=>Pt["stage:"+O])),o=(un-Fn)*os,p=O=>On+(O-Fn)*os,x=O=>{let W=C(O);return W.getUTCHours()*60+W.getUTCMinutes()},l=`<div class="tl-hd"><div class="tl-lab"><span class="lbl" style="color:var(--text3)">${$t}</span></div>`;for(let O=Fn;O<=un;O+=60)l+=`<span style="left:${p(O)}px">${String(O/60%24).padStart(2,"0")}:00</span>`;l+="</div>";let w="";s.forEach(O=>{let W=Bt.filter(wt=>wt.day===a&&(O.id==="track"?wt.kind==="track":wt.stage===O.id)),$=O.zone&&ye(O.zone)===!1,bt=`<div class="tl-row"><div class="tl-lab" ${O.id!=="track"?`role="button" tabindex="0" data-act="sel" data-type="stage" data-id="${O.id}" aria-label="${g(O.name)} \uC9C0\uB3C4\uC5D0\uC11C \uBCF4\uAE30"`:""}><b>${O.id==="track"?"\uD2B8\uB799":g(lr[O.id])}</b>${O.zone!=null?de(O.zone).replace(Ut(O.zone),te(O.zone)):O.id==="track"?d.tl.trackTag:""}</div>`;for(let wt=Fn;wt<=un;wt+=30)bt+=`<span class="tl-gl${wt%60?" h":""}" style="left:${p(wt)}px"></span>`;W.forEach(wt=>{let Ue=ge(wt,e),ca=x(wt.s),A=wt.open?Math.min(un,ca+re(wt)):wt.e>b(a,"23:59")?un:x(wt.e),It=Math.max(6,(A-ca)*os-4),Dt=m.saved.has(wt.id);bt+=`<button class="blk ${wt.kind==="track"?wt.series:""} ${Dt?"saved":""} ${Ue} ${$?"lock":""}" style="left:${p(ca)+2}px;width:${It}px" data-act="item" data-id="${wt.id}" aria-label="${g(wt.title)} ${wt.open?T(wt.s)+" \uC2DC\uC791, \uB05D\uB098\uB294 \uC2DC\uAC01 \uBBF8\uBC1C\uD45C":T(wt.s)+"\uBD80\uD130 "+T(wt.e)+"\uAE4C\uC9C0"} ${$t}${Ue==="live"?", \uC9C4\uD589 \uC911":""}${Dt?", \uB0B4 \uACC4\uD68D\uC5D0 \uB2F4\uC74C":""}">
        ${Dt?'<svg class="sv" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-star"/></svg>':""}<span class="bi"><b>${g(wt.title)}</b><span class="m">${Ue==="live"?"\uC9C4\uD589 \uC911 \xB7 ":""}${wt.open?T(wt.s)+" \uC2DC\uC791":(wt.approx?"\uC57D ":"")+T(wt.s)+"\u2013"+T(wt.e)}</span></span></button>`}),w+=bt+"</div>"});let B="";if(h(e)===a){let O=x(e);O>=Fn&&O<=un&&(B=`<span class="nowl" data-t="${T(e)}" style="left:${p(O)}px"></span>`)}return`${Hs(a,"sday")}
    <div class="tl"><div class="tl-sc" data-keep="tl"><div class="tl-in" style="width:${On+o+24}px">${l}<div style="position:relative">${w}${B}</div></div></div></div>
    ${Vt.map(O=>`<p class="note"><b>${g(O.name)}</b> \xB7 ${O.acts.join(", ")} \xB7 ${O.days} \xB7 \uC2DC\uC791 \uC2DC\uAC01 \uBBF8\uC815, \uD655\uC815\uB418\uBA74 \uC54C\uB824 \uB4DC\uB9B4\uAC8C\uC694</p>`).join("")}
`}let rs=[{id:"all",t:"\uC804\uCCB4"},{id:"overtake",t:"\uCD94\uC6D4 \uD3EC\uC778\uD2B8",f:e=>e.tags.includes("overtake")},{id:"start",t:"\uCD9C\uBC1C\xB7\uD53C\uD2B8",f:e=>e.tags.includes("start")},{id:"podium",t:"\uD3EC\uB514\uC6C0",f:e=>e.tags.includes("podium")},{id:"stage",t:"\uBB34\uB300\uC640 \uAC00\uAE4C\uC6B4",sort:e=>Zt(e,ut)[0].w.d},{id:"mrt",t:Wt.near,sort:e=>Zt(e,At)[0].w.d}].filter(e=>!(e.id==="stage"&&!ut.length)&&!(e.id==="mrt"&&!At.length));function dr(e){return`<button class="seat-card" data-act="sel" data-type="spot" data-id="${e.id}">${_e({arcs:e.cov,dot:e})}
    <span class="tx"><span class="lbl">\uB0B4 \uC88C\uC11D</span><b>${g(e.name)} ${de(e.zone)}</b><span class="m">${e.turns.map(a=>a+"\uBC88").join("\xB7")} \uCF54\uB108 \xB7 \uC57D ${e.covLen}m \uAD6C\uAC04\uC774 \uBCF4\uC5EC\uC694</span></span>${i("next")}</button>`}function pr(e){let a=rs.find(x=>x.id===m.intent)||rs[0],s=Z.slice();a.f&&(s=s.filter(a.f)),a.sort?s.sort((x,l)=>a.sort(x)-a.sort(l)):s.sort((x,l)=>{let w=ye(x.zone)===!1,B=ye(l.zone)===!1;return w===B?0:w?1:-1});let o=m.seat&&Pt["spot:"+m.seat],p="";return p+=`<div class="sec"><div class="intents" data-keep="intents" role="toolbar" aria-label="\uAD00\uB78C \uBAA9\uC801">${rs.map(x=>`<button class="chip" data-act="intent" data-id="${x.id}" aria-pressed="${x.id===a.id}">${x.t}</button>`).join("")}</div></div>`,p+=`<div class="sec" style="margin-top:18px">${zt(a.id==="all"?"\uAD00\uB78C\uC11D":a.t,`${s.length}\uACF3`)}<div class="grp">`+s.map(x=>{let l=ye(x.zone)===!1,w=m.me?Le(m.me,x):null,B="";if(a.id==="stage"){let O=Zt(x,ut)[0];B=`<b>${g(O.o.short||O.o.name)} \uB3C4\uBCF4 ${O.w.m}\uBD84</b> \xB7 `}else if(a.id==="mrt"){let O=Zt(x,At)[0];B=`<b>${g(O.o.name)}${Wt.suffix} \uB3C4\uBCF4 ${O.w.m}\uBD84</b> \xB7 `}return`<button class="spot${l?" lock":""}" data-act="sel" data-type="spot" data-id="${x.id}">${_e({arcs:x.cov,dot:x})}
      <span class="tx"><span class="nm">${g(x.name)} ${de(x.zone)}${m.seat===x.id?'<span class="st next">\uB0B4 \uC88C\uC11D</span>':""}</span><p>${B}${g(x.desc)}</p></span>
      ${w?`<span class="rt"><b>${w.m}\uBD84</b>\uB3C4\uBCF4</span>`:`<span class="rt tns" aria-label="${x.turns.map(O=>O+"\uBC88").join(", ")} \uCF54\uB108">${x.turns.map(O=>`<i>${O}</i>`).join("")}</span>`}</button>`}).join("")+"</div></div>",m.me||(p+=`<button class="hint" style="margin-top:12px" data-act="place">${i("locate")}<span><b>\uB0B4 \uC704\uCE58 \uC9C0\uC815\uD558\uAE30</b> \xB7 \uAD00\uB78C\uC11D\uAE4C\uC9C0 \uB3C4\uBCF4 \uC2DC\uAC04\uC744 \uD568\uAED8 \uBCF4\uC5EC\uB4DC\uB824\uC694</span>${i("next")}</button>`),p}function fr(e){let a=m.planDay==null?Vs():m.planDay,s=m.seat&&Pt["spot:"+m.seat],o=`<div class="sec">${s?dr(s):`<div class="seat-card"><span class="ic">${i("ticket")}</span><span class="tx"><span class="lbl">\uB0B4 \uD2F0\uCF13</span><b>${jt()?g(jt().name):"\uD2F0\uCF13 \uBBF8\uC120\uD0DD"}</b><span class="m">${jt()&&jt().zones?"\uC9C0\uC815\uC11D \uC5C6\uC74C \xB7 "+(jt().zones.every(l=>typeof l=="number")?"Zone "+jt().zones.join("\xB7"):jt().zones.map(Te).join("\xB7")):jt()&&jt().planSub?g(jt().planSub):"\uD2F0\uCF13\uC744 \uACE0\uB974\uBA74 \uB4E4\uC5B4\uAC08 \uC218 \uC788\uB294 \uACF3\uC744 \uD45C\uC2DC\uD574\uC694"}</span></span><button class="btn sm ghost" data-act="ticket">\uBCC0\uACBD</button></div>`}</div>`;o+=`<div class="sec" style="margin-top:18px">${Hs(a,"pday")}</div>`;let p=Bt.filter(l=>l.day===a&&m.saved.has(l.id));if(!p.length){let l=Bt.some(w=>w.kind==="track"&&w.series==="f1"&&!m.saved.has(w.id));return o+`<div class="sec" style="margin-top:18px"><div class="empty">${ht()}<b>${X(a)}\uC5D0 \uB2F4\uC740 \uC77C\uC815\uC774 \uC5C6\uC5B4\uC694</b>\u2606\uB97C \uB20C\uB7EC \uB2F4\uC73C\uBA74 \uC774\uB3D9 \uC2DC\uAC04\uACFC<br>\uACB9\uCE58\uB294 \uC77C\uC815\uC744 \uD568\uAED8 \uCC59\uACA8\uB4DC\uB824\uC694.
      <div class="acts">${l?'<button class="btn pri" data-act="saveF1">F1 \uC138\uC158 \uBAA8\uB450 \uB2F4\uAE30</button>':""}<button class="btn" data-act="tab" data-id="sched">\uC77C\uC815 \uBCF4\uAE30</button></div></div></div>`}o+=`<div class="sec" style="margin-top:22px">${zt(`${p.length}\uAC1C \uC77C\uC815`,"\uD604\uC9C0 \uC2DC\uAC01")}<div class="grp">`;let x=Ns(p,e);return p.forEach((l,w)=>{if(w>0){let B=p[w-1],O=(l.s-B.e)/Q,W=Ze(B),$=Ze(l),bt=W&&$&&W!==$?Le(W,$):null,wt,Ue=!1;O<0?(wt=`${i("warn","s")} ${J(-O)} \uACB9\uCCD0\uC694 \xB7 \uD558\uB098\uB97C \uACE8\uB77C\uC57C \uD574\uC694`,Ue=!0):bt&&bt.m>O?(wt=`${i("warn","s")} \uC774\uB3D9 ${bt.m}\uBD84\uC774 \uD544\uC694\uD55C\uB370 ${J(O)}\uBFD0\uC774\uC5D0\uC694`,Ue=!0):bt?wt=`${i("walk","s")} \uC774\uB3D9 ${bt.m}\uBD84${bt.cr?" \xB7 \uD2B8\uB799 \uD6A1\uB2E8 \uD3EC\uD568":""} \xB7 \uC5EC\uC720 ${J(O-bt.m)}`:wt=`${i("clock","s")} ${O?J(O)+" \uC26C\uB294 \uC2DC\uAC04":"\uBC14\uB85C \uC774\uC5B4\uC11C"}`,o+=`<div class="pl-con${Ue?" warn":""}">${wt}</div>`}o+=ma(l,e,{nextId:x})}),o+='</div><p class="note">\uC774\uB3D9 \uC2DC\uAC04\uC740 \uC9C1\uC120 \uAC70\uB9AC \uAE30\uC900 \uC608\uC0C1\uCE58\uC608\uC694.</p></div>',o}function Ws(){return m.stack.length?`<div class="dt-nav"><button class="bk" data-act="back">${i("back")}\uB4A4\uB85C</button></div>`:""}let qa=`<button class="dt-x" data-act="close" aria-label="\uB2EB\uAE30">${i("x")}</button>`,Mn="";function is(e,a){if(e==null)return"";let s=ye(e);if(s===null){let o=d.zoneNote&&d.zoneNote[e];return o?`<div class="acc">${i("ticket")}<span>${o}</span></div>`:""}return s?"":`<div class="acc no">${i("lock")}<span>${Te(e)} \uC785\uC7A5 \uD2F0\uCF13\uC774 \uC788\uC5B4\uC57C \uB4E4\uC5B4\uAC08 \uC218 \uC788\uC5B4\uC694</span></div>`}function hn(e){if(m.me){let a=Le(m.me,e);return`<button class="tile pri" data-act="route">${i("walk")}\uB3C4\uBCF4 ${a.m}\uBD84<small>${Math.round(a.d)}m \uC9C1\uC120${a.cr?" \xB7 \uD6A1\uB2E8 \uD3EC\uD568":""}</small></button>`}return`<button class="tile" data-act="place">${i("locate")}\uB0B4 \uC704\uCE58<small>\uC9C0\uC815\uD558\uBA74 \uB3C4\uBCF4 \uC2DC\uAC04</small></button>`}function Tn(e,a,s,o){let p=Zt(e,a,1)[0];return`<button class="tile" data-act="sel" data-type="${s}" data-id="${p.o.id}">${i(s==="mrt"?Wt.icon||"train":s==="gate"?"gate":"music")}${g(p.o.short||p.o.name)}<small>${o} \xB7 ${p.w.m}\uBD84</small></button>`}function ls(e,a,s,o){let p=Zt(e,a,1)[0];return`<button class="gi" data-act="sel" data-type="${o}" data-id="${p.o.id}"><span class="k">${s}</span><span class="v">${g(p.o.short||p.o.name)}${o==="gate"?" \uAC8C\uC774\uD2B8":""}${o==="mrt"?" "+p.o.codes.map(x=>`<span class="mrt-c">${x}</span>`).join(" "):""}<small>\uB3C4\uBCF4 \uC57D ${p.w.m}\uBD84</small></span>${i("next","go")}</button>`}function mr(e,a){if(e.type==="search")return wr(a);if(e.type==="item")return yr(he[e.id],a);let s=Pt[e.type+":"+e.id];return Ws()+{spot:ur,stage:hr,gate:xr,mrt:vr,village:br,turn:gr}[e.type](s,a)}function ur(e,a){let s=m.seat===e.id,o=Va(a),p=`<div class="pc-hd"><div class="kicker">${i("seat","s")}${e.kind||"\uADF8\uB79C\uB4DC\uC2A4\uD0E0\uB4DC"}${e.zone!=null?" \xB7 "+de(e.zone):""}${s?'<span class="st next">\uB0B4 \uC88C\uC11D</span>':""}</div><h3>${g(e.name)}</h3>${qa}</div>`;return p+=`<div class="tiles" style="--n:2">${hn(e)}<button class="tile" data-act="${s?"unseat":"seat"}" data-id="${e.id}" aria-pressed="${s}">${i(s?"check":"seat")}${s?"\uB0B4 \uC790\uB9AC":"\uB0B4 \uC790\uB9AC\uB85C"}<small>${s?"\uB20C\uB7EC\uC11C \uD574\uC81C":"\uCD9C\uBC1C \uC2DC\uAC01 \uACC4\uC0B0"}</small></button></div>`,n.seatView&&oe[e.id]&&(p+=`<button class="btn pri" style="width:100%;margin-top:10px" data-act="seatview" data-id="${e.id}">\uC790\uB9AC\uC5D0\uC11C \uBCF4\uAE30</button>`),p+=is(e.zone,"\uC774 \uAD6C\uC5ED\uC5D0 \uC785\uC7A5"),p+=`<div class="pc-map">${_e({arcs:e.cov,dot:e,live:!!(o&&!be(o))})}<div class="tx"><span class="lbl">\uBCF4\uC774\uB294 \uAD6C\uAC04 \xB7 \uCD94\uC815</span><b>\uC57D ${e.covLen}m</b><div class="tcs">${e.turns.map(x=>`<button class="tchip" data-act="sel" data-type="turn" data-id="${x}" aria-label="${x}\uBC88 \uCF54\uB108 \uBCF4\uAE30">T${x}</button>`).join("")}</div></div></div>`,p+=`<p class="desc">${g(e.desc)}</p>`,p+=`<div class="sec" style="margin-top:22px">${zt("\uAC00\uB294 \uAE38")}<div class="grp kv">${kt.length?ls(e,kt,"\uAC8C\uC774\uD2B8","gate"):""}${At.length?ls(e,At,Wt.short,"mrt"):""}${ut.length?ls(e,ut,"\uAC00\uAE4C\uC6B4 \uBB34\uB300","stage"):""}</div></div>`,p+=Mn,p}function hr(e,a){let s=dn(e.id,a),o=`<div class="pc-hd"><div class="kicker">${i("music","s")}\uBB34\uB300${e.zone!=null?" \xB7 "+de(e.zone):""}${s?'<span class="st live">\uC9C4\uD589 \uC911</span>':""}</div><h3>${g(e.name)}</h3>${qa}</div>`;o+=`<div class="tiles">${hn(e)}${kt.length?Tn(e,kt,"gate","\uAC8C\uC774\uD2B8"):""}${At.length?Tn(e,At,"mrt",Wt.short):""}</div>`,o+=is(e.zone),e.desc&&(o+=`<p class="desc">${g(e.desc)}</p>`);let p=Mt(e.id);if(p&&(o+=`<div class="sec" style="margin-top:22px">${zt("\uB77C\uC778\uC5C5",p.days)}<div class="grp">${p.acts.map(x=>`<div class="row"><div class="main" style="min-height:54px"><span class="bar"></span><span class="tx"><b>${g(x)}</b><span class="m">${g(p.name)}</span></span><span class="tm" style="font-size:12px;font-weight:600;color:var(--text3)">\uC2DC\uC791 \uC2DC\uAC01 \uBBF8\uC815</span></div></div>`).join("")}</div><p class="note">\uC2DC\uC791 \uC2DC\uAC01\uC774 \uD655\uC815\uB418\uBA74 \uC54C\uB824 \uB4DC\uB9B4\uAC8C\uC694.</p></div>`),!p||Bt.some(x=>x.kind==="act"&&x.stage===e.id)){let x=Bt.filter(O=>O.kind==="act"&&O.stage===e.id),l=Ns(x,a),w=h(a);(w<0||w>ve-1?qe:[w].concat(qe.filter(O=>O>w),qe.filter(O=>O<w))).forEach(O=>{let W=x.filter($=>$.day===O);W.length&&(o+=`<div class="sec" style="margin-top:22px">${zt(X(O),O===w?"\uC624\uB298, \uD604\uC9C0 \uC2DC\uAC01":O<w?"\uC9C0\uB09C \uACF5\uC5F0":"\uD604\uC9C0 \uC2DC\uAC01")}<div class="grp">${W.map($=>ma($,a,{meta:ge($,a)==="live"?`\uC885\uB8CC\uAE4C\uC9C0 ${J(($.e-a)/Q)}`:$.open?"\uB05D\uB098\uB294 \uC2DC\uAC01 \uBBF8\uBC1C\uD45C":($.approx?"\uC57D ":"")+J(($.e-$.s)/Q),nextId:l,noWalk:!0,noLock:!0})).join("")}</div></div>`)})}return o+Mn}function xr(e,a){let s=`<div class="pc-hd"><div class="kicker">${i("gate","s")}\uC785\uC7A5 \uAC8C\uC774\uD2B8${e.side!=null?` \xB7 <span class="zb">${Ut(e.side)} \uCABD</span>`:""}</div><h3>${g(e.gname)} \uAC8C\uC774\uD2B8</h3>${qa}</div>`;s+=`<div class="tiles" style="--n:${At.length?2:1}">${hn(e)}${At.length?Tn(e,At,"mrt",Wt.short):""}</div>`;{let p=d.gateDesc(e);p&&(s+=`<p class="desc">${p}</p>`)}let o=Zt(e,Z,3);return s+=`<div class="sec" style="margin-top:22px">${zt("\uAC00\uAE4C\uC6B4 \uAD00\uB78C\uC11D")}<div class="grp">${o.map(p=>`<button class="spot${ye(p.o.zone)===!1?" lock":""}" data-act="sel" data-type="spot" data-id="${p.o.id}">${_e({arcs:p.o.cov,dot:p.o})}<span class="tx"><span class="nm">${g(p.o.name)} ${de(p.o.zone)}</span><p>${p.o.turns.map(x=>x+"\uBC88").join("\xB7")} \uCF54\uB108</p></span><span class="rt"><b>${p.w.m}\uBD84</b>\uB3C4\uBCF4</span></button>`).join("")}</div></div>`+Mn,s}function vr(e,a){let s=`<div class="pc-hd"><div class="kicker">${i(Wt.icon||"train","s")}${Wt.kicker}${e.codes.length?" \xB7 ":""}${e.codes.map(p=>`<span class="mrt-c">${p}</span>`).join(" ")}</div><h3>${g(e.name)}</h3>${qa}</div>`,o=Zt(e,kt,2);return s+=`<div class="tiles" style="--n:1">${hn(e)}</div>`,s+=`<div class="sec" style="margin-top:22px">${zt("\uAC00\uAE4C\uC6B4 \uAC8C\uC774\uD2B8")}<div class="grp kv">${o.map(p=>`<button class="gi" data-act="sel" data-type="gate" data-id="${p.o.id}"><span class="k">${p.o.side!=null?Ut(p.o.side)+" \uCABD":p.o.n?lt(p.o.n)+" \uAC8C\uC774\uD2B8":"\uAC8C\uC774\uD2B8"}</span><span class="v">${g(p.o.gname)} \uAC8C\uC774\uD2B8<small>\uB3C4\uBCF4 \uC57D ${p.w.m}\uBD84</small></span>${i("next","go")}</button>`).join("")}</div></div>`,(e.note||Wt.note)&&(s+=`<p class="note">${g(e.note||Wt.note)}</p>`),s+=Mn,s}function br(e,a){let s=`<div class="pc-hd"><div class="kicker">${i("village","s")}${g(e.label||d.village.label)}${e.zone!=null?" \xB7 "+de(e.zone):""}</div><h3>${g(e.name)}</h3>${qa}</div>`;return s+=`<div class="tiles">${hn(e)}${ut.length?Tn(e,ut,"stage","\uBB34\uB300"):""}${kt.length?Tn(e,kt,"gate","\uAC8C\uC774\uD2B8"):""}</div>`,s+=is(e.zone)+(e.desc||d.village.desc?`<p class="desc">${g(e.desc||d.village.desc)}</p>`:"")+Mn,s}function gr(e,a){let s=Z.filter(p=>p.turns.includes(e.n)),o=`<div class="pc-hd"><div class="kicker">${i("flag","s")}\uCF54\uB108${e.ot?' \xB7 <span class="st next">\uCD94\uC6D4 \uD3EC\uC778\uD2B8</span>':""}</div><h3>${e.n}\uBC88 \uCF54\uB108</h3>${qa}</div>`;return o+=`<div class="pc-map">${_e({turn:e.n})}<div class="tx"><span class="lbl">\uCD9C\uBC1C\uC120\uC5D0\uC11C</span><b>${(e.s/1e3).toFixed(2)} km</b></div></div>`,o+=`<div class="sec" style="margin-top:22px">${zt("\uC774 \uCF54\uB108\uAC00 \uBCF4\uC774\uB294 \uAD00\uB78C\uC11D",`${s.length}\uACF3`)}`,o+=s.length?`<div class="grp">${s.map(p=>{let x=m.me?Le(m.me,p):null;return`<button class="spot${ye(p.zone)===!1?" lock":""}" data-act="sel" data-type="spot" data-id="${p.id}">${_e({arcs:p.cov,dot:p})}<span class="tx"><span class="nm">${g(p.name)} ${de(p.zone)}</span><p>${g(p.desc)}</p></span><span class="rt">${x?`<b>${x.m}\uBD84</b>\uB3C4\uBCF4`:""}</span></button>`}).join("")}</div>`:`<div class="empty" style="padding:22px 16px">${d.turnEmpty}</div>`,o+"</div>"}function yr(e,a){let s=ge(e,a),o=Ze(e),p=De(e),x=m.saved.has(e.id),l=e.kind==="act"?Pt["stage:"+e.stage]:null,w=Ws();w+=`<div class="pc-hd"><div class="kicker">${e.kind==="track"?Kt(e):`${i("music","s")}${g(l.short||l.name)}`}${s==="live"?'<span class="st live">\uC9C4\uD589 \uC911</span>':s==="past"?'<span class="st done">\uC885\uB8CC</span>':""}</div><h3>${g(e.title)}</h3>${e.kind==="track"&&e.note?`<p>${g(e.note)}</p>`:""}${qa}</div>`,w+=`<div class="sec" style="margin-top:18px"><div class="hero ${s==="live"?"live":""}" style="padding:16px 18px">
    <div class="main" style="margin-top:0"><div><span class="lbl">${Ca(e.day)}</span>${e.approx?`<span class="tz"><span style="font-size:.42em;font-weight:600;color:var(--text2);margin:.6em .25em 0 0;letter-spacing:0">\uC57D</span>${T(e.s)}<small>${$t}</small></span>`:fe(e.s)}</div>
      ${e.kind==="track"?_e({live:s==="live",arcs:o?o.cov:[],dot:o}):""}</div>
    ${s==="live"?`<div class="prog"><i style="width:${((a-e.s)/(e.e-e.s)*100).toFixed(1)}%"></i></div>`:""}
    <div class="stats">${$a(s==="live"?"\uC885\uB8CC\uAE4C\uC9C0":s==="past"||s==="open"?"\uC0C1\uD0DC":"\uC2DC\uC791\uAE4C\uC9C0",s==="live"?J((e.e-a)/Q):s==="past"?"\uC885\uB8CC":s==="open"?"\uC2DC\uC791\uD568":ot(e.s,a).replace(" \uB4A4",""))}${e.open?$a("\uB05D\uB098\uB294 \uC2DC\uAC01","\uBBF8\uBC1C\uD45C"):$a("\uB05D\uB098\uB294 \uC2DC\uAC01",(e.endMax?"\uCD5C\uB300 ":"")+T(e.e),$t)}${$a("\uD55C\uAD6D \uC2DC\uAC04",`${dt(e.s)}`)}</div>
  </div></div>`;let B=e.kind==="act"?`<button class="tile" data-act="sel" data-type="stage" data-id="${l.id}">${i("music")}${g(l.short||l.name)}<small>\uC9C0\uB3C4\uC5D0\uC11C \uBCF4\uAE30</small></button>`:o?`<button class="tile" data-act="sel" data-type="spot" data-id="${o.id}">${i("seat")}${g(o.name)}<small>\uB0B4 \uC790\uB9AC</small></button>`:`<button class="tile" data-act="tab" data-id="guide">${i("seat")}\uC790\uB9AC \uACE0\uB974\uAE30<small>\uAD00\uB78C \uAC00\uC774\uB4DC</small></button>`,O=e.kind==="act"?l:o;w+=`<div class="tiles">${s!=="past"?`<button class="tile ${x?"":"pri"}" data-act="save" data-id="${e.id}" aria-pressed="${x}">${i(x?"check":"bell")}${x?"\uB2F4\uC558\uC5B4\uC694":"\uB0B4 \uACC4\uD68D\uC5D0 \uB2F4\uAE30"}<small>30\uBD84 \uC804 \uC54C\uB9BC</small></button>`:""}${B}${O?hn(O).replace("tile pri","tile"):""}</div>`,p&&(w+=`<div class="acc no">${i("lock")}<span>\uC774 \uBB34\uB300\uB294 ${Te(l.zone)} \uD2F0\uCF13\uC774 \uC788\uC5B4\uC57C \uB4E4\uC5B4\uAC08 \uC218 \uC788\uC5B4\uC694</span></div>`);let W=Bt.filter($=>$.id!==e.id&&m.saved.has($.id)&&$.s<e.e&&$.e>e.s);return W.length&&(w+=`<div class="acc warn">${i("warn")}<span>\uB2F4\uC544 \uB454 \uC77C\uC815\uACFC \uC2DC\uAC04\uC774 \uACB9\uCCD0\uC694 \xB7 ${W.map($=>`<b>${g($.title)}</b> ${T($.s)}\u2013${T($.e)}`).join(", ")}</span></div>`),w}function wr(e){let a=m.q.trim().toLowerCase(),s=`<div class="dt-nav"><button class="bk" data-act="close">${i("back")}\uB2EB\uAE30</button></div>
    <label class="sbox">${i("search")}<input id="q" type="search" placeholder="${g(d.searchPh)}" value="${g(m.q)}" autocomplete="off" enterkeyhint="search" aria-label="\uAC80\uC0C9">${m.q?`<button class="clr" data-act="q" data-id="" aria-label="\uC9C0\uC6B0\uAE30">${i("x","s")}</button>`:""}</label>`;if(!a)return s+`<div class="sgrp">${zt("\uBE60\uB978 \uCC3E\uAE30")}<div class="qchips">${d.quick.map($=>`<button class="chip" data-act="q" data-id="${g($)}">${g($)}</button>`).join("")}</div></div>`;let o=$=>$.toLowerCase().includes(a),p=Bt.filter($=>o($.title)||$.en&&o($.en)),x=[].concat(Z.filter($=>o($.name)),ut.filter($=>o($.name)),kt.filter($=>o($.gname)||o($.gname+" \uAC8C\uC774\uD2B8")),At.filter($=>o($.name)||$.codes.some(bt=>o(bt))),Rt.filter($=>o($.name)||o(String($.label||d.village.label).toLowerCase())||o("\uBE4C\uB9AC\uC9C0"))),l=a.match(/^t?(\d{1,2})(번)?( ?코너)?$/),w=l&&Pt["turn:"+ +l[1]]?[Pt["turn:"+ +l[1]]]:[],B=Vt.map($=>({b:$,a:$.acts.filter(bt=>o(bt))})).filter($=>$.a.length);if(!p.length&&!x.length&&!w.length&&!B.length)return s+`<div class="sgrp"><div class="empty">${ht()}<b>\uCC3E\uB294 \uACB0\uACFC\uAC00 \uC5C6\uC5B4\uC694</b>\uC601\uBB38 \uC774\uB984\uC73C\uB85C\uB3C4 \uAC80\uC0C9\uD574 \uBCF4\uC138\uC694.</div></div>`;p.length&&(s+=`<div class="sgrp">${zt("\uC77C\uC815","\uD604\uC9C0 \uC2DC\uAC01")}<div class="grp">${p.slice(0,12).map($=>ma($,e,{showDay:!0})).join("")}</div></div>`),B.forEach(({b:$,a:bt})=>{s+=`<div class="sgrp">${zt(g($.name))}<div class="grp"><button class="spot" data-act="sel" data-type="stage" data-id="${$.stage}"><span class="ic rd">${i("music")}</span><span class="tx"><span class="nm">${bt.map(g).join(", ")}</span><p>${g($.name)} \xB7 ${$.days} \xB7 \uC2DC\uC791 \uC2DC\uAC01 \uBBF8\uC815</p></span></button></div></div>`});let O={spot:"seat",stage:"music",gate:"gate",mrt:Wt.icon||"train",village:"village"},W={spot:"\uADF8\uB79C\uB4DC\uC2A4\uD0E0\uB4DC",stage:"\uBB34\uB300",gate:"\uAC8C\uC774\uD2B8",mrt:Wt.layer,village:d.village.label,turn:"\uCF54\uB108"};return(x.length||w.length)&&(s+=`<div class="sgrp">${zt("\uC7A5\uC18C")}<div class="grp">${x.concat(w).map($=>`<button class="spot" data-act="sel" data-type="${$.type}" data-id="${$.id}">${$.type==="spot"?_e({arcs:$.cov,dot:$}):$.type==="turn"?_e({turn:$.n}):`<span class="ic ${$.type==="stage"?"rd":""}">${i(O[$.type])}</span>`}<span class="tx"><span class="nm">${g($.type==="gate"?$.gname:$.name)}${$.type==="gate"?" \uAC8C\uC774\uD2B8":""}${$.zone?" "+de($.zone):""}</span><p>${$.type==="spot"&&$.kind?$.kind:W[$.type]}</p></span><span class="rt">${m.me?`<b>${Le(m.me,$).m}\uBD84</b>\uB3C4\uBCF4`:""}</span></button>`).join("")}</div></div>`),s}la.addEventListener("input",e=>{e.target.id==="q"&&(m.q=e.target.value,R())});function Gs(e){m.saved.has(e)?m.saved.delete(e):m.saved.add(e),S.set("saved",[...m.saved]);let a=he[e];if(m.saved.has(e)){let s=Bt.find(o=>o.id!==e&&m.saved.has(o.id)&&o.s<a.e&&o.e>a.s);Sa(s?"warn":"bell",`<span class="lbl">\uB0B4 \uC77C\uC815</span><b>${g(a.title)} \xB7 \uB2F4\uC558\uC5B4\uC694</b><span>${s?`\uB2F4\uC544 \uB454 \uC77C\uC815\uACFC \uACB9\uCCD0\uC694 \xB7 ${g(s.title)} ${T(s.s)} ${$t}`:`${X(a.day)} ${T(a.s)} ${$t} \xB7 30\uBD84 \uC804\uC5D0 \uC54C\uB824\uB4DC\uB824\uC694`}</span>`,`<button class="btn sm ghost" data-act="goplan" data-id="${a.day}">\uBCF4\uAE30</button>`)}ms(),R()}function Ks(e){m.detail=null,m.stack=[],m.tab=e,m.sel&&(m.sel=null,je(),ea()),m.sheet==="peek"&&oa("half"),R(!0)}function js(e){let a=e.target.closest("[data-act]");if(!a)return;let s=a.dataset.act,o=a.dataset.id;switch(e.stopPropagation(),s){case"sel":ja(a.dataset.type,o,{});break;case"item":m.sel=null,je(),ea(),mn({type:"item",id:o});break;case"save":Gs(o);break;case"tab":wa(),Ks(o);break;case"goplan":m.planDay=+o,Rn(),Ks("plan");break;case"back":ss();break;case"close":m.detail=null,m.stack=[],m.sel=null,je(),ea(),R(!0);break;case"intent":m.intent=o,R(!0);break;case"sday":m.schedDay=+o,R(!0);break;case"pday":m.planDay=+o,R(!0);break;case"seat":m.seat=o,S.set("seat",o),je(),R(),$n(),Sa("check",`<span class="lbl">\uB0B4 \uC88C\uC11D</span><b>${g(Pt["spot:"+o].name)} \xB7 \uB0B4 \uC790\uB9AC\uB85C \uC9C0\uC815\uD588\uC5B4\uC694</b><span>\uCD9C\uBC1C \uC2DC\uAC01\uACFC \uC774\uB3D9 \uC2DC\uAC04\uC744 \uC774 \uC790\uB9AC \uAE30\uC900\uC73C\uB85C \uACC4\uC0B0\uD574\uC694</span>`);break;case"unseat":m.seat=null,S.set("seat",null),je(),R(),$n();break;case"place":Rn(),wa(),Oa();break;case"route":if(m.sel){let p=Pt[m.sel.type+":"+m.sel.id];kr([m.me,p])}break;case"ticket":xn();break;case"demo":Un();break;case"seatview":n.seatView(oe[o]);break;case"saveF1":{let p=Bt.filter(x=>x.kind==="track"&&x.series==="f1");p.forEach(x=>m.saved.add(x.id)),S.set("saved",[...m.saved]),ms(),R(!0),Sa("bell",`<span class="lbl">\uB0B4 \uC77C\uC815</span><b>F1 \uC138\uC158 ${p.length}\uAC1C\uB97C \uB2F4\uC558\uC5B4\uC694</b><span>\uC2DC\uC791 30\uBD84 \uC804\uC5D0 \uC54C\uB824\uB4DC\uB824\uC694</span>`);break}case"q":if(m.q=o,R(),!o){let p=c("#q");p&&p.focus()}break}}function kr(e){let a=He(),s=1e9,o=1e9,p=-1e9,x=-1e9;e.forEach(B=>{s=Math.min(s,B.x),o=Math.min(o,B.y),p=Math.max(p,B.x),x=Math.max(x,B.y)});let l=70,w=v(Math.min((a.x1-a.x0-l*2)/Math.max(60,p-s),(a.y1-a.y0-l*2)/Math.max(60,x-o)),V.kMin,V.kMax);ft({k:w,tx:(a.x0+a.x1)/2-(s+p)/2*w,ty:(a.y0+a.y1)/2-(o+x)/2*w},!0)}la.addEventListener("click",js),c("#toast").addEventListener("click",js),la.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&e.target.matches('[role="button"][data-act]')&&(e.preventDefault(),e.target.click())});let cs=0;function Sa(e,a,s,o){let p=c("#toast");p.innerHTML=`<div class="tst glass"><span class="ti ${e==="clock"?"sg":""}">${i(e,"s")}</span><div class="tx">${a}</div>${s||""}<button class="x" data-x aria-label="\uC54C\uB9BC \uB2EB\uAE30">${i("x","s")}</button></div>`,p.classList.add("on"),clearTimeout(cs),cs=setTimeout(Rn,o||5200),p.querySelector("[data-x]").onclick=Rn}function Rn(){c("#toast").classList.remove("on")}let Za=c("#modal"),Se=c("#dlg"),Cn=null;function ds(e){Bn(),Cn=document.activeElement,Se.innerHTML='<div class="gp"><span></span></div>'+e,Za.classList.add("on"),Za.setAttribute("aria-hidden","false"),Se.setAttribute("tabindex","-1"),Se.scrollTop=0,setTimeout(()=>{(Se.querySelector("[autofocus]")||Se).focus({preventScroll:!0})},30)}function wa(){Za.classList.contains("on")&&(Za.classList.remove("on"),Za.setAttribute("aria-hidden","true"),Cn&&Cn.focus&&Cn.focus())}Za.addEventListener("click",e=>{e.target.matches("[data-close]")&&(m.ticket||Pn("none"),wa())}),M(document,"keydown",e=>{if(e.key!=="Escape"||!n.active())return;e.stopImmediatePropagation();let a=c("#splash");a&&!a.hidden||(c("#layerpop").classList.contains("on")?Bn():Za.classList.contains("on")?(m.ticket||Pn("none"),wa()):m.placing?An():m.detail?(m.detail=null,m.stack=[],m.sel=null,je(),ea(),R(!0)):n.exit())},!0);function xn(e){let a=m.ticket;ds(`<h3>${e?"\uC5B4\uB5A4 \uD2F0\uCF13\uC73C\uB85C \uAC00\uC138\uC694?":"\uB0B4 \uD2F0\uCF13"}</h3><p class="sub">${g(d.ticketSub)}</p>
    <div class="grp opts" role="radiogroup" aria-label="\uD2F0\uCF13">${ka.map(s=>`<button class="opt" role="radio" aria-checked="${a===s.id}" data-tk="${s.id}"><span class="tx"><b>${g(s.name)}${s.zl?` <span class="zb">${s.zl==="ALL"?"ALL ZONES":s.badge||(s.zones&&Lt&&Lt[s.zones[0]]?Lt[s.zones[0]].badge:s.zl.replace("Z","ZONE "))}</span>`:""}</b><span>${g(s.sub)}</span></span><span class="rd"></span></button>`).join("")}</div>
    ${d.ticketNote?`<p class="note">${g(d.ticketNote)}</p>`:""}`),L("[data-tk]",Se).forEach(s=>s.onclick=()=>{L("[data-tk]",Se).forEach(o=>o.setAttribute("aria-checked",String(o===s))),setTimeout(()=>{Pn(s.dataset.tk),wa()},160)})}function Pn(e){let a=m.ticket;m.ticket=e,S.set("ticket",e);let s=jt();m.seat=s?s.seat:null,S.set("seat",m.seat),$n(),je(),R(!0),n.onTicket(s?{id:s.id,name:s.name,zl:s.zl}:null),a!==e&&s&&Sa("ticket",`<span class="lbl">\uD2F0\uCF13</span><b>${g(s.name)}</b><span>${s.zones?"\uC790\uBB3C\uC1E0\uAC00 \uBD99\uC740 \uACF3\uC740 \uC774 \uD2F0\uCF13\uC73C\uB85C \uB4E4\uC5B4\uAC08 \uC218 \uC5C6\uC5B4\uC694":s.toast||"\uBAA8\uB4E0 \uC7A5\uC18C\uB97C \uC81C\uD55C \uC5C6\uC774 \uBCF4\uC5EC\uC918\uC694"}</span>`)}c("#b-ticket").onclick=()=>xn(),c("#b-ticket-d").onclick=()=>xn();let Xs=d.presets;function Un(){let e=Ie(),a=v(h(e),0,ve-1),s=Math.round((e-le-a*864e5)/Q);ds(`<h3>\uB370\uBAA8 \uC2DC\uACC4</h3><p class="sub">\uB808\uC774\uC2F1 \uC704\uCF04\uB4DC\uC758 \uC6D0\uD558\uB294 \uC21C\uAC04\uC73C\uB85C \uC774\uB3D9\uD574 \uC9C0\uB3C4\uC640 \uC77C\uC815\uC774 \uC5B4\uB5BB\uAC8C \uBC14\uB00C\uB294\uC9C0 \uBCFC \uC218 \uC788\uC5B4\uC694.</p>
    <div class="big-t"><span class="tz" id="dm-t">${T(e)}<small>${$t}</small></span><span class="d" id="dm-d">${X(a)}</span></div>
    <div class="seg" style="margin-top:16px" role="tablist" aria-label="\uB0A0\uC9DC">${qt.map((x,l)=>`<button role="tab" aria-selected="${l===a}" data-dd="${l}"><span class="dt">${x.d}</span>${x.w}</button>`).join("")}</div>
    <input class="rng" id="dm-r" type="range" min="${d.demoRange[0]}" max="${d.demoRange[1]}" step="5" value="${v(s,d.demoRange[0],d.demoRange[1])}" aria-label="\uC2DC\uAC01 (${$t})">
    <div class="rng-l">${[0,1,2,3].map(x=>{let l=d.demoRange[0]+Math.round((d.demoRange[1]+1-d.demoRange[0])*x/3);return`<span>${String(Math.floor(l/60)).padStart(2,"0")}:${String(l%60).padStart(2,"0")}</span>`}).join("")}</div>
    <div class="sh"><h2>\uBC14\uB85C \uAC00\uAE30</h2></div>
    <div class="pre">${Xs.map((x,l)=>`<button data-pre="${l}"><b>${qt[x.d].w} ${x.t} <span style="font-size:12px;font-weight:500;color:var(--text3)">${$t}</span></b>${g(x.l)}</button>`).join("")}</div>
    <div class="sh"><h2>\uC2DC\uACC4 \uC18D\uB3C4</h2></div>
    <div class="seg" role="tablist" aria-label="\uC2DC\uACC4 \uC18D\uB3C4">${[[0,"\uC815\uC9C0"],[1,"\uC2E4\uC81C \uC18D\uB3C4"],[60,"60\uBC30"]].map(([x,l])=>`<button role="tab" aria-selected="${Ae.demo&&Ae.speed===x}" data-sp="${x}">${l}</button>`).join("")}</div>
    <div class="acts"><button class="btn flex" data-real>\uC2E4\uC81C \uC2DC\uAC01\uC73C\uB85C</button><button class="btn pri flex" data-close-dlg>\uC644\uB8CC</button></div>`);let o=a,p=()=>{let x=+c("#dm-r",Se).value,l=le+o*864e5+x*Q;Qe(l,Ae.demo?Ae.speed:1,!0),c("#dm-t",Se).innerHTML=`${T(l)}<small>${$t}</small>`,c("#dm-d",Se).textContent=X(o)};c("#dm-r",Se).oninput=p,L("[data-dd]",Se).forEach(x=>x.onclick=()=>{o=+x.dataset.dd,L("[data-dd]",Se).forEach(l=>l.setAttribute("aria-selected",String(l===x))),p()}),L("[data-pre]",Se).forEach(x=>x.onclick=()=>{let l=Xs[+x.dataset.pre];Qe(b(l.d,l.t),Ae.demo&&Ae.speed?Ae.speed:1,!0),m.schedDay=null,m.planDay=null,wa(),R(!0)}),L("[data-sp]",Se).forEach(x=>x.onclick=()=>{Qe(Ie(),+x.dataset.sp,!0),L("[data-sp]",Se).forEach(l=>l.setAttribute("aria-selected",String(l===x)))}),c("[data-real]",Se).onclick=()=>{m.schedDay=null,m.planDay=null,wa(),n.setReal()},c("[data-close-dlg]",Se).onclick=wa}c("#clock").onclick=Un,c("#clock-d").onclick=Un;let Ys=()=>{let e=Ya(Ie());e.it?(m.sel=null,je(),ea(),mn({type:"item",id:e.it.id}),!_.matches&&m.sheet!=="full"&&oa("half")):Un()};c("#cap").onclick=Ys,c("#hchip-d").onclick=Ys;function qs(){let e=(n.theme?n.theme():document.documentElement.dataset.theme)==="light"?"light":"dark";ds(`<h3>${g(d.info.title)}</h3><p class="sub">${g(d.info.sub)}</p>
    <div class="sh"><h2>\uD654\uBA74 \uD14C\uB9C8</h2></div>
    <div class="seg" role="tablist" aria-label="\uD654\uBA74 \uD14C\uB9C8">${[["dark","\uB2E4\uD06C"],["light","\uB77C\uC774\uD2B8"]].map(([a,s])=>`<button role="tab" aria-selected="${e===a}" data-th="${a}">${s}</button>`).join("")}</div>
    <div class="sh"><h2>\uB370\uC774\uD130\uC640 \uC815\uD655\uB3C4</h2></div>
    <ul class="src grp">
      ${d.info.src.map(([a,s])=>`<li><b>${a}</b>${s}</li>`).join(`
      `)}
    </ul>
    <div class="acts"><button class="btn flex" data-act2="place">${i("locate")}\uB0B4 \uC704\uCE58 \uB2E4\uC2DC \uC9C0\uC815</button><button class="btn flex" data-act2="reset">\uCC98\uC74C \uC0C1\uD0DC\uB85C</button></div>
    <div class="acts" style="margin-top:8px"><button class="btn pri flex" data-close-dlg>\uB2EB\uAE30</button></div>`),L("[data-th]",Se).forEach(a=>a.onclick=()=>{let s=a.dataset.th;n.setTheme(s),L("[data-th]",Se).forEach(o=>o.setAttribute("aria-selected",String(o===a)))}),c('[data-act2="place"]',Se).onclick=()=>{wa(),Oa()},c('[data-act2="reset"]',Se).onclick=()=>{["ticket","seat","me","saved","layers","clock"].forEach(a=>S.del(a)),m.ticket=null,m.seat=null,m.me=null,m.saved=new Set,m.detail=null,m.stack=[],m.sel=null,m.tab="now",n.onTicket(null),wa(),je(),ea(),$n(),R(!0),setTimeout(()=>xn(!0),200)},c("[data-close-dlg]",Se).onclick=wa}c("#b-info").onclick=qs,c("#b-info-d").onclick=qs;function $n(){let e=jt(),a=e&&e.zones?e.zl==="ALL"?"ALL":e.zl:"",s=a.length<=4?a:"";c("#b-ticket").innerHTML=`${i("ticket")}${s?`<span class="zt">${s}</span>`:""}`,c("#b-ticket").setAttribute("aria-label","\uB0B4 \uD2F0\uCF13: "+(e?e.name:"\uC120\uD0DD \uC548 \uD568")),c("#b-ticket-d").innerHTML=i("ticket","s"),c("#b-ticket-d").setAttribute("aria-label","\uB0B4 \uD2F0\uCF13: "+(e?e.name:"\uC120\uD0DD \uC548 \uD568"))}let Ar=[["spot","\uAD00\uB78C\uC11D","seat"],["stage","\uBB34\uB300","music"],["village",d.village.label,"village"],["mrt",Wt.layer,Wt.icon||"train"],["gate","\uC785\uC7A5 \uAC8C\uC774\uD2B8","gate"],["turn","\uCF54\uB108 \uBC88\uD638","flag"],["amen","\uD3B8\uC758\uC2DC\uC124","wc"]].filter(([e])=>e==="spot"||e==="turn"||e==="amen"?!0:e==="stage"?ut.length:e==="village"?Rt.length:e==="mrt"?At.length:kt.length),Er=d.amenLegend;function Zs(){c("#layerpop").innerHTML='<div class="hd lbl">\uC9C0\uB3C4\uC5D0 \uD45C\uC2DC</div>'+Ar.map(([e,a,s])=>`<button class="tg-row" role="switch" data-ly="${e}" aria-checked="${!!m.layers[e]}">${i(s)}${a}<span class="sw"></span></button>`).join("")+(m.layers.amen&&xt&&xt.amen?`<div class="am-lg"><p>\uAC70\uB9AC \uB2E8\uACC4\uB85C \uD655\uB300\uD558\uBA74 \uC9C0\uB3C4\uC5D0 \uBCF4\uC5EC\uC694</p>${Er.map(([e,a])=>`<span>${i(e)}${a}</span>`).join("")}</div>`:"")}c("#layerpop").addEventListener("click",e=>{let a=e.target.closest("[data-ly]");if(!a)return;let s=a.dataset.ly;if(m.layers[s]=m.layers[s]?0:1,S.set("layers",m.layers),a.setAttribute("aria-checked",String(!!m.layers[s])),s==="amen"){Zs(),us();let o=c('#layerpop [data-ly="amen"]');o&&o.focus()}je()});function Bn(){c("#layerpop").classList.remove("on"),c("#b-layers").setAttribute("aria-expanded","false")}c("#b-layers").onclick=e=>{e.stopPropagation();let a=!c("#layerpop").classList.contains("on");c("#layerpop").classList.toggle("on",a),c("#b-layers").setAttribute("aria-expanded",String(a)),us(),Jt()},M(document,"pointerdown",e=>{let a=e.composedPath?e.composedPath()[0]:e.target;c("#layerpop").classList.contains("on")&&!(a.closest&&a.closest("#layerpop,#b-layers"))&&Bn()});let ps="",fs=-1,vn=null,Qs="",Js="",Fr=30;function to(e,a){return a<e.s-Fr*Q?0:a<e.s?1:a<e.e?2:3}function ms(){let e=Ie();vn={},Bt.forEach(a=>vn[a.id]=to(a,e))}function Nn(e){let a=Ie(),s=`<span class="lamp"></span>${Ae.demo&&!Ae.speed?i("pause","s"):""}<span class="t">${T(a)}</span><span class="z">${$t}</span>${Ae.demo?'<span class="demo">\uB370\uBAA8</span>':""}`;(s!==Js||e)&&(Js=s,["#clock","#clock-d"].forEach(B=>{c(B).innerHTML=s,c(B).setAttribute("aria-label",`${d.tz.name} ${T(a)}, \uD55C\uAD6D \uC2DC\uAC04 ${dt(a)}${Ae.demo?", \uB370\uBAA8 \uC2DC\uACC4 \uC5F4\uAE30":""}`)}));let o=Ya(a),p=o.state+o.text+o.on;if(p!==Qs||e){Qs=p;let B=o.state==="soon"?"soon":o.state==="live"?"live":"",O=c("#cap");O.className="cap glass "+B,O.innerHTML=`<span class="r1"><b>${g(d.title)}</b></span><span class="r2">${Gt(o.on,o.mode,"")}<span>${g(o.text)}</span></span>`,O.setAttribute("aria-label",d.title+", "+o.text);let W=c("#hchip-d");W.className="lchip "+B,W.innerHTML=`${Gt(o.on,o.mode,"")}<span>${g(o.text)}</span>`,W.setAttribute("aria-label",o.text+(o.it?", \uC138\uC158 \uC0C1\uC138 \uBCF4\uAE30":""))}{let B=c("#cap"),O=c("#b-exit");B.offsetHeight&&(O.style.height=B.offsetHeight+"px")}let x=Va(a);c("#t-live").style.display=x&&!be(x)?"":"none";let l=Bt.filter(B=>ge(B,a)==="live"||B.kind==="act"&&B.s>a&&B.s-a<=30*Q).map(B=>B.id+ge(B,a)).join(",");(l!==ps||e)&&(ps=l,je());let w=Math.floor(a/Q);(w!==fs||e)&&(fs=w,m.detail&&m.detail.type==="search"||R()),vn?Bt.forEach(B=>{let O=to(B,a),W=vn[B.id];if(O===W)return;vn[B.id]=O;let $=Ze(B),bt=m.me&&$?Le(m.me,$):null;O===1&&m.saved.has(B.id)?Sa("bell",`<span class="lbl">${ot(B.s,a)} \uC2DC\uC791</span><b>${g(B.title)}</b><span>${T(B.s)} ${$t} \xB7 ${g(Fa(B))}${bt?" \xB7 \uB3C4\uBCF4 \uC57D "+bt.m+"\uBD84":""}</span>`,B.kind==="act"?`<button class="btn sm ghost" data-act="sel" data-type="stage" data-id="${B.stage}">\uC9C0\uB3C4</button>`:`<button class="btn sm ghost" data-act="item" data-id="${B.id}">\uBCF4\uAE30</button>`,9e3):O===2&&(m.saved.has(B.id)||B.kind==="track"&&B.series==="f1")&&Sa("clock",`<span class="lbl sg">\uC9C0\uAE08 \uC9C4\uD589 \uC911</span><b>${g(B.title)}</b><span>${g(Fa(B))}</span>`,`<button class="btn sm ghost" data-act="item" data-id="${B.id}">\uBCF4\uAE30</button>`,9e3)}):ms()}function us(){let e=c("#layerpop");if(!e.classList.contains("on"))return;let a=pe.getBoundingClientRect(),s=c("#ctrl .cgrp").getBoundingClientRect();_.matches?(e.style.bottom="",e.style.top=s.top-a.top+"px"):(e.style.top="",e.style.bottom=a.bottom-s.bottom+"px")}function Sn(){let e=pe.getBoundingClientRect();if(V.w=e.width,V.h=e.height,_.matches)["#ctrl","#clock","#scale","#toast","#cm-attr"].forEach(a=>{let s=c(a);s&&(s.style.bottom="",s.style.top="",s.style.right="")});else{let a=window.innerHeight-Xa("peek");c("#ctrl").style.bottom=window.innerHeight-a+14+"px",c("#ctrl").style.top="",c("#clock").style.bottom=window.innerHeight-a+14+"px",c("#scale").style.bottom=window.innerHeight-a+60+"px",c("#scale").style.left="16px",c("#toast").style.top=c("#cap").getBoundingClientRect().bottom+10+"px";let s=c("#cm-attr");s&&(s.style.bottom=window.innerHeight-a+18+"px",s.style.right="74px")}us(),nt(),Jt()}let hs=0;M(window,"resize",()=>{n.active()&&(clearTimeout(hs),hs=setTimeout(()=>{let[e,a]=pa(V.w/2,V.h/2);Sn(),V.tx=V.w/2-e*V.k,V.ty=V.h/2-a*V.k,we(),Jt()},60))}),_.addEventListener&&M(_,"change",()=>{n.active()&&(Sn(),Na(!1),R(!0))}),aa.addEventListener("transitionend",e=>{e.target===aa&&Jt()}),ln(),Zs(),$n(),oa("peek"),Sn(),m.me&&c("#b-me").setAttribute("aria-pressed","true"),Na(!1),Nn(!0),R(!0);let Mr=setInterval(()=>Nn(!1),1e3);H.push(()=>clearInterval(Mr)),c("#b-exit").onclick=()=>n.exit(),c("#b-exit-d").onclick=()=>n.exit();let xs=0;function Tr(){c("#b-exit-d .t").textContent=n.exitLabel(),c("#b-exit").setAttribute("aria-label",n.exitAria()),c("#b-exit-d").setAttribute("aria-label",n.exitAria()),Sn(),xs?we():Na(!1),Nn(!0),R(),Jt(),!xs&&!m.ticket&&setTimeout(()=>xn(!0),300),xs++}function Rr(){H.splice(0).forEach(e=>{try{e()}catch{}}),gt&&cancelAnimationFrame(gt.raf),clearTimeout(ie._t),clearTimeout(cs),clearTimeout(hs),clearTimeout(ia._st),window.__gantry&&window.__gantry.S===m&&delete window.__gantry}let $r={enter:Tr,closeOverlays(){Bn(),wa()},destroy:Rr,S:m,tk:jt,id:d.id,V,go:ft,fit:Na,select:ja,clearSel:Ha,layout:Sn,w2s:ta,s2w:pa,setSheet:oa,STAND_OF:oe};return window.__gantry={S:m,V,setClock:Qe,tm:b,select:ja,fit:Na,openTicket:xn,pickTicket:Pn,setSheet:oa,toggleSave:Gs,setMe:pn,now:Ie,renderSheet:R,heroState:Ya},$r}var Dr=`<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <!-- Gantry symbol, built on the u-grid (19u \xD7 10u \xB7 beam 1.74u \xB7 lamps \xD82.8u \xB7 pitch 4u) -->
    <symbol id="g-sym" viewBox="0 0 1330 708"><rect x="0" y="0" width="1330" height="122" rx="61"/><circle cx="105" cy="330" r="98"/><circle cx="105" cy="610" r="98"/><circle cx="385" cy="330" r="98"/><circle cx="385" cy="610" r="98"/><circle cx="665" cy="330" r="98"/><circle cx="665" cy="610" r="98"/><circle cx="945" cy="330" r="98"/><circle cx="945" cy="610" r="98"/><circle cx="1225" cy="330" r="98"/><circle cx="1225" cy="610" r="98"/></symbol>
    <!-- icons: 24 grid \xB7 2px stroke \xB7 round caps & joins \xB7 no fills (05.5) -->
    <symbol id="i-seat" viewBox="0 0 24 24"><path d="M3 20h18M5 20v-4h14v4M7 16v-4h10v4M9 12V8h6v4"/></symbol>
    <symbol id="i-music" viewBox="0 0 24 24"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></symbol>
    <symbol id="i-gate" viewBox="0 0 24 24"><path d="M4 20V9.5L12 4l8 5.5V20M9 20v-6h6v6"/></symbol>
    <symbol id="i-train" viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l1.5-4M15 21l-1.5-4"/></symbol><symbol id="i-bus" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 10h16M7.5 13.5h1M15.5 13.5h1M7 17v3M17 17v3"/></symbol>
    <symbol id="i-village" viewBox="0 0 24 24"><path d="M3 20h18M5 20l7-13 7 13M12 7V3l4 1.5L12 6"/></symbol>
    <symbol id="i-locate" viewBox="0 0 24 24"><circle cx="12" cy="12" r="6"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></symbol>
    <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
    <symbol id="i-minus" viewBox="0 0 24 24"><path d="M5 12h14"/></symbol>
    <symbol id="i-fit" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></symbol>
    <symbol id="i-ticket" viewBox="0 0 24 24"><path d="M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4z"/><path d="M12 6.5v1.5M12 11.2v1.6M12 16v1.5"/></symbol>
    <symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/></symbol>
    <symbol id="i-star" viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></symbol>
    <symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></symbol>
    <symbol id="i-back" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></symbol>
    <symbol id="i-next" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></symbol>
    <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></symbol>
    <symbol id="i-walk" viewBox="0 0 24 24"><circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2.5-6.5L15 17v4M9 12l1.5-4.5 4 1 2.5 3.5M10.5 7.5L7 9.5 6 13"/></symbol>
    <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/></symbol>
    <symbol id="i-bell" viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 21h4"/></symbol>
    <symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z"/></symbol>
    <symbol id="i-lock" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></symbol>
    <symbol id="i-flag" viewBox="0 0 24 24"><path d="M5 21V4M5 4h12l-2 4 2 4H5"/></symbol>
    <symbol id="i-eye" viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></symbol>
    <symbol id="i-warn" viewBox="0 0 24 24"><path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.01"/></symbol>
    <symbol id="i-pause" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></symbol>
    <symbol id="i-layers" viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></symbol>
    <symbol id="i-more" viewBox="0 0 24 24"><circle cx="5.5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18.5" cy="12" r="1.2"/></symbol>
    <symbol id="i-route" viewBox="0 0 24 24"><circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7.5a3.5 3.5 0 0 0 0-7h-7a3.5 3.5 0 0 1 0-7H16"/></symbol>
    <!-- amenities (official circuit park map categories) \u2014 same 24 grid \xB7 2px stroke \xB7 no fills -->
    <symbol id="i-wc" viewBox="0 0 24 24"><circle cx="7.5" cy="4.5" r="1.6"/><circle cx="16.5" cy="4.5" r="1.6"/><path d="M7.5 8.5v12M5 9h5M16.5 8.5l-3 7h6zM15.3 15.5V20.5M17.7 15.5V20.5M12 3v18"/></symbol>
    <symbol id="i-food" viewBox="0 0 24 24"><path d="M7 3v18M4.5 3v5a2.5 2.5 0 0 0 5 0V3M16.5 21V3c-2 1.5-3 4-3 7.5h3"/></symbol>
    <symbol id="i-bar" viewBox="0 0 24 24"><path d="M5 4h14l-7 8.5zM12 12.5v7.5M8 20h8"/></symbol>
    <symbol id="i-drop" viewBox="0 0 24 24"><path d="M12 3.5c3.2 4.2 5.5 7.2 5.5 10.2a5.5 5.5 0 0 1-11 0c0-3 2.3-6 5.5-10.2z"/></symbol>
    <symbol id="i-aid" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8.5v7M8.5 12h7"/></symbol>
    <symbol id="i-shirt" viewBox="0 0 24 24"><path d="M8.5 4L4 7l2 3.8 2-1V20h8V9.8l2 1L20 7l-4.5-3c-.6 1.6-1.9 2.5-3.5 2.5S9.1 5.6 8.5 4z"/></symbol>
    <symbol id="i-screen" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="11" rx="2"/><path d="M9 20h6M12 16v4"/></symbol>
    <symbol id="i-compass" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></symbol>
  </defs>
</svg>

<div class="app" id="cmapp">
  <div id="mapwrap" aria-label="\uC2F1\uAC00\uD3EC\uB974 \uB9C8\uB9AC\uB098 \uBCA0\uC774 \uC2A4\uD2B8\uB9AC\uD2B8 \uC11C\uD0B7 \uC9C0\uB3C4" role="application">
    <svg id="map" aria-hidden="true">
      <defs><pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle class="m-dots-c" cx="6" cy="6" r="2.1"/></pattern></defs>
      <rect class="m-land" width="100%" height="100%"/>
      <rect id="m-dots" width="100%" height="100%" fill="url(#dots)"/>
      <g id="world">
        <g id="base"></g>
        <g id="stands"></g>
        <path id="t-wedge" class="t-wedge" d=""/>
        <path id="t-case" class="t-case" d=""/>
        <path id="t-pit" class="t-pit" d=""/>
        <path id="t-main" class="t-main" d=""/>
        <path id="t-live" class="t-live" d="" style="display:none"/>
        <g id="t-hi"></g>
        <path id="t-route" class="t-route" d=""/>
      </g>
    </svg>
    <svg id="ov" aria-hidden="true"><g id="ov-g"></g></svg>
    <div id="pins"></div>
    <svg class="cross" id="cross" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="22" cy="22" r="2" fill="currentColor"/><path d="M22 2v11M22 31v11M2 22h11M31 22h11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
  </div>

  <div class="mapui" id="mapui">
    <button class="cap glass" id="cap" type="button"></button><button class="cap-x" id="b-exit" type="button" aria-label="\uB3CC\uC544\uAC00\uAE30"><svg class="ico"><use href="#i-back"/></svg></button>
    <div class="tbar">
      <button class="rbtn glass" type="button" id="b-ticket" aria-label="\uB0B4 \uD2F0\uCF13"></button>
      <button class="rbtn glass" type="button" id="b-info" aria-label="\uC815\uBCF4\uC640 \uC124\uC815"><svg class="ico"><use href="#i-more"/></svg></button>
    </div>
    <div id="ctrl">
      <div class="cgrp glass">
        <button type="button" id="b-layers" aria-label="\uC9C0\uB3C4 \uD45C\uC2DC \uD56D\uBAA9" aria-expanded="false"><svg class="ico"><use href="#i-layers"/></svg></button>
        <button type="button" id="b-me" aria-label="\uB0B4 \uC704\uCE58"><svg class="ico"><use href="#i-locate"/></svg></button>
      </div>
      <div class="cgrp glass zoom">
        <button type="button" id="b-zin" aria-label="\uD655\uB300"><svg class="ico"><use href="#i-plus"/></svg></button>
        <button type="button" id="b-zout" aria-label="\uCD95\uC18C"><svg class="ico"><use href="#i-minus"/></svg></button>
      </div>
      <div class="cgrp glass">
        <button type="button" id="b-fit" aria-label="\uC11C\uD0B7 \uC804\uCCB4 \uBCF4\uAE30"><svg class="ico"><use href="#i-fit"/></svg></button>
      </div>
    </div>
    <div id="layerpop" class="glass" role="group" aria-label="\uC9C0\uB3C4 \uD45C\uC2DC \uD56D\uBAA9"></div>
    <button id="clock" class="glass" type="button" aria-label="\uB370\uBAA8 \uC2DC\uACC4 \uC5F4\uAE30"></button>
    <div id="scale" aria-hidden="true"><span id="scale-t"></span><i id="scale-b"></i></div>
    <div id="toast" role="status" aria-live="polite"></div>
    <div class="place-bar glass" id="placebar"><span>\uC9C0\uB3C4\uB97C \uC6C0\uC9C1\uC5EC \uB0B4 \uC704\uCE58\uC5D0 \uB9DE\uCD94\uC138\uC694</span><button class="btn sm" type="button" id="b-place-cancel">\uCDE8\uC18C</button><button class="btn sm pri" type="button" id="b-place-ok">\uC5EC\uAE30\uC608\uC694</button></div>
  </div>

  <section id="sheet" aria-label="\uC11C\uD0B7 \uAC00\uC774\uB4DC">
    <div class="grip" id="grip" role="button" tabindex="0" aria-label="\uD328\uB110 \uD06C\uAE30 \uBC14\uAFB8\uAE30"><span></span></div>
    <div class="sheet-hd" id="sheethd">
      <div class="r0"><button class="exit-d" id="b-exit-d" type="button"><svg class="ico"><use href="#i-back"/></svg><span class="t"></span></button><span class="sp"></span>
        <div class="hb"><button class="rbtn" type="button" id="b-ticket-d" aria-label="\uB0B4 \uD2F0\uCF13"></button><button class="rbtn" type="button" id="b-info-d" aria-label="\uC815\uBCF4\uC640 \uC124\uC815"><svg class="ico s"><use href="#i-more"/></svg></button></div></div>
      <h1>\uC2F1\uAC00\uD3EC\uB974 \uADF8\uB791\uD504\uB9AC</h1>
      <div class="sub"><span class="stag f1">F1 <span class="rd">R17</span></span><span>\uB9C8\uB9AC\uB098 \uBCA0\uC774 \uC2A4\uD2B8\uB9AC\uD2B8 \uC11C\uD0B7</span><span aria-hidden="true">\xB7</span><span class="tnum">10.09\u201311</span></div>
      <div class="status"><button class="lchip" id="hchip-d" type="button"></button><button id="clock-d" type="button" aria-label="\uB370\uBAA8 \uC2DC\uACC4 \uC5F4\uAE30"></button></div>
    </div>
    <div class="tabs" id="tabs">
      <div class="seg-tabs" role="tablist" id="segtabs"><span class="thumb" id="thumb"></span>
        <button class="tab" role="tab" data-tab="now">\uC9C0\uAE08</button>
        <button class="tab" role="tab" data-tab="sched">\uC77C\uC815</button>
        <button class="tab" role="tab" data-tab="guide">\uAD00\uB78C</button>
        <button class="tab" role="tab" data-tab="plan">\uB0B4 \uACC4\uD68D</button>
      </div>
      <button class="srch" type="button" id="b-search" aria-label="\uAC80\uC0C9"><svg class="ico"><use href="#i-search"/></svg></button>
    </div>
    <div class="body" id="body"></div>
  </section>

  <div id="modal" aria-hidden="true"><div class="scrim" data-close></div><div class="dlg" role="dialog" aria-modal="true" id="dlg"></div></div>
</div>`,Ln=n=>String(n).replace(/[&<>"]/g,f=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[f]);function Io(n){let f=n.markup;return Dr.replace('aria-label="\uC2F1\uAC00\uD3EC\uB974 \uB9C8\uB9AC\uB098 \uBCA0\uC774 \uC2A4\uD2B8\uB9AC\uD2B8 \uC11C\uD0B7 \uC9C0\uB3C4"',`aria-label="${Ln(f.aria)}"`).replace("<h1>\uC2F1\uAC00\uD3EC\uB974 \uADF8\uB791\uD504\uB9AC</h1>",`<h1>${Ln(n.title)}</h1>`).replace('<span class="rd">R17</span></span><span>\uB9C8\uB9AC\uB098 \uBCA0\uC774 \uC2A4\uD2B8\uB9AC\uD2B8 \uC11C\uD0B7</span>',`<span class="rd">${Ln(n.round)}</span></span><span>${Ln(f.circuit)}</span>`).replace('<span class="tnum">10.09\u201311</span>',`<span class="tnum">${Ln(f.dates)}</span>`)}var Vo={track:{pts:[[24.5,705.1],[33.9,567.7],[43.3,232.5],[52.2,13],[56.4,3.2],[65.2,1.7],[74.7,4.2],[81.8,9.4],[127.4,55.3],[139.8,59.9],[153.4,58.9],[232.8,33.4],[251.8,31.3],[269,32.4],[789.3,132.5],[807.1,137.7],[816.6,147.5],[818.9,160.1],[817.1,172.1],[811.2,185.5],[800,199.1],[787,210.1],[769.2,223.7],[706.5,270],[656.1,322.1],[643.7,334.2],[633.7,351.3],[611.2,401.9],[603.5,412.9],[591.6,420.6],[579.8,426.9],[560.8,429],[503.9,419.6],[488.5,420.2],[472.6,423.3],[459.5,430],[443.6,444.6],[328.1,590],[316.9,600],[300.9,602.5],[290.9,594.8],[287.3,579.1],[287.9,555.2],[315.7,390.4],[331.7,287.3],[334.1,266.9],[331.1,248.1],[327,234.1],[318.7,220],[271.3,179.4],[264.8,176.3],[257.7,178.2],[253.6,185.5],[236.4,312.8],[231.7,397.7],[223.4,550.4],[217.5,710],[211.5,855.4],[213.9,879.3],[223.4,893.4],[238.2,901.2],[258.9,905.4],[280.2,903.8],[306.8,898.6],[334.1,885.6],[357.1,869.4],[379.6,846.6],[393.3,824.1],[418.7,758.4],[432.9,730.8],[446.5,714.6],[464.3,700],[485.6,687],[515.2,679.7],[547.7,679.1],[570.9,684.5],[601.7,699],[682.8,739.1],[699.4,751.1],[713.6,765.2],[720.7,778.2],[729.5,792.8],[729.5,805.9],[722.4,819.4],[708.2,833],[688.7,847.5],[74.1,1189.4],[62.9,1195.2],[45.1,1195.7],[37.4,1188.4],[10.2,1131.1],[7.8,1108.2],[8.4,1064.9],[16.1,827.8],[24.5,705.1]],L:5403.1,W:811,H:1194,turns:{"1":706,"2":806,"3":922,"4":1504,"5":1772,"6":1860,"7":1996,"8":2248,"9":2628,"10":2716,"11":3489.1,"12":3880,"13":4108,"14":4902,"15":4978}},bm:{water:"M-2991.3 -2198.2l0-798.6 9.7 0 2.1 113.5-6.4 13.4 49.9 13.3 17.1 22.9 17.2 93.2 3.2 45.3 159.4 159.9 37.6 86.9 10.1 35.7 8.6 110.3-16.1 33.5 40.8 1.6 3.6 69.1zM-2991.3 -15.3l0-2183.6 336.6 0 4.1 77.6-14.5 141.3-21.4 69.8-17.7 34.6-118.1 2.1-10.7 41.1 34.9 3.2 1.6-7.5 10.2 1.6-3.8 18.1-20.4 4.3-9.6 16 11.8 27.7 17.7 6.9 25.7-9.1-12.8-10.6-1.1-13.3 5.9-8-14.5-14.4 3.2-16.5 44.6 16.5 29.5 60.7 4.3 32.5-7.6 30.4-8 20.3-18.2 10.6-10.8-13.8-50.4 2.6-27.4 15-4.3 12.2 5.4 6.9 62.8 7 8.6 7.4 18.7 57.6-6.9 19.2-12.9 9 35.9 5.9 9.7 25-14.5 38.4-51.5 4.8-6.4 4.8 9.6 4.3 3.8 8.5-15.1 4.8-2.6 57-8.1 3.2 4.8 49.6 25.3 10.6 2.6 10.7 23.1 29.8 12.9 2.7 3.2-11.2 7.5-1.6 32.2 15.4 9.1 39.5-34.3 20.2 11.3 19.7 19.8-9.5 5.4 8.5 15-8 62.3 110.8 21.4-11.2 34.9 0 20.4 7.5 20.4 17.1 12.3 24.5 4.8 33.5 0 27.2-13.9 34.7-95.5-6.4-3.2-6.4-11.3-4.3-10.7 8.5 0 11.2 4.3 4.3 51.5 5.3 1.6 5.9 43.4 3.2 23.7 39.4 7.5 25.1-1.1 33-7.5 24.5-1.6 38.9-10.2 40-19.9 43.2 1.1 21.8-5.9 19.7-19.9 23 8.1 3.7 34.9-32.5-0.6 25 6.5 9.1-5.4 66.6-29.5 87.9-42.4 96.5-7 5.3-25.7 3.8-15.1 30.9-15.5-1.1-29.5-11.7-3.8 3.2 0 4.8 69.2 34.6 4.9 5.9-3.3 14.9-46.6 92.7-56.9 54.4 27.4 13.3-2.7 5.9-9.2-3.2-26.2 67.7-17.2 26.6-15-2.6-63.4-30.4-6.4-1.6-5.4 5.8-3.2 6.4 3.2 7 33.3 9.6 4.2 19zM-2991.3 -16.1l203.8 0 3.9 7.3-3.3 12.3 12.9 27.2-8 4.8-10.8 37.8-50.4 94.9-12.9 11.7-22 54.4-23.1 6.4-35.4-19.2-10.7 1 0 9.1 42.9 20.3 5.9 12.8-25.7 59.6-67.1 101.7zM-468.3 -1116.7l-1.6-8.6 2.1-3.7 7-4.3 8.6 2.7 3.8 6.9-2.2 7.5-6.4 4.2-8.6-1.6zM-450.6 -1099.7l-4.8 1.6-4.8-5.3 6.4-5.4 4.3 5.9zM-436.1 -1090.1l-1.6 6.9-3.8 1.6-5.3-2.6-0.6-5.9 2.7-2.7 5.9-0.5zM268.4 792.8l-7.5-6.9-3.2-9 0-4.8 1.1-2.7 3.2-4.3 3.2-1.6 3.8-0.5 6.9 1.1 30.6 17 1.1 2.7 0 5.3-5.4 6.4-4.3 2.1-5.3 0.6-12.4-1.6zM490 743.8l4.2-4 0 19.6-5.8-8.1 0.6-5.4zM-1424.5 2396.2l-23.1 13.9-24.6-9.1-5.4-7.5-2.7-27.1-10.7-5.4-0.6-8.5 11.8-6.4 2.2 9.6 12.3 1.6 23.1-6.4 12.9 3.7 7-5.3 3.2 2.1-4.3 8.6 0 29.3zM-1432.5 2358.4l-7-2.2-8.6 5.9-11.8-4.8-1.6 4.8-15.6 0 5.9 34.6 19.9 9.1 18.8-6.9-6.5-9.1 12.4 0.5-2.2-29.3zM-1389.6 2718.7l-7.5 2.7-6.5-5.9 3.3-2.7-0.6-31.9-8-11.2-7.5-0.6-7-32 19.8-4.2 6.5 29.3-9.1 11.2 9.6 4.3-1.6 11.2 15.6 14.4-1.1 5.8-5.4-1.1 1.6 7.5zM631.7 168.2l3.8-1.6 5.3-8.5 4.9-2.7 8 0.5 7.5 3.8 3.2 6.4 0 2.6-2.6 8 1.6 10.7-2.2 4.2-5.9 3.8-7.5 0.5-14-1.1-11.2 2.7-4.8-1.1-2.2-1.6-2.7-4.2-1.6-14.4 1.1-2.7 1.6-1.6 7.5-3.2zM493.4 739.8l3.6-3.5 3.8-1 3.7 1 15.6 19.8 0 4.8-1.6 4.2-5.4 4.3-2.7 1.1-5.9 0-4.8-2.2-3.2-3.2-3.1-5.7zM844.7 3743.9l8.1 3.7 2.1 6.4-4.8 27.2-8.6-5.9-7 1.1 6.5-13.9-2.7-12.8zM3468.1 1694.7l31.6 1.1 0.6 32-3.8 4.2-28.4-8.5z",pit:[[16.5,895.8],[18.8,871.9],[21.8,868],[26.7,856.1],[29,828.4],[28.5,824.6],[25.3,816.4],[24.9,812.4],[31.2,800.8],[33.4,792.9],[34.5,776.9],[54.7,308.9],[49.8,220.8],[49.2,172.7]],exits:[],shore:"",green:"",pier:"",deck:"",b0:"",b1:"",b2:"",roads:{},rbridge:{}},evt:{zones:{},zlab:{},stands:{main:{name:"Main Grandstand",osm:"Main Grandstand",d:"M14.6 361.1l-12.3 347.0-29.5-1.1 12.9-346.9z",c:[-6.2,534.7],ends:[[2.3,708.1],[14.6,361.1]],dn:[-.9994,-.0354],frontH:2.6,maxRise:14,lounge:!0},t1:{name:"Turn 1 Grandstand",osm:"First Turn Grandstand",d:"M-4.1 197.0l8.0-203.1 17.7 0.5-7.5 203.1z",c:[8.9,96.2],ends:[[14.1,197.7],[21.6,-5.6]],dn:[-.9993,-.0369],frontH:2.2,maxRise:9,lounge:!1},univ1:{name:"University Grandstand 1",osm:"University Grandstand 1",d:"M219.1-32.2l-0.6 16.5-3.7 0.0-63.9-9.0 1.1-18.2z",c:[184.7,-28.8],ends:[[218.4,-15.2],[149.5,-24.9]],dn:[.1395,-.9902],frontH:2,maxRise:9,lounge:!1},univ2:{name:"University Grandstand 2",osm:"University Grandstand 2",d:"M234.1-38.6l68.1 9.6-1.2 13.3-30.6 0.0-36.8-5.9z",c:[266.5,-25.7],ends:[[300.4,-11.5],[231.6,-21.2]],dn:[.1396,-.9902],frontH:2,maxRise:9,lounge:!1},univ3:{name:"University Grandstand 3",osm:"University Grandstand 3",d:"M383.8-24.7l-1.1 9.0-57.4 0.0-11.3-1.6 1.7-17.6z",c:[345.2,-23.1],ends:[[381.6,-7.7],[313.2,-17.4]],dn:[.1402,-.9901],frontH:2,maxRise:9,lounge:!1},beyon:{name:"Beyon Grandstand",osm:"Batelco",d:"M182.0 362.2l-9.6 242.5-25.8-1.1 7.5-241.9z",c:[163.8,481.5],ends:[[172.4,604.7],[182,362.2]],dn:[-.9992,-.0396],frontH:6,maxRise:10,lounge:!1},victory1:{name:"Victory Grandstand 1",osm:"Victory Grandstand 1",d:"M264.7 1130.2l8.6 14.4-59.1 33.1-8.0-14.4z",c:[239.7,1153.9],ends:[[206,1163.1],[265.1,1130]],dn:[.4886,.8725],frontH:2,maxRise:8.5,lounge:!1},victory2:{name:"Victory Grandstand 2",osm:"Victory Grandstand 2",d:"M62.9 1238.4l61.2-33.5 8.0 14.9-61.1 33.6z",c:[97.5,1229.1],ends:[[62.8,1238.4],[124.1,1204.9]],dn:[.4802,.8772],frontH:2,maxRise:8.5,lounge:!1}},gates:[],stages:[],villages:[],platforms:[],underpass:[],overpass:[],trackmarks:{start:246,finish:5403.1},amen:{}},roadlab:[["AVENUE 51",-2598,-2323,86.4,1],["AVENUE 51",-2612,-2741,-55.4,1],["AVENUE 51",-2393,-2093,65.1,1],["ZAID BIN OMAIRAH HIGHWAY",-1773,-2799,-64.3,2],["ZAID BIN OMAIRAH HIGHWAY",-1779,-2398,65.9,2],["ZAID BIN OMAIRAH HIGHWAY",-1669,-2131,70.9,2],["ROAD 5734",-2228,-1155,-87.6,1],["ROAD 5723",-2255,-1291,89.8,1],["ROAD 5717",-2400,-1371,-71.2,1],["ROAD 5724",-2380,-1314,-8.1,1],["ROAD 5721",-2324,-1376,-.7,1],["ROAD 5729",-2389,-1217,-33.7,1],["ROAD 5709",-2512,-1292,52.8,1],["AVENUE 47",-2564,-1438,-7.9,1],["ROAD 5703",-2676,-1365,79.5,1],["ROAD 5707",-2618,-1389,83.5,1],["ROAD 5747",-2268,-1070,-12.5,1],["ROAD 5722",-2361,-1169,-9.7,1],["ROAD 5742",-2277,-1096,80.8,1],["ROAD 5744",-2323,-1087,69.5,1],["ROAD 5626",-2017,-1019,-.4,1],["ROAD 5626",-1575,-1020,-.4,1],["ROAD 5622",-2106,-1178,86.3,1],["ROAD 5630",-1930,-1170,87.8,1],["ROAD 5624",-1954,-1315,-4.3,1],["ROAD 5632",-1827,-1219,-4.4,1],["ROAD 5628",-2012,-1075,-4.2,1],["ROAD 5634",-1821,-1159,-5.6,1],["ROAD 5636",-1766,-1116,55.2,1],["ROAD 5759",-2325,-537,24.4,1],["ROAD 5719",-2528,-1350,-9.9,1],["ROAD 5745",-2380,-1062,2.2,1],["ROAD 5507",-2445,-1683,-9.2,1],["ROAD 5615",-1848,-1549,-11.8,1],["ROAD 5615",-1471,-1784,-25.1,1],["ROAD 5621",-2024,-1365,-7.3,1],["ROAD 5638",-1714,-1179,79.7,1],["ROAD 5705",-2615,-1393,-14.9,1],["ROAD 5708",-2618,-1284,-27.3,1],["ROAD 5728",-2410,-1260,78.2,1],["ROAD 5746",-2378,-1113,74.5,1],["ROAD 5748",-2402,-980,8.9,1],["ZALLAQ HIGHWAY",-2123,-1952,-12.7,4],["ZALLAQ HIGHWAY",-1713,-2046,-13.2,4],["ZALLAQ HIGHWAY",337,-2430,-11.9,4],["ZALLAQ HIGHWAY",-77,-2361,-8,4],["ZALLAQ HIGHWAY",-494,-2309,-7.3,4],["ZALLAQ HIGHWAY",-908,-2239,-12.2,4],["ZALLAQ HIGHWAY",651,-2476,-11.5,4],["ZALLAQ HIGHWAY",1021,-2661,-41.1,4],["AVENUE 55",-2174,-1216,89.9,2],["AVENUE 55",-2267,-1621,72.4,2],["AVENUE 55",-2302,-159,-62.6,2],["AVENUE 55",-2175,-553,-89.5,2],["AVENUE 55",-2892,1054,-54.9,2],["AVENUE 55",-2704,679,-64.9,2],["AVENUE 55",-2523,300,-64,2],["JAZAER BEACH AVENUE",-2899,1631,53.7,2],["JAZAER BEACH AVENUE",-2637,1959,50.7,2],["JAZAER BEACH AVENUE",-2238,2415,49.8,2],["JAZAER BEACH AVENUE",-1771,4016,66.1,2],["JAZAER BEACH AVENUE",-1912,3621,73.8,2],["JAZAER BEACH AVENUE",-2008,3212,80.9,2],["JAZAER BEACH AVENUE",-2062,2796,75,2],["AVENUE 60",-1989,2036,6.5,2],["AVENUE 60",-1547,1968,-6.9,2],["AVENUE 60",-1129,1932,-4.7,2],["AVENUE 60",-710,1898,-4.7,2],["AVENUE 60",-294,1845,-5.6,2],["AVENUE 60",125,1806,-5.2,2],["GULF OF BAHRAIN AVENUE",-1813,1427,-49.5,3],["GULF OF BAHRAIN AVENUE",-2043,1777,-63,3],["GULF OF BAHRAIN AVENUE",-2242,2145,-46.8,3],["GULF OF BAHRAIN AVENUE",-2640,2597,-71.8,3],["GULF OF BAHRAIN AVENUE",-2632,3010,75.2,3],["GULF OF BAHRAIN AVENUE",-2552,3422,82.4,3],["GULF OF BAHRAIN AVENUE",-2520,3840,88.9,3],["GULF OF BAHRAIN AVENUE",-1055,-2025,-88.9,3],["GULF OF BAHRAIN AVENUE",-1056,-1605,89.8,3],["GULF OF BAHRAIN AVENUE",-1053,-1185,89.6,3],["GULF OF BAHRAIN AVENUE",-1052,-765,89.9,3],["GULF OF BAHRAIN AVENUE",-1051,-345,89.9,3],["GULF OF BAHRAIN AVENUE",-1054,144,89.7,3],["GULF OF BAHRAIN AVENUE",-1096,560,-73.6,3],["GULF OF BAHRAIN AVENUE",-1293,928,-49.2,3],["GULF OF BAHRAIN AVENUE",-1603,1211,-43.2,3],["ROAD 1516",-401,-2552,47.7,1],["ROAD 1514",-332,-2622,46.4,1],["ROAD 1513",-258,-2640,79.9,1],["ROAD 1632",436,-2766,-38.4,1],["ROAD 1512",-616,-2521,72.2,1],["ROAD 1509",-509,-2719,-22,1],["ROAD 1506",-586,-2838,-1.4,1],["ROAD 1511",-392,-2696,-46.8,1],["ROAD 1510",-561,-2650,3.8,1],["ROAD 1507",-549,-2758,-18.7,1],["ROAD 1505",-471,-2859,71.2,1],["ROAD 1504",-581,-2894,70.9,1],["ROAD 4653",-370,-2987,-8,1],["ROAD 4658",-333,-2929,-10.1,1],["ROAD 1648",209,-2597,-37.1,1],["ROAD 1646",14,-2668,22.5,1],["ROAD 1645",49,-2722,22.5,1],["ROAD 1651",-185,-2790,-67.1,1],["ROAD 1631",464,-2871,-62.1,1],["ROAD 1630",400,-2918,74.7,1],["ROAD 1650",236,-2524,-21.9,1],["ROAD 1650",-103,-2646,75.7,1],["ROAD 1644",53,-2584,11.4,1],["ROAD 1634",539,-2770,-80,1],["ROAD 1621",-91,-2885,22.9,1],["ROAD 1640",604,-2838,82.8,1],["ROAD 1639",330,-2663,52.2,1],["ROAD 1627",199,-2807,-31.5,1],["ROAD 1628",173,-2943,-45.5,1],["ROAD 1629",225,-2904,-37,1],["ROAD 1624",-27,-2928,22.4,1],["ROAD 1626",76,-2899,-68.5,1],["ROAD 5405",-127,-2277,89.3,1],["ROAD 5405",222,-1557,-38.7,1],["ROAD 5405",-109,-1992,64.6,1],["ROAD 1637",426,-2708,52.9,1],["AVENUE 23",-700,-2822,-87,1],["AVENUE 23",-720,-2403,-80.4,1],["ROAD 4871",-1126,-2440,76.7,1],["ROAD 4841",-896,-2982,-.2,1],["AVENUE 16",-159,-2845,.5,2],["AVENUE 16",307,-2818,-37.6,2],["DAR KULAIB AVENUE",-323,-2856,-6.3,2],["SHAIKH HAMAD AVENUE",-243,-2932,87.1,3],["SHAIKH HAMAD AVENUE",-160,-2512,76.5,3],["ROAD 5407",-48,-1545,82.7,1],["ROAD 5407",122,-1981,-40.7,1],["ROAD 5407",363,-1247,-3.8,1],["ROAD 5407",562,-1883,89.3,1],["ROAD 5409",196,-1963,-12.1,1],["ROAD 5417",386,-1867,75,1],["ROAD 5414",329,-1865,-.8,1],["ROAD 5418",479,-1815,85.4,1],["ROAD 5431",-131,-993,-89.7,1],["ROAD 5431",-358,-1237,.5,1],["ROAD 5431",307,-917,-.1,1],["ROAD 5431",740,-1937,48.8,1],["ROAD 5431",811,-1542,-75.4,1],["ROAD 5431",745,-1212,-80,1],["ROAD 5429",131,-1148,-89.1,1],["ROAD 5441",-649,-1065,-89.4,1],["ROAD 5441",-478,-789,50.6,1],["ROAD 5441",-486,-371,-87.5,1],["ROAD 5428",-894,-1226,.3,1],["ROAD 5428",-474,-1224,5.2,1],["GULF OF BAHRAIN AVENUE",-893,-153,0,2],["GULF OF BAHRAIN AVENUE",-473,-154,.2,2],["GULF OF BAHRAIN AVENUE",-53,-154,-.3,2],["GULF OF BAHRAIN AVENUE",367,-156,-.4,2],["ROAD 5445",167,-276,88.8,1],["ROAD 5445",659,-491,77.6,1],["ROAD 5646",-1625,-820,-.9,1],["ROAD 5643",-1497,-962,.5,1],["ROAD 5645",-1504,-839,89.1,1],["ROAD 5644",-1617,-941,89.5,1],["ROAD 6204",-500,-92,-88.6,2],["ROAD 6204",-1549,1433,12.4,2],["ROAD 6204",-1130,1437,0,2],["ROAD 6204",-710,1435,-1.2,2],["ROAD 6204",-527,834,-87.5,2],["ROAD 6204",-509,415,-87.8,2],["AVENUE 60",-88,1967,-66.7,1],["AVENUE 60",297,2013,60,1],["AVENUE 60",454,3018,65.2,1],["AVENUE 60",344,2754,65.1,1],["AVENUE 60",174,2372,64.2,1],["AVENUE 60",471,3312,-89.8,1],["AVENUE 60",955,4119,71.5,1],["AVENUE 60",950,3654,46,1],["AVENUE 60",758,3283,65.3,1],["ROAD 7625",1272,-2946,-77.5,1],["ROAD 7625",1947,-2480,64.4,1],["ROAD 7625",2291,-2346,-.3,1],["ROAD 7625",2160,-2837,89.8,1],["ROAD 7625",1037,-2355,77.1,1],["ROAD 7625",1182,-2691,-54.7,1],["ROAD 7625",2162,-2039,-66,1],["ROAD 7625",1753,-2022,.1,1],["ROAD 7625",1381,-1969,28,1],["SHAIKH KHALIFA BIN SALMAN HIGHWAY",689,-2841,76.9,5],["AVENUE 76",2658,-2657,78.3,2],["AVENUE 76",2623,-176,-89.7,2],["AVENUE 76",2623,-596,88.3,2],["AVENUE 76",2640,-1014,87.9,2],["AVENUE 76",2647,-1434,-85.6,2],["AVENUE 76",2680,-1852,-85.6,2],["AVENUE 76",2601,2008,-89.2,2],["AVENUE 76",2602,1588,-89.2,2],["AVENUE 76",2621,1168,-87.6,2],["AVENUE 76",2623,748,-89.9,2],["AVENUE 76",2625,328,90,2],["AVENUE 76",2653,3204,76.4,2],["AVENUE 76",2605,2789,-90,2],["AVENUE 76",2601,2369,-89.7,2],["AVENUE 76",2704,-2350,89.3,2],["ROAD 8525",2413,-1332,35.1,1],["ROAD 8525",2799,-974,-2.8,1],["ROAD 8525",3663,-685,7.8,1],["ROAD 8525",3264,-752,39.7,1],["GULF OF BAHRAIN AVENUE",916,-160,-.3,1],["ROAD 8544",2851,1236,3.6,1],["ROAD 8544",3259,1332,3.8,1],["ROAD 8544",3669,1375,25.5,1]],src:{osm:"OpenFreeMap planet 20261122_124456_pt (OpenStreetMap contributors, ODbL)",cpm:"",line:"bacinger/f1-circuits bh-2002 (MIT)",fit:"TracingInsights/2025 'Bahrain Grand Prix' \uC608\uC120 \uAC00\uC7A5 \uBE60\uB978 \uBC14\uD034 4\uAC1C(PIA 14\uB7A9, RUS 19\uB7A9, LEC 15\uB7A9, ANT 19\uB7A9)\uC758 \uC704\uCE58\uB97C \uB2EE\uC74C \uBCC0\uD658\uC73C\uB85C \uB9DE\uCDA4. \uD3C9\uADE0 \uC5B4\uAE0B\uB0A8 3.7 m, \uCD95\uCC99 0.9952",turns:"MultiViewer \uCF54\uB108 \uD45C\uC2DC \uC790\uB9AC(TracingInsights/2025 'Bahrain Grand Prix' \uC608\uC120 corners.json)\uB97C \uAC19\uC740 \uBCC0\uD658\uC73C\uB85C \uC62E\uACA8 \uC911\uC2EC\uC120\uC5D0 \uB0B4\uB9B0 \uB4A4 30 m \uC548 \uAD7D\uC74C \uAF2D\uC9D3\uC810\uC5D0 \uBD99\uC784",pit:"TracingInsights/2025 'Bahrain Grand Prix' \uC608\uC120 \uC778\uB7A9 \xB7 \uC544\uC6C3\uB7A9 16\uAC1C\uC758 \uD53C\uD2B8 \uC548 \uC704\uCE58 \uC911\uC559\uAC12(4 m \uCE78)"}};var Be={id:"bhr27",raceId:"f1-2027-1-bahraingrandprix",round:"R1",proj:{lon0:50.5102,lat0:26.0369,kxLat:26.0322},tz:{off:3,abbr:"AST",name:"\uBC14\uB808\uC778 \uC2DC\uAC04",utc:"UTC+3"},day0:[2027,2,12],days:[{d:"03.12",w:"\uAE08",en:"FRI"},{d:"03.13",w:"\uD1A0",en:"SAT"},{d:"03.14",w:"\uC77C",en:"SUN"}],title:"\uBC14\uB808\uC778 \uADF8\uB791\uD504\uB9AC",heroEn:"Formula 1 Gulf Air Bahrain Grand Prix 2027",markup:{aria:"\uBC14\uB808\uC778 \uC778\uD130\uB0B4\uC154\uB110 \uC11C\uD0B7 \uC9C0\uB3C4",circuit:"\uBC14\uB808\uC778 \uC778\uD130\uB0B4\uC154\uB110 \uC11C\uD0B7",dates:"03.12\u201314"},overtake:[],geoBox:[-492,1319,-498,1696],zones:null,spots:[{id:"main",name:"Main Grandstand",zone:null,xy:[-6.2,534.7],R:250,L:347,tags:["start","podium"],desc:"\uBA54\uC778 \uC9C1\uC120 \uC11C\uCABD, \uD53C\uD2B8 \uBE4C\uB529 \uB9DE\uC740\uD3B8\uC774\uC5D0\uC694. \uCD9C\uBC1C\uC120\uACFC \uACB0\uC2B9\uC120, \uD53C\uD2B8\uB808\uC778\uC774 \uC55E\uC5D0 \uC788\uC5B4\uC694."},{id:"t1",name:"Turn 1 Grandstand",zone:null,xy:[8.9,96.2],R:220,L:203,tags:[],desc:"\uBA54\uC778 \uC9C1\uC120 \uB05D, 1\uBC88 \uCF54\uB108\uB85C \uB4E4\uC5B4\uAC00\uB294 \uC790\uB9AC\uC608\uC694."},{id:"univ1",name:"University Grandstand 1",zone:null,xy:[184.7,-28.8],R:200,L:70,tags:[],desc:"2\uBC88\uACFC 3\uBC88 \uCF54\uB108 \uC0AC\uC774 \uBD81\uCABD\uC774\uC5D0\uC694."},{id:"univ2",name:"University Grandstand 2",zone:null,xy:[266.5,-25.7],R:200,L:69,tags:[],desc:"3\uBC88 \uCF54\uB108 \uBD81\uCABD\uC774\uC5D0\uC694."},{id:"univ3",name:"University Grandstand 3",zone:null,xy:[345.2,-23.1],R:200,L:69,tags:[],desc:"3\uBC88 \uCF54\uB108\uB97C \uB098\uC640 4\uBC88 \uCF54\uB108\uB85C \uAC00\uB294 \uC9C1\uC120 \uC606\uC774\uC5D0\uC694."},{id:"beyon",name:"Beyon Grandstand",zone:null,xy:[163.8,481.5],R:260,L:243,tags:[],desc:"\uD328\uB3C5 \uB3D9\uCABD\uC774\uC5D0\uC694. 10\uBC88 \uCF54\uB108\uB97C \uC9C0\uB098 11\uBC88 \uCF54\uB108\uB85C \uAC00\uB294 \uC9C1\uC120\uC744 \uB9C8\uC8FC \uBD10\uC694."},{id:"victory1",name:"Victory Grandstand 1",zone:null,xy:[239.7,1153.9],R:200,L:68,tags:[],desc:"13\uBC88 \uCF54\uB108\uC5D0\uC11C 14\uBC88 \uCF54\uB108\uB85C \uAC00\uB294 \uC9C1\uC120 \uC606\uC774\uC5D0\uC694."},{id:"victory2",name:"Victory Grandstand 2",zone:null,xy:[97.5,1229.1],R:200,L:70,tags:[],desc:"14\uBC88 \uCF54\uB108 \uBC14\uB85C \uC55E \uC9C1\uC120 \uC606\uC774\uC5D0\uC694."}],standOf:{main:"main",t1:"t1",univ1:"univ1",univ2:"univ2",univ3:"univ3",beyon:"beyon",victory1:"victory1",victory2:"victory2"},extraStands:[],stages:[],gates:[],gateDesc:()=>"",transit:{items:[],xy:{},layer:"\uAD50\uD1B5",kicker:"\uAD50\uD1B5",short:"\uAD50\uD1B5",near:"\uAD50\uD1B5\uACFC \uAC00\uAE4C\uC6B4",suffix:"",aria:" ",note:"",icon:"bus"},village:{items:[],label:"\uD32C \uC874",desc:""},landmarks:[{t:"\uC0AC\uD0A4\uB974 \uD0C0\uC6CC",xy:[134,159],r:1},{t:"\uD53C\uD2B8 \uBE4C\uB529",xy:[64,637],r:2},{t:"\uD328\uB3C5",xy:[112,470],r:3},{t:"\uB4DC\uB798\uADF8 \uC2A4\uD2B8\uB9BD",xy:[214,900],r:3},{t:"\uCE74\uD305 \uC11C\uD0B7",xy:[-330,1110],r:3}],track:[[0,"14:30","15:30","f1","Formula 1 \xB7 Practice 1","F1 \uC5F0\uC2B5 \uC8FC\uD589 1",""],[0,"18:30","19:14","f1","Formula 1 \xB7 Sprint Qualifying","F1 \uC2A4\uD504\uB9B0\uD2B8 \uC608\uC120",""],[1,"15:00","16:00","f1","Formula 1 \xB7 Sprint","F1 \uC2A4\uD504\uB9B0\uD2B8",""],[1,"19:00","20:00","f1","Formula 1 \xB7 Qualifying","F1 \uC608\uC120",""],[2,"18:00","20:00","f1","Formula 1 \xB7 Grand Prix","F1 \uADF8\uB791\uD504\uB9AC \uACB0\uC2B9","\uB05D\uB098\uB294 \uC2DC\uAC01 \uBBF8\uBC1C\uD45C \xB7 \uCD5C\uB300 2\uC2DC\uAC04 \uAE30\uC900",1]],acts:[],tba:[],quietTitles:[],series:{f1:{code:"F1",cls:"f1"}},tickets:[{id:"main",name:"Main Grandstand",zl:"",zones:null,seat:"main",sub:"\uBA54\uC778 \uC9C1\uC120 \xB7 \uCD9C\uBC1C\uC120\uACFC \uD53C\uD2B8 \uB9DE\uC740\uD3B8"},{id:"t1",name:"Turn 1 Grandstand",zl:"",zones:null,seat:"t1",sub:"\uBA54\uC778 \uC9C1\uC120 \uB05D \xB7 1\uBC88 \uCF54\uB108"},{id:"univ1",name:"University Grandstand 1",zl:"",zones:null,seat:"univ1",sub:"2~3\uBC88 \uCF54\uB108"},{id:"univ2",name:"University Grandstand 2",zl:"",zones:null,seat:"univ2",sub:"3\uBC88 \uCF54\uB108"},{id:"univ3",name:"University Grandstand 3",zl:"",zones:null,seat:"univ3",sub:"3\uBC88 \uCF54\uB108 \uB4A4 \uC9C1\uC120"},{id:"beyon",name:"Beyon Grandstand",zl:"",zones:null,seat:"beyon",sub:"10~11\uBC88 \uCF54\uB108 \uC0AC\uC774 \uC9C1\uC120"},{id:"victory1",name:"Victory Grandstand 1",zl:"",zones:null,seat:"victory1",sub:"13~14\uBC88 \uCF54\uB108 \uC0AC\uC774 \uC9C1\uC120"},{id:"victory2",name:"Victory Grandstand 2",zl:"",zones:null,seat:"victory2",sub:"14\uBC88 \uCF54\uB108 \uC55E"},{id:"none",name:"\uD2F0\uCF13 \uC5C6\uC74C \xB7 \uB458\uB7EC\uBCF4\uAE30",zl:"",zones:null,seat:null,sub:"\uC785\uC7A5 \uC81C\uD55C \uC5C6\uC774 \uBAA8\uB4E0 \uC7A5\uC18C\uB97C \uAC19\uC740 \uBC29\uC2DD\uC73C\uB85C \uBCF4\uC5EC\uC918\uC694"}],ticketSub:"\uB0B4 \uC790\uB9AC\uB97C \uC9C0\uB3C4\uC5D0 \uD45C\uC2DC\uD574\uC694. \uC5B8\uC81C\uB4E0 \uBC14\uAFC0 \uC218 \uC788\uC5B4\uC694.",ticketNote:"2027 \uD2F0\uCF13 \uC548\uB0B4\uB294 \uC544\uC9C1 \uB098\uC624\uC9C0 \uC54A\uC558\uC5B4\uC694. \uC9C0\uAE08 \uC11C\uD0B7\uC5D0 \uC788\uB294 \uAD00\uB78C\uC11D\uC744 \uBCF4\uC5EC \uC8FC\uACE0, \uC774\uB984\uC740 2025 \uACBD\uAE30 \uAE30\uC900\uC774\uC5D0\uC694.",tl:{from:780,to:1260,rows:[],names:{},trackTag:'<span class="stag f1">F1</span>'},turnEmpty:"\uC774 \uCF54\uB108 \uAC00\uAE4C\uC774\uC5D0 \uD45C\uC2DC\uB41C \uAD00\uB78C\uC11D\uC774 \uC5C6\uC5B4\uC694.",searchPh:"\uAD00\uB78C\uC11D, \uC138\uC158, \uCF54\uB108 \uBC88\uD638",quick:["Main Grandstand","Turn 1 Grandstand","Beyon Grandstand","\uACB0\uC2B9","\uC2A4\uD504\uB9B0\uD2B8","1\uBC88 \uCF54\uB108"],presets:[{d:0,t:"14:20",l:"\uC5F0\uC2B5 \uC8FC\uD589 1 \xB7 10\uBD84 \uC804"},{d:1,t:"15:20",l:"\uC2A4\uD504\uB9B0\uD2B8 \uC9C4\uD589 \uC911"},{d:1,t:"18:50",l:"\uC608\uC120 \xB7 10\uBD84 \uC804"},{d:2,t:"17:30",l:"\uACB0\uC2B9 \xB7 30\uBD84 \uC804"},{d:2,t:"18:50",l:"\uACB0\uC2B9 \uC9C4\uD589 \uC911"}],demoRange:[720,1439],amen:{},amenLegend:[],info:{title:"\uBC14\uB808\uC778 \uADF8\uB791\uD504\uB9AC \uC11C\uD0B7 \uB9F5",sub:"\uBC14\uB808\uC778 \uC778\uD130\uB0B4\uC154\uB110 \uC11C\uD0B7 \xB7 5.412km \xB7 15\uAC1C \uCF54\uB108 \xB7 \uC2DC\uACC4 \uBC29\uD5A5",src:[["\uD2B8\uB799 \uD615\uC0C1","bacinger/f1-circuits \uC88C\uD45C\uB97C \uC2E4\uCE21 \uBE44\uC728 \uADF8\uB300\uB85C \uC368\uC694 \xB7 MIT \uB77C\uC774\uC120\uC2A4. \uB2EC\uB9AC\uB294 \uBC29\uD5A5\uACFC \uACB0\uC2B9\uC120\uC740 F1 \uC704\uCE58 \uB370\uC774\uD130\uB85C \uB9DE\uCDC4\uC5B4\uC694 \xB7 FastF1, TracingInsights 2025 \uBC14\uB808\uC778 GP \uC608\uC120 \uAC00\uC7A5 \uBE60\uB978 \uBC14\uD034 4\uAC1C"],["\uCF54\uB108 \uBC88\uD638","F1 \uC704\uCE58 \uB370\uC774\uD130\uC758 \uCF54\uB108 \uD45C\uC2DC \xB7 MultiViewer \uAE30\uC900\uC774\uC5D0\uC694"],["\uD53C\uD2B8\uB808\uC778","\uAC19\uC740 \uC608\uC120\uC758 \uC778\uB7A9 \xB7 \uC544\uC6C3\uB7A9 \uC704\uCE58\uB97C \uBAA8\uC544 \uADF8\uB838\uC5B4\uC694. \uC9C4\uC785\uB85C\uC640 \uCD9C\uAD6C\uB85C \uB05D\uC740 \uC2E4\uC81C\uC640 \uBA87\uC2ED m \uB2E4\uB97C \uC218 \uC788\uC5B4\uC694"],["\uACB0\uC2B9\uC120 \xB7 \uCD9C\uBC1C\uC120","\uACB0\uC2B9\uC120\uC740 F1 \uB7A9 \uD0C0\uC774\uBC0D \uB77C\uC778 \uC790\uB9AC\uC608\uC694. \uCD9C\uBC1C\uC120\uC740 FIA\uAC00 \uBC1C\uD45C\uD55C \uACB0\uC2B9 \uAC70\uB9AC 308.238km\uC640 57\uBC14\uD034 \xD7 5.412km\uC758 \uCC28\uC774 246m\uB9CC\uD07C \uC55E\uC5D0 \uADF8\uB838\uC5B4\uC694"],["\uC138\uC158 \uC2DC\uAC04","formula1.com 2027 \uACBD\uAE30 \uD398\uC774\uC9C0 \uC2DC\uAC04\uD45C \uAE30\uC900\uC774\uC5D0\uC694. UTC\uB85C \uB098\uC628 \uC2DC\uAC01\uC744 \uD604\uC9C0 \uC2DC\uAC04\uC73C\uB85C \uBC14\uAFE8\uC5B4\uC694 \xB7 \uACB0\uC2B9 \uB05D \uC2DC\uAC01\uC740 \uBC1C\uD45C\uB418\uC9C0 \uC54A\uC544 \uCD5C\uB300 2\uC2DC\uAC04\uC73C\uB85C \uD45C\uC2DC\uD574\uC694 \xB7 \uBC14\uB014 \uC218 \uC788\uC5B4\uC694"],["\uAD00\uB78C\uC11D","OpenStreetMap\uC5D0 \uC62C\uB77C\uC628 \uAC74\uBB3C \uC724\uACFD\uACFC \uC790\uB9AC\uC608\uC694. \uC774\uB984\uC740 2025 \uACBD\uAE30 \uD2F0\uCF13 \uAE30\uC900\uC774\uACE0, 2027 \uAD00\uB78C \uC548\uB0B4\uB3C4\uAC00 \uB098\uC624\uBA74 \uB2E4\uC2DC \uB9DE\uCDB0\uC694"],["\uAC8C\uC774\uD2B8 \xB7 \uD3B8\uC758\uC2DC\uC124 \xB7 \uAD50\uD1B5","\uC544\uC9C1 \uC5C6\uC5B4\uC694. \uACF5\uC2DD \uAD00\uB78C \uC548\uB0B4\uB3C4\uB97C \uBC1B\uC73C\uBA74 \uB354\uD574\uC694"],["\uBC14\uD0D5 \uC9C0\uB3C4","\xA9 OpenStreetMap \uAE30\uC5EC\uC790 \xB7 ODbL"],["\uC54C\uB9BC","\uC774 \uD654\uBA74\uC744 \uC5F4\uC5B4 \uB450\uC5C8\uC744 \uB54C \uB2F4\uC740 \uC77C\uC815 \uC2DC\uC791 30\uBD84 \uC804\uC5D0 \uB5A0\uC694"]]}};var Ho=`/* \uB9CC\uB4E0 \uD30C\uC77C: src/styles/tokens.css\uB97C \uC9C0\uB3C4 \uD638\uC2A4\uD2B8 \uBC94\uC704\uB85C */
/* \uC81C\uD488 \uD1A0\uD070 \u2014 \uC571 \uC804\uCCB4\uC758 \uB2E8\uC77C \uCD9C\uCC98. \uAE30\uC900: \uD504\uB85C\uC81D\uD2B8 \uBB38\uC11C claude/ds-decisions.md (2026-10-27 \uD655\uC815, \uBE0C\uB79C\uB4DC 2.0 \uC81C\uD488 \uC801\uC6A9 \uAE30\uB85D).
   \uC778\uB77C\uC778 \uC2A4\uD0C0\uC77C \uD654\uBA74\uB3C4 primitives.jsx\uC758 TOKENS\uB97C \uAC70\uCCD0 \uC774 \uBCC0\uC218\uB97C \uC4F4\uB2E4. \uAC12\uC740 \uC5EC\uAE30\uC11C\uB9CC \uBC14\uAFBC\uB2E4. */

#cmhost,#cmhost[data-theme="dark"]{
  --bg:#07080B; --surface:#0E1015; --surface2:#14171E; --surface3:#1C2029;
  --line:rgba(255,255,255,.07); --line2:rgba(255,255,255,.13);
  --text:#F4F5F7; --text2:#A5A9B4; --text3:#7C818E;  /* QA 9: text3 #6B6F7B \u2192 \uB300\uBE44 4.5+ */
  --brand:#F2F4F7; --onbrand:#0B0C10;
  --signal:#FFD400; --signal-ink:#FFD400;
  --signal-line:rgba(255,212,0,.28); --signal-wash:rgba(255,212,0,.07);
  --f1:#E10600; --wec:#2E7DFF; --imsa:#14D19B; --wrc:#FF8A00; --gtwc:#A77BFF;
  --scrim:rgba(0,0,0,.6);
  --grid:rgba(255,255,255,.04);
  --cal-sun:#FF6B7A; --cal-sat:#6BA3FF;   /* \uB2EC\uB825 \uC77C\xB7\uD1A0 \uC22B\uC790(\uD55C\uAD6D \uAD00\uB840, \uACB0\uC815 11) */
  /* \uCE69\xB7\uBCF4\uC870 \uBC84\uD2BC \uBA74, \uC138\uADF8\uBA3C\uD2B8\uC5D0\uC11C \uACE0\uB978 \uCE78 (AI \uD2F0 \uC815\uB9AC 2026-10-29) */
  --fill:#1C2029; --seg-on:#2C313C; --seg-on-shadow:none;
  /* \uB5A0 \uC788\uB294 \uD0ED \uBC14: \uBD88\uD22C\uBA85 \uBA74 + \uC605\uC740 \uADF8\uB9BC\uC790(\uD750\uB9BC\xB7\uADF8\uB77C\uB370\uC774\uC158 \uC5C6\uC74C), \uACE0\uB978 \uD0ED\uC740 \uD55C \uB2E8\uACC4 \uBC1D\uC740 \uBA74 */
  --tabbar:#181B22; --tabbar-shadow:0 8px 24px rgba(0,0,0,.45); --tab-on:#2A2E38;
  --cal-tint:24%;   /* \uB370\uC2A4\uD06C\uD1B1 \uB2EC\uB825 \uB9C9\uB300: \uC2DC\uB9AC\uC988 \uC0C9\uC744 \uC774\uB9CC\uD07C\uB9CC \uC11E\uC740 \uBA74 */
  --heroscrim:linear-gradient(100deg,rgba(0,0,0,.72) 0%,rgba(0,0,0,.40) 48%,rgba(0,0,0,.18) 100%);
  --heroscrim-m:linear-gradient(180deg,rgba(0,0,0,.18) 0%,rgba(0,0,0,.45) 46%,rgba(0,0,0,.80) 80%);
  /* \uC22B\uC790\xB7\uB77C\uBCA8\uC6A9 \uC2A4\uD0DD. \uC11C\uCCB4\uB294 Pretendard \uD558\uB098\uB85C \uD1B5\uC77C\uD558\uACE0 \uC22B\uC790\uB9CC tnum\uC73C\uB85C \uACE0\uC815\uD3ED\uC744 \uC5BB\uB294\uB2E4. */
  --mono:"Pretendard Variable","Pretendard",-apple-system,"Apple SD Gothic Neo",system-ui,sans-serif;
}
#cmhost[data-theme="light"]{
  --bg:#F2F3F5; --surface:#FFFFFF; --surface2:#F7F8FA; --surface3:#EBEDF1;
  --line:rgba(16,18,24,.09); --line2:rgba(16,18,24,.16);
  --text:#14161C; --text2:#565B67; --text3:#6A6E78;  /* QA 9: text3 #878C99 \u2192 \uB300\uBE44 4.5+ */
  --brand:#14161C; --onbrand:#FFFFFF;
  --signal:#FFD400; --signal-ink:#8C6800;  /* QA 10: #916C00 \u2192 \uD398\uC774\uC9C0 \uBC30\uACBD \uC704\uC5D0\uC11C\uB3C4 4.5+ */
  --signal-line:rgba(145,108,0,.30); --signal-wash:rgba(255,212,0,.14);
  --f1:#C10500; --wec:#1C5FD1; --imsa:#00926A; --wrc:#C06400; --gtwc:#6F45CC;
  --scrim:rgba(20,22,28,.35);
  --grid:rgba(0,0,0,.04);
  --fill:#E6E8EC; --seg-on:#FFFFFF; --seg-on-shadow:0 1px 2px rgba(16,18,24,.12);
  --tabbar:#FFFFFF; --tabbar-shadow:0 6px 20px rgba(16,18,24,.12); --tab-on:#ECEEF1;
  --cal-tint:15%;
  /* \uC0AC\uC9C4 \uC704 \uC2A4\uD06C\uB9BC\uC740 \uD14C\uB9C8\uC640 \uBB34\uAD00\uD558\uAC8C \uAC19\uC740 \uAC12(:root \uC815\uC758)\uC744 \uC4F4\uB2E4 \u2014 \uB77C\uC774\uD2B8\uC5D0\uC11C \uD770 \uADF8\uB77C\uB370\uC774\uC158\uC740 \uC0AC\uC9C4\uC744 \uB0A0\uB9B0\uB2E4. */
}

/* ---------- HERO v2 : \uD654\uBA74\uC5D0\uC11C \uAC00\uC7A5 \uD070 \uAC83 = \uAC00\uC7A5 \uAE09\uD55C \uAC83 ---------- */
/* \uC0AC\uC9C4 \uC704 \uC2A4\uD06C\uB9BC\uC740 \uC911\uB9BD \uAC80\uC815 \uD558\uB098\uB85C. \uD14C\uB9C8\uBCC4\uB85C \uB098\uB204\uC9C0 \uC54A\uB294\uB2E4 (\uC0AC\uC9C4\uC740 \uD14C\uB9C8\uC640 \uBB34\uAD00). */
#cmhost{
  --h2scrim:linear-gradient(180deg,rgba(0,0,0,.22) 0%,rgba(0,0,0,.22) 30%,rgba(0,0,0,.86) 100%);
  --h2scrim-x:linear-gradient(95deg,rgba(0,0,0,.45) 0%,rgba(0,0,0,.18) 46%,rgba(0,0,0,0) 78%);
}

/* ---------- \uBAA8\uC591\xB7\uAE00\uC790\xB7\uD750\uB9BC (\uACB0\uC815 1\xB72\xB73\xB77\xB78) ---------- */
#cmhost{
  /* \uBAA8\uC11C\uB9AC: \uB2EB\uD78C \uC9D1\uD569. \uB9C9\uB300 \uB05D(1.5\xB72)\uACFC \uC6D0(50%)\uB9CC \uC608\uC678 */
  --r-tag:3px;     /* \uD0DC\uADF8\xB7\uBC30\uC9C0 */
  --r-sm:8px;      /* 36px \uC774\uD558 \uC791\uC740 \uCEE8\uD2B8\uB864, \uC21C\uC704 \uCE78 */
  --r-chip:10px;   /* \uCE69 \uAF34 \uCEE8\uD2B8\uB864\xB7\uC544\uC774\uCF58 \uD0C0\uC77C\xB7\uC2DC\uACC4 \uCE69 */
  --r-btn:12px;    /* \uBC84\uD2BC\xB7\uC138\uADF8\uBA3C\uD2B8 */
  --r-card:14px;   /* \uBB36\uC74C \uADF8\uB987 (\uBA74\uB9CC, \uD14C\uB450\uB9AC \uC5C6\uC74C \u2014 \uACB0\uC815 1 \uAC1C\uC815) */
  --r-sheet:18px;  /* \uC2DC\uD2B8\xB7\uD788\uC5B4\uB85C\xB7\uB5A0 \uC788\uB294 \uD0ED \uBC14 */
  --r-pill:999px;
  /* \uAE00\uC790 \uD06C\uAE30: 7\uB2E8\uACC4 12\xB713\xB715\xB717\xB720\xB728\xB740 (AI \uD2F0 \uC815\uB9AC 2026-10-29, ds-decisions \uACB0\uC815 3 \uAC1C\uC815).
     \uCD5C\uC18C 12px \u2014 \uC0AC\uC9C4 \uCD9C\uCC98 11px\uB9CC \uC608\uC678. 0.5px \uB2E8\uC704\uB294 \uC4F0\uC9C0 \uC54A\uB294\uB2E4. \uC61B \uC774\uB984\uC740 \uC0C8 \uB2E8\uACC4\uB85C \uC774\uC5B4 \uB454\uB2E4. */
  --fs-caption:12px; --fs-meta:13px; --fs-body:15px; --fs-row:17px; --fs-section:20px; --fs-screen:28px; --fs-display:40px;
  --fs-credit:11px;
  --fs-tag:12px; --fs-label:12px; --fs-data:13px; --fs-card:17px; --fs-time:17px; --fs-title:20px;
  --fs-hero:28px; --fs-hero-d:40px; --fs-clock:20px; --fs-clock-d:20px;
  /* \uC790\uAC04: 0. \uD070 \uC81C\uBAA9\uB9CC -0.02em. \uB300\uBB38\uC790 \uB77C\uBCA8\uC5D0 \uC790\uAC04\uC744 \uB354\uD558\uC9C0 \uC54A\uB294\uB2E4 (\uACB0\uC815 7 \uAC1C\uC815) */
  --track-label:0;
  /* \uD750\uB9BC: \uC9C0\uB09C \uACBD\uAE30\xB7\uCDE8\uC18C\xB7\uAD00\uC2EC \uBC16 \uD589\uC740 \uC774 \uAC12 \uD558\uB098 */
  --dim:.65;
}

/* ---------- \uBAA8\uC158 \uD1A0\uD070. \uBAA8\uB4E0 transition/animation\uC740 \uC774 \uAC12\uB9CC \uC4F4\uB2E4 (\uAC1C\uBCC4 \uCEF4\uD3EC\uB10C\uD2B8\uC5D0 \uC22B\uC790 \uC9C1\uC811 \uAE08\uC9C0). ---------- */
#cmhost{
  --dur-press:110ms;   /* \uB204\uB984\xB7\uD638\uBC84 */
  --dur-state:180ms;   /* \uD1A0\uAE00, \uC791\uC740 \uC0C1\uD0DC \uBCC0\uD654 */
  --dur-move:260ms;    /* \uD654\uBA74 \uC804\uD658, \uB4DC\uB85C\uC5B4 */
  --dur-sheet:340ms;   /* \uC2DC\uD2B8\uAC00 \uD06C\uAC8C \uC774\uB3D9\uD560 \uB54C */
  --ease-out:cubic-bezier(.2,.8,.25,1);   /* \uC9C4\uC785 */
  --ease-in:cubic-bezier(.4,0,1,1);       /* \uD1F4\uC7A5 */
  --ease-std:cubic-bezier(.4,0,.2,1);     /* \uADF8 \uC678 */
  --ease-pop:cubic-bezier(.34,1.3,.64,1); /* \uB418\uD290. \uC800\uC7A5/\uC54C\uB9BC \uD655\uC778\uC5D0\uB9CC */
}

/* \uC6C0\uC9C1\uC784 \uC904\uC774\uAE30 \uC124\uC815\uC744 \uCF20 \uC0AC\uC6A9\uC790\uC5D0\uAC8C\uB294 \uBAA8\uB4E0 \uBAA8\uC158\uC744 \uC0AC\uC2E4\uC0C1 \uB048\uB2E4. */
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{
    animation-duration:.01ms !important; animation-iteration-count:1 !important;
    transition-duration:.01ms !important; scroll-behavior:auto !important;
  }
}
`;var Wo=`/* Live circuit map \u2014 generated by tools/map-css.py from the prototype, re-based on the product DS.
   AI \uD2F0 \uC815\uB9AC(M1\xB7T4\xB7T5, 2026-10-29): \uAE00\uC790 \uCD5C\uC18C 12px, \uB300\uBB38\uC790 \uBCC0\uD658\xB7\uB113\uC740 \uC790\uAC04 \uC5C6\uC74C(\uC9C0\uB3C4 \uC704 \uBB3C\xB7\uB3C4\uB85C \uC774\uB984\uB9CC \uC9C0\uB3C4 \uAD00\uC2B5\uC73C\uB85C \uB454\uB2E4),
   \uC0C1\uD0DC\uB294 \uD14C\uB450\uB9AC \uC54C\uC57D \uB300\uC2E0 \uAE00\uC790(\uC9C4\uD589 \uC911\uB9CC \uB178\uB791 \uC810), \uD070 \uC22B\uC790 46 \u2192 28. */

/* map-only materials & cartography, on top of the product tokens (tokens.css). Light values follow [data-theme]. */
#cm{
  --font:"Pretendard Variable","Pretendard",-apple-system,"Apple SD Gothic Neo",system-ui,sans-serif;
  --glass:rgba(14,16,21,.74);--glass-hi:rgba(255,255,255,.07);--glass-line:rgba(255,255,255,.09);
  --elev:0 12px 32px rgba(0,0,0,.5),0 2px 6px rgba(0,0,0,.35);--elev-s:0 4px 14px rgba(0,0,0,.4);
  --land:#07080B;--dots:rgba(242,244,247,.06);--grid-dot:rgba(242,244,247,.06);--water:#11141A;--shore:rgba(255,255,255,.06);
  --park:rgba(244,245,247,.025);--bldg:#171A21;--bldg-line:rgba(255,255,255,.06);
  --stand:#4B505B;--stand-lock:#262A32;--trk-case:#000;--trk:#8E939E;--trk-hi:#F4F5F7;--pitlane:#3C414B;
  --halo:rgba(7,8,11,.92);--seg-bg:rgba(255,255,255,.04);
  --safe-t:env(safe-area-inset-top,0px);--safe-b:env(safe-area-inset-bottom,0px);--gut:16px;
  position:fixed;inset:0;z-index:90;color:var(--text);font-family:var(--font);font-size:15px;line-height:1.5;
  word-break:keep-all;overflow-wrap:anywhere;-webkit-font-smoothing:antialiased;
}
[data-theme="light"] #cm{
  --glass:rgba(255,255,255,.8);--glass-hi:rgba(255,255,255,.6);--glass-line:rgba(16,18,24,.08);
  --elev:0 12px 32px rgba(16,18,24,.14),0 2px 6px rgba(16,18,24,.08);--elev-s:0 4px 14px rgba(16,18,24,.12);
  --land:#F2F3F5;--dots:rgba(20,22,28,.07);--grid-dot:rgba(20,22,28,.07);--water:#E2E5EA;--shore:rgba(16,18,24,.08);
  --park:rgba(20,22,28,.03);--bldg:#E6E8EC;--bldg-line:rgba(16,18,24,.1);
  --stand:#9DA1AA;--stand-lock:#D7DAE0;--trk-case:#FFFFFF;--trk:#6A6E78;--trk-hi:#14161C;--pitlane:#B3B7BF;
  --halo:rgba(242,243,245,.95);--seg-bg:rgba(0,0,0,.04);
}
#cm *{box-sizing:border-box;margin:0;padding:0}
#cm button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent;text-align:inherit}
#cm input{font:inherit;color:inherit}
#cm svg{display:block}
#cm b,#cm strong{font-weight:700}
#cm :focus-visible{outline:2px solid var(--text);outline-offset:2px;border-radius:8px}
#cm .tlive{display:inline-flex;align-items:center;gap:5px;margin-top:4px;font-size:12px;font-weight:600;color:var(--text);white-space:nowrap}
#cm .row .tm .tlive{display:flex;width:fit-content;margin:4px 0 0 auto}
#cm .tlive::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--signal)}
/* exit (new): back chevron inside the capsule on mobile, labelled back link on desktop */
#cm .cap-x{position:absolute;left:var(--gut);top:calc(var(--safe-t) + 10px);z-index:2;width:40px;height:62px;display:grid;place-items:center;color:var(--text);border-radius:14px 0 0 14px}
#cm .cap-x::after{content:"";position:absolute;right:0;top:12px;bottom:12px;width:1px;background:var(--glass-line)}
#cm .cap-x:active{background:color-mix(in srgb,var(--text) 8%,transparent);transform:none}
#cm .exit-d{display:inline-flex;align-items:center;gap:4px;min-height:44px;padding:0 10px 0 4px;margin-left:-8px;border-radius:10px;font-size:13px;font-weight:600;color:var(--text2)}
#cm .exit-d .t{max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media (hover:hover){ #cm .exit-d:hover{color:var(--text);opacity:1} }
@media (min-width:900px){ #cm .cap-x{display:none} }
#cm .tnum{font-variant-numeric:tabular-nums;font-feature-settings:"tnum" 1}
#cm .lbl{font-size:12px;font-weight:600;letter-spacing:0;line-height:1.3}
#cm .ico{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}
#cm .ico.s{width:14px;height:14px}
#cm .ico.l{width:20px;height:20px}
#cm span>.ico, #cm p>.ico, #cm b>.ico, #cm small>.ico{display:inline-block;vertical-align:-2px}
#cm .press{transition:transform var(--dur-press) var(--ease-std)}
#cm .press:active{transform:scale(.96)}


#cm .glass{background:var(--glass);-webkit-backdrop-filter:blur(22px) saturate(1.5);backdrop-filter:blur(22px) saturate(1.5);border:1px solid var(--glass-line);box-shadow:var(--elev-s),inset 0 1px 0 var(--glass-hi)}


#cm .sym{display:block;fill:currentColor}
#cm .lr{display:inline-flex;align-items:center;gap:var(--lr-g,3px);flex:none}
#cm .lr i{width:var(--lr-d,5px);height:var(--lr-d,5px);border-radius:50%;background:color-mix(in srgb,var(--text) 22%,transparent)}
#cm .lr i.on{background:var(--text)}
#cm .lr.soon i, #cm .lr.soon i.on{background:var(--signal)}
#cm .lr.live i{background:color-mix(in srgb,var(--signal) 22%,transparent)}
#cm .lr.m{--lr-d:6px;--lr-g:3px}
#cm .lr.s{--lr-d:5px;--lr-g:2px}
#cm .stag{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;letter-spacing:0;line-height:1;white-space:nowrap;font-variant-numeric:tabular-nums}
#cm .stag::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--text3)}
#cm .stag.f1::before{background:var(--f1)}
#cm .stag .rd{color:var(--text3);font-weight:500;letter-spacing:0;margin-left:-1px}
#cm .st{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;line-height:1.3;color:var(--text2);white-space:nowrap}
#cm .st.live{color:var(--text)}
#cm .st.live::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--signal)}
#cm .st.next{color:var(--text)}
#cm .st.done{color:var(--text3)}
#cm .st .ico{width:9px;height:9px;stroke-width:2.6}
#cm .sh{display:flex;align-items:baseline;gap:12px;margin:0 0 10px;min-height:20px}

#cm .sh h2{font-size:17px;font-weight:700;letter-spacing:-.01em;line-height:1.35}
#cm .sh .aux{margin-left:auto;font-size:12px;color:var(--text3);font-weight:500;white-space:nowrap}
#cm .sh .aux button{color:var(--text2);font-weight:600;min-height:32px}
#cm .tz{font-feature-settings:"tnum","case";display:inline-flex;align-items:flex-start;font-weight:700;letter-spacing:-.02em;line-height:.9;font-variant-numeric:tabular-nums;font-feature-settings:"tnum" 1}
#cm .tz small{font-size:max(12px,.3em);font-weight:600;letter-spacing:0;color:var(--text3);margin-left:.25em;line-height:1}

#cm .btn{position:relative;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:0 18px;border-radius:12px;font-size:13px;font-weight:700;letter-spacing:-.01em;border:1px solid var(--line2);color:var(--text);background:transparent;white-space:nowrap;transition:transform var(--dur-press) var(--ease-std),background var(--dur-state) var(--ease-std),opacity var(--dur-state)}
#cm .btn:active{transform:scale(.96)}
#cm .btn.pri{background:var(--brand);color:var(--onbrand);border-color:transparent}
#cm .btn.ghost{border-color:var(--line);background:var(--surface2)}
#cm .btn.sm{min-height:34px;padding:0 12px;font-size:12px;border-radius:10px}
#cm .btn.sm::after{content:"";position:absolute;inset:-5px}
#cm .btn.flex{flex:1}
#cm .btn[aria-pressed="true"] .ico{fill:currentColor}
#cm .link{display:inline-flex;align-items:center;min-height:44px;padding:0 8px;font-size:13px;font-weight:700;color:var(--text2);text-decoration:underline;text-underline-offset:3px}
#cm .chip{position:relative;height:34px;flex:none;display:inline-flex;align-items:center;gap:6px;padding:0 12px;border-radius:999px;background:transparent;box-shadow:inset 0 0 0 1px var(--line2);font-size:12px;font-weight:700;color:var(--text2);white-space:nowrap;transition:background var(--dur-state) var(--ease-std),color var(--dur-state) var(--ease-std)}
#cm .chip::after{content:"";position:absolute;inset:-5px -2px}
#cm .chip[aria-pressed="true"]{background:var(--text);color:var(--bg);box-shadow:none}


#cm .app{position:fixed;inset:0}
#cm #mapwrap{position:absolute;inset:0;background:var(--land);overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab}
#cm #mapwrap.dragging{cursor:grabbing}
#cm #map, #cm #ov{position:absolute;inset:0;width:100%;height:100%}
#cm #ov{pointer-events:none}
#cm #pins{position:absolute;inset:0;pointer-events:none;transform-origin:0 0}
#cm .m-land{fill:var(--land)}
#cm .m-dots-c{fill:var(--dots)}
#cm .m-water{fill:var(--water);stroke:var(--shore);stroke-width:1;vector-effect:non-scaling-stroke}
#cm .m-river{fill:none;stroke:var(--water);stroke-width:44;stroke-linecap:round;stroke-linejoin:round}
#cm .m-park{fill:var(--park)}
#cm .m-bldg{fill:var(--bldg);stroke:var(--bldg-line);stroke-width:1;vector-effect:non-scaling-stroke}
#cm .m-bridge{fill:none;stroke:var(--bldg);stroke-width:10;stroke-linecap:round}
#cm .m-stand{fill:var(--stand);transition:fill var(--dur-state) var(--ease-std)}
#cm .m-stand.lock{fill:var(--stand-lock)}
#cm .m-stand.seat, #cm .m-stand.sel{fill:var(--text)}
#cm .t-case{fill:none;stroke:var(--trk-case);stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
#cm .t-main{fill:none;stroke:var(--trk);stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
#cm .t-pit{fill:none;stroke:var(--pitlane);stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke;stroke-dasharray:1 5}
#cm .t-hi{fill:none;stroke:var(--trk-hi);stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
#cm .t-wedge{fill:var(--text);opacity:.07;stroke:none}
#cm .t-live{fill:none;stroke:var(--signal);stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
#cm .t-route{fill:none;stroke:var(--text);stroke-width:2.5;stroke-linecap:round;vector-effect:non-scaling-stroke;stroke-dasharray:.1 7}
#cm .ov-chev{fill:none;stroke:var(--land);stroke-linecap:round;stroke-linejoin:round;opacity:.85}
#cm .ov-sf-a{stroke:#fff}
#cm .ov-sf-b{stroke:#000}


#cm .pin{position:absolute;left:0;top:0;pointer-events:auto;will-change:transform;display:flex;align-items:center;transform-origin:0 0}
#cm .pin[hidden]{display:none}
#cm .pin .b{position:relative;display:grid;place-items:center;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;background:var(--surface2);color:var(--text);box-shadow:0 0 0 1px var(--line2),0 3px 10px rgba(0,0,0,.35);transition:transform var(--dur-state) var(--ease-out),background var(--dur-state)}
#cm .pin .b::after{content:"";position:absolute;inset:-7px;border-radius:50%}
#cm .pin .b .ico{width:15px;height:15px}
#cm .pin .lb{position:absolute;left:16px;top:-9px;white-space:nowrap;font-size:12px;font-weight:600;font-feature-settings:"tnum";line-height:18px;letter-spacing:-.01em;color:var(--text);text-shadow:0 0 2px var(--halo),0 0 3px var(--halo),0 0 6px var(--halo),0 0 10px var(--halo);pointer-events:none}
#cm .pin .lb small{display:block;font-size:12px;font-weight:500;color:var(--text2);line-height:12px;letter-spacing:0}
#cm .pin .lb.off{opacity:0}
#cm .pin.lock .b{opacity:.5}
#cm .pin.lock .lb{opacity:.6}
#cm .pin.lock .lb.off{opacity:0}
#cm .pin .lk{position:absolute;right:-4px;bottom:-4px;width:14px;height:14px;border-radius:50%;background:var(--surface3);box-shadow:0 0 0 1.5px var(--land);display:grid;place-items:center;color:var(--text2)}
#cm .pin .lk .ico{width:8px;height:8px;stroke-width:2.6}
#cm .pin.live .b{background:var(--signal);color:#14161C;box-shadow:0 0 0 1px rgba(0,0,0,.2),0 3px 12px rgba(0,0,0,.35)}
#cm .pin .tg{display:inline-flex;align-items:center;height:14px;padding:0 4px;border-radius:3px;font-size:12px;font-weight:700;letter-spacing:0;margin-right:5px;vertical-align:1px;text-shadow:none;line-height:1}
#cm .pin .tg.tl{color:var(--signal-ink);border:1px solid var(--signal-line);background:var(--bg)}
#cm .pin .tg.tn{color:var(--text);border:1px solid var(--line2);background:var(--bg);letter-spacing:0;font-size:12px;font-variant-numeric:tabular-nums}
#cm .pin.sel .b{transform:scale(1.18);background:var(--text);color:var(--bg);box-shadow:0 0 0 3px var(--bg),0 6px 18px rgba(0,0,0,.45)}
#cm .pin.live.sel .b{background:var(--signal);color:#14161C;box-shadow:0 0 0 3px var(--bg),0 0 0 5px var(--signal),0 6px 18px rgba(0,0,0,.45)}
#cm .pin.sel .lb{font-weight:700}

#cm .pin.k-spot .b{width:40px;height:40px;margin:-20px 0 0 -20px;background:none;box-shadow:none;opacity:1}
#cm .pin.k-spot .b::after{inset:0}
#cm .pin.k-spot .lb{font-size:12px;font-weight:600;letter-spacing:0;color:var(--text2)}
#cm .pin.k-spot.seat .lb, #cm .pin.k-spot.sel .lb{color:var(--text)}
#cm .pin.k-spot .lb .me-tag{display:inline-flex;align-items:center;height:15px;padding:0 5px;margin-right:5px;border-radius:3px;background:var(--text);color:var(--bg);font-size:12px;letter-spacing:0;text-shadow:none;vertical-align:1px}
#cm .pin.k-gate .b{width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:var(--r-tag);color:var(--text3);background:var(--surface)}
#cm .pin.k-gate .b .ico{width:11px;height:11px}
#cm .pin.k-gate .lb{font-size:12px;color:var(--text3);font-weight:600}
#cm .pin.k-village .b{width:26px;height:26px;margin:-13px 0 0 -13px}
#cm .pin.k-village .b .ico{width:13px;height:13px}
#cm .pin.k-mrt .b{width:auto;height:20px;margin:-10px 0 0 -10px;padding:0 6px 0 4px;gap:3px;display:flex;border-radius:var(--r-tag);background:var(--surface);font-size:12px;font-weight:700;letter-spacing:0;color:var(--text);font-variant-numeric:tabular-nums}
#cm .pin.k-mrt .b .ico{width:11px;height:11px;color:var(--text2)}
#cm .pin.k-mrt .lb{font-size:12px;font-weight:600;color:var(--text2)}
#cm .mrt-c{display:inline-grid;place-items:center;min-width:28px;height:18px;padding:0 4px;border-radius:var(--r-tag);background:var(--surface3);font-size:12px;font-weight:700;color:var(--text);letter-spacing:0;font-variant-numeric:tabular-nums;line-height:1}
#cm .pin.k-turn .b{width:18px;height:18px;margin:-9px 0 0 -9px;background:var(--land);box-shadow:0 0 0 1.5px var(--trk);font-size:12px;font-weight:700;font-variant-numeric:tabular-nums;color:var(--text2)}
#cm .pin.k-turn .b::after{inset:-10px}
#cm .pin.k-turn.ot .b{box-shadow:0 0 0 1.5px var(--text);color:var(--text)}
#cm .pin.k-turn.vis .b, #cm .pin.k-turn.sel .b{background:var(--text);color:var(--bg);box-shadow:0 0 0 1.5px var(--text)}
#cm .pin.k-lm{pointer-events:none}
#cm .pin.k-lm .lb{position:static;color:var(--text3);font-size:12px;font-weight:500;transform:translate(-50%,-50%);letter-spacing:0}
#cm .pin.k-lm.water .lb{font-size:10px;font-weight:700;letter-spacing:.32em;text-transform:uppercase;color:color-mix(in srgb,var(--text3) 80%,transparent)}
#cm .pin.k-sf .lb{position:static;transform:translate(10px,-50%);font-size:12px;font-weight:700;letter-spacing:0;color:var(--text2)}
#cm .pin.k-live .lb{position:static;transform:translate(-50%,-150%);display:flex;align-items:center;gap:8px;color:var(--signal-ink);text-shadow:none;height:32px;padding:0 14px 0 10px;border-radius:var(--r-pill);font-size:13px;font-weight:600;background:var(--glass);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);border:1px solid var(--signal-line);box-shadow:var(--elev-s)}
#cm .pin.k-me{pointer-events:auto}
#cm .me{position:absolute;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:var(--text);border:3px solid var(--bg);box-shadow:0 0 0 7px color-mix(in srgb,var(--text) 16%,transparent),0 4px 12px rgba(0,0,0,.4)}
#cm #pins.compact .pin.k-stage:not(.live):not(.sel) .b, #cm #pins.compact .pin.k-village:not(.sel) .b{width:12px;height:12px;margin:-6px 0 0 -6px;background:var(--text2);box-shadow:0 0 0 2px var(--land)}
#cm #pins.compact .pin.k-stage:not(.live):not(.sel) .b{background:var(--text)}
#cm #pins.compact .pin:not(.live):not(.sel) .b>.ico, #cm #pins.compact .pin:not(.live):not(.sel) .b>.lk{display:none}
#cm #pins.compact .pin.live .b{width:24px;height:24px;margin:-12px 0 0 -12px}
#cm #pins.compact .pin.live .b .ico{width:12px;height:12px}
#cm #pins.compact .pin:not(.live):not(.sel) .lb small{display:none}
#cm #pins.compact .pin.k-stage:not(.live):not(.sel) .lb, #cm #pins.compact .pin.k-village:not(.sel) .lb{font-size:12px;left:10px}


#cm .mapui{position:absolute;inset:0;pointer-events:none;z-index:10}
#cm .mapui>*{pointer-events:auto}
#cm .cap{position:absolute;left:var(--gut);top:calc(var(--safe-t) + 10px);max-width:calc(100% - var(--gut)*2 - 92px);display:flex;flex-direction:column;gap:5px;padding:10px 12px 10px 44px;border-radius:14px;text-align:left;transition:transform var(--dur-press) var(--ease-std),opacity var(--dur-state) var(--ease-std)}
#cm .cap:active{transform:scale(.985)}
#cm .cap .r1{display:flex;align-items:center;gap:8px;min-width:0}
#cm .cap .r1 .sym{width:19px;height:10px;flex:none;color:var(--text)}
#cm .cap .r1 b{font-size:15px;font-weight:700;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#cm .cap .r2{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:600;color:var(--text2);white-space:nowrap;min-width:0}
#cm .cap .r2 span{overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums}
#cm .cap.soon .r2, #cm .cap.live .r2{color:var(--signal-ink)}
#cm .tbar{position:absolute;right:var(--gut);top:calc(var(--safe-t) + 10px);display:flex;gap:6px;transition:opacity var(--dur-state) var(--ease-std)}
#cm .rbtn{position:relative;width:40px;height:40px;margin-top:2px;border-radius:12px;display:grid;place-items:center;color:var(--text);transition:transform var(--dur-press) var(--ease-std)}
#cm .rbtn::after{content:"";position:absolute;inset:-2px}
#cm .rbtn:active{transform:scale(.9)}
#cm .rbtn .zt{position:absolute;bottom:-3px;right:-3px;min-width:20px;height:16px;padding:0 4px;border-radius:8px;background:var(--text);color:var(--bg);font-size:12px;font-weight:700;letter-spacing:0;display:grid;place-items:center;box-shadow:0 0 0 2px var(--bg)}
#cm #ctrl{position:absolute;right:var(--gut);display:flex;flex-direction:column;gap:10px;transition:opacity var(--dur-state) var(--ease-std)}
#cm .cgrp{display:flex;flex-direction:column;border-radius:14px;overflow:hidden}
#cm .cgrp button{width:44px;height:44px;display:grid;place-items:center;color:var(--text);transition:background var(--dur-press) var(--ease-std)}
#cm .cgrp button:active{background:var(--surface3);transform:none}
#cm .cgrp button[aria-pressed="true"]{color:var(--text)}
#cm .cgrp button+button{border-top:1px solid var(--line)}
#cm .cgrp.zoom{display:none}
#cm #clock{position:absolute;left:var(--gut);height:34px;display:inline-flex;align-items:center;gap:7px;padding:0 6px 0 12px;border-radius:10px;font-size:12px;font-weight:600;font-feature-settings:"tnum";white-space:nowrap;transition:transform var(--dur-press) var(--ease-std),opacity var(--dur-state) var(--ease-std)}
#cm #clock:active{transform:scale(.96)}
#cm #clock .lamp{width:6px;height:6px;border-radius:50%;background:var(--text)}
#cm #clock .t{font-variant-numeric:tabular-nums;font-weight:700}
#cm #clock .z{font-size:12px;font-weight:700;letter-spacing:0;color:var(--text3)}
#cm #clock .demo{font-size:12px;font-weight:700;letter-spacing:0;height:22px;display:inline-flex;align-items:center;padding:0 7px;border-radius:var(--r-tag);background:var(--surface3);color:var(--text2)}
#cm #scale{position:absolute;display:flex;flex-direction:column;align-items:flex-start;gap:3px;font-size:12px;font-weight:600;color:var(--text2);text-shadow:0 0 3px var(--halo),0 0 6px var(--halo);font-variant-numeric:tabular-nums;opacity:0;transition:opacity var(--dur-move) var(--ease-std);pointer-events:none!important}
#cm #scale.on{opacity:1}
#cm #scale i{display:block;height:5px;border:1.5px solid var(--text2);border-top:0}
#cm #layerpop{position:absolute;right:calc(var(--gut) + 54px);width:232px;border-radius:14px;padding:6px;opacity:0;transform:translateX(8px) scale(.98);transform-origin:right bottom;pointer-events:none;transition:opacity var(--dur-state) var(--ease-std),transform var(--dur-state) var(--ease-out)}
#cm #layerpop.on{opacity:1;transform:none;pointer-events:auto}
#cm #layerpop .hd{padding:8px 10px 6px;color:var(--text3)}
#cm .tg-row{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:0 10px;border-radius:10px;font-size:13px;font-weight:600;text-align:left}
#cm .tg-row:active{background:var(--surface3)}
#cm .tg-row .ico{color:var(--text2)}
#cm .tg-row .sw{margin-left:auto}
#cm .sw{position:relative;width:38px;height:22px;border-radius:var(--r-pill);background:color-mix(in srgb,var(--text) 18%,transparent);flex:none;transition:background var(--dur-state) var(--ease-std)}
#cm .sw::after{content:"";position:absolute;top:2px;left:2px;width:18px;height:18px;border-radius:50%;background:var(--text2);box-shadow:0 1px 3px rgba(0,0,0,.3);transition:transform var(--dur-state) var(--ease-out)}
#cm [aria-checked="true"] .sw{background:var(--text)}
#cm [aria-checked="true"] .sw::after{transform:translateX(16px);background:var(--bg)}
#cm #toast{position:absolute;left:50%;top:calc(var(--safe-t) + 92px);transform:translate(-50%,-8px);opacity:0;pointer-events:none;width:min(420px,calc(100% - var(--gut)*2));transition:opacity var(--dur-state) var(--ease-std),transform var(--dur-state) var(--ease-out);z-index:40}
#cm #toast.on{opacity:1;transform:translate(-50%,0);pointer-events:auto}
#cm .tst{display:flex;gap:12px;align-items:center;padding:10px 6px 10px 14px;border-radius:14px;box-shadow:var(--elev)}
#cm .tst .ti{width:32px;height:32px;border-radius:10px;background:var(--surface3);display:grid;place-items:center;flex:none}
#cm .tst .ti.sg{background:var(--signal);color:#14161C}
#cm .tst .tx{flex:1;min-width:0;font-size:13px;line-height:1.4}
#cm .tst .tx b{display:block;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#cm .tst .tx span{color:var(--text2);font-size:12px}
#cm .tst .lbl{color:var(--text3);font-size:12px;display:block;margin-bottom:2px}
#cm .tst .lbl.sg{color:var(--signal-ink)}
#cm .tst .x{width:40px;height:44px;display:grid;place-items:center;color:var(--text3);flex:none}
#cm .place-bar{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(28px + var(--safe-b));z-index:45;display:none;align-items:center;gap:8px;padding:6px 6px 6px 18px;border-radius:999px;box-shadow:var(--elev);font-size:13px;font-weight:600;white-space:nowrap}
#cm .app.placing .place-bar{display:flex}
#cm .cross{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;pointer-events:none;display:none;z-index:9;color:var(--text)}
#cm .app.placing .cross{display:block}
#cm .app.placing #sheet{transform:translateY(100%)!important}
#cm .app.placing #ctrl, #cm .app.placing #clock, #cm .app.placing .tbar, #cm .app.placing .cap, #cm .app.placing #layerpop{opacity:0;pointer-events:none}


#cm #sheet{position:absolute;left:0;right:0;bottom:0;z-index:20;background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(1.6);backdrop-filter:blur(30px) saturate(1.6);border-top-left-radius:18px;border-top-right-radius:18px;box-shadow:0 -1px 0 var(--glass-line),0 -12px 40px rgba(0,0,0,.35);display:flex;flex-direction:column;height:calc(100% - var(--safe-t) - 12px);transform:translateY(calc(100% - var(--peek)));transition:transform var(--dur-sheet) var(--ease-out);--peek:212px}
#cm #sheet::before{content:"";position:absolute;inset:0;border-radius:inherit;background:var(--surface);opacity:.55;pointer-events:none;z-index:-1}
#cm #sheet.half{transform:translateY(46%)}
#cm #sheet.full{transform:translateY(0)}
#cm #sheet::before{transition:opacity var(--dur-sheet) var(--ease-out)}
#cm #sheet.full::before{opacity:.94}
#cm .app:has(#sheet.full) .cap, #cm .app:has(#sheet.full) .tbar, #cm .app:has(#sheet.full) #ctrl, #cm .app:has(#sheet.full) #clock{opacity:0;pointer-events:none}
#cm #sheet.nodrag{transition:none}
#cm .grip{flex:none;height:22px;display:grid;place-items:center;cursor:grab;touch-action:none}
#cm .grip span{width:38px;height:5px;border-radius:3px;background:color-mix(in srgb,var(--text) 22%,transparent)}
#cm .sheet-hd{display:none}
#cm .tabs{flex:none;position:relative;display:flex;align-items:center;gap:8px;padding:2px var(--gut) 12px;touch-action:none}
#cm .seg-tabs{position:relative;flex:1;display:flex;padding:3px;border-radius:12px;background:var(--seg-bg);box-shadow:inset 0 0 0 1px var(--line)}
#cm .seg-tabs .thumb{position:absolute;top:3px;bottom:3px;left:3px;border-radius:var(--r-chip);background:var(--text);transition:transform var(--dur-sheet) var(--ease-out),width var(--dur-sheet) var(--ease-out)}
#cm .tab{position:relative;z-index:1;flex:1;height:38px;font-size:13px;font-weight:700;letter-spacing:-.005em;color:var(--text2);text-align:center;white-space:nowrap;transition:color var(--dur-state) var(--ease-std)}
#cm .tab[aria-selected="true"]{color:var(--bg)}
#cm .tab .bdg{display:inline-grid;place-items:center;min-width:16px;height:16px;padding:0 4px;margin-left:4px;border-radius:8px;background:currentColor;font-size:12px;font-weight:700;color:var(--text3);vertical-align:1px;font-variant-numeric:tabular-nums}
#cm .tabs .srch{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;color:var(--text2);background:var(--seg-bg);box-shadow:inset 0 0 0 1px var(--line);flex:none}
#cm .body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:6px var(--gut) calc(40px + var(--safe-b));scrollbar-width:none}
#cm .body::-webkit-scrollbar{display:none}
#cm .view.anim{animation:fadein var(--dur-state) var(--ease-out)}
@keyframes fadein{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}

#cm .sec{margin-top:30px}
#cm .sec:first-child{margin-top:0}
#cm .note{font-size:12px;color:var(--text3);margin-top:14px;line-height:1.6}
#cm .note b{color:var(--text2);font-weight:600}


#cm .hero{position:relative;border-radius:18px;background:var(--surface2);padding:18px 18px 16px;overflow:hidden}
#cm .hero::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 0 1px 0 var(--glass-hi),inset 0 0 0 1px var(--line)}
#cm .hero.live::after{box-shadow:inset 0 1px 0 var(--glass-hi),inset 0 0 0 1px color-mix(in srgb,var(--signal) 55%,transparent)}
#cm .hero .top{display:flex;align-items:center;gap:8px;min-height:16px}
#cm .hero .top .sp{flex:1}
#cm .hero .ttl{font-size:20px;font-weight:700;letter-spacing:-.01em;line-height:1.3;margin-top:12px}
#cm .hero .en{font-size:12px;color:var(--text3);margin-top:3px}
#cm .hero .main{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-top:18px}
#cm .hero .main .lbl{color:var(--text2);font-size:13px;font-weight:600;display:block;margin-bottom:6px}
#cm .hero .tz{font-size:28px;letter-spacing:-.02em}
#cm .hero .mt{width:112px;height:70px;flex:none;margin-bottom:2px}
#cm .prog{height:4px;border-radius:2px;background:color-mix(in srgb,var(--text) 12%,transparent);overflow:hidden}
#cm .prog i{display:block;height:100%;background:var(--signal);border-radius:2px}
#cm .hero .prog{margin-top:18px}
#cm .stats{display:grid;grid-template-columns:repeat(var(--n,3),1fr);margin-top:16px;padding-top:14px;border-top:1px solid var(--line)}
#cm .stats>div{min-width:0;padding-right:10px}
#cm .stats>div+div{padding-left:12px;border-left:1px solid var(--line)}
#cm .stats .k{display:block;font-size:12px;color:var(--text3);white-space:nowrap}
#cm .stats .v{display:block;font-size:15px;font-weight:700;letter-spacing:-.015em;margin-top:3px;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#cm .stats .v small{font-size:12px;font-weight:600;color:var(--text3);margin-left:2px}
#cm .hero .acts{display:flex;align-items:center;gap:10px;margin-top:16px}
#cm .hint{display:flex;align-items:center;gap:10px;margin-top:14px;padding:12px 14px;border-radius:14px;background:color-mix(in srgb,var(--text) 5%,transparent);font-size:13px;color:var(--text2);line-height:1.45;text-align:left;width:100%}
#cm .hint>.ico{color:var(--text)}
#cm .hint b{color:var(--text);font-weight:700}
#cm button.hint .ico:last-child{margin-left:auto;color:var(--text3)}


#cm .grp{border-radius:14px;background:var(--surface2);overflow:hidden;position:relative}
#cm .grp::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 0 0 0 1px var(--line)}
#cm .row{position:relative;display:flex;align-items:center;padding:0 6px 0 16px}
#cm .row+.row::before, #cm .pl-con+.row::before, #cm .row+.pl-con::before{content:"";position:absolute;top:0;left:16px;right:0;height:1px;background:var(--line)}
#cm .row .main{flex:1;min-width:0;display:flex;align-items:center;gap:12px;min-height:62px;padding:11px 0;text-align:left}
#cm .row .bar{width:3px;height:28px;border-radius:2px;flex:none;background:color-mix(in srgb,var(--text) 14%,transparent)}
#cm .row .bar.f1{background:var(--f1)}
#cm .row .bar.pcca, #cm .row .bar.cer{background:var(--text3)}
#cm .row .tx{flex:1;min-width:0}
#cm .row .tx b{display:block;font-size:15px;font-weight:600;letter-spacing:-.01em;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#cm .row .tx .m{display:block;font-size:12px;color:var(--text3);line-height:1.45;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
#cm .row .tm{flex:none;text-align:right;font-size:17px;font-weight:700;letter-spacing:-.01em;font-variant-numeric:tabular-nums;font-feature-settings:"tnum","case";line-height:1.1}
#cm .row .tm small{display:block;font-size:12px;font-weight:500;color:var(--text3);letter-spacing:0;margin-top:4px}
#cm .row .tm .st{display:flex;width:fit-content;margin:5px 0 0 auto}
#cm .row.next .tm{color:var(--text)}
#cm .row.next .tx b::after{content:"\uB2E4\uC74C";margin-left:8px;font-size:12px;font-weight:600;color:var(--text);vertical-align:1px}
#cm .row.live{background:var(--signal-wash)}
#cm .row.live .tm{color:var(--signal-ink)}
#cm .row.past .tx, #cm .row.past .tm, #cm .row.past .bar{opacity:.4}
#cm .star{position:relative;width:44px;height:44px;display:grid;place-items:center;flex:none;color:var(--text3);margin-left:4px}
#cm .star .ico{width:17px;height:17px}
#cm .star[aria-pressed="true"]{color:var(--text)}
#cm .star[aria-pressed="true"] .ico{fill:currentColor}
#cm .more{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;min-height:48px;font-size:13px;font-weight:600;color:var(--text2);position:relative}
#cm .more::before{content:"";position:absolute;top:0;left:16px;right:0;height:1px;background:var(--line)}


#cm .hs{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 calc(var(--gut) * -1);padding:2px var(--gut) 4px;scroll-padding:var(--gut);scrollbar-width:none}
#cm .hs::-webkit-scrollbar{display:none}
#cm .lv{position:relative;flex:none;width:224px;scroll-snap-align:start;text-align:left;background:var(--surface2);border-radius:14px;padding:16px;transition:transform var(--dur-press) var(--ease-std)}
#cm .lv::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 0 0 0 1px var(--line)}
#cm .lv:active{transform:scale(.985)}
#cm .lv .hd{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--text3);white-space:nowrap;overflow:hidden}
#cm .lv .hd .sp{flex:1}
#cm .lv .ar{font-size:17px;font-weight:700;letter-spacing:-.02em;margin-top:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#cm .lv .prog{margin-top:12px}
#cm .lv .ft{display:flex;align-items:center;gap:6px;margin-top:9px;font-size:12px;color:var(--text2);font-variant-numeric:tabular-nums}
#cm .lv .ft .sp{flex:1}
#cm .lv.lock .ar, #cm .lv.lock .ft{opacity:.6}
#cm .lv.lock .prog i{background:var(--text3)}


#cm .ic{width:38px;height:38px;flex:none;display:grid;place-items:center;border-radius:10px;background:var(--surface3);color:var(--text)}
#cm .ic.rd{border-radius:50%}
#cm .ic.live{background:var(--signal);color:#14161C}
#cm .ic.inv{background:var(--brand);color:var(--onbrand)}
#cm .zb{display:inline-flex;align-items:center;gap:3px;height:18px;padding:0 6px;border-radius:var(--r-tag);background:color-mix(in srgb,var(--text) 8%,transparent);font-size:12px;font-weight:600;letter-spacing:0;color:var(--text2);vertical-align:1px;white-space:nowrap;line-height:1}
#cm .zb.ok{color:var(--text)}
#cm .zb.no{background:transparent;box-shadow:inset 0 0 0 1px var(--line2);color:var(--text3)}
#cm .zb .ico{width:9px;height:9px;stroke-width:2.6}
#cm .tchip{position:relative;display:inline-grid;place-items:center;min-width:28px;height:22px;padding:0 7px;border-radius:var(--r-pill);background:color-mix(in srgb,var(--text) 8%,transparent);font-size:12px;font-weight:700;font-variant-numeric:tabular-nums;color:var(--text)}
#cm button.tchip::after{content:"";position:absolute;inset:-11px -6px}
#cm .empty{position:relative;text-align:center;padding:36px 16px 12px;color:var(--text2);font-size:13px;line-height:1.6;border-radius:14px;background:var(--surface2);overflow:hidden}
#cm .empty::before{content:"";position:absolute;inset:0;background-image:radial-gradient(circle at center,var(--grid-dot) 0 2.1px,transparent 2.6px);background-size:12px 12px;-webkit-mask-image:linear-gradient(180deg,#000,transparent 70%);mask-image:linear-gradient(180deg,#000,transparent 70%)}
#cm .empty>*{position:relative}
#cm .empty .sym{width:44px;height:23px;margin:0 auto 16px;color:var(--text3)}
#cm .empty b{display:block;color:var(--text);font-size:15px;font-weight:700;letter-spacing:-.02em;margin-bottom:6px}
#cm .empty .acts{display:flex;justify-content:center;gap:8px;margin-top:18px;padding-bottom:8px}
#cm .seg{position:relative;display:flex;padding:3px;border-radius:12px;background:var(--seg-bg);box-shadow:inset 0 0 0 1px var(--line)}
#cm .seg button{position:relative;z-index:1;flex:1;height:38px;border-radius:var(--r-chip);font-size:13px;font-weight:700;color:var(--text2);text-align:center;white-space:nowrap;font-variant-numeric:tabular-nums;transition:color var(--dur-state) var(--ease-std),background var(--dur-state) var(--ease-std)}
#cm .seg button[aria-selected="true"]{background:var(--text);color:var(--bg)}
#cm .seg button .dt{font-size:12px;font-weight:600;opacity:.75;margin-right:5px}
#cm .seg button .td{display:inline-block;width:4px;height:4px;border-radius:50%;background:currentColor;margin-left:5px;vertical-align:2px}


#cm .mt .a{fill:none;stroke:color-mix(in srgb,var(--text) 26%,transparent);stroke-width:2.2;stroke-linejoin:round}
#cm .mt .h{fill:none;stroke:var(--text);stroke-width:3.6;stroke-linecap:round;stroke-linejoin:round}
#cm .mt .lv{fill:none;stroke:var(--signal);stroke-width:2.6;stroke-linejoin:round}
#cm .mt .d{fill:var(--text)}
#cm .mt .sf{fill:var(--text3)}


#cm .tl{position:relative;margin:16px calc(var(--gut) * -1) 0;border-radius:0}
#cm .tl-sc{overflow-x:auto;overflow-y:hidden;scrollbar-width:none}
#cm .tl-sc::-webkit-scrollbar{display:none}
#cm .tl-in{position:relative}
#cm .tl-hd{position:relative;height:34px}
#cm .tl-hd>span{position:absolute;top:10px;font-size:12px;font-weight:600;color:var(--text3);transform:translateX(-50%);font-variant-numeric:tabular-nums}
#cm .tl-row{position:relative;height:66px}
#cm .tl-gl{position:absolute;top:0;bottom:0;width:1px;background:var(--line)}
#cm .tl-gl.h{background:color-mix(in srgb,var(--text) 4%,transparent)}
#cm .tl-lab{position:sticky;left:0;z-index:3;width:104px;height:100%;padding:8px 10px 8px var(--gut);background:linear-gradient(90deg,var(--surface) 86%,transparent);display:flex;flex-direction:column;justify-content:center;gap:5px;text-align:left}
#cm .tl-lab b{font-size:13px;font-weight:700;line-height:1.2;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;letter-spacing:-.01em}
#cm .tl-lab .zb, #cm .tl-lab .stag{align-self:flex-start}
#cm .tl-hd .tl-lab{height:34px;justify-content:center}
#cm .blk{position:absolute;top:6px;bottom:6px;border-radius:10px;background:var(--surface2);padding:6px 10px;text-align:left;overflow:clip;display:flex;flex-direction:column;justify-content:center;min-width:6px;transition:transform var(--dur-press) var(--ease-std)}
#cm .blk.open{-webkit-mask-image:linear-gradient(90deg,#000 60%,transparent);mask-image:linear-gradient(90deg,#000 60%,transparent)}   /* end time not published */
#cm .blk::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px var(--line);pointer-events:none}
#cm .blk:active{transform:scale(.985)}
#cm .blk .bi{display:flex;flex-direction:column;min-width:0;transform:translateX(var(--sh,0px));width:calc(100% - var(--sh,0px))}
#cm .blk b{font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.25;letter-spacing:-.01em;padding-right:12px}
#cm .blk .m{font-size:12px;color:var(--text3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums;margin-top:2px}
#cm .blk.f1{box-shadow:inset 3px 0 0 var(--f1)}
#cm .blk.pcca, #cm .blk.cer{box-shadow:inset 3px 0 0 var(--text3)}
#cm .blk.saved::after{box-shadow:inset 0 0 0 1.5px var(--text)}
#cm .blk.tiny .bi{opacity:0}
#cm .blk .sv{position:absolute;top:7px;right:7px;width:10px;height:10px;fill:currentColor;stroke:none;color:var(--text)}
#cm .blk.past{opacity:.38}
#cm .blk.live{background:linear-gradient(var(--signal-wash),var(--signal-wash)),var(--surface2)}
#cm .blk.live::after{box-shadow:inset 0 0 0 1.5px var(--signal)}
#cm .blk.live .m{color:var(--signal-ink)}
#cm .blk.lock{background:transparent}
#cm .blk.lock::after{box-shadow:inset 0 0 0 1px var(--line2)}
#cm .blk.lock b, #cm .blk.lock .m{opacity:.6}
#cm .nowl{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:var(--signal);z-index:2;pointer-events:none}
#cm .nowl::before{content:attr(data-t);position:absolute;top:-26px;left:50%;transform:translateX(-50%);background:var(--signal);color:#14161C;font-size:12px;font-weight:700;padding:3px 6px;border-radius:var(--r-tag);font-variant-numeric:tabular-nums;line-height:1.1;white-space:nowrap}


#cm .intents{display:flex;gap:6px;overflow-x:auto;margin:0 calc(var(--gut) * -1);padding:2px var(--gut);scrollbar-width:none}
#cm .intents::-webkit-scrollbar{display:none}
#cm .spot{position:relative;display:flex;gap:14px;align-items:center;width:100%;text-align:left;padding:14px 14px 14px 14px}
#cm .spot+.spot::before{content:"";position:absolute;top:0;left:14px;right:0;height:1px;background:var(--line)}
#cm .spot .mt{width:68px;height:44px;flex:none}
#cm .spot .tx{flex:1;min-width:0}
#cm .spot .nm{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:15px;font-weight:700;letter-spacing:-.02em;line-height:1.3}
#cm .spot .tx p{font-size:12px;color:var(--text2);margin-top:3px;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#cm .spot .tx p b{color:var(--text);font-weight:600}
#cm .spot .rt{flex:none;text-align:right;font-size:12px;color:var(--text3);font-variant-numeric:tabular-nums;line-height:1.3;min-width:36px}
#cm .spot .rt b{display:block;font-size:17px;color:var(--text);font-weight:700;letter-spacing:-.02em}
#cm .spot .rt.tns{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:4px;max-width:50px;min-width:0}
#cm .spot .rt.tns i{font-style:normal;width:23px;height:23px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:700;color:var(--text);box-shadow:inset 0 0 0 1.5px var(--text2);letter-spacing:-.02em}
#cm .spot.lock .tx, #cm .spot.lock .mt, #cm .spot.lock .rt{opacity:.55}
#cm .seat-card{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:14px 12px 14px 14px;border-radius:14px;background:var(--surface2);position:relative}
#cm .seat-card::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 0 0 0 1px var(--line)}
#cm .seat-card .mt{width:68px;height:44px;flex:none}
#cm .seat-card .tx{flex:1;min-width:0}
#cm .seat-card .tx .lbl{color:var(--text3);font-size:12px;display:block;margin-bottom:4px}
#cm .seat-card .tx b{display:flex;gap:6px;align-items:center;font-size:17px;font-weight:700;letter-spacing:-.02em}
#cm .seat-card .tx span.m{display:block;font-size:12px;color:var(--text2);margin-top:2px}
#cm .seat-card>.ico{color:var(--text3)}


#cm .pl-con{position:relative;display:flex;align-items:center;gap:8px;min-height:36px;padding:6px 16px 6px 58px;font-size:12px;color:var(--text3);font-variant-numeric:tabular-nums}
#cm .pl-con .ico{color:var(--text3);width:13px;height:13px}
#cm .pl-con.warn{color:var(--text);font-weight:600}
#cm .pl-con.warn .ico{color:var(--text)}


#cm .pc-hd{position:relative;padding-right:48px}
#cm .pc-hd .kicker{display:flex;align-items:center;gap:6px;color:var(--text3);font-size:12px;font-weight:600}
#cm .pc-hd h3{font-size:28px;font-weight:700;letter-spacing:-.02em;line-height:1.2;margin-top:6px}
#cm .pc-hd p{font-size:13px;color:var(--text2);margin-top:6px;display:flex;gap:6px;align-items:center;flex-wrap:wrap}
#cm .dt-nav{display:flex;align-items:center;margin:-8px 0 2px -10px}
#cm .dt-nav .bk{display:inline-flex;align-items:center;gap:2px;height:40px;padding:0 8px;font-size:13px;font-weight:600;color:var(--text2)}
#cm .dt-x{position:absolute;top:-2px;right:-4px;width:38px;height:38px;border-radius:10px;display:grid;place-items:center;color:var(--text2);background:var(--surface2);box-shadow:inset 0 0 0 1px var(--line)}
#cm .dt-x::after{content:"";position:absolute;inset:-3px}
#cm .dt-x:active{transform:scale(.9)}
#cm .dt-x .ico{width:15px;height:15px}
#cm .tiles{display:grid;grid-template-columns:repeat(var(--n,3),1fr);gap:8px;margin-top:18px}
#cm .tile{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-height:62px;padding:8px 6px;border-radius:14px;background:var(--surface2);font-size:12px;font-weight:600;color:var(--text);text-align:center;transition:transform var(--dur-press) var(--ease-std);line-height:1.25}
#cm .tile::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 0 0 0 1px var(--line)}
#cm .tile:active{transform:scale(.96)}
#cm .tile small{font-size:12px;font-weight:500;color:var(--text3)}
#cm .tile.pri{background:var(--brand);color:var(--onbrand)}
#cm .tile.pri::after{box-shadow:none}
#cm .tile.pri small{color:color-mix(in srgb,var(--onbrand) 65%,transparent)}
#cm .tile[aria-pressed="true"] .ico{fill:currentColor}
#cm .tile[disabled]{opacity:.45}
#cm .pc-map{position:relative;margin-top:16px;border-radius:14px;background:var(--surface2);padding:14px 16px;display:flex;gap:16px;align-items:center}
#cm .pc-map::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 0 0 0 1px var(--line)}
#cm .pc-map .mt{width:132px;height:84px;flex:none}
#cm .pc-map .tx{flex:1;min-width:0}
#cm .pc-map .tx .lbl{color:var(--text3);font-size:12px;display:block}
#cm .pc-map .tx b{display:block;font-size:17px;font-weight:700;letter-spacing:-.02em;margin-top:6px}
#cm .pc-map .tx span{display:block;font-size:12px;color:var(--text2);margin-top:3px}
#cm .pc-map .tx .tcs{display:flex;gap:5px;flex-wrap:wrap;margin-top:8px}
#cm .desc{font-size:15px;color:var(--text2);margin-top:16px;line-height:1.65}
#cm .kv .gi{display:flex;align-items:center;gap:12px;min-height:54px;padding:10px 12px 10px 16px;width:100%;text-align:left;position:relative}
#cm .kv .gi+.gi::before{content:"";position:absolute;top:0;left:16px;right:0;height:1px;background:var(--line)}
#cm .kv .k{width:78px;flex:none;font-size:12px;color:var(--text3)}
#cm .kv .v{flex:1;min-width:0;font-size:15px;font-weight:600;letter-spacing:-.01em;line-height:1.4}
#cm .kv .v small{display:block;font-size:12px;color:var(--text3);font-weight:400;letter-spacing:0;margin-top:1px}
#cm .kv .go{color:var(--text3)}
#cm .acc{display:flex;gap:10px;align-items:center;margin-top:14px;padding:11px 14px;border-radius:14px;background:color-mix(in srgb,var(--text) 5%,transparent);font-size:13px;line-height:1.45;color:var(--text2)}
#cm .acc>.ico{color:var(--text)}
#cm .acc.no{background:transparent;box-shadow:inset 0 0 0 1px var(--line2)}
#cm .acc.warn{color:var(--text)}
#cm .approx{font-size:12px;color:var(--text3);margin-top:16px;display:flex;gap:6px;align-items:flex-start;line-height:1.55}
#cm .approx .ico{width:13px;height:13px;margin-top:2px}


#cm .sbox{display:flex;align-items:center;gap:8px;height:46px;padding:0 2px 0 14px;border-radius:12px;background:var(--surface2);box-shadow:inset 0 0 0 1px var(--line)}
#cm .sbox:focus-within{box-shadow:inset 0 0 0 1.5px var(--text)}
#cm .sbox>.ico{color:var(--text3)}
#cm .sbox input{flex:1;min-width:0;background:none;border:0;outline:0;font-size:15px;height:100%}
#cm .sbox input::placeholder{color:var(--text3)}
#cm .sbox input::-webkit-search-cancel-button{display:none}
#cm .sbox .clr{width:44px;height:44px;display:grid;place-items:center;color:var(--text3)}
#cm .sgrp{margin:26px 0 0}
#cm .qchips{display:flex;gap:6px;flex-wrap:wrap}


#cm #modal{position:fixed;inset:0;z-index:60;display:none}
#cm #modal.on{display:block}
#cm #modal .scrim{position:absolute;inset:0;background:var(--scrim);animation:fade var(--dur-state) var(--ease-std)}
@keyframes fade{from{opacity:0}}
#cm #modal .dlg{position:absolute;left:0;right:0;bottom:0;max-height:92%;overflow-y:auto;background:var(--surface);border-top-left-radius:18px;border-top-right-radius:18px;padding:8px 20px calc(24px + var(--safe-b));box-shadow:0 -12px 40px rgba(0,0,0,.4);animation:up var(--dur-sheet) var(--ease-out);scrollbar-width:none}
#cm #dlg:focus{outline:none}
@keyframes up{from{transform:translateY(48px);opacity:0}}
#cm .dlg .gp{display:grid;place-items:center;height:20px}
#cm .dlg .gp span{width:38px;height:5px;border-radius:3px;background:color-mix(in srgb,var(--text) 22%,transparent)}
#cm .dlg h3{font-size:20px;font-weight:700;letter-spacing:-.02em;line-height:1.25;margin-top:10px}
#cm .dlg .sub{font-size:15px;color:var(--text2);margin-top:6px;line-height:1.55}
#cm .dlg .head{display:flex;align-items:center;gap:10px;color:var(--text);margin-top:10px}
#cm .dlg .head .sym{width:19px;height:10px}
#cm .dlg .head .lbl{color:var(--text3);font-size:12px}
#cm .dlg .head+h3{margin-top:12px}
#cm .opts{margin-top:18px}
#cm .opt{position:relative;display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:14px 16px;min-height:68px;transition:background var(--dur-state)}
#cm .opt+.opt::before{content:"";position:absolute;top:0;left:16px;right:0;height:1px;background:var(--line)}
#cm .opt .tx{flex:1;min-width:0}
#cm .opt .tx b{display:flex;gap:7px;align-items:center;font-size:17px;font-weight:700;letter-spacing:-.015em}
#cm .opt .tx span{display:block;font-size:13px;color:var(--text2);margin-top:3px}
#cm .opt .rd{position:relative;width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--line2);flex:none;transition:background var(--dur-state) var(--ease-std),box-shadow var(--dur-state) var(--ease-std)}
#cm .opt[aria-checked="true"] .rd{background:var(--text);box-shadow:none}
#cm .opt[aria-checked="true"] .rd::after{content:"";position:absolute;left:7px;top:5px;width:5px;height:9px;border:solid var(--bg);border-width:0 2.5px 2.5px 0;transform:rotate(45deg)}
#cm .dlg .acts{display:flex;gap:8px;margin-top:20px}
#cm .rng{width:100%;margin:18px 0 4px;accent-color:var(--text);height:32px}
#cm .rng-l{display:flex;justify-content:space-between;font-size:12px;color:var(--text3);font-variant-numeric:tabular-nums}
#cm .big-t{margin-top:18px;display:flex;align-items:flex-end;gap:14px}
#cm .big-t .d{font-size:15px;font-weight:600;color:var(--text2);padding-bottom:6px;font-variant-numeric:tabular-nums}
#cm .big-t .tz{font-size:40px;letter-spacing:-.02em}
#cm .pre{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#cm .pre button{position:relative;text-align:left;padding:12px 14px;min-height:62px;border-radius:14px;background:var(--surface2);font-size:12px;color:var(--text2);line-height:1.4;transition:transform var(--dur-press) var(--ease-std)}
#cm .pre button::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 0 0 0 1px var(--line)}
#cm .pre button:active{transform:scale(.985)}
#cm .pre button b{display:block;font-size:15px;color:var(--text);font-weight:700;font-variant-numeric:tabular-nums;margin-bottom:2px}
#cm .dlg .sh{margin-top:26px}
#cm .src{list-style:none;font-size:13px;color:var(--text2)}
#cm .src li{position:relative;padding:12px 16px;line-height:1.5}
#cm .src li+li::before{content:"";position:absolute;top:0;left:16px;right:0;height:1px;background:var(--line)}
#cm .src li b{color:var(--text);font-weight:700;display:block;font-size:13px;margin-bottom:1px}



















@media (min-width:900px){
  #cm{--pw:440px;--gut:20px}
  #cm #mapwrap, #cm .mapui{left:var(--pw)}
  #cm .cap, #cm .tbar{display:none}
  #cm #sheet{top:0;left:0;width:var(--pw);right:auto;height:auto;transform:none!important;border-radius:0;transition:none;box-shadow:1px 0 0 var(--line);background:var(--surface);-webkit-backdrop-filter:none;backdrop-filter:none}
  #cm #sheet::before{display:none}
  #cm .grip{display:none}
  #cm .sheet-hd{display:block;flex:none;padding:22px var(--gut) 16px}
  #cm .sheet-hd .r0{display:flex;align-items:center;gap:10px}
  #cm .sheet-hd .r0 .sym{width:19px;height:10px;color:var(--text)}
  #cm .sheet-hd .r0 .lbl{color:var(--text3);font-size:12px}
  #cm .sheet-hd .r0 .sp{flex:1}
  #cm .sheet-hd h1{font-size:20px;font-weight:700;letter-spacing:-.01em;line-height:1.3;margin-top:14px}
  #cm .sheet-hd .sub{display:flex;align-items:center;gap:8px;margin-top:6px;font-size:12px;color:var(--text3)}
  #cm .sheet-hd .sub .tnum{color:var(--text2)}
  #cm .sheet-hd .hb{display:flex;gap:8px}
  #cm .sheet-hd .hb .rbtn{width:38px;height:38px;margin:0;border-radius:10px;background:var(--surface2);box-shadow:inset 0 0 0 1px var(--line)}
  #cm .sheet-hd .hb .rbtn::after{content:"";position:absolute;inset:-3px}
  #cm .sheet-hd .status{display:flex;align-items:center;gap:10px;margin-top:16px}
  #cm .sheet-hd .status .lchip{flex:1;min-width:0}
  #cm .lchip{position:relative;height:32px;display:flex;align-items:center;gap:8px;padding:0 14px 0 10px;border-radius:var(--r-pill);background:transparent;box-shadow:inset 0 0 0 1px var(--line2);font-size:13px;font-weight:600;color:var(--text2);font-feature-settings:"tnum","case";white-space:nowrap;overflow:hidden}
  #cm .lchip span{overflow:hidden;text-overflow:ellipsis}
  #cm .lchip.soon, #cm .lchip.live{color:var(--signal-ink);background:var(--signal-wash);box-shadow:inset 0 0 0 1px var(--signal-line)}
  #cm .sheet-hd #clock-d{height:32px;display:inline-flex;align-items:center;gap:7px;padding:0 6px 0 10px;border-radius:10px;background:transparent;box-shadow:inset 0 0 0 1px var(--line);font-size:12px;font-weight:600;white-space:nowrap;font-feature-settings:"tnum"}
  #cm #clock-d .lamp{width:6px;height:6px;border-radius:50%;background:var(--text)}
  #cm #clock-d .t{font-weight:700;font-variant-numeric:tabular-nums}
  #cm #clock-d .z{font-size:12px;font-weight:700;letter-spacing:0;color:var(--text3)}
  #cm #clock-d .demo{font-size:12px;font-weight:700;letter-spacing:0;height:22px;display:inline-flex;align-items:center;padding:0 7px;border-radius:var(--r-tag);background:var(--surface3);color:var(--text2)}
  #cm #clock{display:none}
  #cm .tabs{padding:0 var(--gut) 14px}
  #cm .body{padding:4px var(--gut) 40px}
  #cm #ctrl{top:20px!important;bottom:auto!important;right:20px}
  #cm .cgrp.zoom{display:flex}
  #cm #layerpop{top:20px!important;bottom:auto!important;transform-origin:right top}
  #cm #scale{left:24px!important;bottom:24px!important;top:auto!important}
  #cm #toast{top:20px}
  #cm #modal .dlg{left:50%;right:auto;bottom:auto;top:50%;width:480px;transform:translate(-50%,-50%);border-radius:18px;animation:pop var(--dur-sheet) var(--ease-out)}
  @keyframes pop{from{opacity:0;transform:translate(-50%,-48%)}}
  #cm .dlg .gp{display:none}
  #cm .place-bar{left:50%}
}
@media (min-width:1180px){ #cm{--pw:480px} }
@media (min-width:1440px){ #cm{--pw:560px;--gut:24px} }

#cm .mt path, #cm .mt circle{vector-effect:non-scaling-stroke}
@media (min-width:900px){ #cm .app:has(#sheet.full) #ctrl{opacity:1;pointer-events:auto} }
`;var Go=`/* \uC11C\uD0B7 \uB9F5 \uBC14\uD0D5 \uC9C0\uB3C4 \u2014 \uC2E4\uCE21(OpenStreetMap) \uBC14\uD0D5 + \uACF5\uC2DD \uC11C\uD0B7 \uD30C\uD06C \uB9F5\uC758 \uD589\uC0AC \uBC30\uCE58.
   \uBE0C\uB79C\uB4DC \uC6D0\uCE59: \uC5B4\uB450\uC6B4 \uBB34\uB300 \uC704 \uBB34\uCC44\uC0C9 \uACC4\uC870, \uC2E0\uD638(\uB178\uB791)\uB294 \uC9C4\uD589 \uC911\uC5D0\uB9CC. \uC9C0\uB3C4 \uC7AC\uB8CC\uB294 #cm \uC548\uC5D0\uC11C\uB9CC \uC4F4\uB2E4.
   \uD3ED\uC740 \uC9C0\uB3C4 \uB2E8\uC704(m) \u2014 \uD655\uB300\uD558\uBA74 \uC2E4\uC81C \uB3C4\uB85C \uD3ED\uCC98\uB7FC \uAD75\uC5B4\uC9C0\uACE0, var(--px)\uB85C \uD654\uBA74 \uCD5C\uC18C \uD3ED\uC744 \uC9C0\uD0A8\uB2E4. */
#cm{
  --bm-green:#0E1310; --bm-water:#0C1219; --bm-shore:rgba(150,175,205,.14);
  --bm-b0:#13161C; --bm-b1:#171A21; --bm-b2:#1B1F27; --bm-bline:rgba(255,255,255,.055);
  --bm-hw:#2A2F38; --bm-pri:#252931; --bm-sec:#21252C; --bm-ter:#1E2128; --bm-min:#1A1D23; --bm-svc:#16181E; --bm-path:rgba(244,245,247,.16);
  --bm-case:transparent; --bm-bcase:#07080B; --bm-deck:#1B1E25; --bm-pier:#101318;
  --bm-zone:rgba(244,245,247,.035); --bm-zline:rgba(244,245,247,.30); --bm-hatch:rgba(244,245,247,.07);
  --bm-xstand:#2E323B; --bm-plat:#7C818E; --bm-exit:#7C818E; --bm-rdlab:#6C717D; --bm-op:#C9CCD3; --bm-opline:#07080B;
}
[data-theme="light"] #cm{
  --bm-green:#E2E8E1; --bm-water:#D2DBE5; --bm-shore:rgba(40,70,110,.18);
  --bm-b0:#E4E6EA; --bm-b1:#DEE1E6; --bm-b2:#D6DAE0; --bm-bline:rgba(16,18,24,.08);
  --bm-hw:#FFFFFF; --bm-pri:#FFFFFF; --bm-sec:#FFFFFF; --bm-ter:#FDFDFD; --bm-min:#FAFAFB; --bm-svc:#F6F7F8; --bm-path:rgba(20,22,28,.22);
  --bm-case:#D3D6DC; --bm-bcase:#BFC3CA; --bm-deck:#EDEFF2; --bm-pier:#E9EBEE;
  --bm-zone:rgba(20,22,28,.035); --bm-zline:rgba(20,22,28,.34); --bm-hatch:rgba(20,22,28,.07);
  --bm-xstand:#BFC3CA; --bm-plat:#6A6E78; --bm-exit:#6A6E78; --bm-rdlab:#7A7E88; --bm-op:#FFFFFF; --bm-opline:#8E929B;
}
#cm #world{--px:1}
#cm #mbg,#cm #bmap{position:absolute;left:0;top:0;pointer-events:none}
#cm #mbg{left:-12px;top:-12px;width:calc(100% + 24px);height:calc(100% + 24px);will-change:transform}
#cm #bmap{transform-origin:0 0;will-change:transform;overflow:visible;--px:1}
#cm .m-green{fill:var(--bm-green)}
#cm .m-water{fill:var(--bm-water);stroke:none}
#cm .m-shore{fill:none;stroke:var(--bm-shore);stroke-width:1;vector-effect:non-scaling-stroke;stroke-linejoin:round}
#cm .m-pier{fill:var(--bm-pier)}
#cm .m-deck{fill:var(--bm-deck)}
/* \uB3C4\uB85C: \uC704\uACC4 = \uD3ED(m) + \uBA85\uB3C4. \uB2E4\uD06C\uB294 \uBC14\uD0D5\uBCF4\uB2E4 \uBC1D\uC740 \uC120, \uB77C\uC774\uD2B8\uB294 \uD770 \uC120 + \uD68C\uC0C9 \uAC00\uC7A5\uC790\uB9AC */
#cm .m-roads path,#cm .m-rcase path,#cm .m-bridges path{fill:none;stroke-linecap:round;stroke-linejoin:round}
#cm .rd.r-hw{stroke:var(--bm-hw);stroke-width:max(17px,calc(var(--px)*2.2px))}
#cm .rd.r-pri{stroke:var(--bm-pri);stroke-width:max(13px,calc(var(--px)*1.8px))}
#cm .rd.r-sec{stroke:var(--bm-sec);stroke-width:max(11px,calc(var(--px)*1.5px))}
#cm .rd.r-ter{stroke:var(--bm-ter);stroke-width:max(9px,calc(var(--px)*1.2px))}
#cm .rd.r-min{stroke:var(--bm-min);stroke-width:max(7px,calc(var(--px)*1px))}
#cm .rd.r-svc{stroke:var(--bm-svc);stroke-width:max(4.5px,calc(var(--px)*.8px))}
#cm .rd.r-path,#cm .rd.r-step{stroke:var(--bm-path);stroke-width:1.1;vector-effect:non-scaling-stroke;stroke-dasharray:3 3;stroke-linecap:butt}
#cm .rd.r-step{stroke-dasharray:1.5 1.5;stroke-width:2.4}
#cm .rc{stroke:var(--bm-case)}
#cm .rc.r-hw{stroke-width:max(19px,calc(var(--px)*3.4px))}
#cm .rc.r-pri{stroke-width:max(15px,calc(var(--px)*3px))}
#cm .rc.r-sec{stroke-width:max(13px,calc(var(--px)*2.6px))}
#cm .rc.r-ter{stroke-width:max(11px,calc(var(--px)*2.2px))}
#cm .rc.r-min{stroke-width:max(9px,calc(var(--px)*2px))}
#cm .rc.r-svc{stroke-width:max(6px,calc(var(--px)*1.6px))}
#cm .rc.r-path,#cm .rc.r-step{display:none}
/* \uB2E4\uB9AC(\uACE0\uAC00 \xB7 \uC218\uBA74 \uC704): \uAC19\uC740 \uB3C4\uB85C + \uC591\uCABD \uAC00\uC7A5\uC790\uB9AC */
#cm .bc{stroke:var(--bm-bcase)}
#cm .bc.r-hw{stroke-width:max(21px,calc(var(--px)*4px))}
#cm .bc.r-pri{stroke-width:max(17px,calc(var(--px)*3.4px))}
#cm .bc.r-sec,#cm .bc.r-ter,#cm .bc.r-min{stroke-width:max(14px,calc(var(--px)*3px))}
#cm .bc.r-svc{stroke-width:max(8px,calc(var(--px)*2.4px))}
#cm .bc.r-path,#cm .bc.r-step{stroke-width:max(5px,calc(var(--px)*3px));stroke-linecap:butt}
#cm .m-bridges .rd.r-path,#cm .m-bridges .rd.r-step{stroke:var(--bm-deck);stroke-width:max(3.4px,calc(var(--px)*1.6px));stroke-dasharray:none;vector-effect:none}
/* \uAC74\uBB3C: \uB192\uC774 \uC138 \uB2E8\uACC4 = \uBA85\uB3C4 \uC138 \uB2E8\uACC4 (\uB192\uC744\uC218\uB85D \uBC1D\uAC8C) */
#cm .m-bldg{stroke:var(--bm-bline);stroke-width:1;vector-effect:non-scaling-stroke;stroke-linejoin:round}
#cm .m-bldg.b0{fill:var(--bm-b0)}
#cm .m-bldg.b1{fill:var(--bm-b1)}
#cm .m-bldg.b2{fill:var(--bm-b2)}
#cm .m-exits rect{fill:var(--bm-water);stroke:var(--bm-exit);stroke-width:1.2;vector-effect:non-scaling-stroke}
/* \uD589\uC0AC \uAD6C\uC5ED: \uB545\uC5D0\uB9CC \uC605\uC740 \uBA74 + \uC810\uC120 \uACBD\uACC4. \uB0B4 \uD2F0\uCF13\uC73C\uB85C \uBABB \uB4E4\uC5B4\uAC00\uB294 \uAD6C\uC5ED\uC740 \uBE57\uAE08 */
#cm .m-zone{fill:var(--bm-zone)}
#cm .m-zone.lock{fill:url(#cm-hatch)}
#cm .m-hatch{fill:var(--bm-hatch)}
#cm .m-zline{fill:none;stroke:var(--bm-zline);stroke-width:1.2;vector-effect:non-scaling-stroke;stroke-dasharray:5 4;stroke-linejoin:round}
#cm .m-stand.x{fill:var(--bm-xstand)}
#cm .m-plat circle{fill:none;stroke:var(--bm-plat);stroke-width:1.5;vector-effect:non-scaling-stroke}
/* \uB2E8\uACC4\uBCC4 \uD45C\uC2DC (0 \uC804\uCCB4 \xB7 1 \uAD6C\uC5ED \xB7 2 \uAC70\uB9AC) */
#cm #mapwrap[data-lod="0"] .rd.r-svc,#cm #mapwrap[data-lod="0"] .rc.r-svc,#cm #mapwrap[data-lod="0"] .rd.r-path,#cm #mapwrap[data-lod="0"] .rd.r-step,
#cm #mapwrap[data-lod="0"] .m-exits,#cm #mapwrap[data-lod="0"] .m-plat,#cm #mapwrap[data-lod="0"] .m-pier{display:none}
#cm #mapwrap[data-lod="0"] .m-bldg{stroke:none}
#cm #mapwrap[data-lod="1"] .rd.r-path,#cm #mapwrap[data-lod="1"] .rd.r-step,#cm #mapwrap[data-lod="1"] .m-exits,#cm #mapwrap[data-lod="1"] .m-plat{display:none}
/* \uD654\uBA74 \uC88C\uD45C \uC624\uBC84\uB808\uC774: \uB3C4\uB85C \uC774\uB984 \xB7 \uC784\uC2DC \uC721\uAD50 */
#cm .ov-rd{font-size:10px;font-weight:600;letter-spacing:.08em;fill:var(--bm-rdlab);text-anchor:middle;dominant-baseline:central;paint-order:stroke;stroke:var(--land);stroke-width:3px;stroke-linejoin:round;font-feature-settings:"case"}
#cm .ov-op{fill:var(--bm-op);stroke:var(--bm-opline);stroke-width:1.5px;stroke-linejoin:round}
/* \uD540: \uAD6C\uC5ED \uC774\uB984 \xB7 \uACF5\uC2DD \uB9F5\uC5D0\uB9CC \uC788\uB294 \uAD00\uB78C\uC11D \xB7 \uD720\uCCB4\uC5B4 \uAD00\uB78C\uB300 */
#cm .pin.k-zn,#cm .pin.k-stl{pointer-events:none}
#cm .pin.k-zn .lb{position:static;transform:translate(-50%,-50%);display:inline-flex;align-items:center;gap:4px;font-size:13px;font-weight:600;letter-spacing:0;color:var(--text3)}
#cm .pin.k-zn .lb .ico{width:10px;height:10px}
#cm .pin.k-stl .lb{position:static;transform:translate(-50%,-50%);font-size:12px;font-weight:600;letter-spacing:0;color:var(--text3)}
#cm .pin.k-gate .lb .gn{display:inline-grid;place-items:center;min-width:16px;height:16px;padding:0 3px;margin-right:5px;border-radius:3px;background:var(--text);color:var(--bg);font-size:12px;font-weight:700;letter-spacing:0;text-shadow:none;vertical-align:1px}
#cm #cm-attr{position:absolute;right:10px;bottom:6px;font-size:12px;font-weight:500;color:var(--text3);opacity:.8;pointer-events:none;text-shadow:0 0 3px var(--halo)}
/* \uB77C\uC774\uD2B8 \uADF8\uB9AC\uB4DC(\uBE0C\uB79C\uB4DC \uC810 \uACA9\uC790)\uB294 \uC804\uCCB4 \uBCF4\uAE30\uC5D0\uC11C\uB9CC \uBC14\uD0D5 \uC9C8\uAC10\uC73C\uB85C \u2014 \uAC70\uB9AC \uB2E8\uACC4\uC5D0\uC11C\uB294 \uC9C0\uB3C4 \uC815\uBCF4\uC5D0 \uC790\uB9AC\uB97C \uB0B4\uC900\uB2E4 */
#cm #m-dots{transition:opacity var(--dur-move) var(--ease-std)}
#cm #mapwrap[data-lod="1"] #m-dots{opacity:.45}
#cm #mapwrap[data-lod="2"] #m-dots{opacity:0}
/* \uD3B8\uC758\uC2DC\uC124(\uACF5\uC2DD \uC11C\uD0B7 \uD30C\uD06C \uB9F5 \uBD84\uB958): \uAC70\uB9AC \uB2E8\uACC4\uC5D0\uC11C\uB9CC, \uBB34\uCC44\uC0C9 \uCE69 + 16px \uC120 \uC544\uC774\uCF58. \uB204\uB97C \uC218 \uC5C6\uB294 \uD45C\uC2DC\uB77C \uC190\uAC00\uB77D \uD06C\uAE30 \uADDC\uCE59 \uBC16 */
#cm .pin.k-am{pointer-events:none}
#cm .pin.k-am .b{width:24px;height:24px;margin:-12px 0 0 -12px;border-radius:var(--r-sm);background:var(--surface2);box-shadow:0 0 0 1px var(--line2),0 0 0 3px var(--land);display:grid;place-items:center;color:var(--text2)}
#cm .pin.k-am .b .ico{width:16px;height:16px}
#cm .pin.k-am.am-aid .b,#cm .pin.k-am.am-info .b{color:var(--text)}
#cm .am-lg{display:grid;grid-template-columns:1fr 1fr;gap:2px 8px;margin:2px 4px 6px;padding:8px 6px 2px;box-shadow:inset 0 1px 0 var(--line)}
#cm .am-lg span{display:flex;align-items:center;gap:6px;min-height:22px;font-size:12px;font-weight:500;color:var(--text2);white-space:nowrap}
#cm .am-lg .ico{width:16px;height:16px;flex:none;color:var(--text3)}
#cm .am-lg p{grid-column:1/-1;margin:0 0 4px;font-size:12px;color:var(--text3)}
`;var Ko=`/* the product's 2D map chrome, laid over the 3D picture seen from above */
#cmhost #cm { background: none; }
#cm #mapwrap { background: none; }
/* what the drawn map showed and the 3D scene now shows itself: land, water, roads, buildings, track, stands */
#cm #mbg, #cm #m-dots, #cm .m-land, #cm .m-water, #cm .m-shore, #cm .m-green, #cm .m-pier, #cm .m-deck, #cm .m-rcase, #cm .m-roads, #cm .m-bldg, #cm .m-bridges, #cm .m-xstand, #cm #t-case, #cm #t-main, #cm #t-pit { display: none; }
#cm #stands .m-stand { fill: transparent; }                       /* still the tap target of a stand */
#cm #stands .m-stand.sel, #cm #stands .m-stand.seat { fill: none; stroke: var(--text); stroke-width: 2px; vector-effect: non-scaling-stroke; }
/* glass blurs whatever is behind it every frame; over a moving 3D picture that is costly, so the cards are solid here */
#cmhost #cm { --glass: rgba(14,16,21,.94); }
#cmhost[data-theme="light"] #cm { --glass: rgba(255,255,255,.96); }
#cm .glass, #cm #sheet { -webkit-backdrop-filter: none; backdrop-filter: none; }
#cm #b-3d, #cm #b-3d-m { font-size: 14px; font-weight: 700; }
#cm .cap { max-width: calc(100% - var(--gut)*2 - 138px); }   /* room for three buttons beside it */
@media (max-width: 899px) { #cm #ctrl .cgrp.g3d { display: none; } }   /* phone: the 3D button is in the top bar */
/* a host that has its own back control (Toss) shows no second one */
#cmhost.noexit #cm .cap-x, #cmhost.noexit #cm .exit-d { display: none; }
#cmhost.noexit #cm .cap { padding-left: 12px; }
/* street level: the live-session line thins out so the cars and the road stay visible under it */
#cm #mapwrap[data-lod="2"] #t-live { opacity: .4; }
/* the stretch of track a stand sees, and the stretch around a picked corner: a veil, so the road and cars still show */
#cm .t-hi { opacity: .4; }
`;var jo=`/* \uB9CC\uB4E0 \uD30C\uC77C: \uC9C0\uB3C4 \uC704 \uAE00\uC790\uC640 \uD540\uC740 \uC571 \uD14C\uB9C8\uAC00 \uC544\uB2C8\uB77C 3D \uC7A5\uBA74\uC758 \uB0AE/\uBC24\uC744 \uB530\uB978\uB2E4 */
#cm #mapwrap[data-scene="night"]{--bg:#07080B;--surface:#0E1015;--surface2:#14171E;--surface3:#1C2029;--line:rgba(255,255,255,.07);--line2:rgba(255,255,255,.13);--text:#F4F5F7;--text2:#A5A9B4;--text3:#7C818E;--brand:#F2F4F7;--onbrand:#0B0C10;--signal:#FFD400;--signal-ink:#FFD400;--signal-line:rgba(255,212,0,.28);--signal-wash:rgba(255,212,0,.07);--f1:#E10600;--wec:#2E7DFF;--imsa:#14D19B;--wrc:#FF8A00;--gtwc:#A77BFF;--scrim:rgba(0,0,0,.6);--grid:rgba(255,255,255,.04);--fill:#1C2029;--seg-on:#2C313C;--seg-on-shadow:none;--tab-on:#2A2E38;--glass:rgba(14,16,21,.74);--glass-hi:rgba(255,255,255,.07);--glass-line:rgba(255,255,255,.09);--elev:0 12px 32px rgba(0,0,0,.5),0 2px 6px rgba(0,0,0,.35);--elev-s:0 4px 14px rgba(0,0,0,.4);--land:#07080B;--dots:rgba(242,244,247,.06);--grid-dot:rgba(242,244,247,.06);--water:#11141A;--shore:rgba(255,255,255,.06);--park:rgba(244,245,247,.025);--bldg:#171A21;--bldg-line:rgba(255,255,255,.06);--stand:#4B505B;--stand-lock:#262A32;--trk-case:#000;--trk:#8E939E;--trk-hi:#F4F5F7;--pitlane:#3C414B;--halo:rgba(7,8,11,.92);--seg-bg:rgba(255,255,255,.04);--bm-green:#0E1310;--bm-water:#0C1219;--bm-shore:rgba(150,175,205,.14);--bm-b0:#13161C;--bm-b1:#171A21;--bm-b2:#1B1F27;--bm-bline:rgba(255,255,255,.055);--bm-hw:#2A2F38;--bm-pri:#252931;--bm-sec:#21252C;--bm-ter:#1E2128;--bm-min:#1A1D23;--bm-svc:#16181E;--bm-path:rgba(244,245,247,.16);--bm-case:transparent;--bm-bcase:#07080B;--bm-deck:#1B1E25;--bm-pier:#101318;--bm-zone:rgba(244,245,247,.035);--bm-zline:rgba(244,245,247,.30);--bm-hatch:rgba(244,245,247,.07);--bm-xstand:#2E323B;--bm-plat:#7C818E;--bm-exit:#7C818E;--bm-rdlab:#6C717D;--bm-op:#C9CCD3;--bm-opline:#07080B}
#cm #mapwrap[data-scene="day"]{--bg:#07080B;--surface:#0E1015;--surface2:#14171E;--surface3:#1C2029;--line:rgba(255,255,255,.07);--line2:rgba(255,255,255,.13);--text:#F4F5F7;--text2:#A5A9B4;--text3:#7C818E;--brand:#F2F4F7;--onbrand:#0B0C10;--signal:#FFD400;--signal-ink:#FFD400;--signal-line:rgba(255,212,0,.28);--signal-wash:rgba(255,212,0,.07);--f1:#E10600;--wec:#2E7DFF;--imsa:#14D19B;--wrc:#FF8A00;--gtwc:#A77BFF;--scrim:rgba(0,0,0,.6);--grid:rgba(255,255,255,.04);--fill:#1C2029;--seg-on:#2C313C;--seg-on-shadow:none;--tab-on:#2A2E38;--glass:rgba(14,16,21,.74);--glass-hi:rgba(255,255,255,.07);--glass-line:rgba(255,255,255,.09);--elev:0 12px 32px rgba(0,0,0,.5),0 2px 6px rgba(0,0,0,.35);--elev-s:0 4px 14px rgba(0,0,0,.4);--land:#07080B;--dots:rgba(242,244,247,.06);--grid-dot:rgba(242,244,247,.06);--water:#11141A;--shore:rgba(255,255,255,.06);--park:rgba(244,245,247,.025);--bldg:#171A21;--bldg-line:rgba(255,255,255,.06);--stand:#4B505B;--stand-lock:#262A32;--trk-case:#000;--trk:#8E939E;--trk-hi:#F4F5F7;--pitlane:#3C414B;--halo:rgba(7,8,11,.92);--seg-bg:rgba(255,255,255,.04);--bm-green:#0E1310;--bm-water:#0C1219;--bm-shore:rgba(150,175,205,.14);--bm-b0:#13161C;--bm-b1:#171A21;--bm-b2:#1B1F27;--bm-bline:rgba(255,255,255,.055);--bm-hw:#2A2F38;--bm-pri:#252931;--bm-sec:#21252C;--bm-ter:#1E2128;--bm-min:#1A1D23;--bm-svc:#16181E;--bm-path:rgba(244,245,247,.16);--bm-case:transparent;--bm-bcase:#07080B;--bm-deck:#1B1E25;--bm-pier:#101318;--bm-zone:rgba(244,245,247,.035);--bm-zline:rgba(244,245,247,.30);--bm-hatch:rgba(244,245,247,.07);--bm-xstand:#2E323B;--bm-plat:#7C818E;--bm-exit:#7C818E;--bm-rdlab:#6C717D;--bm-op:#C9CCD3;--bm-opline:#07080B;--bg:#F2F3F5;--surface:#FFFFFF;--surface2:#F7F8FA;--surface3:#EBEDF1;--line:rgba(16,18,24,.09);--line2:rgba(16,18,24,.16);--text:#14161C;--text2:#565B67;--text3:#6A6E78;--brand:#14161C;--onbrand:#FFFFFF;--signal:#FFD400;--signal-ink:#8C6800;--signal-line:rgba(145,108,0,.30);--signal-wash:rgba(255,212,0,.14);--f1:#C10500;--wec:#1C5FD1;--imsa:#00926A;--wrc:#C06400;--gtwc:#6F45CC;--scrim:rgba(20,22,28,.35);--grid:rgba(0,0,0,.04);--fill:#E6E8EC;--seg-on:#FFFFFF;--seg-on-shadow:0 1px 2px rgba(16,18,24,.12);--tab-on:#ECEEF1;--glass:rgba(255,255,255,.8);--glass-hi:rgba(255,255,255,.6);--glass-line:rgba(16,18,24,.08);--elev:0 12px 32px rgba(16,18,24,.14),0 2px 6px rgba(16,18,24,.08);--elev-s:0 4px 14px rgba(16,18,24,.12);--land:#F2F3F5;--dots:rgba(20,22,28,.07);--grid-dot:rgba(20,22,28,.07);--water:#E2E5EA;--shore:rgba(16,18,24,.08);--park:rgba(20,22,28,.03);--bldg:#E6E8EC;--bldg-line:rgba(16,18,24,.1);--stand:#9DA1AA;--stand-lock:#D7DAE0;--trk-case:#FFFFFF;--trk:#6A6E78;--trk-hi:#14161C;--pitlane:#B3B7BF;--halo:rgba(242,243,245,.95);--seg-bg:rgba(0,0,0,.04);--bm-green:#E2E8E1;--bm-water:#D2DBE5;--bm-shore:rgba(40,70,110,.18);--bm-b0:#E4E6EA;--bm-b1:#DEE1E6;--bm-b2:#D6DAE0;--bm-bline:rgba(16,18,24,.08);--bm-hw:#FFFFFF;--bm-pri:#FFFFFF;--bm-sec:#FFFFFF;--bm-ter:#FDFDFD;--bm-min:#FAFAFB;--bm-svc:#F6F7F8;--bm-path:rgba(20,22,28,.22);--bm-case:#D3D6DC;--bm-bcase:#BFC3CA;--bm-deck:#EDEFF2;--bm-pier:#E9EBEE;--bm-zone:rgba(20,22,28,.035);--bm-zline:rgba(20,22,28,.34);--bm-hatch:rgba(20,22,28,.07);--bm-xstand:#BFC3CA;--bm-plat:#6A6E78;--bm-exit:#6A6E78;--bm-rdlab:#7A7E88;--bm-op:#FFFFFF;--bm-opline:#8E929B}
`;function Xo({cam:n,state:f,ui:d,setTime:t,canvas:c,embed:L,ownBack:g,backLabel:v,post:i,autoOrbit:u,hostInit:_,appClock:S,themeUi:H=!0}){let M=document.getElementById("cmroot"),U=document.getElementById("app"),K=M.attachShadow({mode:"open"});K.innerHTML='<style></style><div id="cmhost"><div id="cm"></div></div>',K.firstChild.textContent=Ho+Wo+Go+Ko+jo;let N=K.getElementById("cmhost"),F=K.getElementById("cm"),j=Date.UTC(Be.day0[0],Be.day0[1],Be.day0[2])-Be.tz.off*36e5,D=null,q=!1,y=!1,I=null,z=0,P=0,tt=-1,st={ms:0,speed:0,demo:!0},et=new Set,at=()=>j+f.day*864e5+f.min*6e4,Et=()=>et.forEach(Q=>{try{Q()}catch(mt){console.error(mt)}});function Ft(Q){let mt=Math.floor((Q-j)/864e5),$t=(Q-j-mt*864e5)/6e4;mt<0?t(0,720):mt>2?t(2,1439):t(mt,$t<360?1439:$t)}let Nt={},ne={get:(Q,mt)=>Object.prototype.hasOwnProperty.call(Nt,Q)?Nt[Q]:mt,set:(Q,mt)=>{Nt[Q]=mt,i("store",{op:"set",key:Q,value:mt})},del:Q=>{delete Nt[Q],i("store",{op:"del",key:Q})}},pt=()=>{let Q=document.documentElement.dataset.theme;return Q==="light"||Q==="dark"?Q:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"},xt=()=>{N.dataset.theme=pt()};new MutationObserver(xt).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),matchMedia("(prefers-color-scheme: dark)").addEventListener("change",xt);let se={base:0,at:0,speed:1,demo:!1},Z=()=>{let Q=_&&_.clock;Q&&isFinite(Q.now)?(se.base=Q.now,se.at=Date.now(),se.speed=Q.speed==null?1:Q.speed,se.demo=!!Q.demo):(se.base=Date.now(),se.at=se.base,se.speed=1,se.demo=!1)},ut=()=>se.base+(Date.now()-se.at)*se.speed,kt=Q=>Q>=j+12*36e5&&Q<j+3*864e5,lt=()=>{let Q=ut();kt(Q)&&Ft(Q)};S&&(Z(),lt(),_.onClock=()=>{Z(),q&&lt(),Et()});let At={store:ne,root:F,CK:S?{get demo(){return se.demo},get speed(){return se.speed}}:{get demo(){return st.demo},get speed(){return st.speed}},now:()=>S?ut():st.ms,setClock:(Q,mt)=>{if(S){i("clock",{t:Q,speed:mt??1});return}st.ms=Q,st.speed=mt??1,st.demo=!0,Ft(Q),Et()},setReal:()=>{if(S){i("clock",{real:!0});return}st.ms=Date.now(),st.speed=1,st.demo=!1,Ft(st.ms),Et()},onClock:Q=>(et.add(Q),()=>et.delete(Q)),active:()=>q,exit:()=>{L?i("close",{}):Pt()},exitLabel:()=>v||"3D\uB85C \uBCF4\uAE30",exitAria:()=>v?v+"\uB85C \uB3CC\uC544\uAC00\uAE30":"3D\uB85C \uBCF4\uAE30",theme:pt,setTheme:Q=>{Q==="light"||Q==="dark"?document.documentElement.dataset.theme=Q:delete document.documentElement.dataset.theme,xt(),i("theme",{theme:Q})},onTicket:Q=>i("ticket",Q||{}),seatView:Q=>{Q&&(Pt(!0),d.enterSeat(Q,"mid"))},onView:Q=>{y&&Lt(Q)}},Rt={x:0,y:0};function Ct(){let Q=F.querySelector("#map");if(!Q)return;let mt=Q.getBoundingClientRect(),$t=c.getBoundingClientRect();mt.width>0&&mt.height>0&&(Rt.x=mt.left-$t.left,Rt.y=mt.top-$t.top)}addEventListener("resize",()=>{q&&(Ct(),y&&Lt(D.V))});function Wt(Q){let mt=c.clientWidth||1,$t=c.clientHeight||1;return{tx:(mt/2-Rt.x-Q.tx)/Q.k,tz:($t/2-Rt.y-Q.ty)/Q.k,dist:n.flatDist(Q.k,$t,mt/$t),yaw:Ga.yaw,pitch:Ga.pitch,fov:Ga.fov}}function Lt(Q){n.snap(Wt(Q))}function oe(){_&&_.store&&Object.assign(Nt,_.store),F.innerHTML=Io(Be),xt(),D=No(At,Vo,Be);let Q=document.createElement("div");Q.className="cgrp glass g3d",Q.innerHTML='<button type="button" id="b-3d" aria-label="3D\uB85C \uBCF4\uAE30">3D</button>',F.querySelector("#ctrl").appendChild(Q),Q.firstChild.addEventListener("click",()=>Pt());let mt=document.createElement("button");mt.type="button",mt.className="rbtn glass",mt.id="b-3d-m",mt.setAttribute("aria-label","3D\uB85C \uBCF4\uAE30"),mt.textContent="3D";let $t=F.querySelector(".tbar");$t.insertBefore(mt,$t.firstChild),mt.addEventListener("click",()=>Pt()),g||N.classList.add("noexit"),H||new MutationObserver(()=>{for(let le of F.querySelectorAll("[data-th]")){let qt=le.parentElement,ve=qt&&qt.previousElementSibling;qt&&qt.style.display!=="none"&&(qt.style.display="none",ve&&ve.classList.contains("sh")&&(ve.style.display="none"))}}).observe(F,{childList:!0,subtree:!0}),setInterval(()=>{q&&(S?Math.floor(ut()/6e4)!==tt&&(tt=Math.floor(ut()/6e4),lt()):st.speed>0&&(st.ms+=1e3*st.speed,Ft(st.ms),Et()))},1e3)}function me(){if(q||f.seat)return;q=!0,y=!1,clearTimeout(z),I={yaw:n.cur.yaw,pitch:n.cur.pitch},S?lt():(st.ms=at(),st.speed=0,st.demo=!0),M.hidden=!1,M.classList.remove("show"),D||oe(),D.enter(),Et();let Q=D.V,mt=c.clientWidth||1,$t=c.clientHeight||1,le=ae($t/2/(Math.tan($e(mt/$t)/2)*n.cur.dist)*1.15,Q.kMin,Q.kMax);Ct();let qt=F.querySelector("#map"),ve=qt&&qt.clientWidth||mt,qe=qt&&qt.clientHeight||$t;D.go({k:le,tx:ve/2-n.cur.tx*le,ty:qe/2-n.cur.tz*le},!1);let b=f.sel&&Object.keys(D.STAND_OF).find(dt=>D.STAND_OF[dt]===f.sel);b&&D.select("spot",b,{fly:!1}),n.setFlat(!0),n.setAuto(!1);let C=f.reduce?.01:1;n.flyTo(Wt(D.V),C),U.classList.add("flat");let T=++P,it=()=>{if(!(!q||T!==P)){if(n.flying()){requestAnimationFrame(it);return}y=!0,Ct(),Lt(D.V),M.classList.add("show"),D.layout(),Ct(),Lt(D.V)}};requestAnimationFrame(it),i("mode",{mode:"top"})}let $e=Q=>{let mt=tn*Math.PI/180;return Q<1&&(mt=2*Math.atan(Math.tan(mt/2)/Math.max(Q,.45)*.72)),mt};function Pt(Q){if(!q)return;q=!1,y=!1,clearTimeout(z),P++,D.closeOverlays(),M.classList.remove("show"),z=setTimeout(()=>{q||(M.hidden=!0)},260),U.classList.remove("flat");let mt=D.S.sel&&D.S.sel.type==="spot"?D.STAND_OF[D.S.sel.id]:null;mt&&!Q&&d.select(mt,!1),n.setFlat(!1);let $t=n.cur,le=c.clientWidth||1,qt=c.clientHeight||1,ve=qt/2/Math.tan($e(le/qt)/2),qe=ae(ve/(D.V.k*1.15),160,3e3);Q?n.goal.fov=n.cur.fov=tn:n.flyTo({tx:$t.tx,tz:$t.tz,dist:qe,yaw:I?I.yaw:2.15,pitch:I?ae(I.pitch,.3,.9):.6,fov:tn},f.reduce?.01:1),u(),i("mode",{mode:"3d"})}let Ke=null;function Ce(Q){!D||Q===Ke||(Ke=Q,F.querySelector("#mapwrap").dataset.scene=Q?"night":"day")}return{enter:me,leave:Pt,scene:Ce,toggle:()=>q?Pt():me(),isOn:()=>q,api:()=>D,clock:st}}var Xn=[[-90,[.006,.009,.028],[.05,.044,.066],[1,.4,.2],0,[.034,.04,.066],1,15e-5],[-14,[.006,.009,.028],[.05,.044,.066],[1,.4,.2],0,[.034,.04,.066],1,15e-5],[-8,[.018,.028,.085],[.15,.11,.16],[1,.4,.2],0,[.052,.06,.105],.9,15e-5],[-4,[.045,.07,.19],[.48,.27,.25],[1,.4,.2],0,[.105,.115,.19],.68,15e-5],[0,[.09,.13,.3],[.86,.44,.26],[1,.36,.14],.28,[.185,.185,.265],.4,14e-5],[4,[.12,.19,.4],[.92,.56,.32],[1,.52,.24],.8,[.19,.205,.29],.22,12e-5],[10,[.13,.24,.5],[.8,.66,.5],[1,.74,.48],1.02,[.225,.255,.35],.11,1e-4],[25,[.11,.25,.58],[.6,.7,.86],[1,.9,.76],1.15,[.255,.315,.44],.05,8e-5],[60,[.1,.24,.6],[.52,.68,.9],[1,.95,.86],1.2,[.26,.335,.47],.03,7e-5],[90,[.1,.24,.6],[.52,.68,.9],[1,.95,.86],1.2,[.26,.335,.47],.03,7e-5]],Yo=[[-90,null],[-14,null],[-8,[.06,.062,.115]],[-4,[.15,.15,.26]],[0,[.33,.3,.4]],[4,[.52,.48,.52]],[10,[.64,.64,.68]],[25,null],[60,null],[90,null]],Ka=(n,f,d)=>[ue(n[0],f[0],d),ue(n[1],f[1],d),ue(n[2],f[2],d)];function Yn(n,f){let d=0;for(;d<Xn.length-2&&n>Xn[d+1][0];)d++;let t=Xn[d],c=Xn[d+1],L=ae((n-t[0])/(c[0]-t[0]),0,1),g=Ka(t[1],c[1],L),v=Ka(t[2],c[2],L),i=Ka(t[3],c[3],L),u=ue(t[4],c[4],L),_=Ka(t[5],c[5],L),S=ue(t[6],c[6],L),H=ue(t[7],c[7],L),M=Yo[d][1]||t[2],U=Yo[d+1][1]||c[2],K=Ka(M,U,L),N=Math.PI/180,F=Math.cos(n*N),j=[Math.sin(f*N)*F,Math.sin(n*N),-Math.cos(f*N)*F],D=[i[0]*u,i[1]*u,i[2]*u],q=We.land,y=Math.max(j[1],0),I=[q[0]*(D[0]*y+_[0]),q[1]*(D[1]*y+_[1]),q[2]*(D[2]*y+_[2])],z=Ka(Ka(K,v,.3),g,.2);return{alt:n,az:f,sunDir:new Float32Array(j),sunCol:new Float32Array(D),sunK:u,ambSky:new Float32Array(_),ambGnd:new Float32Array([_[0]*.55+.02*u,_[1]*.52+.02*u,_[2]*.48+.02*u]),skyZen:new Float32Array(g),skyHor:new Float32Array(v),skyHor2:new Float32Array(K),sunGlow:new Float32Array([i[0]*u*.9,i[1]*u*.8,i[2]*u*.7]),fogCol:new Float32Array(z),fogDen:H,night:S,flood:S,exposure:1,land:new Float32Array(q),outCol:new Float32Array(Ka(I,z,.6)),bloomK:ue(.05,.55,S)}}var Ge=Math.PI/180;function Dn(n,f,d){let t=n/864e5+24405875e-1,c=(t-2451545)/36525,L=(280.46646+c*(36000.76983+c*3032e-7))%360,g=357.52911+c*(35999.05029-1537e-7*c),v=.016708634-c*(42037e-9+1267e-10*c),i=Math.sin(g*Ge)*(1.914602-c*(.004817+14e-6*c))+Math.sin(2*g*Ge)*(.019993-101e-6*c)+Math.sin(3*g*Ge)*289e-6,u=125.04-1934.136*c,_=L+i-.00569-.00478*Math.sin(u*Ge),S=23+(26+(21.448-c*(46.815+c*(59e-5-c*.001813)))/60)/60+.00256*Math.cos(u*Ge),H=Math.asin(Math.sin(S*Ge)*Math.sin(_*Ge)),M=Math.tan(S*Ge/2)**2,U=4/Ge*(M*Math.sin(2*L*Ge)-2*v*Math.sin(g*Ge)+4*v*M*Math.sin(g*Ge)*Math.cos(2*L*Ge)-.5*M*M*Math.sin(4*L*Ge)-1.25*v*v*Math.sin(2*g*Ge)),F=((((n/6e4%1440+1440)%1440+U+4*d)%1440+1440)%1440/4-180)*Ge,j=f*Ge,D=Math.sin(j)*Math.sin(H)+Math.cos(j)*Math.cos(H)*Math.cos(F),q=90-Math.acos(Math.max(-1,Math.min(1,D)))/Ge,y=(Math.atan2(Math.sin(F),Math.cos(F)*Math.sin(j)-Math.tan(H)*Math.cos(j))/Ge+180+360)%360;return{alt:q,az:y}}function qo(n,f,d,t,c,L){let g=Date.UTC(n,f-1,d,0,0)-t*36e5,v=900,i=1260;for(let u=0;u<30;u++){let _=(v+i)/2;Dn(g+_*6e4,c,L).alt>-.833?v=_:i=_}return(v+i)/2}var Zo={};for(let[n,f]of Object.entries(Be.standOf))Zo[f]=Be.spots.find(d=>d.id===n);var en={raw:Be,day0:Be.day0,tz:Be.tz.off,tzAbbr:Be.tz.abbr,days:Be.days,sessions:Be.track,spotOfStand:Zo,landmarks:Be.landmarks,stages:Be.stages,gates:Be.gates,transit:Be.transit,range:[720,1439],info:Be.info};var Tt=n=>document.getElementById(n),Ne=(n,f,d)=>{let t=document.createElement(n);return f&&(t.className=f),d!=null&&(t.textContent=d),t},qn=n=>String(Math.floor(n/60)).padStart(2,"0")+":"+String(Math.round(n)%60).padStart(2,"0"),Qo=n=>{let[f,d]=n.split(":").map(Number);return f*60+d},Jo=We.lat,tr=We.lon;function er(n){let{meta:f,cam:d,state:t,VENUE:c,R:L}=n,v=Object.keys(f.stands).map((b,C)=>{let T=f.stands[b],it=c.spotOfStand[b];return{id:b,i:C,...T,zone:it?it.zone:null,desc:it?it.desc:"",turnsNear:null}}),i=f.turns.map(b=>[b.n,b.s]);for(let b of v){let C=null,T=1e9;for(let[X,J]of i){let ot=Math.abs(J-b.ts);ot=Math.min(ot,f.trackLen-ot),ot<T&&(T=ot,C=X)}b.turn=T<160?C:null;let it=i.slice().sort((X,J)=>X[1]-J[1]),dt=it.find(X=>X[1]>b.ts)||it[0],h=it.slice().reverse().find(X=>X[1]<=b.ts)||it[it.length-1];b.where=b.turn?`${b.turn}\uBC88 \uCF54\uB108 \uADFC\uCC98`:`${h[0]}\uBC88\uACFC ${dt[0]}\uBC88 \uCF54\uB108 \uC0AC\uC774`}let u=c.sessions.map(b=>({day:b[0],a:Qo(b[1]),b:Qo(b[2]),series:b[3],ko:b[5],note:b[6]})),[_,S,H]=c.day0,M=[0,1,2].map(b=>qo(_,S+1,H+b,c.tz,Jo,tr)),U=Tt("standlist"),K={};Tt("standcount").textContent=String(v.length);let N=v.slice().sort((b,C)=>(b.zone||9)-(C.zone||9)||b.ts-C.ts);for(let b of N){let C=Ne("li");C.dataset.id=b.id;let T=Ne("button","srow");T.type="button",T.setAttribute("aria-expanded","false");let it=Ne("span");it.append(Ne("b",null,b.name),Ne("small",null,b.where)),T.append(it),b.zone&&T.append(Ne("span","zb","Zone "+b.zone));let dt=Ne("div","sbody");b.desc&&dt.append(Ne("p",null,b.desc));let h=Ne("div","sfacts");h.innerHTML=`<span>\uAE38\uC774 <b>${Math.round(b.len)}m</b></span><span>\uD2B8\uB799\uAE4C\uC9C0 <b>${Math.round(b.td)}m</b></span>`,dt.append(h);let X=Ne("button","btn","\uC790\uB9AC\uC5D0\uC11C \uBCF4\uAE30");X.type="button",X.addEventListener("click",()=>q(b.id)),dt.append(X),T.addEventListener("click",()=>j(t.sel===b.id?null:b.id,!0)),C.append(T,dt),U.append(C),K[b.id]={li:C,b:T}}function F(){for(let b of v){let C=K[b.id],T=t.sel===b.id;C.li.classList.toggle("on",T),C.b.setAttribute("aria-expanded",T?"true":"false"),C.li.hidden=!!(t.zone&&b.zone!==t.zone)}}function j(b,C){if(t.sel=b,F(),Lt(),!b)return;let T=f.stands[b];if(K[b].li.scrollIntoView({block:"nearest",behavior:t.reduce?"auto":"smooth"}),C){let it=T.look[0]-T.c[0],dt=T.look[1]-T.c[1],h=Math.max(T.len,60);d.flyTo({tx:(T.c[0]+T.look[0])/2,tz:(T.c[1]+T.look[1])/2,dist:ae(h*3,220,520),yaw:Math.atan2(it,dt)+.5,pitch:.52},1.5)}}{let b=Tt("zoneseg"),C=[...new Set(v.map(dt=>dt.zone).filter(dt=>dt!=null))].sort((dt,h)=>dt-h),T=c.raw.zones||{};b.hidden=!C.length,b.innerHTML='<button type="button" data-z="" aria-pressed="true">\uC804\uCCB4</button>'+C.map(dt=>`<button type="button" data-z="${dt}" aria-pressed="false">${T[dt]&&T[dt].name||"Zone "+dt}</button>`).join("");let it=document.querySelector('.opt[data-layer="gates"]');it&&(it.hidden=!(f.gates&&f.gates.length))}Tt("zoneseg").addEventListener("click",b=>{let C=b.target.closest("button");if(C){t.zone=C.dataset.z?+C.dataset.z:null;for(let T of Tt("zoneseg").children)T.setAttribute("aria-pressed",T===C?"true":"false");t.sel&&t.zone&&v.find(T=>T.id===t.sel).zone!==t.zone&&(t.sel=null),F(),Lt()}});function D(b,C){let T=f.stands[b],it=T.rows[C],dt=n.crowd.seatNear(b,it[0],it[2]);if(!dt)return it;let h=dt.eye,X=Math.atan2(-T.dn[0],-T.dn[1]),J=Math.atan2(it[3]-h[0],it[4]-h[2])-X;J=Math.atan2(Math.sin(J),Math.cos(J)),J=ae(J,-.45,.45);let ot=Math.max(18,Math.hypot(it[3]-h[0],it[4]-h[2]));return[h[0],h[1],h[2],h[0]+Math.sin(X+J)*ot,h[2]+Math.cos(X+J)*ot]}function q(b,C){let T=f.stands[b];t.sel=b,t.seat=b,C&&(t.row=C);let it=D(b,t.row);d.enterSeat(it.slice(0,3),[it[3],.9,it[4]],t.reduce?.01:1.6),Tt("seatname").textContent=/grandstand/i.test(T.name)?T.name:T.name+" \uAD00\uB78C\uC11D";let dt=v.find(h=>h.id===b);Tt("seatsub").textContent=dt.where+` \xB7 \uB208\uB192\uC774 ${it[1].toFixed(1)}m`;for(let h of Tt("rowseg").children)h.setAttribute("aria-pressed",h.dataset.r===t.row?"true":"false");Tt("seathud").hidden=!1,Tt("top").hidden=!0,Tt("panel").classList.remove("open"),kt(!0,matchMedia("(pointer: coarse)").matches?"\uB04C\uC5B4\uC11C \uB458\uB7EC\uBCF4\uACE0, \uB450 \uC190\uAC00\uB77D\uC73C\uB85C \uB2F9\uACA8 \uBCF4\uC138\uC694":"\uB04C\uC5B4\uC11C \uB458\uB7EC\uBCF4\uACE0, \uD720\uB85C \uB2F9\uACA8 \uBCF4\uC138\uC694"),F(),Lt()}function y(){if(!t.seat)return;let b=t.seat,C=f.stands[b];t.seat=null;let T=C.look[0]-C.c[0],it=C.look[1]-C.c[1];d.leaveSeat({tx:(C.c[0]+C.look[0])/2,tz:(C.c[1]+C.look[1])/2,dist:ae(Math.max(C.len,60)*3,220,520),yaw:Math.atan2(T,it)+.5,pitch:.52}),Tt("seathud").hidden=!0,Tt("top").hidden=!1,kt(!1),Lt()}Tt("seatback").addEventListener("click",y),Tt("rowseg").addEventListener("click",b=>{let C=b.target.closest("button");C&&t.seat&&(t.row=C.dataset.r,I())});function I(){let b=D(t.seat,t.row),C={yaw:d.seat.gyaw,pitch:d.seat.gpitch,fov:d.seat.gfov};d.enterSeat(b.slice(0,3),[b[3],.9,b[4]],t.reduce?.01:.6),d.seat.yaw=d.seat.gyaw=C.yaw,d.seat.pitch=d.seat.gpitch=C.pitch,d.seat.fov=d.seat.gfov=C.fov;let T=v.find(it=>it.id===t.seat);Tt("seatsub").textContent=T.where+` \xB7 \uB208\uB192\uC774 ${b[1].toFixed(1)}m`;for(let it of Tt("rowseg").children)it.setAttribute("aria-pressed",it.dataset.r===t.row?"true":"false")}let z=Tt("dayseg");c.days.forEach((b,C)=>{let T=Ne("button",null,b.w);T.type="button",T.dataset.d=C,T.setAttribute("aria-label",`${b.d.replace(".","\uC6D4 ")}\uC77C ${b.w}\uC694\uC77C`),z.append(T)}),z.addEventListener("click",b=>{let C=b.target.closest("button");C&&n.setTime(+C.dataset.d,t.min)});let P=Tt("tslider"),[tt,st]=c.range;P.min=tt,P.max=st,P.addEventListener("input",()=>n.setTime(t.day,+P.value));let et=b=>(b-tt)/(st-tt)*100,at=null,Et=.12,Ft=[0,0];function Nt(){let b=[],C=h=>Math.round(255*Math.pow(ae(h*(2.51*h+.03)/(h*(2.43*h+.59)+.14),0,1),.45454545454545453));for(let h=tt;h<=st;h+=15){let X=Date.UTC(_,S,H+t.day,0,0)-c.tz*36e5+h*6e4,J=Dn(X,Jo,tr),ot=Yn(J.alt,J.az),G=[0,1,2].map(rt=>C(ot.skyHor[rt]*.55+ot.skyZen[rt]*.45));b.push(`rgb(${G[0]},${G[1]},${G[2]}) ${et(h).toFixed(1)}%`)}Tt("tbsky").style.background=`linear-gradient(90deg, ${b.join(",")})`;let T=Tt("tbsess");T.textContent="";for(let h of u)if(h.day===t.day){let X=Ne("span",h.series==="f1"?"":"o");X.style.left=et(h.a)+"%",X.style.width=Math.max(.6,et(h.b)-et(h.a))+"%",T.append(X)}let it=M[t.day];Tt("tbsun").style.left=et(it)+"%",Tt("tbsun").firstElementChild.textContent="\uD574\uB118\uC774 "+qn(it);let dt=Tt("tbchips");dt.textContent="";for(let h of u)if(h.day===t.day){let X=Ne("button","chip",`${h.ko} ${qn(h.a)}`);X.type="button",X.dataset.a=h.a,X.dataset.b=h.b,X.addEventListener("click",()=>n.setTime(t.day,Math.min(h.a+Math.min(10,(h.b-h.a)/2),h.b-1))),dt.append(X)}for(let h of z.children)h.setAttribute("aria-pressed",+h.dataset.d===t.day?"true":"false")}let ne=-1;function pt(){ne!==t.day&&(Nt(),ne=t.day),P.value=Math.round(t.min),P.setAttribute("aria-valuetext",`${c.days[t.day].w}\uC694\uC77C ${qn(t.min)}`),Tt("tbtime").textContent=qn(t.min);let b=u.filter(h=>h.day===t.day),C=b.find(h=>t.min>=h.a&&t.min<h.b),T=b.filter(h=>h.a>t.min).sort((h,X)=>h.a-X.a)[0],it=Tt("tbstate"),dt;if(C)dt=`${C.ko} \uC9C4\uD589 \uC911`;else if(T){let h=Math.round(T.a-t.min);dt=`${T.ko} ${h>=60?Math.floor(h/60)+"\uC2DC\uAC04"+(h%60?" "+h%60+"\uBD84":""):h+"\uBD84"} \uB4A4`}else dt="\uC624\uB298 \uD2B8\uB799 \uC77C\uC815\uC774 \uB05D\uB0AC\uC5B4\uC694";it.classList.toggle("live",!!C),it.lastElementChild.textContent=dt,at=C&&C.series==="f1"?{...C,cars:22}:null,Ft[0]=T&&T.series==="f1"&&!C&&T.a-t.min<=5?1:0,Ft[1]=C?1:0,Et=C?C.series==="f1"?1:.55:T&&T.a-t.min<60?.5:.12;for(let h of Tt("tbchips").children)h.setAttribute("aria-pressed",t.min>=+h.dataset.a&&t.min<+h.dataset.b?"true":"false");Lt()}let xt={btnset:Tt("popset"),btninfo:Tt("popinfo")};for(let[b,C]of Object.entries(xt))Tt(b).addEventListener("click",()=>{let T=C.hidden;for(let[it,dt]of Object.entries(xt))dt.hidden=!0,Tt(it).setAttribute("aria-pressed","false");C.hidden=!T,Tt(b).setAttribute("aria-pressed",T?"true":"false"),Lt()});Tt("popset").addEventListener("click",b=>{let C=b.target.closest(".opt");if(C){let it=C.dataset.layer;t.layers[it]=!t.layers[it],C.setAttribute("aria-pressed",t.layers[it]?"true":"false"),Lt();return}let T=b.target.closest("#qseg button");if(T){t.quality=T.dataset.q,t.scale=1,t.degrade=0;for(let it of Tt("qseg").children)it.setAttribute("aria-pressed",it===T?"true":"false")}});let se=We.sources(f);for(let[b,C]of se){let T=Ne("li");T.append(Ne("b",null,b),document.createTextNode(C)),Tt("srclist").append(T)}Tt("mtoggle").addEventListener("click",()=>{Tt("panel").classList.toggle("open"),setTimeout(Lt,300)}),Tt("pclose").addEventListener("click",()=>{Tt("panel").classList.remove("open"),setTimeout(Lt,300)});function Z(){for(let[b,C]of Object.entries(xt))if(!C.hidden)return C.hidden=!0,Tt(b).setAttribute("aria-pressed","false"),!0;return innerWidth<860&&Tt("panel").classList.contains("open")?(Tt("panel").classList.remove("open"),setTimeout(Lt,300),!0):!1}addEventListener("keydown",b=>{if(b.key==="Escape"){t.seat&&y();for(let[C,T]of Object.entries(xt))T.hidden=!0,Tt(C).setAttribute("aria-pressed","false");Tt("panel").classList.remove("open")}}),Tt("gl").addEventListener("keydown",b=>{let C=b.key,T=!0;t.seat?C==="ArrowLeft"?d.seat.gyaw+=.12:C==="ArrowRight"?d.seat.gyaw-=.12:C==="ArrowUp"?d.seat.gpitch+=.08:C==="ArrowDown"?d.seat.gpitch-=.08:T=!1:C==="ArrowLeft"?d.goal.yaw+=.15:C==="ArrowRight"?d.goal.yaw-=.15:C==="ArrowUp"?d.goal.pitch+=.08:C==="ArrowDown"?d.goal.pitch-=.08:C==="+"||C==="="?d.goal.dist*=.85:C==="-"?d.goal.dist*=1.18:T=!1,T&&(b.preventDefault(),d.goal.pitch=ae(d.goal.pitch,.14,1.5),d.goal.dist=ae(d.goal.dist,45,3600),d.poke())});let ut=0;function kt(b,C){let T=Tt("hint");b?(T.textContent=C,T.classList.remove("off"),clearTimeout(ut),ut=setTimeout(()=>T.classList.add("off"),5200)):T.classList.add("off")}let lt=Tt("labels"),At=[],Rt=(b,C,T,it,dt,h,X,J={})=>{dt.classList.add("lb",b),dt.hidden=!0,lt.append(dt),At.push({kind:b,x:C,y:T,z:it,node:dt,pri:h,w:X,h:b==="stand"?28:22,shown:!1,...J})};for(let b of v){let C=Ne("div"),T=Ne("button");T.type="button",T.tabIndex=-1,T.append(Ne("i"),document.createTextNode(b.name)),T.addEventListener("click",()=>{Tt("panel").classList.contains("open")===!1&&innerWidth<860&&Tt("panel").classList.add("open"),j(b.id,!0)}),C.append(T),Rt("stand",b.c[0],b.roof?b.roof+7:b.top+5,b.c[1],C,20+(b.len>80?5:0),b.name.length*7.4+34,{id:b.id,zone:b.zone})}for(let b of f.turns)Rt("turn",b.x,2.5,b.z,Ne("div",null,String(b.n)),10,22,{cx:b.cx,cz:b.cz});for(let b of c.landmarks){let C=Ne("div",b.w?"w":null,b.t);Rt("place",b.xy[0],f.placeH&&f.placeH[b.t]||4,b.xy[1],C,b.r===1?30:b.r===2?8:4,b.t.length*13+4,{r:b.r})}for(let b of f.gates)Rt("gate",b.xy[0],6,b.xy[1],Ne("div",null,"\uAC8C\uC774\uD2B8 "+b.n),6,52);let Ct=!0,Wt=null,Lt=()=>{Ct=!0,Wt=null},oe=L.heights,[me,$e]=f.bbox;function Pt(b,C,T,it){let dt=C-b[0],h=T-b[1],X=it-b[2],J=Math.hypot(dt,X),ot=Math.min(900,Math.ceil(J/5));for(let G=2;G<ot;G++){let rt=G/ot;if(J*(1-rt)<40)break;let vt=Math.floor((b[0]+dt*rt-me)/oe.cell),Vt=Math.floor((b[2]+X*rt-$e)/oe.cell);if(!(vt<0||Vt<0||vt>=oe.w||Vt>=oe.h)&&oe.d[Vt*oe.w+vt]*oe.step>b[1]+h*rt+1.5)return!0}return!1}function Ke(b,C,T){let it=[],dt=b.vp,h=t.layers;if(!Wt){Wt=[];let G=$t();for(let rt of[Tt("top"),Tt("timebar"),Tt("seathud"),Tt("popset"),Tt("popinfo"),document.querySelector(".tools"),Tt("panel")]){if(!rt||rt.hidden)continue;let vt=rt.getBoundingClientRect();vt.width&&vt.top<G.bottom&&Wt.push([vt.left-G.left,vt.top-G.top,vt.right-G.left,vt.bottom-G.top])}}for(let G of Wt)it.push(G);let X=d.cur.dist>1500&&!b.seat,J=Math.hypot(b.eye[0]-d.cur.tx,b.eye[1],b.eye[2]-d.cur.tz),ot=[];for(let G of At){let rt=!0;if(G.kind==="stand"?rt=h.stands&&!b.seat:G.kind==="turn"?rt=h.turns:G.kind==="place"?rt=h.places:G.kind==="gate"&&(rt=h.gates&&!b.seat),rt&&!b.seat&&G.kind==="turn"&&J>2600&&(rt=!1),rt&&!b.seat&&G.kind==="place"&&G.r===3&&J>1700&&(rt=!1),rt&&!b.seat&&G.kind==="place"&&G.r===2&&J>3600&&(rt=!1),rt){let vt=na.proj(dt,G.x,G.y,G.z);vt[3]<=.5?rt=!1:(G.sx=(vt[0]/vt[3]*.5+.5)*C,G.sy=(.5-vt[1]/vt[3]*.5)*T,G.d=vt[3],(G.sx<-40||G.sx>C+40||G.sy<-20||G.sy>T+20)&&(rt=!1),b.seat&&G.kind==="turn"&&G.d>420&&(rt=!1),b.seat&&G.kind==="place"&&G.d>2600&&(rt=!1),rt&&!b.seat&&G.kind==="turn"&&G.d>Math.max(700,d.cur.dist*2.4)&&(rt=!1),rt&&(b.seat||b.eye[1]<420)&&(G.kind==="place"||G.kind==="turn")&&Pt(b.eye,G.x,G.y,G.z)&&(rt=!1))}rt?ot.push(G):G.shown&&(G.node.hidden=!0,G.shown=!1)}ot.sort((G,rt)=>rt.pri+(rt.id===t.sel?100:0)-(G.pri+(G.id===t.sel?100:0))||G.d-rt.d);for(let G of ot){let rt=G.kind==="stand"&&X&&G.id!==t.sel,vt=rt?16:G.w,Vt=rt?16:G.h,Mt=G.sx-vt/2,Bt=G.sy-Vt,he=Mt+vt,re=G.sy,Qt=Mt<4||he>C-4||Bt<4;if(!Qt){for(let xe of it)if(Mt<xe[2]+4&&he>xe[0]-4&&Bt<xe[3]+3&&re>xe[1]-3){Qt=!0;break}}if(Qt){G.shown&&(G.node.hidden=!0,G.shown=!1);continue}it.push([Mt,Bt,he,re]),G.node.style.transform=`translate3d(${Math.round(Mt)}px,${Math.round(Bt)}px,0)`,G.shown||(G.node.hidden=!1,G.shown=!0),G.kind==="stand"&&(G.node.classList.toggle("mini",rt),G.node.classList.toggle("sel",G.id===t.sel),G.node.classList.toggle("dim",!!(t.zone&&G.zone!==t.zone)))}}function Ce(b,C,T){if(t.seat)return;let it=n.frame;if(!it)return;let dt=$t(),h=Bo(it.invVp,b-dt.left,C-dt.top,dt.width,dt.height);if(h.d[1]>=-1e-4)return;let X=null;for(let J of v){if(t.zone&&J.zone!==t.zone)continue;let ot=(J.top*.5-h.o[1])/h.d[1];if(ot<=0)continue;let G=h.o[0]+h.d[0]*ot,rt=h.o[2]+h.d[2]*ot;Q(G,rt,J.ring,4)&&(!X||ot<X.t)&&(X={id:J.id,t:ot})}if(X){j(X.id,!0),innerWidth<860&&Tt("panel").classList.add("open");return}if(T){let J=-h.o[1]/h.d[1];d.flyTo({tx:h.o[0]+h.d[0]*J,tz:h.o[2]+h.d[2]*J,dist:Math.max(d.cur.dist*.55,120)},.9)}}function Q(b,C,T,it){let dt=!1;for(let h=0,X=T.length-1;h<T.length;X=h++){let[J,ot]=T[h],[G,rt]=T[X];ot>C!=rt>C&&b<(G-J)*(C-ot)/(rt-ot)+J&&(dt=!dt)}if(dt||!it)return dt;for(let h=0,X=T.length-1;h<T.length;X=h++){let[J,ot]=T[h],[G,rt]=T[X],vt=G-J,Vt=rt-ot,Mt=ae(((b-J)*vt+(C-ot)*Vt)/(vt*vt+Vt*Vt||1),0,1);if(Math.hypot(b-J-vt*Mt,C-ot-Vt*Mt)<it)return!0}return!1}let mt=null,$t=()=>mt||(mt=Tt("gl").getBoundingClientRect());addEventListener("resize",()=>{mt=null,Lt()});let le=0;function qt(b,C,T){(b.moving||Ct)&&(Ke(b,C,T),Ct=!1);let it=performance.now();if(!Tt("popset").hidden&&it-le>500){le=it;let dt=L.info(),h=t.tier==="high"?"PC":"\uBAA8\uBC14\uC77C \xB7 \uD1A0\uC2A4";Tt("meter").textContent=`\uC9C0\uAE08 ${h} \uD488\uC9C8 \xB7 ${dt.w}\xD7${dt.h}`+(t.ms?` \xB7 \uD504\uB808\uC784 ${t.ms.toFixed(0)}ms`:"")+` \xB7 \uC0BC\uAC01\uD615 ${Math.round(dt.tris/1e4)}\uB9CC \uAC1C`}}function ve(b,C){if(t.seat)return{x:0,y:0};if(b>=860)return{x:Math.min(.3,372/b),y:Math.min(.2,110/C)};let T=Tt("timebar").offsetHeight||190;return{x:0,y:Math.min(.3,(T-60)/C)}}function qe(){pt(),F(),kt(!0,matchMedia("(pointer: coarse)").matches?"\uB04C\uC5B4\uC11C \uB3CC\uB9AC\uACE0, \uB450 \uC190\uAC00\uB77D\uC73C\uB85C \uC62E\uAE30\uAC70\uB098 \uB2F9\uACA8 \uBCF4\uC138\uC694":"\uB04C\uC5B4\uC11C \uB3CC\uB9AC\uACE0, \uD720\uB85C \uB2F9\uACA8 \uBCF4\uC138\uC694")}return{tap:Ce,hint:kt,time:pt,frame:qt,ready:qe,offset:ve,closeTop:Z,dirtyKey:()=>(t.sel||"")+"|"+(t.zone||"")+"|"+(t.seat||"")+"|"+t.row+"|"+JSON.stringify(t.layers),crowd:()=>Et,sig:b=>(b[0]=Ft[0],b[1]=Ft[1],b),liveSession:()=>at,standState:b=>{let C=v[b];return!C||t.seat?0:t.zone&&C.zone!==t.zone?2:C.id===t.sel?1:0},select:j,enterSeat:q,leaveSeat:y}}var ar=n=>((n+9)%18+18)%18<2,Nr=(n,f,d)=>{let t=Math.sin(n*127.1+f*311.7+d*74.7)*43758.5453;return t-Math.floor(t)};function Zn(n,f,d){let t=!1;for(let c=0,L=d.length-1;c<d.length;L=c++){let g=d[c][0],v=d[c][1],i=d[L][0],u=d[L][1];v>f!=u>f&&n<(i-g)*(f-v)/(u-v)+g&&(t=!t)}return t}function nr(n,f){let d=Object.keys(f.stands).map((y,I)=>{let z=f.stands[y],P=0;for(let[tt,st]of z.ring)P=Math.max(P,Math.hypot(tt-z.cc[0],st-z.cc[1]));return{id:y,i:I,cc:z.cc,ax:z.ax,dn:z.dn,d0:z.d0,dr:z.dr,rr:z.rr,frontH:z.frontH,rowsN:z.rowsN,ring:z.ring,rad:P,yaw:Math.atan2(-z.dn[0],-z.dn[1])}}),t=Object.fromEntries(d.map(y=>[y.id,y])),c=(y,I,z,P)=>{let tt=y.d0+(I+.66)*y.dr,st=(z+.5)*.52;return P[0]=y.cc[0]+y.dn[0]*tt+y.ax[0]*st,P[1]=y.frontH+I*y.rr,P[2]=y.cc[1]+y.dn[1]*tt+y.ax[1]*st,P},L=(y,I,z)=>{if(I<0||I>=y.rowsN||ar(z))return!1;let P=c(y,I,z,[0,0,0]);return Zn(P[0]+y.ax[0]*.24,P[2]+y.ax[1]*.24,y.ring)&&Zn(P[0]-y.ax[0]*.24,P[2]-y.ax[1]*.24,y.ring)&&Zn(P[0]-y.dn[0]*.3,P[2]-y.dn[1]*.3,y.ring)&&Zn(P[0]+y.dn[0]*.1,P[2]+y.dn[1]*.1,y.ring)};function g(y,I,z){let P=t[y],tt=Math.round(((I-P.cc[0])*P.dn[0]+(z-P.cc[1])*P.dn[1]-P.d0)/P.dr-.66),st=Math.floor(((I-P.cc[0])*P.ax[0]+(z-P.cc[1])*P.ax[1])/.52);for(let et=0;et<40;et++)for(let at=-Math.min(et,3);at<=Math.min(et,3);at++)for(let Et of et?[-et,et]:[0]){let Ft=Math.min(P.rowsN-1,Math.max(0,tt+at)),Nt=st+Et;if(L(P,Ft,Nt)){let ne=c(P,Ft,Nt,[0,0,0]);return{s:P,k:Ft,j:Nt,eye:[ne[0]+P.dn[0]*.03,ne[1]+1.16,ne[2]+P.dn[1]*.03]}}}return null}let v=new Float32Array(n.MAXSEAT*6),i=new Float32Array(n.MAXWALK*6),u=n.walkers,_=u.length/4,S=72,H=new Float32Array(Math.max(n.MAXSEAT,n.MAXWALK)*6);function M(y,I,z,P){let tt=[];for(let st=0;st<I.length-1;st++){let et=I[st],at=I[st+1],Et=new Uint32Array(14),Ft=new Uint8Array(Math.max(0,at-et));for(let pt=et;pt<at;pt++){let xt=y[pt*6]-z,se=y[pt*6+2]-P,Z=xt*xt+se*se<2.6?0:1+Math.min(11,Math.max(0,Math.floor((Math.atan2(xt,se)+Math.PI)/(Math.PI/6))));Ft[pt-et]=Z,Et[Z+1]++}for(let pt=1;pt<14;pt++)Et[pt]+=Et[pt-1];let Nt=Array.from(Et,pt=>pt+et),ne=Et.slice(0,13);H.set(y.subarray(et*6,at*6));for(let pt=0;pt<at-et;pt++)y.set(H.subarray(pt*6,pt*6+6),(et+ne[Ft[pt]]++)*6);tt.push(Nt)}return tt}function U(y,I,z,P,tt,st,et){let at=[],Et=[],Ft=[],Nt=[];for(let lt of d){if(Math.hypot(y-lt.cc[0],z-lt.cc[1])>lt.rad+S)continue;let At=(y-lt.cc[0])*lt.ax[0]+(z-lt.cc[1])*lt.ax[1],Rt=(y-lt.cc[0])*lt.dn[0]+(z-lt.cc[1])*lt.dn[1]-lt.d0,Ct=Math.max(0,Math.floor((Rt-S)/lt.dr)),Wt=Math.min(lt.rowsN-1,Math.ceil((Rt+S)/lt.dr)),Lt=Math.floor((At-S)/.52),oe=Math.ceil((At+S)/.52);for(let me=Ct;me<=Wt;me++){let $e=lt.frontH+me*lt.rr,Pt=lt.d0+(me+.66)*lt.dr,Ke=lt.cc[0]+lt.dn[0]*Pt,Ce=lt.cc[1]+lt.dn[1]*Pt,Q=($e-I)*($e-I);for(let mt=Lt;mt<=oe;mt++){if(ar(mt))continue;let $t=(mt+.5)*.52,le=Ke+lt.ax[0]*$t,qt=Ce+lt.ax[1]*$t,ve=(le-y)*(le-y)+Q+(qt-z)*(qt-z);ve>S*S||(at.push(ve),Et.push(lt.i),Ft.push(me),Nt.push(mt))}}}let ne=Uint32Array.from(at.keys()).sort((lt,At)=>at[lt]-at[At]),pt=0,xt=S,se=[0,0,0];for(let lt of ne){if(pt>=P){xt=Math.sqrt(at[lt]);break}let At=d[Et[lt]],Rt=Ft[lt],Ct=Nt[lt];if(!L(At,Rt,Ct))continue;c(At,Rt,Ct,se);let Wt=0;if(tt&&tt.s===At){if(Ct===tt.j&&Rt===tt.k)Wt=3;else if(Rt===tt.k&&Math.abs(Ct-tt.j)===1)Wt=1;else if(Rt<tt.k&&Rt>=tt.k-3){let oe=se[0]-y,me=se[2]-z,$e=Math.hypot(oe,me)||1;$e<3.4&&(oe*tt.dir[0]+me*tt.dir[1])/$e>.93&&(Wt=1)}}let Lt=pt*6;v[Lt]=se[0],v[Lt+1]=se[1],v[Lt+2]=se[2],v[Lt+3]=At.yaw,v[Lt+4]=Nr(Ct,Rt,At.i),v[Lt+5]=Wt,pt++}let Z=Math.min(st,pt),ut=Math.min(et,pt-Z),kt=tt&&pt?M(v,[0,Z,Z+ut,pt],y,z):null;return n.setSeats(v,pt,[y,I,z,pt?xt:0],st,et,kt),pt}let K=new Float32Array(_),N=new Uint32Array(_);function F(y,I,z,P,tt,st){let et=0;for(let Nt=0;Nt<_;Nt++){let ne=u[Nt*4]-y,pt=u[Nt*4+1]-I,xt=ne*ne+pt*pt;xt<P*P&&(K[Nt]=xt,N[et++]=Nt)}let at=N.subarray(0,et).slice().sort((Nt,ne)=>K[Nt]-K[ne]),Et=Math.min(z,et);for(let Nt=0;Nt<Et;Nt++){let ne=at[Nt],pt=Nt*6;i[pt]=u[ne*4],i[pt+1]=0,i[pt+2]=u[ne*4+1],i[pt+3]=u[ne*4+2],i[pt+4]=u[ne*4+3],i[pt+5]=2}let Ft=Math.min(tt,Et);return n.setWalkers(i,Et,tt,st&&Et?M(i,[0,Ft,Et],y,I):null),Et}let j={key:"",x:1e9,y:0,z:1e9},D={seats:0,walkers:0};function q(y,I,z){let P=I.seat?t[I.seat]:null,tt,st,et,at,Et=null;P?([tt,st,et]=y.seat.eye,at="s"+I.seat):(at=y.cur.dist<(j.key==="o"?600:520)?"o":"f",tt=y.cur.tx,st=0,et=y.cur.tz),at+="|"+z.seats+"|"+z.walkers+"|"+z.seatHi;let Ft=Math.hypot(tt-j.x,st-j.y,et-j.z);if(at===j.fullKey&&(at[0]==="f"||Ft<(P?.05:12)))return D;if(j={key:at[0],fullKey:at,x:tt,y:st,z:et},at[0]==="f")return n.setSeats(v,0,[0,0,0,0]),n.setWalkers(i,0),D={seats:0,walkers:0},D;if(P){let Nt=g(I.seat,tt,et);Nt&&(Et={...Nt,dir:[-Math.sin(y.seat.gyaw),-Math.cos(y.seat.gyaw)]})}return D={seats:U(tt,st,et,P?z.seats:0,Et,P?z.seatHi:0,z.seatMid),walkers:F(tt,et,z.walkers,P?420:700,P?z.walkNear:Math.round(z.walkNear*.5),!!P)},D}return{update:q,seatNear:g,counts:()=>D}}var Ir="M200,0h300c154.5,0 197.1,37.3 199.9,184h-144.9c-4.7,-48.9 -26.1,-62 -86.9,-62h-236c-70.4,0 -88,17.6 -88,88v280c0,70.4 17.6,88 88,88h236c70.4,0 88,-17.6 88,-88v-39h-206v-122h350v171c0,160 -40,200 -200,200h-300c-160,0 -200,-40 -200,-200v-300c0,-160 40,-200 200,-200zM764,700l235,-700h300l235,700h-146.9l-53,-158h-370.2l-53,158zM1004.9,420h288.2l-100,-298h-88.2zM1618,700v-700h187.2l339,481.6l17.4,33.3l-7.6,-36.4v-478.5h144v700h-187.2l-339,-481.6l-17.4,-33.3l7.6,36.4v478.5zM2451,0h528c48.8,0 61,12.2 61,61c0,48.8 -12.2,61 -61,61l-192,0v578h-144v-578h-192c-48.8,0 -61,-12.2 -61,-61c0,-48.8 12.2,-61 61,-61zM3128,700v-700h470c147.2,0 184,36.8 184,184v74.5c0,113.4 -27.9,143.1 -138.8,144l164.8,297.5h-175.7l-164.8,-297.5h-195.6v297.5zM3585.2,280.5c42.2,0 52.8,-10.6 52.8,-52.8v-26.5c0,-63.4 -15.8,-79.2 -79.2,-79.2h-286.8v158.5zM3816,0h181.4l187.7,227.1l9.2,33.5l12.5,-33.5l187.7,-227.1h181.4l-308,372.6v327.4h-144v-327.4z";var Da="#0b0c0e",Ua="#F2F4F7",Vr=/(?:^#?|&)site=0(?:&|$)/.test(location.hash)?"":"gantryracing.com",nn=["Know when it\u2019s lights out.","F1 \xB7 WEC \xB7 WRC \xB7 IMSA \uACBD\uAE30 \uC77C\uC815, \uD55C\uAD6D \uC2DC\uAC04\uC73C\uB85C","\uC138\uC158 \uC2DC\uAC01, \uCE74\uC6B4\uD2B8\uB2E4\uC6B4, \uC911\uACC4 \uC815\uBCF4\uAE4C\uC9C0 \uD55C\uACF3\uC5D0\uC11C",Vr],Cs='"Pretendard Variable", "Pretendard", system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',ua=2048,Hr=1024,Qn=128,Ba=1.2;function sr(n,f,d,t,c){let L=t/700;n.save(),n.translate(f,d),n.scale(L*Ba,L),n.fillStyle=c,n.beginPath();let g=61;n.moveTo(g,0),n.lineTo(1330-g,0),n.arc(1330-g,g,g,-Math.PI/2,Math.PI/2),n.lineTo(g,122),n.arc(g,g,g,Math.PI/2,Math.PI*1.5),n.fill();for(let v=0;v<5;v++)for(let i of[330,610])n.beginPath(),n.arc(105+v*280,i,98,0,Math.PI*2),n.fill();return n.restore(),1330*L*Ba}function Wr(n,f,d,t,c){let L=t/700;return n.save(),n.translate(f,d),n.scale(L*Ba,L),n.fillStyle=c,n.fill(new Path2D(Ir)),n.restore(),4576*L*Ba}function an(n,f,d,t,c){let L=t/700*Ba,g=6326*L,v=f-g/2,i=d-t/2;sr(n,v,i,t,c),Wr(n,v+1750*L,i,t,c)}function Jn(n,f,d,t,c,L,g=700,v=0){n.save(),n.font=`${g} ${c}px ${Cs}`,n.textBaseline="middle",n.fillStyle=L;let i=n.measureText(t).width*Ba,u=v?1330*v/700*Ba+v*.7*Ba:0,_=f-(i+u)/2;v&&(sr(n,_,d-v/2,v,L),_+=u),n.translate(_,d+c*.04),n.scale(Ba,1),n.fillText(t,0,0),n.restore()}function or(n){n.width=ua,n.height=Hr;let f=n.getContext("2d"),d=(c,L)=>(f.fillStyle=L,f.fillRect(0,c*Qn,ua,Qn),c*Qn+Qn/2),t;return t=d(0,Da),an(f,ua/2,t,74,Ua),t=d(1,Ua),an(f,ua/2,t,74,Da),t=d(2,Da),Jn(f,ua/2,t,nn[0],64,Ua,700,56),t=d(3,Da),Jn(f,ua/2,t,nn[1],56,Ua,700),t=d(4,Ua),nn[3]?Jn(f,ua/2,t,nn[3],62,Da,700,56):an(f,ua/2,t,74,Da),t=d(5,Da),Jn(f,ua/2,t,nn[2],56,Ua,600),t=d(6,Da),an(f,ua*.25,t,60,Ua),an(f,ua*.75,t,60,Ua),t=d(7,Ua),an(f,ua*.25,t,60,Da),an(f,ua*.75,t,60,Da),n}async function rr(){try{document.fonts&&document.fonts.load&&await Promise.race([Promise.all([document.fonts.load(`700 56px ${Cs}`,nn.join("")),document.fonts.load(`600 56px ${Cs}`,nn[2])]),new Promise(n=>setTimeout(n,2500))])}catch{}}var Gr={x:0,y:0},Kr=We.lat,jr=We.lon,ha=document.getElementById("gl"),e0=new URLSearchParams(location.search),Oe=new URLSearchParams(location.hash.replace(/^#/,"")),on=Oe.get("embed")==="1";(Oe.get("theme")==="light"||Oe.get("theme")==="dark")&&(document.documentElement.dataset.theme=Oe.get("theme"));var Bs=Oe.get("strict")==="1",Ea=(n,f)=>{if(!(!on||parent===window))try{parent.postMessage({type:"gantry3d",ev:n,...f},Bs?location.origin:"*")}catch{}},sn={store:null,clock:null,waiters:[]};on&&addEventListener("message",n=>{let f=n.data;n.source!==parent||Bs&&n.origin!==location.origin||!f||f.type!=="gantry3d"||(f.cmd==="init"?(sn.store=f.store||{},sn.clock=f.clock||null,sn.waiters.splice(0).forEach(d=>d())):f.cmd==="clock"&&(sn.clock=f.clock||null,sn.onClock&&sn.onClock()))});Ea("hello",{});var Xr=performance.now(),ts=!on||Oe.get("back")!=="0",ct={day:We.start.day,min:We.start.min,quality:"auto",tier:"high",scale:1,sel:null,seat:null,row:"mid",ticket:"none",layers:{stands:!0,turns:!0,places:!0,gates:!1},live:null,reduce:matchMedia("(prefers-reduced-motion: reduce)").matches},Ps={high:{dpr:2,maxPx:28e5,dprOut:2,maxOut:62e5,msaa:4,shadow:4096,hq:!0,refl:!0,bloom:6,trees:1,fence:!0,ao:!0,seats:2800,seatHi:220,seatMid:900,walkers:2e3,walkNear:420,treeHi:260,carNear:8,carReach:140},lite:{dpr:1.6,maxPx:11e5,dprOut:3,maxOut:33e5,msaa:4,shadow:2048,hq:!1,refl:!1,bloom:4,trees:.5,fence:!0,seats:900,seatHi:60,seatMid:240,walkers:500,walkNear:100,treeHi:80,carNear:3,carReach:70}};function Us(){if(ct.quality!=="auto")return ct.quality;if(ct.forceLite)return"lite";let n=matchMedia("(pointer: coarse)").matches,f=Math.min(innerWidth,innerHeight)<700,d=navigator.deviceMemory||8,t=navigator.hardwareConcurrency||8;return n||f||d<=4||t<=4?"lite":"high"}async function Yr(){let n=document.getElementById("load"),f=document.getElementById("loadbar"),d=document.getElementById("loadmsg"),t,c=rr();try{t=await Co(ha,"",(h,X)=>{let J=(h/1048576).toFixed(1);Ea("progress",{n:h,total:X||0}),f.style.transform=`scaleX(${X?h/X:Math.min(.95,h/25e5)})`,d.textContent=`\uC9C0\uB3C4\uB97C \uBC1B\uB294 \uC911\uC774\uC5D0\uC694 \xB7 ${J}MB`})}catch(h){d.textContent=h.message==="nowebgl2"?"\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 3D \uC9C0\uB3C4\uB97C \uADF8\uB9B4 \uC218 \uC5C6\uC5B4\uC694. \uCD5C\uC2E0 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.":"\uC9C0\uB3C4\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uD398\uC774\uC9C0\uB97C \uC0C8\uB85C \uACE0\uCCD0 \uC8FC\uC138\uC694.",f.parentElement.hidden=!0,console.error(h),Ea("fail",{reason:h.message==="nowebgl2"?"nowebgl2":"load"});return}let L=document.createElement("canvas");c.then(()=>t.setAds(or(L)));let g=t.meta,v=g.trackLen,i=g.trackStep,u=t.trackline,_=u.length/4,S=Uo(ha,g.bbox,{onTap:(h,X,J)=>at.tap(h,X,J),onInput:()=>at.hint(!1)}),H=86,M=36,U=10,K=34,N=new Float32Array(_);for(let h=0;h<_;h++){let X=(h+_-3)%_,J=(h+3)%_,ot=u[X*4+2]*u[J*4+3]-u[X*4+3]*u[J*4+2];N[h]=Math.abs(Math.asin(ae(ot,-1,1)))/(6*i)}let F=new Float32Array(_);for(let h=0;h<_;h++)F[h]=Math.min(H,Math.sqrt(M/Math.max(N[h],1e-4)));for(let h=0;h<2;h++){for(let X=0;X<_*2;X++){let J=X%_,ot=(X+1)%_;F[ot]=Math.min(F[ot],Math.sqrt(F[J]*F[J]+2*U*i))}for(let X=_*2;X>0;X--){let J=X%_,ot=(X-1+_)%_;F[ot]=Math.min(F[ot],Math.sqrt(F[J]*F[J]+2*K*i))}}let j=0;for(let h=0;h<_;h++)j+=i/F[h];let D=22,q=[];for(let h=0;h<D;h++)q.push({s:v*(h*.6180339)%v,pace:.955+.045*(h*7%D)/D,lat:(h*5%7-3)*.35,tint:Oo[h>>1]});let y=new Float32Array(168),I=t.TR_N,z=new Float32Array(24*(I+1)*8),P=(h,X,J,ot,G,rt)=>{let vt=(h%v+v)%v/i,Vt=Math.floor(vt)%_,Mt=(Vt+1)%_,Bt=vt-Math.floor(vt),he=ue(u[Vt*4],u[Mt*4],Bt),re=ue(u[Vt*4+1],u[Mt*4+1],Bt),Qt=ue(u[Vt*4+2],u[Mt*4+2],Bt),xe=ue(u[Vt*4+3],u[Mt*4+3],Bt),sa=Math.hypot(Qt,xe)||1;Qt/=sa,xe/=sa,J[ot]=he-xe*(X+rt),J[ot+1]=.42,J[ot+2]=re+Qt*(X+rt),J[ot+3]=G,J[ot+4]=he-xe*(X-rt),J[ot+5]=.42,J[ot+6]=re+Qt*(X-rt),J[ot+7]=G};function tt(h,X){for(let J=0;J<X;J++){let ot=q[J],G=Math.floor(ot.s/i)%_;ot.s=((ot.s+F[G]*ot.pace*h)%v+v)%v;let rt=ot.s/i,vt=Math.floor(rt)%_,Vt=(vt+1)%_,Mt=rt-Math.floor(rt),Bt=ue(u[vt*4],u[Vt*4],Mt),he=ue(u[vt*4+1],u[Vt*4+1],Mt),re=ue(u[vt*4+2],u[Vt*4+2],Mt),Qt=ue(u[vt*4+3],u[Vt*4+3],Mt),xe=Math.hypot(re,Qt)||1;re/=xe,Qt/=xe;let sa=F[G]*ot.pace*.34;for(let be=0;be<=I;be++)P(ot.s-2.6-sa*be/I,ot.lat,z,(J*(I+1)+be)*8,1-be/I,.42);let Ee=J*7;y[Ee]=Bt-Qt*ot.lat,y[Ee+1]=he+re*ot.lat,y[Ee+2]=re,y[Ee+3]=Qt,y[Ee+4]=ot.tint[0],y[Ee+5]=ot.tint[1],y[Ee+6]=ot.tint[2]}}let st=nr(t,g),et={R:t,meta:g,cam:S,state:ct,lapSec:j,project:null,frame:null,setTime:At,VENUE:en,crowd:st},at=er(et),Et=g.stageMeta||[],Ft=new Float32Array(7),Nt=new Float32Array(2),ne=h=>{let[X,J]=h.split(":").map(Number);return X*60+J},pt=(en.raw.acts||[]).map(h=>({day:h[0],stage:h[1],a:ne(h[3]),b:ne(h[4])})),xt=new Float32Array(t.MAXBEAM*6*8),se=h=>[0,2/3,1/3].map(X=>ae(Math.abs(((h+X)%1+1)%1*6-3)-1,0,1));function Z(){for(let h=0;h<7;h++){let X=Et[h];Ft[h]=X&&pt.some(J=>J.day===ct.day&&J.stage===X.id&&ct.min>=J.a&&ct.min<J.b)?1:0}}function ut(h,X,J){if(X.night<.3)return 0;let ot=0,G=(rt,vt,Vt,Mt,Bt,he)=>{let re=ot*8;xt[re]=rt,xt[re+1]=vt,xt[re+2]=Vt,xt[re+3]=Mt[0],xt[re+4]=Mt[1],xt[re+5]=Mt[2],xt[re+6]=Bt,xt[re+7]=he,ot++};for(let rt=0;rt<Et.length&&rt<7;rt++){if(!Ft[rt])continue;let vt=Et[rt];if(Math.hypot(vt.x-h.eye[0],vt.z-h.eye[2])>2200)continue;let Vt=vt.w>20?8:5;for(let Mt=0;Mt<Vt&&ot+6<=t.MAXBEAM*6;Mt++){let Bt=(Mt+.5)/Vt-.5,he=vt.x-vt.fz*Bt*(vt.w-2)+vt.fx*(vt.d/2-.4),re=vt.z+vt.fx*Bt*(vt.w-2)+vt.fz*(vt.d/2-.4),Qt=vt.h-.2,xe=Math.sin(J*.8+Mt*1.3+rt)*.6+Bt*1.2,sa=.62+.34*Math.sin(J*.55+Mt*2.1+rt*.7),Ee=vt.fx*Math.cos(sa)-vt.fz*xe*.6,be=vt.fz*Math.cos(sa)+vt.fx*xe*.6,ge=Math.sin(sa),Ze=Math.hypot(Ee,ge,be);Ee/=Ze,ge/=Ze,be/=Ze;let Fa=h.eye[0]-he,ka=h.eye[1]-Qt,m=h.eye[2]-re,jt=ge*m-be*ka,ye=be*Fa-Ee*m,Ae=Ee*ka-ge*Fa,Ie=Math.hypot(jt,ye,Ae)||1;jt/=Ie,ye/=Ie,Ae/=Ie;let Qe=34+vt.h*2.2,Ve=.3,Pe=3.4,Le=se(J*.045+rt*.31+Mt%2*.45),Zt=.2*X.night,pe=[.25*Zt+Le[0]*Zt,.25*Zt+Le[1]*Zt,.25*Zt+Le[2]*Zt],xa=he-jt*Ve,rn=Qt-ye*Ve,Aa=re-Ae*Ve,va=he+jt*Ve,_a=Qt+ye*Ve,Je=re+Ae*Ve,V=he+Ee*Qe,Fe=Qt+ge*Qe,ta=re+be*Qe,pa=V+jt*Pe,ln=Fe+ye*Pe,ba=ta+Ae*Pe,ie=V-jt*Pe,ga=Fe-ye*Pe,ra=ta-Ae*Pe;G(xa,rn,Aa,pe,-1,0),G(va,_a,Je,pe,1,0),G(pa,ln,ba,pe,1,1),G(xa,rn,Aa,pe,-1,0),G(pa,ln,ba,pe,1,1),G(ie,ga,ra,pe,-1,1)}}return ot}let kt=null,lt="";function At(h,X){ct.day=h,ct.min=ae(X,en.range[0],en.range[1]),at.time()}function Rt(){let h=ct.day+":"+ct.min.toFixed(2);if(h!==lt){lt=h;let[X,J,ot]=en.day0,G=Date.UTC(X,J,ot+ct.day,0,0)-en.tz*36e5+ct.min*6e4,rt=Dn(G,Kr,jr);kt=Yn(rt.alt,rt.az)}return kt}function Ct(h){if(!h.settled)return null;let X=Math.atan(Math.tan(h.fovy/2)*Math.max(h.aspect,.3)),J=Math.hypot(h.dir[0],h.dir[2]);return J<.5?null:{az:Math.atan2(h.dir[0],h.dir[2]),half:X/J+.35}}let Wt=performance.now(),Lt=0,oe=0,me=0,$e=0,Pt=0,Ke=0,Ce=-1,Q="",mt=0,$t=!1,le=[],qt=0,ve=-1e9,qe=2e4,b=!1;function C(h){if(requestAnimationFrame(C),document.hidden){Wt=h;return}let X=(h-Wt)/1e3;Wt=h;let J=Math.max(0,Math.min(X,.1));Lt+=J,ct.tier=Us();let ot=Ps[ct.tier],G=ha.clientWidth,rt=ha.clientHeight,vt=Math.max(G*rt,1),Mt=Math.min(devicePixelRatio||1,ot.dprOut,Math.sqrt(ot.maxOut/vt)),Bt=Math.min(Mt,ot.dpr,Math.sqrt(ot.maxPx/vt)),he=Math.max(2,Math.round(G*Mt)),re=Math.max(2,Math.round(rt*Mt));(ha.width!==he||ha.height!==re)&&(ha.width=he,ha.height=re),S.setAuto(ct.tier==="high"&&!ct.noAuto);let Qt=S.update(J,Lt,G/Math.max(rt,1),ct.reduce,dt.isOn()?Gr:at.offset(G,rt)),xe=Rt(),sa=at.liveSession(),Ee=sa?sa.cars||D:0;Ee&&tt(ct.reduce?0:J,Ee);for(let Ve=0;Ve<17;Ve++)t.standState[Ve]=at.standState(Ve);let be=Ps[ct.tier],ge=ct.degrade>=4?.35:ct.degrade>=3?.6:1;st.update(S,ct,{seats:Math.round(be.seats*ge),walkers:Math.round(be.walkers*ge),seatHi:Math.round(be.seatHi*ge),seatMid:Math.round(be.seatMid*ge),walkNear:Math.round(be.walkNear*ge)});let Ze=ct.day*1e4+ct.min;Ze!==Ce&&Z();let ka=Qt.moving||Ee>0||Ze!==Ce||he!==Pt||re!==Ke||ct.tier!==Q||ct.selKey!==at.dirtyKey();if(Ce=Ze,Pt=he,Ke=re,Q=ct.tier,ct.selKey=at.dirtyKey(),ka?mt=0:mt+=J,ct.tier==="lite"&&ct.reduce&&mt>1.2&&oe%4!==0&&!ct.noRest){oe++,$t=!1;return}let jt={...ot,scale:ct.scale*Bt/Mt};Bt*ct.scale>=1.5&&(jt.msaa=Math.min(jt.msaa,2));let ye=ct.degrade||0;ye>=1&&(jt.msaa=Math.min(jt.msaa,2)),ye>=2&&(jt.ao=!1,jt.refl=!1),ye>=3&&(jt.bloom=Math.min(jt.bloom,3),jt.treeHi*=.5),ye>=4&&(jt.trees*=.5,jt.shadow=Math.min(jt.shadow,2048)),ct.qOver&&Object.assign(jt,ct.qOver),dt.isOn()&&dt.scene(xe.night>.5);let Ae=Qt.seat?0:ae((tn-S.cur.fov)/(tn-Ga.fov),0,1),Ie=Ae>.001?{...xe,fogDen:xe.fogDen*ue(1,ae(1500/S.cur.dist,.06,1),Ae),fogFar:ue(1,Math.max(1,S.cur.dist/2500),Ae)}:xe;t.render({width:he,height:re,vp:Qt.vp,invVp:Qt.invVp,eye:Qt.eye,near:Qt.near,far:Qt.far,proj:Qt.proj,dof:Qt.seat?1:0,sector:ct.noCull?null:Ct(Qt),noCull:!!ct.noCull,env:Ie,time:(ct.reduce?0:Lt)+(ct.tOff||0),crowd:at.crowd(),cars:{n:Ee,data:y,trail:z},vignette:Qt.seat?.5:.38,stage:Ft,sig:at.sig(Nt),beams:{data:xt,n:ut(Qt,xe,(ct.reduce?0:Lt)+(ct.tOff||0))}},jt),et.frame=Qt,at.frame(Qt,G,rt,xe);let Qe=$t;if($t=!0,ct.adapt!==!1&&oe>45&&X<.25&&Qe&&(le.push(X*1e3),le.length>24&&le.shift(),le.length===24&&oe%12===0)){let Ve=le.slice().sort((Le,Zt)=>Le-Zt),Pe=Ve[12];if(ct.ms=Pe,Pe>19){if($e=0,++me>=(Pe>28?1:2)){me=0,le.length=0,qe=h-ve<8e3?Math.min(qe*2,16e4):2e4,qt=h+qe;let Le=ae(Math.sqrt(16.5/Pe),.7,.92);for(let Zt=Pe>34?2:1;Zt>0;Zt--){let pe=ct.degrade||0;pe<3?ct.degrade=pe+1:ct.scale>.81?ct.scale=Math.max(.8,ct.scale*Le):pe<4?ct.degrade=4:ct.scale>.63?ct.scale=Math.max(.62,ct.scale*Le):ct.tier==="high"&&ct.quality==="auto"?(ct.forceLite=!0,ct.scale=1,ct.degrade=0):b||(b=!0,Ea("slow",{ms:Math.round(Pe)}))}}}else Pe<18.2?(me=0,++$e>=10&&h>qt&&(ct.degrade||ct.scale<1)&&($e=0,ve=h,le.length=0,ct.scale<1?ct.scale=Math.min(1,ct.scale/.9):ct.degrade--)):(me=0,$e=0)}oe++}let it={...ha.clientWidth<ha.clientHeight?We.hero.tall:We.hero.wide};et.hero=it,ct.reduce?S.snap(it):(S.snap({...it,dist:it.dist*1.8,yaw:it.yaw-.5,pitch:.74}),S.flyTo(it,2.8)),at.ready();try{t.warm(Ps[Us()].hq)}catch(h){console.error(h)}n.classList.add("done"),setTimeout(()=>{n.hidden=!0},600),requestAnimationFrame(C),ha.addEventListener("webglcontextlost",h=>{h.preventDefault(),n.hidden=!1,n.classList.remove("done"),d.textContent="\uD654\uBA74\uC744 \uB2E4\uC2DC \uC900\uBE44\uD558\uB294 \uC911\uC774\uC5D0\uC694"}),ha.addEventListener("webglcontextrestored",()=>location.reload());let dt=Xo({cam:S,state:ct,ui:at,setTime:At,canvas:ha,embed:on,ownBack:ts,backLabel:on&&ts&&Oe.get("back")||"",post:Ea,hostInit:sn,appClock:on&&Oe.get("clock")==="app",themeUi:Oe.get("themeui")!=="0",autoOrbit:()=>S.setAuto(ct.tier==="high"&&!ct.noAuto)});document.getElementById("btn2d").addEventListener("click",()=>dt.enter());{let h=["front","mid","back"],X=(G,rt)=>{g.stands[G]&&at.enterSeat(G,h.includes(rt)?rt:"mid")},J=Oe.get("day"),ot=Oe.get("t");if((J!==null||ot!==null)&&At(J!==null?ae(+J|0,0,2):ct.day,ot!==null&&isFinite(+ot)?+ot:ct.min),Oe.get("seat")?X(Oe.get("seat"),Oe.get("row")):Oe.get("sel")&&g.stands[Oe.get("sel")]&&at.select(Oe.get("sel"),!0),on){let G=document.getElementById("embedback"),rt=document.getElementById("seatshare");ts&&Oe.get("back")&&(document.getElementById("embedbackt").textContent=Oe.get("back")),Oe.get("eb")&&(document.querySelector(".eyebrow span:last-child").textContent=Oe.get("eb")),G.hidden=!ts,rt.hidden=Oe.get("share")==="0",G.addEventListener("click",()=>Ea("close",{})),addEventListener("keydown",Vt=>{Vt.key!=="Escape"||dt.isOn()||ct.seat||document.querySelector(".pop:not([hidden])")||document.getElementById("panel").classList.contains("open")||Ea("close",{})},!0),rt.addEventListener("click",()=>Ea("share",{seat:ct.seat,row:ct.row,day:ct.day,min:Math.round(ct.min)}));let vt="";setInterval(()=>{let Vt=(ct.seat||"")+"|"+ct.row;Vt!==vt&&(vt=Vt,Ea("seat",{seat:ct.seat,row:ct.row}))},250),addEventListener("message",Vt=>{let Mt=Vt.data;Vt.source!==parent||Bs&&Vt.origin!==location.origin||!Mt||Mt.type!=="gantry3d"||(Mt.cmd==="seat"?X(Mt.seat,Mt.row):Mt.cmd==="leave"?at.leaveSeat():Mt.cmd==="flat"?Mt.on?dt.enter():dt.leave():Mt.cmd==="back"?dt.isOn()?document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0})):at.closeTop()||(ct.seat?at.leaveSeat():Ea("close",{})):Mt.cmd==="time"?At(ae(+Mt.day|0,0,2),+Mt.min):Mt.cmd==="theme"&&(Mt.theme==="light"||Mt.theme==="dark")&&(document.documentElement.dataset.theme=Mt.theme))}),Ea("ready",{ms:Math.round(performance.now()-Xr),tier:Us()})}}window.__gantry3d={api:et,ui:at,cam:S,state:ct,setTime:At,crowd:st,stageOn:Ft,carData:y,flat:dt,render:()=>new Promise(h=>requestAnimationFrame(()=>requestAnimationFrame(h)))}}Yr();})();
