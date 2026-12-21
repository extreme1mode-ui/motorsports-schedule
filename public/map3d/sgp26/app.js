(()=>{var na={ident(){let n=new Float32Array(16);return n[0]=n[5]=n[10]=n[15]=1,n},mul(n,f,d=new Float32Array(16)){for(let t=0;t<4;t++)for(let c=0;c<4;c++)d[t*4+c]=n[c]*f[t*4]+n[4+c]*f[t*4+1]+n[8+c]*f[t*4+2]+n[12+c]*f[t*4+3];return d},persp(n,f,d,t){let c=1/Math.tan(n/2),$=new Float32Array(16);return $[0]=c/f,$[5]=c,$[10]=(t+d)/(d-t),$[11]=-1,$[14]=2*t*d/(d-t),$},ortho(n,f,d,t,c,$){let g=new Float32Array(16);return g[0]=2/(f-n),g[5]=2/(t-d),g[10]=-2/($-c),g[12]=-(f+n)/(f-n),g[13]=-(t+d)/(t-d),g[14]=-($+c)/($-c),g[15]=1,g},lookAt(n,f,d){let t=n[0]-f[0],c=n[1]-f[1],$=n[2]-f[2],g=Math.hypot(t,c,$)||1;t/=g,c/=g,$/=g;let v=d[1]*$-d[2]*c,i=d[2]*t-d[0]*$,u=d[0]*c-d[1]*t;g=Math.hypot(v,i,u)||1,v/=g,i/=g,u/=g;let D=c*u-$*i,z=$*v-t*u,H=t*i-c*v,M=new Float32Array(16);return M[0]=v,M[1]=D,M[2]=t,M[4]=i,M[5]=z,M[6]=c,M[8]=u,M[9]=H,M[10]=$,M[12]=-(v*n[0]+i*n[1]+u*n[2]),M[13]=-(D*n[0]+z*n[1]+H*n[2]),M[14]=-(t*n[0]+c*n[1]+$*n[2]),M[15]=1,M},invert(n){let f=new Float32Array(16),d=n[0],t=n[1],c=n[2],$=n[3],g=n[4],v=n[5],i=n[6],u=n[7],D=n[8],z=n[9],H=n[10],M=n[11],_=n[12],G=n[13],I=n[14],T=n[15],j=d*v-t*g,C=d*i-c*g,q=d*u-$*g,y=t*i-c*v,U=t*u-$*v,L=c*u-$*i,N=D*G-z*_,tt=D*I-H*_,ot=D*T-M*_,et=z*I-H*G,at=z*T-M*G,At=H*T-M*I,Tt=j*At-C*at+q*et+y*ot-U*tt+L*N;return Tt?(Tt=1/Tt,f[0]=(v*At-i*at+u*et)*Tt,f[1]=(c*at-t*At-$*et)*Tt,f[2]=(G*L-I*U+T*y)*Tt,f[3]=(H*U-z*L-M*y)*Tt,f[4]=(i*ot-g*At-u*tt)*Tt,f[5]=(d*At-c*ot+$*tt)*Tt,f[6]=(I*q-_*L-T*C)*Tt,f[7]=(D*L-H*q+M*C)*Tt,f[8]=(g*at-v*ot+u*N)*Tt,f[9]=(t*ot-d*at-$*N)*Tt,f[10]=(_*U-G*q+T*j)*Tt,f[11]=(z*q-D*U-M*j)*Tt,f[12]=(v*tt-g*et-i*N)*Tt,f[13]=(d*et-t*tt+c*N)*Tt,f[14]=(G*C-_*y-I*j)*Tt,f[15]=(D*y-z*C+H*j)*Tt,f):na.ident()},proj(n,f,d,t){return[n[0]*f+n[4]*d+n[8]*t+n[12],n[1]*f+n[5]*d+n[9]*t+n[13],n[2]*f+n[6]*d+n[10]*t+n[14],n[3]*f+n[7]*d+n[11]*t+n[15]]}};function bn(n,f,d,t=""){let c=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DShadow;
`+t+`
`,$=(z,H)=>{let M=n.createShader(z);if(n.shaderSource(M,c+H),n.compileShader(M),!n.getShaderParameter(M,n.COMPILE_STATUS)){let _=n.getShaderInfoLog(M),G=(c+H).split(`
`).map((I,T)=>T+1+": "+I).join(`
`);throw new Error("shader: "+_+`
`+G.slice(0,6e3))}return M},g=n.createProgram();if(n.attachShader(g,$(n.VERTEX_SHADER,f)),n.attachShader(g,$(n.FRAGMENT_SHADER,d)),n.linkProgram(g),!n.getProgramParameter(g,n.LINK_STATUS))throw new Error("link: "+n.getProgramInfoLog(g));let v={},i=n.getProgramParameter(g,n.ACTIVE_UNIFORMS);for(let z=0;z<i;z++){let H=n.getActiveUniform(g,z),M=H.name.replace(/\[0\]$/,"");v[M]=n.getUniformLocation(g,H.name)}let u={},D=n.getProgramParameter(g,n.ACTIVE_ATTRIBUTES);for(let z=0;z<D;z++){let H=n.getActiveAttrib(g,z);u[H.name]=n.getAttribLocation(g,H.name)}return{p:g,u:v,a:u}}function Qa(n,f,d,t,c,$,g,v=null,i){let u=n.createTexture();return n.bindTexture(n.TEXTURE_2D,u),n.texImage2D(n.TEXTURE_2D,0,t,f,d,0,c,$,v),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,g),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,g),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,i||n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,i||n.CLAMP_TO_EDGE),u}function Na(n,f,d){let t=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,t),f&&n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,f,0),d&&n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,d,0),t}var ae=(n,f,d)=>Math.max(f,Math.min(d,n)),ue=(n,f,d)=>n+(f-n)*d;var We={lat:1.2914,lon:103.864,start:{day:2,min:1250},hero:{tall:{tx:960,tz:660,dist:2350,yaw:1.72,pitch:.66},wide:{tx:1150,tz:720,dist:1560,yaw:2.15,pitch:.3}},land:[.47,.46,.44],desert:!1,fascia:"all",dayTrail:!0,page:{title:"\uC2F1\uAC00\uD3EC\uB974 GP 3D \uC11C\uD0B7 \uB9F5",race:"\uC2F1\uAC00\uD3EC\uB974 \uADF8\uB791\uD504\uB9AC",circuit:"\uB9C8\uB9AC\uB098 \uBCA0\uC774 \uC2A4\uD2B8\uB9AC\uD2B8 \uC11C\uD0B7",eyebrow:"F1 R17 \xB7 10\uC6D4 9\uC77C\u201311\uC77C",lead:"\uB9C8\uB9AC\uB098 \uBCA0\uC774 \uC2A4\uD2B8\uB9AC\uD2B8 \uC11C\uD0B7\uC744 \uC785\uCCB4\uB85C \uB458\uB7EC\uBCF4\uACE0, \uAD00\uB78C\uC11D\uC5D0\uC11C \uBCF4\uC774\uB294 \uBAA8\uC2B5\uC744 \uD655\uC778\uD574\uC694."},sources:n=>[["\uAC74\uBB3C",`OpenStreetMap\uC5D0 \uC62C\uB77C\uC628 \uAC74\uBB3C\uACFC \uAC74\uBB3C \uBD80\uBD84 ${n.counts.buildings.toLocaleString("ko-KR")}\uAC1C\uC758 \uC724\uACFD\uACFC \uB192\uC774\uB97C \uADF8\uB300\uB85C \uC138\uC6E0\uC5B4\uC694. \uCC3D\uBB38 \uBD88\uBE5B\uACFC 1\uCE35 \uC0C1\uC810\uC740 \uADF8\uB9BC\uC774\uC5D0\uC694.`],["\uD2B8\uB799","\uC571\uC758 \uC11C\uD0B7 \uB9F5\uACFC \uAC19\uC740 \uC2E4\uCE21 \uC88C\uD45C\uC608\uC694. \uD3ED\uC740 \uACF5\uC2DD \uBC94\uC704 10~15m \uC548\uC5D0\uC11C 11m\uB85C \uADF8\uB838\uC5B4\uC694."],["\uAD00\uB78C\uC11D","\uACF5\uC2DD \uC11C\uD0B7 \uD30C\uD06C \uB9F5 2026\uB144 9\uC6D4 10\uC77C\uD310\uC758 \uC790\uB9AC\uB97C \uC62E\uACBC\uC5B4\uC694. \uC548\uB0B4\uB3C4\uC5D0 \uCD95\uCC99\uC774 \uC5C6\uC5B4 \uC704\uCE58\uC5D0 \uC624\uCC28\uAC00 \uC788\uACE0, \uB192\uC774\uC640 \uAE30\uC6B8\uAE30\uB294 \uCD94\uC815\uC774\uC5D0\uC694."],["\uC870\uBA85","2008\uB144 \uACF5\uC2DD \uACC4\uD68D\uC758 \uB192\uC774 10m, \uAE30\uB465 \uAC04\uACA9 32m, \uD22C\uAD11\uAE30 \uAC04\uACA9 4m\uB97C \uB530\uB790\uC5B4\uC694. \uD2B8\uB799\uC758 \uC5B4\uB290 \uCABD\uC5D0 \uC11C \uC788\uB294\uC9C0\uB294 \uCD94\uC815\uC774\uC5D0\uC694."],["\uACE0\uAC00\uB3C4\uB85C\uC640 \uB300\uAD00\uB78C\uCC28","\uC9C0\uB3C4\uC5D0 \uB192\uC774\uAC00 \uC5C6\uB294 \uACE0\uAC00\uB3C4\uB85C\uB294 20m\uAE4C\uC9C0 \uC62C\uB838\uC5B4\uC694. \uC2F1\uAC00\uD3EC\uB974 \uD50C\uB77C\uC774\uC5B4\uB294 \uC9C0\uB3C4\uC5D0 \uC788\uB294 \uC790\uB9AC\uC640 \uD06C\uAE30 \uADF8\uB300\uB85C, \uC9C0\uB984 150m\uC5D0 \uAF2D\uB300\uAE30 165m\uC778 \uACE0\uB9AC\uB85C \uADF8\uB838\uC5B4\uC694."],["\uD574\uC640 \uD558\uB298","\uC2F1\uAC00\uD3EC\uB974\uC758 \uADF8 \uB0A0\uC9DC\uC640 \uC2DC\uAC01\uC73C\uB85C \uD574\uC758 \uC704\uCE58\uB97C \uACC4\uC0B0\uD588\uC5B4\uC694. \uAD6C\uB984\uC740 \uADF8\uB9BC\uC774\uACE0, \uB0A0\uC528\uC640 \uB2EC\uC740 \uB123\uC9C0 \uC54A\uC558\uC5B4\uC694."],["\uC138\uC158 \uC2DC\uAC01","Formula 1 \uACF5\uC2DD \uD0C0\uC784\uD14C\uC774\uBE14\uC758 \uC2F1\uAC00\uD3EC\uB974 \uC2DC\uAC04\uC774\uC5D0\uC694. \uBC14\uB014 \uC218 \uC788\uC5B4\uC694."],["\uC2A4\uD06C\uB9B0, \uB9E4\uC810, \uBB34\uB300, \uAC8C\uC774\uD2B8","\uACF5\uC2DD \uC11C\uD0B7 \uD30C\uD06C \uB9F5\uC5D0 \uD45C\uC2DC\uB41C \uC790\uB9AC\uC5D0 \uC138\uC6E0\uC5B4\uC694. \uBAA8\uC591\uACFC \uD06C\uAE30, \uD5A5\uD558\uB294 \uCABD\uC740 \uADF8\uB9BC\uC774\uC5D0\uC694. \uBB34\uB300 \uC870\uBA85\uC740 \uACF5\uC2DD \uB77C\uC778\uC5C5\uC758 \uACF5\uC5F0 \uC2DC\uAC04\uC5D0 \uCF1C\uC838\uC694."],["\uCC28 \uBAA8\uD615","F1 2026 concept \xB7 polygon model \xB7 \uB9CC\uB4E0 \uC774 Qvist_designs \xB7 CC BY 4.0 \xB7 sketchfab.com/3d-models/ea3bde709b1e4dc9b0ec8557d106ed42 \xB7 \uBD80\uD488 \uB098\uB204\uAE30 filan214 \xB7 \uC904\uC774\uAE30 BadCodes \xB7 Gantry\uC5D0\uC11C \uC88C\uD45C\uC640 \uB3C4\uC0C9\uC744 \uBC14\uAFB8\uACE0 \uBA3C \uCC28\uC6A9\uC73C\uB85C \uB354 \uC904\uC600\uC5B4\uC694."],["\uCC28, \uAD00\uC911, \uB098\uBB34","\uB2EC\uB9AC\uB294 \uCC28\uC758 \uC6C0\uC9C1\uC784\uACFC \uAD00\uC911, \uAC78\uC5B4 \uB2E4\uB2C8\uB294 \uC0AC\uB78C, \uB098\uBB34\uC640 \uAC00\uB85C\uB4F1, \uD2B8\uB799 \uC606 \uAD11\uACE0\uD310\uACFC \uAE43\uBC1C\uC740 \uADF8\uB9BC\uC774\uC5D0\uC694. \uC2E4\uC81C \uAE30\uB85D\uC774\uB098 \uC704\uCE58\uAC00 \uC544\uB2C8\uC5D0\uC694. \uAD11\uACE0\uD310\uACFC \uC804\uAD11\uD310\uC5D0\uB294 Gantry \uB85C\uACE0\uC640 \uBB38\uAD6C\uB97C \uB123\uC5C8\uC5B4\uC694."],["\uC9C0\uB3C4 \uC790\uB8CC","\xA9 OpenStreetMap \uAE30\uC5EC\uC790 \xB7 OpenFreeMap 2026\uB144 9\uC6D4 27\uC77C\uD310"]]};var bo=`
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
}`,go=`
layout(location=0) in vec2 aPos;
layout(location=1) in vec4 aCol;
out vec3 vW; out vec3 vC; flat out float vKind;
uniform float uY;
void main(){
  vec3 p = vec3(aPos.x * 0.1, uY, aPos.y * 0.1);
  vW = p; vC = toLin(aCol.rgb); vKind = aCol.a * 255.0;
  gl_Position = uVP * vec4(p, 1.0);
}`,ds=`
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
}`,ps=`
layout(location=0) in vec2 aPos;
layout(location=1) in float aS;
layout(location=2) in vec2 aAC;
layout(location=3) in float aKind;
out vec3 vW; out float vS; out float vA; out float vCurv; flat out float vKind;
void main(){
  vec3 p = vec3(aPos.x * 0.1, 0.0, aPos.y * 0.1);
  vW = p; vS = aS * 0.1; vA = aAC.x / 127.0; vCurv = aAC.y; vKind = aKind;
  gl_Position = uVP * vec4(p, 1.0);
}`,fs=`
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
}`,ms=`
layout(location=0) in vec2 aPos;
out vec3 vW;
void main(){
  vec3 p = vec3(aPos.x * 0.1, 0.0, aPos.y * 0.1);
  vW = p;
  gl_Position = uVP * vec4(p, 1.0);
}`,us=`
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
}`,hs=`
out vec2 vP;
void main(){
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)) * 2.0 - 1.0;
  vP = p; gl_Position = vec4(p, 1.0, 1.0);   // at the far end of depth: drawn only where nothing stands in front
}`,xs=`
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
}`,yo=`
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
}`,wo=`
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
}`,Kn=`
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
}`,Gn=`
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
}`,Eo=`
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
}`,ko=`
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
}`,Ao=`
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aCol;
layout(location=2) in vec2 aUV;
out vec3 vC; out vec2 vUV; out vec3 vW;
void main(){ vW = aPos; vC = aCol; vUV = aUV; gl_Position = uVP * vec4(aPos, 1.0); }`,To=`
in vec3 vC; in vec2 vUV; in vec3 vW;
out vec4 o;
void main(){
  float a = 1.0 - abs(vUV.x); a = a * a * (1.0 - vUV.y) * (1.0 - vUV.y) * smoothstep(0.0, 0.04, vUV.y);
  float f = exp(-distance(vW, uCam) * uFogDen);
  o = vec4(vC * a * f, 0.0);
}`,Mo=`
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
}`,Ro=`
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
}`,Fo=`
layout(location=0) in vec4 aPos;   // xyz, t (1 at the car, 0 at the tail)
out float vT; out vec3 vW;
void main(){ vec3 p = aPos.xyz; p.y *= uMirY; vW = p; vT = aPos.w; gl_Position = uVP * vec4(p, 1.0); }`,So=`
in float vT; in vec3 vW;
uniform float uK;
out vec4 o;
void main(){
  vec3 c = mix(vec3(1.0, 0.10, 0.04), vec3(1.0, 0.55, 0.30), vT * vT * vT) * vT * vT * uK;
  float f = exp(-distance(vW, uCam) * uFogDen);
  o = vec4(c * f, 0.0);
}`,zo=`
layout(location=0) in vec3 aPos;
layout(location=1) in float aS;
layout(location=2) in float aT;
out vec3 vW; out vec2 vUV;
void main(){
  vec3 p = aPos * 0.1;
  vW = p; vUV = vec2(aS * 0.1, aT * 2.5);
  gl_Position = uVP * vec4(p, 1.0);
}`,Lo=`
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
}`,vs=`
layout(location=0) in vec4 aPos;
uniform mat4 uLVP;
invariant gl_Position;
void main(){ vec3 p = aPos.xyz * 0.1; gl_Position = uLVP * vec4(p, 1.0); }`,bs=`
layout(location=0) in vec3 aPos;
layout(location=2) in vec4 aInst;
uniform mat4 uLVP;
void main(){
  float s = aInst.z; float ang = aInst.w * 6.2831; float cs = cos(ang), sn = sin(ang);
  vec3 shape = vec3(mix(0.84, 1.16, fract(aInst.w * 7.31)), mix(0.86, 1.18, fract(aInst.w * 13.7)), 1.0); shape.z = shape.x;
  vec3 lp = aPos * shape; lp.xz = vec2(lp.x * cs - lp.z * sn, lp.x * sn + lp.z * cs);
  gl_Position = uLVP * vec4(vec3(aInst.x, 0.0, aInst.y) + lp * s, 1.0);
}`,jn="void main(){}",gs=`
layout(location=0) in vec2 aPos;
uniform mat4 uLVP; uniform float uY;
void main(){ gl_Position = uLVP * vec4(aPos.x, uY, aPos.y, 1.0); }`,$o=`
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
}`,Co=`
in vec2 vQ; in vec3 vW;
uniform float uCar; uniform float uK;
out vec4 o;
void main(){
  float r = uCar > 0.5 ? max(abs(vQ.x), abs(vQ.y)) : length(vQ);
  float a = (1.0 - smoothstep(uCar > 0.5 ? 0.55 : 0.15, 1.0, r)) * uK;
  a *= 1.0 - smoothstep(120.0, 260.0, distance(vW, uCam));
  o = vec4(0.0, 0.0, 0.0, a);
}`,Do=`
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
}`,ys=`
out vec2 vUV;
void main(){
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUV = p; gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,Oo=`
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
}`,ws=`
in vec2 vUV; uniform sampler2D uTex; uniform vec2 uTexel;
out vec4 o;
void main(){
  vec2 t = uTexel;
  vec3 s = texture(uTex, vUV).rgb * 4.0;
  s += (texture(uTex, vUV + vec2(t.x, 0.0)).rgb + texture(uTex, vUV - vec2(t.x, 0.0)).rgb + texture(uTex, vUV + vec2(0.0, t.y)).rgb + texture(uTex, vUV - vec2(0.0, t.y)).rgb) * 2.0;
  s += texture(uTex, vUV + t).rgb + texture(uTex, vUV - t).rgb + texture(uTex, vUV + vec2(t.x, -t.y)).rgb + texture(uTex, vUV + vec2(-t.x, t.y)).rgb;
  o = vec4(s / 16.0, 1.0);
}`,Es=`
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
}`,ks=`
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
}`;var da=n=>{let f=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/f,n[1]/f,n[2]/f]},$a=(n,f)=>[n[0]-f[0],n[1]-f[1],n[2]-f[2]],Ja=(n,f)=>[n[1]*f[2]-n[2]*f[1],n[2]*f[0]-n[0]*f[2],n[0]*f[1]-n[1]*f[0]];function Ln(){let n=[],f=1,d=0,t=(z,H,M,_,G,I,T)=>{let j=Ja($a(H,z),$a(M,z)),C=j[0]*(_[0]+G[0]+I[0])+j[1]*(_[1]+G[1]+I[1])+j[2]*(_[2]+G[2]+I[2]),q=T+d*.25;C<0?n.push(...z,..._,q,f,...M,...I,q,f,...H,...G,q,f):n.push(...z,..._,q,f,...H,...G,q,f,...M,...I,q,f)},c=(z,H,M,_)=>{let G=da(Ja($a(H,z),$a(M,z)));t(z,H,M,G,G,G,_)},$=(z,H,M,_,G)=>{c(z,H,M,G),c(z,M,_,G)};return{out:n,box:(z,H,M,_="")=>{let G=(T,j,C)=>[z[0]+T*H[0],z[1]+j*H[1],z[2]+C*H[2]],I={"x+":[[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1]],"x-":[[-1,-1,1],[-1,1,1],[-1,1,-1],[-1,-1,-1]],"y+":[[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1]],"y-":[[-1,-1,1],[-1,-1,-1],[1,-1,-1],[1,-1,1]],"z+":[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],"z-":[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]]};for(let T in I){if(_.includes(T))continue;let j=I[T].map(C=>G(...C));$(j[0],j[1],j[2],j[3],M)}},limb:(z,H,M,_,G,I=4)=>{let T=da($a(H,z)),j=Math.abs(T[1])>.9?[1,0,0]:[0,1,0],C=da(Ja(T,j)),q=Ja(T,C),y=(N,tt)=>Array.from({length:I},(ot,et)=>{let at=et/I*Math.PI*2,At=[C[0]*Math.cos(at)+q[0]*Math.sin(at),C[1]*Math.cos(at)+q[1]*Math.sin(at),C[2]*Math.cos(at)+q[2]*Math.sin(at)];return[[N[0]+At[0]*tt,N[1]+At[1]*tt,N[2]+At[2]*tt],At]}),U=y(z,M),L=y(H,_);for(let N=0;N<I;N++){let tt=(N+1)%I;t(U[N][0],L[N][0],L[tt][0],U[N][1],L[N][1],L[tt][1],G),t(U[N][0],L[tt][0],U[tt][0],U[N][1],L[tt][1],U[tt][1],G)}},ball:(z,H,M,_=1,G=null)=>{let I=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],T=[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]].map(y=>y.map(U=>I[U])),j=(y,U)=>da([(y[0]+U[0])/2,(y[1]+U[1])/2,(y[2]+U[2])/2]);for(let y=0;y<_;y++){let U=[];for(let[L,N,tt]of T){let ot=j(L,N),et=j(N,tt),at=j(tt,L);U.push([L,ot,at],[ot,N,et],[at,et,tt],[ot,et,at])}T=U}let C=y=>[z[0]+y[0]*H[0],z[1]+y[1]*H[1],z[2]+y[2]*H[2]],q=y=>da([y[0]/H[0],y[1]/H[1],y[2]/H[2]]);for(let y of T)G&&!G(da([y[0][0]+y[1][0]+y[2][0],y[0][1]+y[1][1]+y[2][1],y[0][2]+y[1][2]+y[2][2]]))||t(C(y[0]),C(y[1]),C(y[2]),q(y[0]),q(y[1]),q(y[2]),M)},torso:(z,H,M,_,G,I,T,j=8)=>{let C=(L,N,tt)=>Array.from({length:j},(ot,et)=>{let at=et/j*Math.PI*2;return[[Math.cos(at)*tt[0],L,N+Math.sin(at)*tt[1]],da([Math.cos(at)/tt[0],0,Math.sin(at)/tt[1]])]}),q=C(z,M,G),y=C(H,M+_,I),U=[0,H+.075,M+_];for(let L=0;L<j;L++){let N=(L+1)%j;t(q[L][0],y[N][0],y[L][0],q[L][1],y[N][1],y[L][1],T),t(q[L][0],q[N][0],y[N][0],q[L][1],q[N][1],y[N][1],T);let tt=da([y[L][1][0]*.5,.86,y[L][1][2]*.5]),ot=da([y[N][1][0]*.5,.86,y[N][1][2]*.5]);t(y[L][0],y[N][0],U,tt,ot,[0,1,0],T)}},lathe:(z,H,M,_)=>{let G=z.map((I,T)=>{let j=z[Math.max(0,T-1)],C=z[Math.min(z.length-1,T+1)],q=-(C[2]+C[3]-(j[2]+j[3]))*.5/Math.max(C[0]-j[0],1e-4);return Array.from({length:H},(y,U)=>{let L=U/H*Math.PI*2;return[[Math.cos(L)*I[2],I[0],I[1]+Math.sin(L)*I[3]],da([Math.cos(L)/I[2]*I[3],q,Math.sin(L)])]})});for(let I=0;I<G.length-1;I++)for(let T=0;T<H;T++){let j=(T+1)%H,C=G[I],q=G[I+1],y=f;_&&(f=(_[I]+_[I+1])/2),t(C[T][0],q[j][0],q[T][0],C[T][1],q[j][1],q[T][1],M),t(C[T][0],C[j][0],q[j][0],C[T][1],C[j][1],q[j][1],M),f=y}},quad:$,ao:z=>{f=z},grp:z=>{d=z}}}var Wa=8;function As(n){n.ao(.78),n.box([0,.435,.01],[.215,.022,.2],0),n.box([0,.64,-.215],[.215,.2,.02],0,"y-"),n.ao(.6),n.box([0,.37,-.12],[.26,.028,.028],5,"x+x-"),n.box([.2,.185,-.12],[.022,.185,.022],5,"y+y-"),n.ao(1)}function Ts(){let n=Ln();As(n);let f=n.out.length/Wa;n.ao(.9),n.torso(.46,.97,-.085,-.02,[.165,.105],[.195,.095],1),n.ao(1),n.grp(3),n.ball([0,1.125,-.095],[.098,.118,.108],2),n.grp(0),n.ao(.75),n.grp(3),n.limb([0,.99,-.1],[0,1.06,-.1],.05,.045,3,4),n.grp(0);for(let d of[-1,1])n.ao(.95),n.grp(d<0?1:2),n.limb([d*.215,.935,-.1],[d*.235,.67,-.03],.052,.042,1,5),n.grp(0),n.ao(.9),n.grp(d<0?1:2),n.limb([d*.235,.67,-.03],[d*.1,.6,.15],.04,.034,3,5),n.grp(0),n.ao(.85),n.limb([d*.095,.52,-.08],[d*.105,.535,.3],.078,.062,4,5),n.ao(.7),n.limb([d*.105,.535,.3],[d*.105,.06,.33],.058,.045,4,5),n.ao(.6),n.box([d*.105,.035,.37],[.045,.035,.1],6,"y-z-");return{v:new Float32Array(n.out),seatVerts:f,verts:n.out.length/Wa}}function Ms(){let n=Ln();As(n);let f=n.out.length/Wa;n.lathe([[.45,-.07,.165,.118],[.6,-.082,.15,.1],[.8,-.092,.178,.108],[.925,-.096,.192,.098],[.985,-.096,.118,.074],[1.012,-.096,.052,.05]],12,1,[.72,.82,.95,1,1,.9]),n.ao(.74),n.grp(3),n.lathe([[1.005,-.096,.047,.047],[1.075,-.094,.044,.046]],8,3),n.grp(0),n.ao(1),n.grp(3),n.ball([0,1.128,-.09],[.094,.116,.104],10,2),n.grp(0),n.grp(3),n.ball([0,1.112,.012],[.014,.022,.02],10,1),n.grp(0);let d=t=>(t[1]>.16||t[2]<-.28)&&!(t[2]>.48&&t[1]<.66);n.grp(3),n.ball([0,1.137,-.098],[.101,.119,.11],7,2,d),n.grp(0),n.ao(.85),n.grp(3),n.ball([0,1.035,-.168],[.088,.115,.046],9,1),n.grp(0),n.ao(1),n.grp(3),n.box([0,1.168,.035],[.078,.007,.062],8),n.grp(0);for(let t of[-1,1])n.ao(1),n.ball([t*.196,.926,-.096],[.054,.052,.054],1,1),n.ao(.95),n.grp(t<0?1:2),n.limb([t*.212,.925,-.096],[t*.238,.675,-.03],.051,.043,1,8),n.grp(0),n.ao(.9),n.grp(t<0?1:2),n.ball([t*.238,.675,-.03],[.043,.043,.043],3,1),n.grp(0),n.grp(t<0?1:2),n.limb([t*.238,.675,-.03],[t*.105,.603,.145],.04,.031,3,8),n.grp(0),n.grp(t<0?1:2),n.ball([t*.085,.6,.168],[.042,.024,.046],3,1),n.grp(0),n.ao(.86),n.limb([t*.095,.525,-.07],[t*.105,.535,.295],.082,.066,4,8),n.ball([t*.105,.535,.3],[.066,.066,.066],4,1),n.ao(.72),n.limb([t*.105,.535,.3],[t*.105,.075,.33],.058,.044,4,8),n.ao(.62),n.ball([t*.105,.042,.372],[.047,.042,.112],6,1);return{v:new Float32Array(n.out),seatVerts:f,verts:n.out.length/Wa}}function Rs(){let n=Ln();n.ao(.78),n.box([0,.435,.01],[.215,.022,.2],0,"y-"),n.box([0,.64,-.215],[.215,.2,.02],0,"y-");let f=n.out.length/Wa;return n.ao(.9),n.torso(.46,.97,-.085,-.02,[.2,.105],[.235,.095],1,6),n.ao(1),n.grp(3),n.ball([0,1.125,-.095],[.098,.118,.108],2),n.grp(0),n.ao(.82),n.box([0,.525,.11],[.165,.07,.2],4,"y-z-"),n.ao(.7),n.box([0,.26,.315],[.155,.26,.05],4,"y+y-"),{v:new Float32Array(n.out),seatVerts:f,verts:n.out.length/Wa}}function Fs(){let n=Ln();return n.ao(.95),n.torso(.88,1.4,0,0,[.21,.1],[.24,.095],1,6),n.ao(1),n.grp(3),n.ball([0,1.565,0],[.098,.118,.108],2,0),n.grp(0),n.ao(.75),n.box([0,.45,0],[.15,.45,.07],4,"y+y-"),{v:new Float32Array(n.out),seatVerts:0,verts:n.out.length/Wa}}function Ss(){let n=Ln();n.ao(.95),n.torso(.88,1.4,0,0,[.165,.1],[.195,.095],1),n.ao(1),n.grp(3),n.ball([0,1.565,0],[.098,.118,.108],2),n.grp(0),n.ao(.75),n.grp(3),n.limb([0,1.42,0],[0,1.49,0],.05,.045,3,4),n.grp(0);for(let f of[-1,1])n.ao(.95),n.grp(f<0?1:2),n.limb([f*.215,1.365,0],[f*.245,1.09,.01],.052,.042,1,5),n.grp(0),n.ao(.9),n.grp(f<0?1:2),n.limb([f*.245,1.09,.01],[f*.235,.84,.07],.04,.034,3,5),n.grp(0),n.ao(.8),n.limb([f*.085,.9,0],[f*.095,.48,.02],.082,.06,4,5),n.ao(.68),n.limb([f*.095,.48,.02],[f*.095,.06,0],.058,.045,4,5),n.ao(.55),n.box([f*.095,.035,.04],[.045,.035,.1],6,"y-");return{v:new Float32Array(n.out),seatVerts:0,verts:n.out.length/Wa}}function zs(){let n=[],f=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],d=[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]],t=(i,u)=>da([(i[0]+u[0])/2,(i[1]+u[1])/2,(i[2]+u[2])/2]),c=7,$=()=>(c=c*16807%2147483647,c/2147483647),g=(i,u,D)=>{for(let[z,H,M]of d){let _=f[z],G=f[H],I=f[M],T=t(_,G),j=t(G,I),C=t(I,_);for(let q of[[_,T,C],[T,G,j],[C,j,I],[T,j,C]])for(let y of q){let U=1+.16*Math.sin(y[0]*7.1+y[1]*5.3+y[2]*6.7+i[0]),L=y[1]<0?y[1]*.55:y[1];n.push(i[0]+y[0]*u[0]*U,i[1]+L*u[1]*U,i[2]+y[2]*u[2]*U,0,i[0],i[1]-u[1]*.3,i[2],D)}}};g([0,7,0],[2.1,1.9,2.1],1);for(let i=0;i<5;i++){let u=i/5*Math.PI*2+.4,D=1.45+$()*.35;g([Math.cos(u)*D,5.7+$()*.9,Math.sin(u)*D],[1.4+$()*.3,1.25+$()*.3,1.4+$()*.3],.8+$()*.25)}let v=(i,u,D,z)=>{let M=da($a(u,i)),_=Math.abs(M[1])>.9?[1,0,0]:[0,1,0],G=da(Ja(M,_)),I=Ja(M,G),T=(j,C,q)=>{let y=q/5*Math.PI*2;return[j[0]+(G[0]*Math.cos(y)+I[0]*Math.sin(y))*C,j[1]+(G[1]*Math.cos(y)+I[1]*Math.sin(y))*C,j[2]+(G[2]*Math.cos(y)+I[2]*Math.sin(y))*C]};for(let j=0;j<5;j++){let C=(j+1)%5,q=[T(i,D,j),T(u,z,j),T(u,z,C),T(i,D,j),T(u,z,C),T(i,D,C)],y=[(i[0]+u[0])/2,(i[1]+u[1])/2,(i[2]+u[2])/2];for(let U=0;U<6;U+=3){let L=Ja($a(q[U+1],q[U]),$a(q[U+2],q[U])),N=$a(q[U],y),tt=$a(N,[M[0]*(N[0]*M[0]+N[1]*M[1]+N[2]*M[2]),M[1]*(N[0]*M[0]+N[1]*M[1]+N[2]*M[2]),M[2]*(N[0]*M[0]+N[1]*M[1]+N[2]*M[2])]),ot=L[0]*tt[0]+L[1]*tt[1]+L[2]*tt[2]<0?[q[U],q[U+2],q[U+1]]:[q[U],q[U+1],q[U+2]];for(let et of ot){let at=(et[0]-i[0])*M[0]+(et[1]-i[1])*M[1]+(et[2]-i[2])*M[2];n.push(et[0],et[1],et[2],1,i[0]+M[0]*at,i[1]+M[1]*at,i[2]+M[2]*at,1)}}}};v([0,0,0],[0,4.3,0],.3,.2);for(let i=0;i<3;i++){let u=i/3*Math.PI*2+1.1;v([0,3.9,0],[Math.cos(u)*1.4,5.7,Math.sin(u)*1.4],.15,.07)}return new Float32Array(n)}function Ls(){let n=[],f=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],d=[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]],t=(v,i)=>da([(v[0]+i[0])/2,(v[1]+i[1])/2,(v[2]+i[2])/2]);for(let[v,i,u]of d){let D=f[v],z=f[i],H=f[u],M=t(D,z),_=t(z,H),G=t(H,D);for(let I of[[D,M,G],[M,z,_],[G,_,H],[M,_,G]])for(let T of I)n.push(T[0]*3,(T[1]<0?T[1]*1.5:T[1]*2.6)+6.3,T[2]*3,0,0,5.6,0,.92)}let c=.28,$=4.4,g=[[c,c],[-c,c],[-c,-c],[c,-c]];for(let v=0;v<4;v++){let i=g[v],u=g[(v+1)%4];for(let D of[[i[0],0,i[1]],[u[0],$,u[1]],[u[0],0,u[1]],[i[0],0,i[1]],[i[0],$,i[1]],[u[0],$,u[1]]])n.push(D[0],D[1],D[2],1,0,D[1],0,1)}return new Float32Array(n)}function $s(n,f,d){let t=[],$=[.22,.1],g=[$[0],6.6,$[1]];for(let u=0;u<d;u++){let D=u/d*Math.PI*2,z=(u+1)/d*Math.PI*2,H=(_,G)=>{let I=.24-.09*(G/6.6),T=G/6.6;return[$[0]*T*T+Math.cos(_)*I,G,$[1]*T*T+Math.sin(_)*I]},M=[H(D,0),H(z,0),H(z,6.6),H(D,0),H(z,6.6),H(D,6.6)];for(let _ of[M[0],M[2],M[1],M[3],M[5],M[4]]){let G=_[1]/6.6;t.push(_[0],_[1],_[2],1,$[0]*G*G,_[1],$[1]*G*G,1)}}let v=11,i=()=>(v=v*16807%2147483647,v/2147483647);for(let u=0;u<n;u++){let D=u/n*Math.PI*2+i()*.5,z=u%3===0?1.15:u%3===1?.55:.05,H=2.7+i()*.7,M=.78+i()*.34,_=Math.cos(D),G=Math.sin(D),I=-G,T=_,j=C=>{let q=H*C,y=6.6+.25+z*H*.55*C-(.75+.35*z)*H*C*C;return[g[0]+_*q,y,g[2]+G*q]};for(let C=0;C<f;C++){let q=C/f,y=(C+1)/f,U=.42*Math.sin(Math.PI*(.12+.88*q))+.04,L=C+1===f?.02:.42*Math.sin(Math.PI*(.12+.88*y))+.04,N=j(q),tt=j(y),ot=[N[0]-I*U,N[1]-.1*U,N[2]-T*U],et=[N[0]+I*U,N[1]-.1*U,N[2]+T*U],at=[tt[0]+I*L,tt[1]-.1*L,tt[2]+T*L],At=[tt[0]-I*L,tt[1]-.1*L,tt[2]-T*L];for(let Tt of[[ot,et,at],[ot,at,At],[ot,at,et],[ot,At,at]])for(let It of Tt)t.push(It[0],It[1],It[2],0,It[0]-_*.25,It[1]-1,It[2]-G*.25,M)}}return new Float32Array(t)}function Cs(){return $s(13,4,6)}function Ds(){return $s(7,2,3)}function Lr(){let n=[],f=(v,i)=>[v[0]-i[0],v[1]-i[1],v[2]-i[2]],d=(v,i)=>[v[1]*i[2]-v[2]*i[1],v[2]*i[0]-v[0]*i[2],v[0]*i[1]-v[1]*i[0]],t=v=>{let i=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/i,v[1]/i,v[2]/i]},c=(v,i,u,D,z)=>{let H=d(f(i,v),f(u,v)),M=H[0]*D[0]+H[1]*D[1]+H[2]*D[2]<0;for(let _ of M?[v,u,i]:[v,i,u])n.push(_[0],_[1],_[2],D[0],D[1],D[2],z)},$=(v,i,u,D,z)=>{let H=(T,j,C,q)=>[T,C?j[1]:j[0],j[2]+q*j[3]],M=[(v+u)/2,(i[0]+i[1]+D[0]+D[1])/4,(i[2]+D[2])/2],_=(T,j,C,q)=>{let y=t(d(f(j,T),f(C,T))),U=[(T[0]+C[0])/2-M[0],(T[1]+C[1])/2-M[1],(T[2]+C[2])/2-M[2]],L=y[0]*U[0]+y[1]*U[1]+y[2]*U[2]<0?[-y[0],-y[1],-y[2]]:y;c(T,j,C,L,z),c(T,C,q,L,z)},G=[H(v,i,0,-1),H(v,i,0,1),H(v,i,1,1),H(v,i,1,-1)],I=[H(u,D,0,-1),H(u,D,0,1),H(u,D,1,1),H(u,D,1,-1)];_(G[0],G[1],G[2],G[3]),_(I[0],I[1],I[2],I[3]);for(let T=0;T<4;T++){let j=(T+1)%4;_(G[T],G[j],I[j],I[T])}},g=(v,i,u,D)=>{let H=Math.sign(i);for(let M=0;M<14;M++){let _=M/14*Math.PI*2,G=(M+1)/14*Math.PI*2,I=(L,N)=>[v+Math.cos(L)*u,.02+u+Math.sin(L)*u,N],T=L=>[Math.cos(L),Math.sin(L),0],j=i-D/2,C=i+D/2;for(let[L,N,tt]of[[I(_,j),I(G,j),I(G,C)],[I(_,j),I(G,C),I(_,C)]]){let ot=T((_+G)/2);c(L,N,tt,ot,1)}let q=H>0?C:j,y=[v,.02+u,q];c(y,I(_,q),I(G,q),[0,0,H],1);let U=L=>[v+Math.cos(L)*u*.62,.02+u+Math.sin(L)*u*.62,q+H*.012];c([v,.02+u,q+H*.012],U(_),U(G),[0,0,H],4)}};$(-2.25,[.09,.14,0,.72],1.45,[.09,.14,0,.42],3),$(.35,[.16,.6,0,.3],2.62,[.2,.33,0,.09],0),$(-2.05,[.18,.48,0,.13],.35,[.16,.62,0,.33],0),$(-1.35,[.46,.6,0,.07],-.25,[.6,.98,0,.12],0);for(let v of[-1,1]){$(-1.75,[.14,.32,v*.4,.14],.3,[.14,.52,v*.55,.21],0),$(.3,[.14,.5,v*.55,.21],.55,[.2,.44,v*.5,.14],3),$(-.25,[.66,.7,v*.26,.022],.62,[.6,.64,v*.1,.022],3),$(2.22,[.07,.3,v*.93,.015],2.78,[.07,.2,v*.93,.015],0),$(-2.72,[.34,.98,v*.5,.015],-2.22,[.34,.98,v*.5,.015],0);for(let[i,u]of[[1.72,.8],[-1.7,.8]])$(i-.28,[.3,.33,v*.5,.3],i-.2,[.3,.33,v*.5,.3],3),$(i+.12,[.4,.43,v*.5,.3],i+.2,[.4,.43,v*.5,.3],3);g(1.72,v*.82,.345,.33),g(-1.7,v*.8,.345,.4)}$(.5,[.6,.64,0,.022],.68,[.42,.46,0,.022],3),$(2.28,[.085,.115,0,.93],2.78,[.085,.115,0,.93],0),$(2.24,[.15,.2,0,.9],2.52,[.13,.17,0,.9],3),$(-2.7,[.86,.9,0,.5],-2.3,[.8,.84,0,.5],3),$(-2.66,[.94,.98,0,.5],-2.42,[.91,.95,0,.5],0),$(-2.6,[.38,.42,0,.5],-2.34,[.36,.4,0,.5],3),$(-2.52,[.4,.82,0,.025],-2.36,[.4,.82,0,.025],3),$(-2.76,[.36,.48,0,.07],-2.72,[.36,.48,0,.07],2);{let v=[.02,.7,0],i=.125,u=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],D=[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]],z=(H,M)=>t([(H[0]+M[0])/2,(H[1]+M[1])/2,(H[2]+M[2])/2]);for(let[H,M,_]of D){let G=u[H],I=u[M],T=u[_],j=z(G,I),C=z(I,T),q=z(T,G);for(let y of[[G,j,q],[j,I,C],[q,C,T],[j,C,q]]){let U=y.map(ot=>[v[0]+ot[0]*i,v[1]+ot[1]*i,v[2]+ot[2]*i]),L=d(f(U[1],U[0]),f(U[2],U[0])),tt=L[0]*y[0][0]+L[1]*y[0][1]+L[2]*y[0][2]<0?[0,2,1]:[0,1,2];for(let ot of tt)n.push(U[ot][0],U[ot][1],U[ot][2],y[ot][0],y[ot][1],y[ot][2],5)}}}return new Float32Array(n)}var Os=[[.85,.06,.05],[.02,.35,.33],[.95,.45,.02],[.05,.12,.45],[.02,.28,.16],[.8,.8,.82],[.05,.25,.75],[.9,.25,.45],[.1,.1,.11],[.55,.75,.1],[.95,.95,.92]];async function Ps(n,f,d){let t=n.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!t)throw new Error("nowebgl2");let $=!!(t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float")),g=t.getParameter(t.MAX_SAMPLES)||0,v=async r=>{let E=await fetch(r);if(!E.ok)throw new Error("load "+r);let F=+E.headers.get("Content-Length")||0;if(!E.body||!E.body.getReader)return new Uint8Array(await E.arrayBuffer());let A=E.body.getReader(),X=[],yt=0;for(;;){let{done:ht,value:zt}=await A.read();if(ht)break;X.push(zt),yt+=zt.length,d&&d(yt,F)}let nt=new Uint8Array(yt),Kt=0;for(let ht of X)nt.set(ht,Kt),Kt+=ht.length;return nt},i=async(r,E)=>{let F=new DataView(r.buffer,r.byteOffset,r.byteLength),A=8,X=0,yt=0,nt=[];for(;A<r.length;){let zt=F.getUint32(A),Gt=String.fromCharCode(r[A+4],r[A+5],r[A+6],r[A+7]);if(Gt==="IHDR")X=F.getUint32(A+8),yt=F.getUint32(A+12);else if(Gt==="IDAT")nt.push(r.subarray(A+8,A+8+zt));else if(Gt==="IEND")break;A+=12+zt}let Kt=zt=>{if(!E)return!0;if(zt.length<E.len)return!1;let Gt=0;for(let Lt=0;Lt<E.len;Lt++)Gt=Gt+zt[Lt]>>>0;return Gt===E.sum};if(typeof DecompressionStream<"u"&&new Blob([]).stream)try{let zt=new Uint8Array(await new Response(new Blob(nt).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),Gt=new Uint8Array(X*yt);for(let Lt=0;Lt<yt;Lt++)Gt.set(zt.subarray(Lt*(X+1)+1,(Lt+1)*(X+1)),Lt*X);if(Kt(Gt))return Gt}catch{}let ht=URL.createObjectURL(new Blob([r],{type:"image/png"}));try{let zt=await new Promise((te,Re)=>{let de=new Image;de.onload=()=>te(de),de.onerror=()=>Re(new Error("scene image")),de.src=ht}),Gt=document.createElement("canvas");Gt.width=X,Gt.height=yt;let Lt=Gt.getContext("2d",{willReadFrequently:!0});Lt.drawImage(zt,0,0);let Ee=Lt.getImageData(0,0,X,yt).data,_t=new Uint8Array(X*yt);for(let te=0;te<X*yt;te++)_t[te]=Ee[te*4];if(!Kt(_t))throw new Error("scene data");return _t}finally{URL.revokeObjectURL(ht)}},[u,D,z]=await Promise.all([fetch(f+"scene.json").then(r=>r.json()),v(f+"scene.png"),new Promise((r,E)=>{let F=new Image;F.onload=()=>r(F),F.onerror=()=>E(new Error("light")),F.src=f+"light.jpg"})]),H=(await i(D,u.bin)).subarray(0,u.bin.len),M=H.buffer.slice(H.byteOffset,H.byteOffset+H.byteLength),_=u.sections,G=r=>new Uint8Array(M,_[r].off,_[r].len),I=(r,E=t.ARRAY_BUFFER,F=t.STATIC_DRAW)=>{let A=t.createBuffer();return t.bindBuffer(E,A),t.bufferData(E,r,F),A},T=r=>{let E=t.createVertexArray();return t.bindVertexArray(E),r(),t.bindVertexArray(null),E},j=T(()=>{I(G("solid_v")),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.SHORT,!1,16,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.BYTE,!0,16,8),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,1,t.UNSIGNED_BYTE,!1,16,11),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.UNSIGNED_BYTE,!0,16,12),I(G("solid_i"),t.ELEMENT_ARRAY_BUFFER)}),C=(r,E)=>T(()=>{I(G(r)),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.SHORT,!1,8,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.UNSIGNED_BYTE,!0,8,4),I(G(E),t.ELEMENT_ARRAY_BUFFER)}),q=C("g1_v","g1_i"),y=C("g2_v","g2_i"),U=T(()=>{I(G("water_v")),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.SHORT,!1,4,0),I(G("water_i"),t.ELEMENT_ARRAY_BUFFER)}),L=T(()=>{I(G("track_v")),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.SHORT,!1,12,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,1,t.UNSIGNED_SHORT,!1,12,4),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.BYTE,!1,12,6),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,1,t.UNSIGNED_BYTE,!1,12,8),I(G("track_i"),t.ELEMENT_ARRAY_BUFFER)}),N=_.fence_v.count,tt=new Uint32Array(N/4*6);for(let r=0,E=0;r<N/4;r++){let F=r*4;tt[E++]=F,tt[E++]=F+1,tt[E++]=F+2,tt[E++]=F,tt[E++]=F+2,tt[E++]=F+3}let ot=T(()=>{I(G("fence_v")),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.SHORT,!1,12,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,1,t.UNSIGNED_SHORT,!1,12,6),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,1,t.UNSIGNED_BYTE,!1,12,8),I(tt,t.ELEMENT_ARRAY_BUFFER)}),et=3e4,at=T(()=>{I(new Float32Array([-et,-et,et,-et,et,et,-et,-et,et,et,-et,et])),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,8,0)}),At=new Float32Array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1]),Tt=_.lamps.count,It=T(()=>{I(At),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,8,0),I(G("lamps")),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,20,0),t.vertexAttribDivisor(1,1),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.FLOAT,!1,20,12),t.vertexAttribDivisor(2,1)}),ne=_.vlamps?_.vlamps.count:0,pt=ne?T(()=>{I(At),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,8,0),I(G("vlamps")),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,20,0),t.vertexAttribDivisor(1,1),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.FLOAT,!1,20,12),t.vertexAttribDivisor(2,1)}):null,xt=u.solidChunks||[{o:0,n:_.solid_i.count,b:[-1e5,0,-1e5,1e5,500,1e5]}],oe=(r,E,F)=>{let A=F?-E[4]:E[1],X=F?-E[1]:E[4],yt=0,nt=0,Kt=0,ht=0,zt=0;for(let Gt=0;Gt<8;Gt++){let Lt=Gt&1?E[3]:E[0],Ee=Gt&2?X:A,_t=Gt&4?E[5]:E[2],te=r[0]*Lt+r[4]*Ee+r[8]*_t+r[12],Re=r[1]*Lt+r[5]*Ee+r[9]*_t+r[13],de=r[3]*Lt+r[7]*Ee+r[11]*_t+r[15];te<-de&&yt++,te>de&&nt++,Re<-de&&Kt++,Re>de&&ht++,de<=0&&zt++}return!(yt===8||nt===8||Kt===8||ht===8||zt===8)},Z=[],ut=[];function Et(r,E,F){F.length=0;for(let A of xt)if(oe(r,A.b,E)){let X=F.length;X&&F[X-2]+F[X-1]===A.o?F[X-1]+=A.n:F.push(A.o,A.n)}return F}function lt(r,E=!0){t.bindVertexArray(j);for(let F=0;F<r.length;F+=2)t.drawElements(t.TRIANGLES,r[F+1],t.UNSIGNED_INT,r[F]*4),ce.draws++,E&&(ce.tris+=r[F+1]/3)}let kt=(()=>{let r=new Int16Array(M.slice(_.water_v.off,_.water_v.off+_.water_v.count*4)),E=new Uint32Array(M.slice(_.water_i.off,_.water_i.off+_.water_i.count*4)),F=[];for(let A=0;A<E.length;A+=3){let X=r[E[A]*2]*.1,yt=r[E[A]*2+1]*.1,nt=r[E[A+1]*2]*.1,Kt=r[E[A+1]*2+1]*.1,ht=r[E[A+2]*2]*.1,zt=r[E[A+2]*2+1]*.1,Gt=Math.abs((nt-X)*(zt-yt)-(ht-X)*(Kt-yt))/2,Lt=Math.min(40,Math.max(1,Math.round(Gt/1500)));for(let Ee=0;Ee<Lt;Ee++){let _t=(Ee*.61803+.21)%1,te=(Ee*.75487+.37)%1;_t+te>1&&(_t=1-_t,te=1-te),F.push(X+(nt-X)*_t+(ht-X)*te,yt+(Kt-yt)*_t+(zt-yt)*te)}}return new Float32Array(F)})();function Ft(r){for(let E=0;E<kt.length;E+=2){let F=kt[E],A=kt[E+1],X=r[3]*F+r[11]*A+r[15];if(X<=.5||X>6e3)continue;let yt=r[0]*F+r[8]*A+r[12],nt=r[1]*F+r[9]*A+r[13];if(Math.abs(yt)<X*1.08&&Math.abs(nt)<X*1.08)return!0}return!1}let Pt=_.trees.count,Wt=u.treeCells||[{off:0,n:Pt,x:0,z:0,r:1e6}],$t=I(G("trees")),se=r=>T(()=>{I(r),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,32,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,1,t.FLOAT,!1,32,12),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.FLOAT,!1,32,16),t.bindBuffer(t.ARRAY_BUFFER,$t),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,4,t.FLOAT,!1,16,0),t.vertexAttribDivisor(2,1)}),me=u.treeKind==="palm",Se=me?Cs():zs(),Nt=me?Ds():Ls(),Ge=Se.length/8,Pe=Nt.length/8,Q=se(Se),mt=se(Nt),St=(r,E,F,A)=>{let X=r[0]*E+r[8]*F+r[12],yt=r[1]*E+r[9]*F+r[13],nt=r[3]*E+r[11]*F+r[15],Kt=Math.hypot(r[0],r[4],r[8])*A,ht=Math.hypot(r[1],r[5],r[9])*A,zt=Math.hypot(r[3],r[7],r[11])*A;return!(nt<-zt||X-Kt>nt+zt||X+Kt<-(nt+zt)||yt-ht>nt+zt||yt+ht<-(nt+zt))};function le(r,E,F,A){let X=[],yt=[];for(let nt of Wt){let Kt=Math.min(nt.n,Math.max(1,Math.round(nt.n*F)));if(!Kt||r&&!fn&&!St(r,nt.x,nt.z,nt.r+14))continue;((E?Math.hypot(nt.x-E[0],nt.z-E[2],E[1])-nt.r:1e9)<A?yt:X).push(nt.off,Kt)}t.bindBuffer(t.ARRAY_BUFFER,$t);for(let[nt,Kt,ht]of[[yt,Q,Ge],[X,mt,Pe]])if(nt.length){t.bindVertexArray(Kt);for(let zt=0;zt<nt.length;zt+=2)t.vertexAttribPointer(2,4,t.FLOAT,!1,16,nt[zt]*16),t.drawArraysInstanced(t.TRIANGLES,0,ht,nt[zt+1]),ce.draws++,ce.tris+=ht/3*nt[zt+1]}}let qt=Ts(),ve=Ms(),qe=Rs(),b=Ss(),P=Fs(),R=3200,it=2200,dt=new Float32Array(R*6),h=new Float32Array(it*6),Y=0,J=0,st=0,K=0,rt=0,vt=new Float32Array(4),Vt=I(dt,t.ARRAY_BUFFER,t.DYNAMIC_DRAW),Mt=I(h,t.ARRAY_BUFFER,t.DYNAMIC_DRAW),Bt=(r,E)=>T(()=>{I(r.v),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,32,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,32,12),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.FLOAT,!1,32,24),t.bindBuffer(t.ARRAY_BUFFER,E),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.FLOAT,!1,24,0),t.vertexAttribDivisor(3,1),t.enableVertexAttribArray(4),t.vertexAttribPointer(4,2,t.FLOAT,!1,24,16),t.vertexAttribDivisor(4,1)}),he=Bt(qt,Vt),re=Bt(ve,Vt),Qt=Bt(qe,Vt),xe=Bt(b,Mt),oa=Bt(P,Mt),Ae=null,be=null,ge=new Uint8Array(12);function Ze(r,E,F,A=0,X=1e9,yt=null){Ae=yt,Y=Math.min(E,R),J=Math.min(A,Y),st=Math.min(X,Y-J),vt.set(F),Y&&(t.bindBuffer(t.ARRAY_BUFFER,Vt),t.bufferSubData(t.ARRAY_BUFFER,0,r,0,Y*6))}function Ta(r,E,F=1e9,A=null){be=A,K=Math.min(E,it),rt=Math.min(F,K),K&&(t.bindBuffer(t.ARRAY_BUFFER,Mt),t.bufferSubData(t.ARRAY_BUFFER,0,r,0,K*6))}let Ea=64,m,jt=0,ye=T(()=>{m=I(new Float32Array(Ea*6*8),t.ARRAY_BUFFER,t.DYNAMIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,32,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,32,12),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.FLOAT,!1,32,24)}),ke=Lr(),Ue=ke.length/7,Qe=24,Ve=new Float32Array(Qe*7),Ne,$e=T(()=>{I(ke),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,28,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,28,12),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,1,t.FLOAT,!1,28,24),Ne=I(Ve,t.ARRAY_BUFFER,t.DYNAMIC_DRAW),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.FLOAT,!1,28,0),t.vertexAttribDivisor(3,1),t.enableVertexAttribArray(4),t.vertexAttribPointer(4,3,t.FLOAT,!1,28,16),t.vertexAttribDivisor(4,1)}),Zt=_.car_v&&_.carf_v?{}:null;if(Zt){let r=(E,F)=>{let A={inst:new Float32Array(Qe*7),n:0,count:_[F].count};return A.vao=T(()=>{A.vbuf=I(new Float32Array(M.slice(_[E].off,_[E].off+_[E].len))),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,28,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,28,12),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,1,t.FLOAT,!1,28,24),A.buf=I(A.inst,t.ARRAY_BUFFER,t.DYNAMIC_DRAW),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.FLOAT,!1,28,0),t.vertexAttribDivisor(3,1),t.enableVertexAttribArray(4),t.vertexAttribPointer(4,3,t.FLOAT,!1,28,16),t.vertexAttribDivisor(4,1),A.ibuf=I(new Uint16Array(M.slice(_[F].off,_[F].off+_[F].len)),t.ELEMENT_ARRAY_BUFFER)}),A};Zt.near=r("car_v","car_i"),Zt.far=r("carf_v","carf_i"),Zt.frame=null,Zt.all={count:Zt.far.count,vao:T(()=>{t.bindBuffer(t.ARRAY_BUFFER,Zt.far.vbuf),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,28,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,28,12),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,1,t.FLOAT,!1,28,24),t.bindBuffer(t.ARRAY_BUFFER,Ne),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.FLOAT,!1,28,0),t.vertexAttribDivisor(3,1),t.enableVertexAttribArray(4),t.vertexAttribPointer(4,3,t.FLOAT,!1,28,16),t.vertexAttribDivisor(4,1),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,Zt.far.ibuf)})}}function pe(r,E,F){if(Zt.frame===r)return;Zt.frame=r;let A=r.cars.data,X=r.cars.n,yt=[];for(let ht=0;ht<X;ht++){let zt=A[ht*7]-r.eye[0],Gt=A[ht*7+1]-r.eye[2];yt.push([Math.sqrt(zt*zt+r.eye[1]*r.eye[1]+Gt*Gt),ht])}yt.sort((ht,zt)=>ht[0]-zt[0]);let nt=Zt.near,Kt=Zt.far;nt.n=0,Kt.n=0;for(let[ht,zt]of yt){let Gt=ht<F&&nt.n<E?nt:Kt;Gt.inst.set(A.subarray(zt*7,zt*7+7),Gt.n*7),Gt.n++}for(let ht of[nt,Kt])ht.n&&(t.bindBuffer(t.ARRAY_BUFFER,ht.buf),t.bufferSubData(t.ARRAY_BUFFER,0,ht.inst,0,ht.n*7))}let xa=8,rn=new Float32Array(Qe*(xa+1)*2*4),ka,va=new Uint16Array(Qe*xa*6);for(let r=0,E=0;r<Qe;r++)for(let F=0;F<xa;F++){let A=r*(xa+1)*2+F*2;va[E++]=A,va[E++]=A+1,va[E++]=A+2,va[E++]=A+1,va[E++]=A+3,va[E++]=A+2}let Da=T(()=>{ka=I(rn,t.ARRAY_BUFFER,t.DYNAMIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.FLOAT,!1,16,0),I(va,t.ELEMENT_ARRAY_BUFFER)});function Je(r,E){if(!r.cars||!r.cars.n||!r.cars.trail)return;let F=ie("trail",Fo,So);Ye(F,r,E),t.uniform1f(F.u.uK,(We.dayTrail?.25:0)+1.6*r.env.night),t.enable(t.BLEND),t.blendFuncSeparate(t.ONE,t.ONE,t.ONE,t.ONE),t.depthMask(!1),t.bindVertexArray(Da),t.drawElements(t.TRIANGLES,r.cars.n*xa*6,t.UNSIGNED_SHORT,0),ce.draws++,t.disable(t.BLEND),t.depthMask(!0)}let V=t.createVertexArray(),Te=t.createTexture();t.bindTexture(t.TEXTURE_2D,Te),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.NONE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,z),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);let ta=t.createTexture();t.bindTexture(t.TEXTURE_2D,ta),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([11,12,14,255]));let pa=t.getExtension("EXT_texture_filter_anisotropic");function ln(r){t.bindTexture(t.TEXTURE_2D,ta),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,r),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.REPEAT),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),pa&&t.texParameterf(t.TEXTURE_2D,pa.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,t.getParameter(pa.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}let ba={},ie=(r,E,F,A="")=>{let X=r+"|"+A;return ba[X]||(ba[X]=bn(t,bo+E,bo+F,A)),ba[X]},ga=(r,E)=>(ba[r]||(ba[r]=bn(t,ys,E)),ba[r]),ra=bn(t,vs,jn),Dn=bn(t,bs,jn),He=bn(t,gs,jn),Ia=T(()=>{I(At),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,8,0),t.bindBuffer(t.ARRAY_BUFFER,Mt),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,24,0),t.vertexAttribDivisor(1,1)}),cn=T(()=>{I(At),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,8,0),t.bindBuffer(t.ARRAY_BUFFER,Ne),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,28,0),t.vertexAttribDivisor(1,1)}),gt={w:0,h:0,ok:!0};function eo(r,E){if(!gt.ok)return!1;if(gt.w===r&&gt.h===E)return!0;gt.depthTex&&(t.deleteTexture(gt.depthTex),t.deleteFramebuffer(gt.depthFbo),t.deleteTexture(gt.tex),t.deleteFramebuffer(gt.fbo)),gt.w=r,gt.h=E,gt.hw=Math.max(2,r>>1),gt.hh=Math.max(2,E>>1),gt.depthTex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,gt.depthTex),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,r,E,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),gt.depthFbo=Na(t,null,gt.depthTex),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE);let F=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE;gt.tex=Qa(t,gt.hw,gt.hh,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,t.LINEAR),gt.fbo=Na(t,gt.tex);for(let A of["bA","bB"])gt[A]&&(t.deleteTexture(gt[A].t),t.deleteFramebuffer(gt[A].f));gt.bA={w:gt.hw,h:gt.hh},gt.bB={w:Math.max(2,gt.hw>>1),h:Math.max(2,gt.hh>>1)};for(let A of[gt.bA,gt.bB])A.t=Qa(t,A.w,A.h,ya,Ua,Ma,t.LINEAR),A.f=Na(t,A.t);return F=F&&t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),gt.ok=F,gt.checked=!1,F}let ft={w:0,h:0,samples:0},we={hdr:$,msaa:g,r11:$&&!!t.getExtension("EXT_color_buffer_float")},ya,Ua,Ma,dn,gn,Va=()=>{dn=we.hdr?t.RGBA16F:t.RGBA8,gn=we.hdr?t.HALF_FLOAT:t.UNSIGNED_BYTE,we.hdr&&we.r11?(ya=t.R11F_G11F_B10F,Ua=t.RGB,Ma=t.UNSIGNED_INT_10F_11F_11F_REV):(ya=dn,Ua=t.RGBA,Ma=gn)};Va();function ao(){for(let r of["msFbo","resFbo","reflFbo","ldrFbo"])ft[r]&&t.deleteFramebuffer(ft[r]);for(let r of["msColor","msDepth","reflDepth"])ft[r]&&t.deleteRenderbuffer(ft[r]);for(let r of["resTex","reflTex","ldrTex"])ft[r]&&t.deleteTexture(ft[r]);if(ft.bloom)for(let r of ft.bloom)t.deleteFramebuffer(r.f),t.deleteTexture(r.t)}function je(r,E,F,A,X){ao(),Object.assign(ft,{w:r,h:E,samples:F,refl:A,bl:X}),ft.msFbo=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,ft.msFbo),ft.msColor=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,ft.msColor),F>1?t.renderbufferStorageMultisample(t.RENDERBUFFER,F,ya,r,E):t.renderbufferStorage(t.RENDERBUFFER,ya,r,E),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ft.msColor),ft.msDepth=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,ft.msDepth),F>1?t.renderbufferStorageMultisample(t.RENDERBUFFER,F,t.DEPTH_COMPONENT24,r,E):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,r,E),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,ft.msDepth);let yt=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE;if(ft.resTex=Qa(t,r,E,ya,Ua,Ma,t.LINEAR),ft.resFbo=Na(t,ft.resTex),yt=yt&&t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE,A){let ht=Math.max(2,r>>1),zt=Math.max(2,E>>1);ft.reflTex=Qa(t,ht,zt,dn,t.RGBA,gn,t.LINEAR),ft.reflFbo=Na(t,ft.reflTex),ft.reflDepth=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,ft.reflDepth),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,ht,zt),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,ft.reflDepth),ft.rw=ht,ft.rh=zt}else ft.reflTex=ft.reflFbo=ft.reflDepth=null;ft.ldrTex=Qa(t,r,E,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,t.LINEAR),ft.ldrFbo=Na(t,ft.ldrTex),ft.bloom=[];let nt=r,Kt=E;for(let ht=0;ht<X;ht++){nt=Math.max(2,nt>>1),Kt=Math.max(2,Kt>>1);let zt=Qa(t,nt,Kt,ya,Ua,Ma,t.LINEAR);ft.bloom.push({t:zt,f:Na(t,zt),w:nt,h:Kt}),yt=yt&&t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE}return t.bindFramebuffer(t.FRAMEBUFFER,null),yt}function yn(r,E,F,A,X){if(F=Math.min(F,we.msaa),ft.w===r&&ft.h===E&&ft.samples===F&&ft.refl===A&&ft.bl===X)return;let yt=F;for(let nt=0;nt<6;nt++){if(je(r,E,F,A,X))return;we.r11?(we.r11=!1,Va()):F>1&&we.hdr&&!we.triedNoMs?(we.triedNoMs=!0,we.msaa=0,F=0):we.hdr?(we.hdr=!1,Va(),we.msaa=g,F=Math.min(yt,g)):(we.msaa=0,F=0)}}let Jt={size:0,tex:null,fbo:null,mat:na.ident(),key:""};function ia(r){Jt.size!==r&&(Jt.tex&&(t.deleteTexture(Jt.tex),t.deleteFramebuffer(Jt.fbo)),Jt.size=r,Jt.key="",Jt.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,Jt.tex),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,r,r,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL),Jt.fbo=Na(t,null,Jt.tex),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE),t.bindFramebuffer(t.FRAMEBUFFER,null))}let[ea,fa,Me,Ra]=u.bbox;function no(r,E){let F=r.map(Gt=>Gt.toFixed(4)).join(",")+"|"+E.toFixed(3)+"|"+Jt.size;if(F===Jt.key)return;let A=performance.now();if(Jt.key&&A-(Jt.t||0)<80)return;Jt.t=A,Jt.key=F;let X=[(ea+Me)/2,0,(fa+Ra)/2],yt=[X[0]+r[0]*4e3,X[1]+r[1]*4e3,X[2]+r[2]*4e3],nt=na.lookAt(yt,X,Math.abs(r[1])>.99?[0,0,-1]:[0,1,0]),Kt=[1e9,1e9,1e9],ht=[-1e9,-1e9,-1e9];for(let Gt of[ea,Me])for(let Lt of[0,300])for(let Ee of[fa,Ra]){let _t=na.proj(nt,Gt,Lt,Ee);for(let te=0;te<3;te++)Kt[te]=Math.min(Kt[te],_t[te]),ht[te]=Math.max(ht[te],_t[te])}let zt=na.ortho(Kt[0],ht[0],Kt[1],ht[1],-ht[2]-10,-Kt[2]+10);Jt.mat=na.mul(zt,nt),Jt.texel=Math.max(ht[0]-Kt[0],ht[1]-Kt[1])/Jt.size,t.bindFramebuffer(t.FRAMEBUFFER,Jt.fbo),t.viewport(0,0,Jt.size,Jt.size),t.enable(t.DEPTH_TEST),t.depthMask(!0),t.depthFunc(t.LEQUAL),t.clearDepth(1),t.clear(t.DEPTH_BUFFER_BIT),t.colorMask(!1,!1,!1,!1),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(1.5,2),t.disable(t.CULL_FACE),t.disable(t.BLEND),t.useProgram(ra.p),t.uniformMatrix4fv(ra.u.uLVP,!1,Jt.mat),t.bindVertexArray(j),t.drawElements(t.TRIANGLES,_.solid_i.count,t.UNSIGNED_INT,0),E>0&&(t.useProgram(Dn.p),t.uniformMatrix4fv(Dn.u.uLVP,!1,Jt.mat),le(null,null,E,-1)),t.disable(t.POLYGON_OFFSET_FILL),t.colorMask(!0,!0,!0,!0),t.bindFramebuffer(t.FRAMEBUFFER,null)}let ce={draws:0,tris:0},wn=new Float32Array(17),En={};function Ye(r,E,F){let A=r.u,X=E.env;t.useProgram(r.p),A.uVP&&t.uniformMatrix4fv(A.uVP,!1,E.vp),A.uCam&&t.uniform3fv(A.uCam,E.eye),A.uSunDir&&t.uniform3fv(A.uSunDir,X.sunDir),A.uSunCol&&t.uniform3fv(A.uSunCol,X.sunCol),A.uAmbSky&&t.uniform3fv(A.uAmbSky,X.ambSky),A.uAmbGnd&&t.uniform3fv(A.uAmbGnd,X.ambGnd),A.uFogCol&&t.uniform3fv(A.uFogCol,X.fogCol),A.uFogDen&&t.uniform1f(A.uFogDen,X.fogDen),A.uFogFar&&t.uniform1f(A.uFogFar,X.fogFar||1),A.uNight&&t.uniform1f(A.uNight,X.night),A.uFlood&&t.uniform1f(A.uFlood,X.flood),A.uTime&&t.uniform1f(A.uTime,E.time),A.uMirY&&t.uniform1f(A.uMirY,F),A.uPreExp&&t.uniform1f(A.uPreExp,$?1:X.exposure),A.uSkyZen&&t.uniform3fv(A.uSkyZen,X.skyZen),A.uSkyHor&&t.uniform3fv(A.uSkyHor,X.skyHor),A.uSkyHor2&&t.uniform3fv(A.uSkyHor2,X.skyHor2),A.uSunGlow&&t.uniform3fv(A.uSunGlow,X.sunGlow),A.uBox&&t.uniform4f(A.uBox,ea,fa,1/(Me-ea),1/(Ra-fa)),A.uLight&&(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,Te),t.uniform1i(A.uLight,0)),A.uShadow&&(t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,Jt.tex),t.uniform1i(A.uShadow,1)),A.uShadowMat&&t.uniformMatrix4fv(A.uShadowMat,!1,Jt.mat),A.uShadowP&&t.uniform2f(A.uShadowP,E.shadowOn?Jt.size>2048?2:1:0,Jt.texel||1)}let Oa=(r,E)=>{t.bindVertexArray(r),t.drawElements(t.TRIANGLES,E,t.UNSIGNED_INT,0),ce.draws++,ce.tris+=E/3},kn=new Float32Array(4),pn=new Float32Array(7),ja=new Float32Array(2),Ha=new Float32Array(28);(u.stageMeta||[]).slice(0,7).forEach((r,E)=>{Ha[E*4]=r.x+r.fx*r.d*.5,Ha[E*4+1]=r.z+r.fz*r.d*.5,Ha[E*4+3]=E*.31});let aa=new Float32Array(17).fill(.4);Object.values(u.stands).forEach((r,E)=>{E<17&&(aa[E]=Math.max(r.rr,.05))});function la(r,E,F,A){let X=ie("solid",Vn,Hn,A);if(Ye(X,r,F),t.uniform1f(X.u.uCrowd,r.crowd),t.uniform1fv(X.u.uStand,wn),X.u.uNear&&t.uniform4fv(X.u.uNear,Y?vt:kn),X.u.uStage&&t.uniform1fv(X.u.uStage,r.stage||pn),X.u.uSig&&t.uniform2fv(X.u.uSig,r.sig||ja),X.u.uAds&&(t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,ta),t.uniform1i(X.u.uAds,3)),X.u.uRowH&&t.uniform1fv(X.u.uRowH,aa),F>0&&t.depthMask(!1),lt(F>0?Z:ut),t.depthMask(!0),F>0&&(Y||K)){if(X=ie("people",Eo,ko,A),Ye(X,r,F),t.uniform1f(X.u.uOcc,.1+.8*r.crowd),X.u.uLive&&t.uniform1f(X.u.uLive,r.sig?r.sig[1]:0),X.u.uStageL){let Fe=r.stage||pn;for(let fe=0;fe<7;fe++)Ha[fe*4+2]=Fe[fe];t.uniform4fv(X.u.uStageL,Ha)}let yt=E.people==null?1:E.people,nt=Math.floor(Y*yt),Kt=Math.floor(K*yt),ht=Math.min(J,nt),zt=(Fe,fe,Ce,Fa,Pa)=>{Pa<=0||(t.bindVertexArray(Fe),t.bindBuffer(t.ARRAY_BUFFER,Ce),t.vertexAttribPointer(3,4,t.FLOAT,!1,24,Fa*24),t.vertexAttribPointer(4,2,t.FLOAT,!1,24,Fa*24+16),t.drawArraysInstanced(t.TRIANGLES,0,fe.verts,Pa),ce.draws++,ce.tris+=fe.verts/3*Pa)},Gt=Math.min(st,nt-ht),Lt=Math.min(rt,Kt),Ee=r.sector,_t=!1;if(Ee&&Ee.half<3){_t=!0;for(let Fe=0;Fe<12;Fe++){let fe=-Math.PI+(Fe+.5)*Math.PI/6-Ee.az;fe=Math.atan2(Math.sin(fe),Math.cos(fe)),ge[Fe]=Math.abs(fe)<=Ee.half+Math.PI/12?1:0}}let te=(Fe,fe,Ce,Fa,Pa,An)=>{if(Pa<=0)return;if(!_t||!An)return zt(Fe,fe,Ce,Fa,Pa);let De=-1,Xa=-1;for(let ma=0;ma<13;ma++)ma===0||ge[ma-1]?(De<0&&(De=An[ma]),Xa=An[ma+1]):De>=0&&(zt(Fe,fe,Ce,De,Xa-De),De=-1);De>=0&&zt(Fe,fe,Ce,De,Xa-De)},Re=Ae&&nt===Y?Ae:null,de=be&&Kt===K?be:null;te(re,ve,Vt,0,ht,Re&&Re[0]),te(he,qt,Vt,ht,Gt,Re&&Re[1]),te(Qt,qe,Vt,ht+Gt,nt-ht-Gt,Re&&Re[2]),te(xe,b,Mt,0,Lt,de&&de[0]),te(oa,P,Mt,Lt,Kt-Lt,de&&de[1])}if(E.trees>0&&(X=ie("tree",Kn,Gn,A),Ye(X,r,F),le(r.vp,r.eye,E.trees,F>0?E.treeHi||0:-1)),r.cars&&r.cars.n)if(X=ie("car",Mo,Ro,A),Ye(X,r,F),Zt&&F<0){let yt=Zt.all;t.bindVertexArray(yt.vao),t.drawElementsInstanced(t.TRIANGLES,yt.count,t.UNSIGNED_SHORT,0,r.cars.n),ce.draws++,ce.tris+=yt.count/3*r.cars.n}else if(Zt){pe(r,E.carNear||4,E.carReach||90);for(let yt of[Zt.near,Zt.far])yt.n&&(t.bindVertexArray(yt.vao),t.drawElementsInstanced(t.TRIANGLES,yt.count,t.UNSIGNED_SHORT,0,yt.n),ce.draws++,ce.tris+=yt.count/3*yt.n)}else t.bindVertexArray($e),t.drawArraysInstanced(t.TRIANGLES,0,Ue,r.cars.n),ce.draws++,ce.tris+=Ue/3*r.cars.n}function Ya(r){if(!jt)return;let E=ie("beam",Ao,To);Ye(E,r,1),t.enable(t.BLEND),t.blendFuncSeparate(t.ONE,t.ONE,t.ONE,t.ONE),t.depthMask(!1),t.bindVertexArray(ye),t.drawArrays(t.TRIANGLES,0,jt),ce.draws++,t.disable(t.BLEND),t.depthMask(!0)}function sa(r,E,F,A){let X=ie("lamp",yo,wo);Ye(X,r,E),t.uniform2f(X.u.uPx,F,A),t.uniform1f(X.u.uSize,.45),t.uniform1f(X.u.uMinPx,1.25);let yt=r.env.flood*5;if(t.uniform3f(X.u.uColor,1*yt,.97*yt,.9*yt),t.enable(t.BLEND),t.blendFuncSeparate(t.ONE,t.ONE,t.ONE,t.ONE),t.depthMask(!1),t.bindVertexArray(It),t.drawArraysInstanced(t.TRIANGLES,0,6,Tt),ce.draws++,pt){let nt=r.env.night*3.2;t.uniform3f(X.u.uColor,1*nt,.86*nt,.62*nt),t.uniform1f(X.u.uSize,.6),t.bindVertexArray(pt),t.drawArraysInstanced(t.TRIANGLES,0,6,ne),ce.draws++}t.disable(t.BLEND),t.depthMask(!0)}let fn=!1;function mn(r,E){fn=!!r.noCull,ce.draws=0,ce.tris=0;let F=Math.max(2,Math.round(r.width*E.scale)),A=Math.max(2,Math.round(r.height*E.scale));yn(F,A,E.msaa,!!E.refl,E.bloom);let X=(E.hq?`#define HQ
`:"")+`#define X 1
`;r.cars&&r.cars.n&&(Ve.set(r.cars.data.subarray(0,r.cars.n*7)),t.bindBuffer(t.ARRAY_BUFFER,Ne),t.bufferSubData(t.ARRAY_BUFFER,0,Ve,0,r.cars.n*7),r.cars.trail&&(t.bindBuffer(t.ARRAY_BUFFER,ka),t.bufferSubData(t.ARRAY_BUFFER,0,r.cars.trail,0,r.cars.n*(xa+1)*8))),jt=0,r.beams&&r.beams.n&&(jt=Math.min(r.beams.n,Ea*6),t.bindBuffer(t.ARRAY_BUFFER,m),t.bufferSubData(t.ARRAY_BUFFER,0,r.beams.data,0,jt*8)),r.shadowOn=E.shadow>0&&r.env.sunDir[1]>.035&&r.env.sunK>.02,r.shadowOn?(ia(E.shadow),no(r.env.sunDir,E.trees)):Jt.tex||ia(16),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.disable(t.BLEND),r.noCull?(Z.length=0,Z.push(0,_.solid_i.count)):Et(r.vp,!1,Z);let yt=E.refl&&ft.reflFbo&&(r.noCull||Ft(r.vp));yt&&(r.noCull?(ut.length=0,ut.push(0,_.solid_i.count)):Et(r.vp,!0,ut),t.bindFramebuffer(t.FRAMEBUFFER,ft.reflFbo),t.viewport(0,0,ft.rw,ft.rh),t.clearColor(0,0,0,0),t.clearDepth(1),t.depthMask(!0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.disable(t.CULL_FACE),la(r,E,-1,`#define X 1
`),r.env.flood>.01&&sa(r,-1,ft.rw,ft.rh),Je(r,-1)),t.bindFramebuffer(t.FRAMEBUFFER,ft.msFbo),t.viewport(0,0,F,A),t.clearColor(0,0,0,0),t.clearDepth(1),t.depthMask(!0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.enable(t.DEPTH_TEST),t.depthMask(!0),t.enable(t.CULL_FACE),t.cullFace(t.BACK),t.colorMask(!1,!1,!1,!1),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(2,6),t.disable(t.CULL_FACE),t.useProgram(He.p),t.uniformMatrix4fv(He.u.uLVP,!1,r.vp),t.uniform1f(He.u.uY,-.6),t.bindVertexArray(at),t.drawArrays(t.TRIANGLES,0,6),ce.draws++,t.enable(t.CULL_FACE),t.polygonOffset(1,2),t.useProgram(ra.p),t.uniformMatrix4fv(ra.u.uLVP,!1,r.vp),lt(Z,!1),t.disable(t.POLYGON_OFFSET_FILL),t.colorMask(!0,!0,!0,!0),t.depthMask(!1),t.depthFunc(t.LEQUAL),t.disable(t.CULL_FACE);let nt=ie("sky",hs,xs,X);Ye(nt,r,1),t.uniformMatrix4fv(nt.u.uInvVP,!1,r.invVp),t.bindVertexArray(V),t.drawArrays(t.TRIANGLES,0,3),ce.draws++,nt=ie("ground",ds,Wn,X),Ye(nt,r,1),t.uniform3fv(nt.u.uLand,r.env.land),t.uniform3fv(nt.u.uOut,r.env.outCol),t.bindVertexArray(at),t.drawArrays(t.TRIANGLES,0,6),ce.draws++,nt=ie("flat",go,Wn,X),Ye(nt,r,1),t.uniform1f(nt.u.uY,0),t.uniform3fv(nt.u.uOut,r.env.outCol),Oa(q,_.g1_i.count);let Kt=X+(E.refl?`#define REFL
`:"");nt=ie("water",ms,us,Kt),Ye(nt,r,1),t.uniform3fv(nt.u.uOut,r.env.outCol),nt.u.uInvRes&&t.uniform2f(nt.u.uInvRes,1/F,1/A),nt.u.uRefl&&(t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,ft.reflTex),t.uniform1i(nt.u.uRefl,2)),Oa(U,_.water_i.count),nt=ie("flat",go,Wn,X),Ye(nt,r,1),Oa(y,_.g2_i.count),nt=ie("track",ps,fs,X),Ye(nt,r,1),t.uniform3f(nt.u.uMarks,u.marks.start,u.marks.finish,u.trackLen),Oa(L,_.track_i.count),(K||r.cars&&r.cars.n)&&E.blobs!==!1&&(nt=ie("blob",$o,Co),Ye(nt,r,1),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),K&&(t.uniform1f(nt.u.uCar,0),t.uniform1f(nt.u.uK,.4),t.bindVertexArray(Ia),t.drawArraysInstanced(t.TRIANGLES,0,6,K),ce.draws++),r.cars&&r.cars.n&&(t.uniform1f(nt.u.uCar,1),t.uniform1f(nt.u.uK,.55),t.bindVertexArray(cn),t.drawArraysInstanced(t.TRIANGLES,0,6,r.cars.n),ce.draws++),t.disable(t.BLEND)),t.colorMask(!1,!1,!1,!1),t.depthMask(!0),t.depthFunc(t.LESS),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(2,6),t.useProgram(He.p),t.uniformMatrix4fv(He.u.uLVP,!1,r.vp),t.uniform1f(He.u.uY,0),t.bindVertexArray(at),t.drawArrays(t.TRIANGLES,0,6),ce.draws++,t.disable(t.POLYGON_OFFSET_FILL),t.colorMask(!0,!0,!0,!0),t.depthFunc(t.LEQUAL),t.enable(t.DEPTH_TEST),t.depthMask(!0),t.enable(t.CULL_FACE),t.cullFace(t.BACK),la(r,E,1,X),t.disable(t.CULL_FACE),E.fence&&(nt=ie("fence",zo,Lo,X),Ye(nt,r,1),t.enable(t.BLEND),t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE),t.depthMask(!1),Oa(ot,tt.length),t.disable(t.BLEND),t.depthMask(!0)),r.env.flood>.01&&sa(r,1,F,A),Ya(r),Je(r,1),t.bindFramebuffer(t.READ_FRAMEBUFFER,ft.msFbo),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,ft.resFbo),t.blitFramebuffer(0,0,F,A,0,0,F,A,t.COLOR_BUFFER_BIT,t.NEAREST);let ht=!1;if(E.ao&&r.proj&&eo(F,A)){if(t.bindFramebuffer(t.READ_FRAMEBUFFER,ft.msFbo),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,gt.depthFbo),!gt.checked)for(let _t=0;_t<8&&t.getError()!==t.NO_ERROR;_t++);if(t.blitFramebuffer(0,0,F,A,0,0,F,A,t.DEPTH_BUFFER_BIT,t.NEAREST),!gt.checked){gt.checked=!0;let _t=t.getError();_t!==t.NO_ERROR&&(gt.ok=!1,gt.err=_t)}ht=gt.ok}if(t.disable(t.DEPTH_TEST),t.depthMask(!1),t.bindVertexArray(V),ht){let _t=ga("ao",Do);t.useProgram(_t.p),t.bindFramebuffer(t.FRAMEBUFFER,gt.fbo),t.viewport(0,0,gt.hw,gt.hh),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,gt.depthTex),t.uniform1i(_t.u.uDepth,0),t.uniform4f(_t.u.uProj,r.proj[0],r.proj[5],r.proj[8],r.proj[9]),t.uniform2f(_t.u.uNF,r.near,r.far),t.uniform2f(_t.u.uRes,gt.hw,gt.hh),t.drawArrays(t.TRIANGLES,0,3),ce.draws++}let zt=1,Gt=ht&&r.dof>0;if(Gt){let _t=ga("down",Oo);t.useProgram(_t.p),t.activeTexture(t.TEXTURE0),t.uniform1i(_t.u.uTex,0),t.uniform1f(_t.u.uFirst,0),t.uniform1f(_t.u.uExposure,1),t.uniform1f(_t.u.uKnee,1);let te=ft.resTex,Re=F,de=A;for(let Fe of[gt.bA,gt.bB])t.bindFramebuffer(t.FRAMEBUFFER,Fe.f),t.viewport(0,0,Fe.w,Fe.h),t.bindTexture(t.TEXTURE_2D,te),t.uniform2f(_t.u.uTexel,1/Re,1/de),t.drawArrays(t.TRIANGLES,0,3),te=Fe.t,Re=Fe.w,de=Fe.h}if(ft.bloom.length){let _t=ga("down",Oo),te=ga("up",ws);t.useProgram(_t.p),t.activeTexture(t.TEXTURE0),t.uniform1i(_t.u.uTex,0),t.uniform1f(_t.u.uExposure,zt),t.uniform1f(_t.u.uKnee,we.hdr?1:.78);let Re=ft.resTex,de=F,Fe=A;for(let fe=0;fe<ft.bloom.length;fe++){let Ce=ft.bloom[fe];t.bindFramebuffer(t.FRAMEBUFFER,Ce.f),t.viewport(0,0,Ce.w,Ce.h),t.bindTexture(t.TEXTURE_2D,Re),t.uniform2f(_t.u.uTexel,1/de,1/Fe),t.uniform1f(_t.u.uFirst,fe===0?1:0),t.drawArrays(t.TRIANGLES,0,3),Re=Ce.t,de=Ce.w,Fe=Ce.h}t.useProgram(te.p),t.uniform1i(te.u.uTex,0),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE);for(let fe=ft.bloom.length-1;fe>0;fe--){let Ce=ft.bloom[fe],Fa=ft.bloom[fe-1];t.bindFramebuffer(t.FRAMEBUFFER,Fa.f),t.viewport(0,0,Fa.w,Fa.h),t.bindTexture(t.TEXTURE_2D,Ce.t),t.uniform2f(te.u.uTexel,1/Ce.w,1/Ce.h),t.drawArrays(t.TRIANGLES,0,3)}t.disable(t.BLEND)}t.bindFramebuffer(t.FRAMEBUFFER,ft.ldrFbo),t.viewport(0,0,F,A);let Lt=ga("comp",Es);t.useProgram(Lt.p),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,ft.resTex),t.uniform1i(Lt.u.uTex,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,ft.bloom.length?ft.bloom[0].t:ft.resTex),t.uniform1i(Lt.u.uBloom,1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,ht?gt.tex:ft.resTex),t.uniform1i(Lt.u.uAo,2),t.uniform1f(Lt.u.uAoK,ht?.9:0),ht&&t.uniform2f(Lt.u.uAoT,1/gt.hw,1/gt.hh),t.uniform3f(Lt.u.uDof,Gt?r.dof:0,r.near||1,r.far||14e3),Gt?(t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,gt.bA.t),t.uniform1i(Lt.u.uBlurA,3),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,gt.bB.t),t.uniform1i(Lt.u.uBlurB,4),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,gt.depthTex),t.uniform1i(Lt.u.uDepthC,5)):(t.uniform1i(Lt.u.uBlurA,0),t.uniform1i(Lt.u.uBlurB,0),t.uniform1i(Lt.u.uDepthC,0)),t.uniform1f(Lt.u.uExposure,zt),t.uniform1f(Lt.u.uBloomK,ft.bloom.length?r.env.bloomK/Math.max(1,ft.bloom.length*.55):0),t.uniform1f(Lt.u.uVig,r.vignette),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,n.width,n.height);let Ee=ga("sharp",ks);t.useProgram(Ee.p),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,ft.ldrTex),t.uniform1i(Ee.u.uTex,0),t.uniform2f(Ee.u.uTexel,1/F,1/A),t.uniform1f(Ee.u.uSharp,ae(.3+(n.width/F-1)*1.1,.3,.9)),t.drawArrays(t.TRIANGLES,0,3),En={ao:ht,dof:Gt,r11:we.r11,out:n.width+"x"+n.height,mirror:!!yt,chunks:Z.length/2,w:F,h:A,samples:ft.samples,hdr:we.hdr,draws:ce.draws,tris:Math.round(ce.tris),carShapes:Zt?r.cars&&r.cars.n?[Zt.near.n,Zt.far.n]:[0,0]:null}}function oo(r){let E=(r?`#define HQ
`:"")+`#define X 1
`;ie("solid",Vn,Hn,E),ie("people",Eo,ko,E),ie("tree",Kn,Gn,E),ie("car",Mo,Ro,E),ie("blob",$o,Co),ie("beam",Ao,To),ie("trail",Fo,So),ie("lamp",yo,wo),ie("fence",zo,Lo,E),r&&(ga("ao",Do),ie("solid",Vn,Hn,`#define X 1
`),ie("tree",Kn,Gn,`#define X 1
`))}return{gl:t,meta:u,HDR:$,maxSamples:g,render:mn,warm:oo,standState:wn,TR_N:xa,setSeats:Ze,setWalkers:Ta,setAds:ln,MAXSEAT:R,MAXWALK:it,MAXBEAM:Ea,walkers:new Float32Array(M.slice(_.walkers.off,_.walkers.off+_.walkers.count*16)),heights:{d:new Uint8Array(M,_.heights.off,_.heights.len),w:_.heights.w,h:_.heights.h,cell:_.heights.cell,step:_.heights.step},info:()=>En,trackline:new Float32Array(M,_.trackline.off,_.trackline.count*4),binBytes:H.length}}var $r=n=>{for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return n},Po=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Ka={pitch:1.5693,fov:20,yaw:0},tn=34;function _s(n,f,d){let[t,c,$,g]=f,v={tx:1150,tz:720,dist:1560,yaw:2.15,pitch:.3,fov:34},i={...v},u={on:!1,eye:[0,0,0],yaw:0,pitch:0,fov:62,gyaw:0,gpitch:0,gfov:62},D=null,z=-1e9,H=!0,M=0,_=!1,G=()=>{i.pitch=ae(i.pitch,.14,_?Ka.pitch:1.5),i.dist=ae(i.dist,45,_?16e3:3600),i.tx=ae(i.tx,t+100,$-100),i.tz=ae(i.tz,c+100,g-100),u.gpitch=ae(u.gpitch,-.9,.7),u.gfov=ae(u.gfov,28,80)},I=()=>{z=M,D=null,d.onInput&&d.onInput()},T=new Map,j=0,C=0,q=null,y=0;n.addEventListener("contextmenu",Z=>Z.preventDefault()),n.addEventListener("pointerdown",Z=>{n.setPointerCapture(Z.pointerId),T.set(Z.pointerId,{x:Z.clientX,y:Z.clientY,b:Z.button,shift:Z.shiftKey}),j=0,C=performance.now(),q=null,I()}),n.addEventListener("pointermove",Z=>{let ut=T.get(Z.pointerId);if(!ut)return;let Et=Z.clientX-ut.x,lt=Z.clientY-ut.y;ut.x=Z.clientX,ut.y=Z.clientY,j+=Math.abs(Et)+Math.abs(lt);let kt=n.clientHeight||1;if(T.size===1)if(u.on){let Ft=u.fov/62*.0042;u.gyaw+=Et*Ft,u.gpitch+=lt*Ft}else ut.b===2||ut.b===1||ut.shift?L(Et,lt,kt):(i.yaw-=Et*.0055,i.pitch+=lt*.0045);else if(T.size===2){let[Ft,Pt]=[...T.values()],Wt=Math.hypot(Ft.x-Pt.x,Ft.y-Pt.y),$t=(Ft.x+Pt.x)/2,se=(Ft.y+Pt.y)/2;if(q){let me=q.d/Math.max(Wt,1);u.on?u.gfov*=me:(i.dist*=me,L($t-q.cx,se-q.cy,kt))}q={d:Wt,cx:$t,cy:se}}G(),I()});let U=Z=>{let ut=T.get(Z.pointerId);if(T.delete(Z.pointerId),q=null,!!ut&&j<6&&performance.now()-C<350&&T.size===0){let Et=performance.now(),lt=Et-y<320;y=Et,d.onTap&&d.onTap(Z.clientX,Z.clientY,lt)}};n.addEventListener("pointerup",U),n.addEventListener("pointercancel",U),n.addEventListener("wheel",Z=>{Z.preventDefault();let ut=Math.exp(ae(Z.deltaY,-240,240)*(Z.ctrlKey?.006:.0016));u.on?u.gfov*=ut:i.dist*=ut,G(),I()},{passive:!1});function L(Z,ut,Et){let lt=i.dist*2*Math.tan(v.fov*Math.PI/360)/Et,kt=Math.sin(v.yaw),Ft=Math.cos(v.yaw),Pt=lt/Math.max(Math.sin(v.pitch),.35);i.tx+=-Z*lt*Ft-ut*Pt*kt,i.tz+=Z*lt*kt-ut*Pt*Ft}function N(Z,ut=1.5){u.on=!1;let Et={...v},lt={...i,...Z};lt.yaw=Et.yaw+$r(lt.yaw-Et.yaw),Object.assign(i,lt),G(),Object.assign(lt,i),D={from:Et,to:lt,t:0,dur:ut},z=M}function tt(Z,ut,Et=1.6){let lt=ut[0]-Z[0],kt=ut[1]-Z[1],Ft=ut[2]-Z[2],Pt=Math.atan2(-lt,-Ft),Wt=Math.atan2(kt,Math.hypot(lt,Ft)),$t=It();u.tw={fromEye:$t.eye.slice(),fromDir:$t.dir.slice(),fromFov:$t.fov,t:0,dur:Et},u.on=!0,u.eye=Z.slice(),u.yaw=u.gyaw=Pt,u.pitch=u.gpitch=Wt,u.fov=u.gfov=62,z=M}function ot(Z){if(!u.on)return;let ut=It();u.on=!1,u.tw=null,et={fromEye:ut.eye.slice(),fromDir:ut.dir.slice(),fromFov:ut.fov,t:0,dur:1.3},Z&&(Object.assign(i,Z),G(),Object.assign(v,i))}let et=null;function at(Z){let ut=Math.cos(Z.pitch),Et=Math.sin(Z.pitch),lt=[Z.tx+Z.dist*ut*Math.sin(Z.yaw),Z.dist*Et,Z.tz+Z.dist*ut*Math.cos(Z.yaw)],kt=[Z.tx-lt[0],-lt[1],Z.tz-lt[2]],Ft=Math.hypot(...kt);return{eye:lt,dir:[kt[0]/Ft,kt[1]/Ft,kt[2]/Ft],fov:Z.fov}}function At(){let Z=Math.cos(u.pitch);return{eye:u.eye,dir:[-Math.sin(u.yaw)*Z,Math.sin(u.pitch),-Math.cos(u.yaw)*Z],fov:u.fov}}let Tt={eye:[0,1e3,1e3],dir:[0,-.7,-.7],fov:34};function It(){return Tt}let ne=(Z,ut,Et)=>{let lt=[ue(Z.dir[0],ut.dir[0],Et),ue(Z.dir[1],ut.dir[1],Et),ue(Z.dir[2],ut.dir[2],Et)],kt=Math.hypot(...lt)||1;return{eye:[ue(Z.eye[0],ut.eye[0],Et),ue(Z.eye[1],ut.eye[1],Et),ue(Z.eye[2],ut.eye[2],Et)],dir:[lt[0]/kt,lt[1]/kt,lt[2]/kt],fov:ue(Z.fov,ut.fov,Et)}},pt={x:0,y:0};function xt(Z,ut,Et,lt,kt){M=ut;let Ft=!1;if(D){D.t+=Z/D.dur;let mt=Po(ae(D.t,0,1));for(let St of["tx","tz","yaw","pitch","fov"])v[St]=ue(D.from[St],D.to[St],mt);v.dist=Math.exp(ue(Math.log(D.from.dist),Math.log(D.to.dist),mt)),D.t>=1&&(D=null),Ft=!0}else{!u.on&&!_&&H&&!lt&&ut-z>6&&T.size===0&&(i.yaw+=Z*.018);let mt=1-Math.exp(-Z*9);for(let qt of["tx","tz","pitch","fov"]){let ve=i[qt]-v[qt];Math.abs(ve)>1e-4&&(Ft=!0),v[qt]+=ve*mt}let St=i.yaw-v.yaw;Math.abs(St)>1e-5&&(Ft=!0),v.yaw+=St*mt;let le=Math.log(i.dist/v.dist);Math.abs(le)>1e-4&&(Ft=!0),v.dist*=Math.exp(le*mt)}let Pt;if(u.on){let mt=1-Math.exp(-Z*12);if(u.yaw+=(u.gyaw-u.yaw)*mt,u.pitch+=(u.gpitch-u.pitch)*mt,u.fov+=(u.gfov-u.fov)*mt,Pt=At(),u.tw){u.tw.t+=Z/u.tw.dur;let St=Po(ae(u.tw.t,0,1));Pt=ne({eye:u.tw.fromEye,dir:u.tw.fromDir,fov:u.tw.fromFov},Pt,St),u.tw.t>=1&&(u.tw=null)}Ft=!0}else if(Pt=at(v),et){et.t+=Z/et.dur;let mt=Po(ae(et.t,0,1));Pt=ne({eye:et.fromEye,dir:et.fromDir,fov:et.fromFov},Pt,mt),et.t>=1&&(et=null),Ft=!0}Tt=Pt;let Wt=Math.max(Pt.eye[1],1),$t=u.on&&!u.tw?.45:ae(Wt*.04,.6,60),se=Math.max(14e3,Wt*2.4),me=na.lookAt(Pt.eye,[Pt.eye[0]+Pt.dir[0],Pt.eye[1]+Pt.dir[1],Pt.eye[2]+Pt.dir[2]],[0,1,0]),Se=Ns(Pt.fov,Et),Nt=na.persp(Se,Et,$t,se),Ge=kt||{x:0,y:0},Pe=1-Math.exp(-Z*5);Math.abs(Ge.x-pt.x)+Math.abs(Ge.y-pt.y)>1e-4&&(pt.x+=(Ge.x-pt.x)*Pe,pt.y+=(Ge.y-pt.y)*Pe,Ft=!0),Nt[8]=-pt.x,Nt[9]=-pt.y;let Q=na.mul(Nt,me);return{eye:new Float32Array(Pt.eye),dir:Pt.dir,vp:Q,invVp:na.invert(Q),moving:Ft,fovy:Se,aspect:Et,seat:u.on,settled:u.on&&!u.tw,near:$t,far:se,proj:Nt}}return{cur:v,goal:i,seat:u,flatDist:(Z,ut,Et)=>ut/2/(Math.tan(Ns(Ka.fov,Et)/2)*Z),setFlat:Z=>{_=!!Z},isFlat:()=>_,flying:()=>!!D,flyTo:N,enterSeat:tt,leaveSeat:ot,update:xt,snap:Z=>{Object.assign(i,Z),G(),Object.assign(v,i),D=null},setAuto:Z=>{H=Z},poke:()=>{z=M}}}function Ns(n,f){let d=n*Math.PI/180;return f<1&&(d=2*Math.atan(Math.tan(d/2)/Math.max(f,.45)*.72)),d}function Bs(n,f,d,t,c){let $=f/t*2-1,g=1-d/c*2,v=na.proj(n,$,g,-1),i=na.proj(n,$,g,1),u=[v[0]/v[3],v[1]/v[3],v[2]/v[3]],D=[i[0]/i[3],i[1]/i[3],i[2]/i[3]],z=[D[0]-u[0],D[1]-u[1],D[2]-u[2]],H=Math.hypot(...z);return{o:u,d:[z[0]/H,z[1]/H,z[2]/H]}}function Is(n,f,d){"use strict";let t=n.root||document.getElementById("cm"),c=(e,a)=>(a||t).querySelector(e),$=(e,a)=>Array.from((a||t).querySelectorAll(e)),g=e=>String(e).replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),v=(e,a,o)=>Math.max(a,Math.min(o,e)),i=(e,a)=>`<svg class="ico ${a||""}" aria-hidden="true"><use href="#i-${e}"/></svg>`,u=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,D=window.matchMedia("(min-width:900px)"),z=n.store,H=[],M=(e,a,o,s)=>{e.addEventListener(a,o,s),H.push(()=>e.removeEventListener(a,o,s))},_=d.proj.lon0,G=d.proj.lat0,I=Math.cos(d.proj.kxLat*Math.PI/180)*111320,T=110574,j=(e,a)=>({x:(e-_)*I,y:(G-a)*T}),C=f.track.pts,q=f.track.L,y=[0];for(let e=1;e<C.length;e++)y.push(y[e-1]+Math.hypot(C[e][0]-C[e-1][0],C[e][1]-C[e-1][1]));let U=y[y.length-1];function L(e){e=(e%U+U)%U;let a=0,o=y.length-1;for(;o-a>1;){let p=a+o>>1;y[p]<=e?a=p:o=p}let s=(e-y[a])/(y[o]-y[a]||1);return{x:C[a][0]+(C[o][0]-C[a][0])*s,y:C[a][1]+(C[o][1]-C[a][1])*s}}function N(e,a){a=a||6;let o=L(e-a),s=L(e+a),p=Math.hypot(s.x-o.x,s.y-o.y)||1;return{x:(s.x-o.x)/p,y:(s.y-o.y)/p}}let tt=4,ot=Math.floor(U/tt),et=[];for(let e=0;e<ot;e++){let a=L(e*tt);et.push([a.x,a.y,e*tt])}let at=e=>"M"+e.map(a=>(a[0]!=null?a[0]:a.x).toFixed(1)+" "+(a[1]!=null?a[1]:a.y).toFixed(1)).join("L"),At=at(C)+"Z";function Tt(e,a){let o=[];a<e&&(a+=U);for(let s=e;s<=a;s+=tt)o.push(L(s));return o.push(L(a)),o}let It=d.overtake,ne=Object.keys(f.track.turns).map(e=>{let a=+e,o=f.track.turns[e],s=L(o),p=N(o-22,8),x=N(o+22,8),l=p.x*x.y-p.y*x.x,w={x:p.x+x.x,y:p.y+x.y},B=Math.hypot(w.x,w.y)||1;w.x/=B,w.y/=B;let O=l>0?{x:w.y,y:-w.x}:{x:-w.y,y:w.x};return{n:a,s:o,x:s.x,y:s.y,nx:O.x,ny:O.y,ot:It.includes(a)}}),pt=f.bm||null,xt=f.evt||null,oe=pt&&pt.pit?at(pt.pit):(()=>{let e=d.pitFallback[0],a=U+d.pitFallback[1],o=[];for(let s=e;s<=a;s+=tt){let p=s-e,x=a-s,l=24*Math.min(1,p/70,x/70),w=L(s),B=N(s);o.push({x:w.x+B.y*l,y:w.y-B.x*l})}return at(o)})(),Z=d.spots.map(e=>Object.assign({},e)),ut=d.stages.map(e=>Object.assign({},e)),Et=d.gates.map(e=>Object.assign({},e)),lt=e=>/^\d/.test(e)?e+"\uBC88":e;Et.forEach(e=>{e.n=e.n||"",e.name=e.name||"",e.gname=e.name||(e.n?lt(e.n):e.st?e.st+" \uCABD":"\uC785\uC7A5"),e.short=e.n&&e.name?lt(e.n)+" \xB7 "+e.name:e.gname});let kt=d.transit.items.map(e=>Object.assign({},e)),Ft=d.village.items.map(e=>Object.assign({},e)),Pt=d.landmarks.map(e=>Object.assign({},e)),Wt=d.transit,$t=d.zones||null;[Z,ut,Et,kt,Ft,Pt].forEach(e=>e.forEach(a=>Object.assign(a,a.xy?{x:a.xy[0],y:a.xy[1]}:a.ll?j(a.ll[0],a.ll[1]):{})));let se=d.standOf||{},me=d.extraStands||[],Se=Wt.xy||{};if(xt){Z.forEach(a=>{let o=xt.stands[se[a.id]];o&&(a.x=o.c[0],a.y=o.c[1],a.official=o)});let e=(a,o)=>(a||[]).find(s=>s.id===o);ut.forEach(a=>{let o=e(xt.stages,a.id);o&&(a.x=o.xy[0],a.y=o.xy[1])}),Ft.forEach(a=>{let o=e(xt.villages,a.id);o&&(a.x=o.xy[0],a.y=o.xy[1])}),Et.forEach(a=>{let o=e(xt.gates,a.id);o&&(a.x=o.xy[0],a.y=o.xy[1])})}kt.forEach(e=>{let a=Se[e.id];a&&(e.x=a[0],e.y=a[1])});let Nt={};Z.forEach(e=>Nt["spot:"+e.id]=Object.assign(e,{type:"spot"})),ut.forEach(e=>Nt["stage:"+e.id]=Object.assign(e,{type:"stage"})),Et.forEach(e=>Nt["gate:"+e.id]=Object.assign(e,{type:"gate"})),kt.forEach(e=>Nt["mrt:"+e.id]=Object.assign(e,{type:"mrt"})),Ft.forEach(e=>Nt["village:"+e.id]=Object.assign(e,{type:"village"})),ne.forEach(e=>Nt["turn:"+e.n]=Object.assign(e,{type:"turn",id:String(e.n),name:e.n+"\uBC88 \uCF54\uB108"}));let Ge=e=>{let a=Nt["stage:"+e];return a.short||a.name};Z.forEach(e=>{if(e.official){e.standD=e.official.d,e.ends=e.official.ends.map(S=>({x:S[0],y:S[1]}));return}let a=0,o=1e12;et.forEach((S,bt)=>{let wt=(S[0]-e.x)**2+(S[1]-e.y)**2;wt<o&&(o=wt,a=bt)});let s=N(et[a][2],14),p=e.L,x=10,l=s.x,w=s.y,B=-s.y,O=s.x,W=(S,bt)=>(e.x+l*S+B*bt).toFixed(1)+" "+(e.y+w*S+O*bt).toFixed(1);e.standD=`M${W(-p/2,-x/2)}L${W(p/2,-x/2)}L${W(p/2,x/2)}L${W(-p/2,x/2)}Z`,e.ends=[{x:e.x-l*p/2,y:e.y-w*p/2},{x:e.x+l*p/2,y:e.y+w*p/2}]}),Z.forEach(e=>{let a=et.map(x=>Math.hypot(x[0]-e.x,x[1]-e.y)<=e.R),o=[],s=-1;for(let x=0;x<=a.length;x++){let l=x<a.length&&a[x];l&&s<0&&(s=x),!l&&s>=0&&(o.push([s*tt,(x-1)*tt]),s=-1)}if(o.length>1&&o[0][0]===0&&o[o.length-1][1]>=U-tt*2){let x=o.pop();o[0]=[x[0],o[0][1]+U]}e.cov=o,e.covLen=Math.round(o.reduce((x,l)=>x+(l[1]-l[0]),0));let p=x=>o.some(l=>x>=l[0]&&x<=l[1]||x+U>=l[0]&&x+U<=l[1]);if(e.turns=ne.filter(x=>p(x.s)).map(x=>x.n),!e.turns.length){let x=0,l=1e12;et.forEach((W,S)=>{let bt=(W[0]-e.x)**2+(W[1]-e.y)**2;bt<l&&(l=bt,x=S)});let w=et[x][2],B=null,O=1e9;ne.forEach(W=>{let S=Math.abs(((W.s-w)%U+U*1.5)%U-U/2);S<O&&(O=S,B=W)}),e.turns=[B.n]}});let Pe=36e5,Q=6e4,mt=d.tz.off,St="\uD604\uC9C0",le=Date.UTC(d.day0[0],d.day0[1],d.day0[2])-mt*Pe,qt=d.days,ve=qt.length,qe=qt.map((e,a)=>a),b=(e,a)=>{let[o,s]=a.split(":").map(Number);return le+e*864e5+(o*60+s)*Q},P=e=>new Date(e+mt*Pe),R=e=>{let a=P(e);return String(a.getUTCHours()).padStart(2,"0")+":"+String(a.getUTCMinutes()).padStart(2,"0")},it=e=>R(e)+":"+String(P(e).getUTCSeconds()).padStart(2,"0"),dt=e=>R(e+(9-mt)*Pe),h=e=>Math.floor((e-le)/864e5),Y=e=>qt[e]?qt[e].d+" "+qt[e].w:"";function J(e){if(e=Math.max(0,Math.round(e)),e<60)return e+"\uBD84";let a=Math.floor(e/60),o=e%60;return a+"\uC2DC\uAC04"+(o?" "+o+"\uBD84":"")}function st(e,a){let o=(e-a)/Q;if(o<1)return"1\uBD84 \uC548\uC5D0";if(o>=1440){let s=h(e)-h(a);return s===1?"\uB0B4\uC77C":s+"\uC77C \uB4A4"}return J(Math.ceil(o))+" \uB4A4"}let K=e=>qt[e]?qt[e].w:"",rt=d.track,vt=d.acts||[],Vt=[].concat(d.tba||[]),Mt=e=>Vt.find(a=>a.stage===e)||null,Bt=[];rt.forEach((e,a)=>Bt.push({id:"t"+a,kind:"track",day:e[0],s:b(e[0],e[1]),e:b(e[0],e[2]),series:e[3],en:e[4],title:e[5],note:e[6],endMax:!!e[7]})),vt.forEach((e,a)=>{let o=e[4]==null||e[4]==="";Bt.push({id:"a"+a,kind:"act",day:e[0],stage:e[1],title:e[2],s:b(e[0],e[3]),e:b(e[0],o?e[3]:e[4]),approx:!!e[5],open:o})}),Bt.sort((e,a)=>e.s-a.s||e.e-a.e);let he={};Bt.forEach(e=>he[e.id]=e);let re=e=>{let a=Bt.find(o=>o.kind==="act"&&o.stage===e.stage&&o.day===e.day&&o.s>e.s);return a?Math.max(20,Math.min(60,(a.s-e.s)/Q)):45},Qt=Bt.filter(e=>e.kind==="track"),xe=b(0,"00:00"),oa=b(ve-1,"23:59")+Q,Ae=d.quietTitles||[],be=e=>Ae.includes(e.title),ge=(e,a)=>a<e.s?"next":e.open?"open":a<e.e?"live":"past",Ze=e=>e.kind==="act"?Nt["stage:"+e.stage]:m.seat?Nt["spot:"+m.seat]:null,Ta=e=>e.kind==="act"?Ge(e.stage):m.seat?Nt["spot:"+m.seat].name+" (\uB0B4 \uC790\uB9AC)":"\uD2B8\uB799",Ea=d.tickets,m={tab:"now",detail:null,stack:[],sel:null,ticket:z.get("ticket",null),seat:null,me:z.get("me",null),saved:new Set(z.get("saved",[])),layers:Object.assign({spot:1,stage:1,village:1,mrt:1,gate:1,turn:1,amen:1},z.get("layers",{})),schedDay:null,planDay:null,intent:"all",q:"",sheet:"peek",placing:!1},jt=()=>Ea.find(e=>e.id===m.ticket)||null;m.seat=z.get("seat",void 0),m.seat===void 0&&(m.seat=jt()?jt().seat:null);function ye(e){let a=jt();return e==null||!a||!a.zones?null:a.zones.includes(e)}let ke=n.CK;function Ue(){return n.now?n.now():Date.now()}function Qe(e,a,o){n.setClock(e,a,o)}{let e=n.onClock(()=>{vn=null,fo="",mo=-1,In(!0),n.active()&&F()});typeof e=="function"&&H.push(e)}function Ve(e,a,o,s){let p=(a.x-e.x)*(o.y-e.y)-(a.y-e.y)*(o.x-e.x),x=(a.x-e.x)*(s.y-e.y)-(a.y-e.y)*(s.x-e.x),l=(s.x-o.x)*(e.y-o.y)-(s.y-o.y)*(e.x-o.x),w=(s.x-o.x)*(a.y-o.y)-(s.y-o.y)*(a.x-o.x);return p*x<0&&l*w<0}function Ne(e,a){let o=0;for(let s=1;s<C.length;s++)Ve(e,a,{x:C[s-1][0],y:C[s-1][1]},{x:C[s][0],y:C[s][1]})&&o++;return Math.min(o,2)}function $e(e,a){if(!e||!a)return null;let o=Math.hypot(e.x-a.x,e.y-a.y),s=Ne(e,a);return{m:Math.max(1,Math.round(o*1.35/72+s*3)),cr:s,d:o}}let Zt=(e,a,o)=>a.map(s=>({o:s,w:$e(e,s)})).sort((s,p)=>s.w.d-p.w.d).slice(0,o||1),pe=c("#mapwrap"),xa=c("#world"),rn=c("#ov-g"),ka=c("#pins"),va="http://www.w3.org/2000/svg",Da=(()=>{let e=c("#bmap");if(e)return e;let a=c("#map"),o=document.createElementNS(va,"svg");o.id="mbg",o.setAttribute("aria-hidden","true");let s=a.querySelector("defs");s&&o.appendChild(s);let p=c("#m-dots");p&&o.appendChild(p);let x=a.querySelector(".m-land");x&&x.remove(),e=document.createElementNS(va,"svg"),e.id="bmap",e.setAttribute("aria-hidden","true");let l=c("#base");return l&&e.appendChild(l),pe.insertBefore(o,a),pe.insertBefore(e,a),e})(),Je={k0:0,x0:0,y0:0,t:0},V={k:.3,tx:0,ty:0,w:1,h:1,kMin:.1,kMax:3.2},Te=(()=>{let e=1e9,a=1e9,o=-1e9,s=-1e9;return C.forEach(p=>{e=Math.min(e,p[0]),a=Math.min(a,p[1]),o=Math.max(o,p[0]),s=Math.max(s,p[1])}),{x0:e,y0:a,x1:o,y1:s}})(),ta=(e,a)=>[e*V.k+V.tx,a*V.k+V.ty],pa=(e,a)=>[(e-V.tx)/V.k,(a-V.ty)/V.k];function ln(){let e=f;if(pt&&!c("#cm-attr")){let o=document.createElement("div");o.id="cm-attr",o.setAttribute("aria-hidden","true"),o.textContent="\xA9 OpenStreetMap \uAE30\uC5EC\uC790",c("#mapui").appendChild(o)}let a="";if(pt){let o=pt.roads||{},s=pt.rbridge||{},p=(w,B,O)=>B[w]?`<path class="${O} r-${w}" d="${B[w]}"/>`:"",x=["path","step","svc","min","ter","sec","pri","hw"],l=xt&&xt.zones?Object.keys(xt.zones).map(w=>`<path class="m-zone" data-z="${Ee(w)}" d="${xt.zones[w]}"/>`).join(""):"";a+=`<defs><clipPath id="cm-land"><path clip-rule="evenodd" d="M-6000 -6000H9000V9000H-6000Z${pt.water}"/></clipPath><pattern id="cm-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect class="m-hatch" width="3" height="9"/></pattern></defs>`,a+=`<path class="m-green" d="${pt.green}"/>`,a+=`<g id="m-zones">${l}</g>`,a+=`<path class="m-water" d="${pt.water}"/><path class="m-shore" d="${pt.shore}"/>`,a+=`<path class="m-pier" d="${pt.pier}"/><path class="m-deck" d="${pt.deck}"/>`,a+=`<g class="m-rcase">${x.map(w=>p(w,o,"rc")).join("")}</g>`,a+=`<g class="m-roads">${x.map(w=>p(w,o,"rd")).join("")}</g>`,a+=`<path class="m-bldg b0" d="${pt.b0}"/><path class="m-bldg b1" d="${pt.b1}"/><path class="m-bldg b2" d="${pt.b2}"/>`,a+=`<g class="m-bridges">${x.map(w=>p(w,s,"bc")).join("")}${x.map(w=>p(w,s,"rd")).join("")}</g>`,a+=`<g class="m-exits">${(pt.exits||[]).map(w=>`<rect x="${w[0]-2.6}" y="${w[1]-2.6}" width="5.2" height="5.2" rx="1"/>`).join("")}</g>`,xt&&xt.zones&&(a+=`<g id="m-zline" clip-path="url(#cm-land)">${Object.keys(xt.zones).map(w=>`<path class="m-zline" d="${xt.zones[w]}"/>`).join("")}</g>`),xt&&(a+=`<g class="m-xstand">${me.map(w=>xt.stands[w]?`<path class="m-stand x" d="${xt.stands[w].d}"/>`:"").join("")}</g>`),xt&&(a+=`<g class="m-plat">${(xt.platforms||[]).map(w=>`<circle cx="${w.xy[0]}" cy="${w.xy[1]}" r="5"/>`).join("")}</g>`)}else a=`<path class="m-river" d="${e.river}"/><path class="m-water" d="${e.water}"/>`,e.parks.forEach(o=>a+=`<path class="m-park" d="${o}"/>`),e.bridges.forEach(o=>a+=`<path class="m-bridge" d="${o}"/>`),e.bld.forEach(o=>a+=o.t==="e"?`<ellipse class="m-bldg" cx="${o.cx}" cy="${o.cy}" rx="${o.rx}" ry="${o.ry}"/>`:`<rect class="m-bldg" x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" rx="3"/>`);c("#base").innerHTML=a,c("#stands").innerHTML=Z.map(o=>`<path class="m-stand" data-k="spot:${o.id}" d="${o.standD}" rx="2"/>`).join(""),c("#t-case").setAttribute("d",At),c("#t-main").setAttribute("d",At),c("#t-live").setAttribute("d",At),c("#t-pit").setAttribute("d",oe)}function ba(){let a=V.k,o=V.w/a,s=V.h/a,p=-V.tx/a-o*.4,x=-V.ty/a-s*.4,l=o*(1+2*.4),w=s*(1+2*.4),B=4096;if(l*a>B){let W=(l-B/a)/2;p+=W,l=B/a}if(w*a>B){let W=(w-B/a)/2;x+=W,w=B/a}Da.setAttribute("viewBox",`${p.toFixed(2)} ${x.toFixed(2)} ${l.toFixed(2)} ${w.toFixed(2)}`),Da.setAttribute("width",(l*a).toFixed(0)),Da.setAttribute("height",(w*a).toFixed(0)),Da.style.setProperty("--px",(1/a).toFixed(4));let O=a<.42?0:a<1.05?1:2;pe.dataset.lod!==String(O)&&(pe.dataset.lod=O),Object.assign(Je,{k0:a,x0:p,y0:x,w:l,h:w,t:performance.now()}),ie()}function ie(){if(!Je.k0){ba();return}let e=V.k/Je.k0;Da.style.transform=`matrix(${e.toFixed(5)},0,0,${e.toFixed(5)},${(Je.x0*V.k+V.tx).toFixed(2)},${(Je.y0*V.k+V.ty).toFixed(2)})`;let a=-V.tx/V.k<Je.x0||-V.ty/V.k<Je.y0||(V.w-V.tx)/V.k>Je.x0+Je.w||(V.h-V.ty)/V.k>Je.y0+Je.h,o=Math.abs(e-1)>1e-4;clearTimeout(ie._t),(o||a)&&(ie._t=setTimeout(ba,a&&!o?60:140))}let ga=(f.roadlab||[]).map(e=>({t:e[0],x:e[1],y:e[2],a:e[3],p:e[4],w:e[0].length*6.1+6})),ra=xt&&xt.trackmarks?xt.trackmarks:{start:0,finish:0},Dn=xt&&xt.overpass?xt.overpass:[];function He(){let e=pe.getBoundingClientRect();if(D.matches)return{x0:24,y0:24,x1:e.width-84,y1:e.height-24};let a=He.fit,o=c("#cap").getBoundingClientRect().bottom-e.top+10,s=e.height-Ya(m.sheet)-14;return{x0:a?4:14,y0:o,x1:e.width-(a?4:66),y1:Math.max(o+120,s)}}function Ia(e){He.fit=!0;let a=He();He.fit=!1;let o=D.matches?28:10,s=Te.x1-Te.x0,p=Te.y1-Te.y0,x=Math.min((a.x1-a.x0-o*2)/s,(a.y1-a.y0-o*2)/p),l=(Te.x0+Te.x1)/2,w=(Te.y0+Te.y1)/2,B={k:x,tx:(a.x0+a.x1)/2-l*x,ty:(a.y0+a.y1)/2-w*x};V.kMin=x*.65,V.kMax=Math.max(3.2,x*9),ft(B,e)}function cn(e,a,o,s){let p=He();o=v(o||Math.max(V.k,.9),V.kMin,V.kMax),ft({k:o,tx:(p.x0+p.x1)/2-e*o,ty:(p.y0+p.y1)/2-a*o},s)}let gt=null;function eo(e){let a=0,o=1,s=e;for(let p=0;p<14;p++)s=(a+o)/2,3*(1-s)*(1-s)*s*.2+3*(1-s)*s*s*.25+s*s*s<e?a=s:o=s;return 3*(1-s)*(1-s)*s*.8+3*(1-s)*s*s+s*s*s}function ft(e,a){if(gt&&(cancelAnimationFrame(gt.raf),gt=null),!a||u){Object.assign(V,e),we(),ia();return}let o={k:V.k,tx:V.tx,ty:V.ty},s=performance.now(),p=340,x=l=>{let w=Math.min(1,(l-s)/p),B=eo(w),O=He(),W=(O.x0+O.x1)/2,S=(O.y0+O.y1)/2,bt=[(W-o.tx)/o.k,(S-o.ty)/o.k],wt=[(W-e.tx)/e.k,(S-e.ty)/e.k],_e=Math.exp(Math.log(o.k)+(Math.log(e.k)-Math.log(o.k))*B),ca=bt[0]+(wt[0]-bt[0])*B,k=bt[1]+(wt[1]-bt[1])*B;V.k=_e,V.tx=W-ca*_e,V.ty=S-k*_e,ia(),w<1?gt={raf:requestAnimationFrame(x)}:(gt=null,Object.assign(V,e),we(),ia())};gt={raf:requestAnimationFrame(x)}}function we(){V.k=v(V.k,V.kMin,V.kMax);let e=260,[a,o]=pa(0,0),[s,p]=pa(V.w,V.h),x=(a+s)/2,l=(o+p)/2,w=v(x,Te.x0-e,Te.x1+e),B=v(l,Te.y0-e-200,Te.y1+e+200);V.tx-=(w-x)*V.k,V.ty-=(B-l)*V.k}function ya(e,a,o,s){let p=v(V.k*e,V.kMin,V.kMax),[x,l]=pa(a,o),w={k:p,tx:a-x*p,ty:o-l*p};s?ft(w,!0):(Object.assign(V,w),we(),Jt())}let Ua=[];function Ma(e){return e.type==="spot"||e.type==="stage"||e.type==="village"?ye(e.zone)===!1:!1}function dn(e,a){return Bt.find(o=>o.kind==="act"&&o.stage===e&&ge(o,a)==="live")}function gn(e,a,o){let s=Bt.find(p=>p.kind==="act"&&p.stage===e&&p.s>a&&p.day===h(a));return s&&(!o||s.s-a<=o)?s:null}function Va(e){return Qt.find(a=>ge(a,e)==="live")}function ao(e){return Qt.find(a=>a.s>e)}function je(){let e=Ue(),a=[];ka.innerHTML="";let o=(l,w,B,O,W)=>{let S=document.createElement(l==="lm"||l==="sf"||l==="live"||l==="zn"||l==="stl"||l==="am"?"div":"button");S.tagName==="BUTTON"&&(S.type="button"),S.className="pin k-"+l+(W&&W.cls?" "+W.cls:""),S.innerHTML=B,W&&W.aria&&S.setAttribute("aria-label",W.aria),w&&w.type&&(S.dataset.key=w.type+":"+w.id),ka.appendChild(S);let bt={el:S,lb:S.querySelector(".lb"),x:w.x,y:w.y,kind:l,pri:O,minK:W&&W.minK||0,lw:0,lh:0,off:W&&W.off||null,o:w};return S.style.transform=`translate(${bt.x}px,${bt.y}px) scale(var(--inv))`+(bt.off?` translate(${bt.off.x*bt.off.px}px,${bt.off.y*bt.off.px}px)`:""),a.push(bt),bt},s=m.sel?m.sel.type+":"+m.sel.id:"",p=`<span class="lk">${i("lock")}</span>`;if(Pt.forEach(l=>o("lm",l,`<span class="lb">${g(l.w&&l.en||l.t)}</span>`,10-l.r,{cls:l.w?"water":"",minK:l.r===1?0:l.r===2?.4:.7})),ra.finish&&Math.abs(ra.finish-ra.start)>40){let l=L(ra.start),w=L(ra.finish);o("sf",{x:l.x+18,y:l.y},'<span class="lb">START</span>',30,{minK:.7}),o("sf",{x:w.x+18,y:w.y},'<span class="lb">FINISH</span>',30,{minK:.9})}else{let l=L(0);o("sf",{x:l.x+18,y:l.y},'<span class="lb">START \xB7 FINISH</span>',30,{minK:.7})}xt&&(Object.keys(xt.zlab||{}).forEach(l=>{let w=xt.zlab[l],B=Ee(l),O=ye(B)===!1;o("zn",{x:w[0],y:w[1]},`<span class="lb">${O?i("lock"):""}${_t(B)}</span>`,12,{cls:O?"lock":"",minK:.22})}),me.forEach(l=>{let w=xt.stands[l];w&&o("stl",{x:w.c[0],y:w.c[1]},`<span class="lb">${g(w.name)}</span>`,8,{minK:.95})}),(xt.platforms||[]).forEach(l=>o("stl",{x:l.xy[0],y:l.xy[1]},`<span class="lb">${g(l.name)}</span>`,7,{minK:1.3})));let x=Va(e);if(x&&!be(x)){let l=L(U-150);o("live",{x:l.x,y:l.y},`<span class="lb">${Kt(0,"live","s")}\uC9C0\uAE08 \uC9C4\uD589 \uC911 \xB7 ${g(x.title)}</span>`,95)}if(m.layers.turn&&ne.forEach(l=>{let w=m.sel&&m.sel.type==="spot"&&Nt["spot:"+m.sel.id].turns.includes(l.n),B=s==="turn:"+l.n;o("turn",l,`<span class="b">${l.n}</span>`,20,{cls:(l.ot?"ot ":"")+(w?"vis ":"")+(B?"sel":""),minK:w||B?0:.5,off:{x:l.nx,y:l.ny,px:16},aria:l.n+"\uBC88 \uCF54\uB108"+(l.ot?", \uC8FC\uC694 \uCD94\uC6D4 \uC9C0\uC810":"")})}),m.layers.gate&&Et.forEach(l=>{let w=s==="gate:"+l.id;o("gate",l,`<span class="b">${i("gate")}</span><span class="lb">${l.n?`<b class="gn">${l.n}</b>`:""}${g(l.name||(l.n?"":l.gname))}</span>`,30,{cls:w?"sel":"",minK:w?0:.5,aria:l.n&&l.name?lt(l.n)+" \uAC8C\uC774\uD2B8 "+l.name:l.gname+" \uAC8C\uC774\uD2B8"})}),m.layers.mrt&&kt.forEach(l=>{let w=s==="mrt:"+l.id;o("mrt",l,`<span class="b">${i(Wt.icon||"train")}${l.codes.join(" \xB7 ")}</span><span class="lb">${g(l.name)}</span>`,40,{cls:w?"sel":"",minK:w?0:.34,aria:l.name+Wt.aria+l.codes.join(" ")})}),m.layers.village&&Ft.forEach(l=>{let w=s==="village:"+l.id,B=Ma(l);o("village",l,`<span class="b">${i("village")}${B?p:""}</span><span class="lb">${g(l.label||d.village.label)}${l.zone!=null?`<small>${Re(l.zone)}</small>`:""}</span>`,50,{cls:(w?"sel ":"")+(B?"lock":""),aria:l.name,minK:.3})}),m.layers.spot&&Z.forEach(l=>{let w=s==="spot:"+l.id,B=Ma(l),O=m.seat===l.id;o("spot",l,`<span class="b"></span><span class="lb">${O?'<span class="me-tag">\uB0B4 \uC88C\uC11D</span>':""}${g(l.name)}</span>`,O?85:w?99:58,{cls:(w?"sel ":"")+(B?"lock ":"")+(O?"seat":""),minK:O||w?0:.45,aria:l.name+" "+(l.kind||"\uADF8\uB79C\uB4DC\uC2A4\uD0E0\uB4DC")+(l.zone!=null?", "+Re(l.zone):"")+(O?", \uB0B4 \uC790\uB9AC":"")})}),m.layers.stage&&ut.forEach(l=>{let w=s==="stage:"+l.id,B=Ma(l),O=dn(l.id,e),W=!O&&gn(l.id,e,30*Q),S;O?S=`<span class="tg tl">\uC9C4\uD589 \uC911</span><b>${g(O.title)}</b><small>${g(l.short||l.name)}</small>`:W?S=`<span class="tg tn">${R(W.s)}</span>${g(W.title)}<small>${g(l.short||l.name)}</small>`:S=`${g(l.short||l.name)}`,o("stage",l,`<span class="b">${i("music")}${B?p:""}</span><span class="lb">${S}</span>`,O?90:W?70:55,{cls:(w?"sel ":"")+(B?"lock ":"")+(O?"live":""),aria:l.name+(O?", \uC9C0\uAE08 "+O.title+" \uACF5\uC5F0 \uC911":W?", "+R(W.s)+" "+St+" "+W.title:"")})}),m.layers.amen&&xt&&xt.amen){let l=d.amen;Object.keys(l).forEach(w=>(xt.amen[w]||[]).forEach(B=>o("am",{x:B[0],y:B[1]},`<span class="b">${i(l[w][0])}</span>`,4,{cls:"am-"+w,minK:1.25})))}m.me&&o("me",m.me,'<span class="me"></span>',100,{aria:"\uB0B4 \uC704\uCE58"}).el.setAttribute("aria-label","\uB0B4 \uC704\uCE58"),$("#m-zones .m-zone").forEach(l=>l.classList.toggle("lock",ye(Ee("z"+l.dataset.z))===!1)),$("#stands .m-stand").forEach(l=>{let w=l.dataset.k.split(":")[1],B=Nt[l.dataset.k];l.setAttribute("class","m-stand"+(m.seat===w?" seat":"")+(s===l.dataset.k?" sel":"")+(Ma(B)?" lock":""))}),a.forEach(l=>{l.lb&&(l.lw=l.lb.offsetWidth,l.lh=l.lb.offsetHeight)}),Ua=a,Jt()}let yn=!1;function Jt(){yn||(yn=!0,requestAnimationFrame(()=>{yn=!1,ia()}))}function ia(){xa.setAttribute("transform",`matrix(${V.k} 0 0 ${V.k} ${V.tx} ${V.ty})`),ka.style.transform=`matrix(${V.k},0,0,${V.k},${V.tx},${V.ty})`,ka.style.setProperty("--inv",1/V.k);let e=V.k<.42?0:V.k<1.05?1:2;ie();let a=c("#mbg");a&&(a.style.transform=`translate(${(V.tx%12).toFixed(1)}px,${(V.ty%12).toFixed(1)}px)`);let o=v(V.k*12,4.4,17)+Math.max(0,V.k-1.45)*10.5,s=V.k<.42;ka.classList.toggle("compact",s),c("#t-case").style.strokeWidth=o+3.5,c("#t-main").style.strokeWidth=o,c("#t-pit").style.strokeWidth=Math.max(1.6,o*.32),c("#t-live").style.strokeWidth=Math.max(2,o*.34),$("#t-hi path").forEach(k=>k.style.strokeWidth=o+2.5),c("#t-route").style.strokeWidth=2.5;let p="";if(o>=6){let k=o*.42;for(let Ut=120;Ut<U;Ut+=260){let Ct=L(Ut),Dt=N(Ut,10),[Ot,ee]=ta(Ct.x,Ct.y);if(Ot<-20||ee<-20||Ot>V.w+20||ee>V.h+20)continue;let Le=-Dt.y,Ht=Dt.x;p+=`<path class="ov-chev" d="M${(Ot-Dt.x*k+Le*k).toFixed(1)} ${(ee-Dt.y*k+Ht*k).toFixed(1)}L${(Ot+Dt.x*k*.4).toFixed(1)} ${(ee+Dt.y*k*.4).toFixed(1)}L${(Ot-Dt.x*k-Le*k).toFixed(1)} ${(ee-Dt.y*k-Ht*k).toFixed(1)}" style="stroke-width:${Math.max(1.4,o*.14)}"/>`}}if(o>=7&&Dn.forEach(k=>{let Ut=L(k),Ct=N(k,8),[Dt,Ot]=ta(Ut.x,Ut.y);if(Dt<-30||Ot<-30||Dt>V.w+30||Ot>V.h+30)return;let ee=o/2+5,Le=Math.max(2.2,o*.26),Ht=-Ct.y,Yt=Ct.x,Xt=(Xe,La)=>(Dt+Ht*Xe+Ct.x*La).toFixed(1)+" "+(Ot+Yt*Xe+Ct.y*La).toFixed(1);p+=`<path class="ov-op" d="M${Xt(-ee,-Le)}L${Xt(ee,-Le)}L${Xt(ee,Le)}L${Xt(-ee,Le)}Z"/>`}),[ra.start,ra.finish].filter((k,Ut,Ct)=>Ct.indexOf(k)===Ut).forEach(k=>{let Ut=L(k),Ct=N(k,6),[Dt,Ot]=ta(Ut.x,Ut.y),ee=(o+3)/2,Le=-Ct.y*ee,Ht=Ct.x*ee;p+=`<line class="ov-sf-a" x1="${Dt-Le}" y1="${Ot-Ht}" x2="${Dt+Le}" y2="${Ot+Ht}" style="stroke-width:${Math.max(3,o*.32)}"/><line class="ov-sf-b" x1="${Dt-Le}" y1="${Ot-Ht}" x2="${Dt+Le}" y2="${Ot+Ht}" style="stroke-width:${Math.max(3,o*.32)};stroke-dasharray:${Math.max(2,o*.18)} ${Math.max(2,o*.18)}"/>`}),e>=1&&ga.length){let k=e===1?3:1,Ut=[];ga.forEach(Dt=>{if(Dt.p<k)return;let[Ot,ee]=ta(Dt.x,Dt.y);Ot<20||ee<20||Ot>V.w-20||ee>V.h-20||Ut.push({r:Dt,x:Ot,y:ee})}),Ut.sort((Dt,Ot)=>Ot.r.p-Dt.r.p);let Ct=[];Ut.forEach(Dt=>{let Ot=Dt.r.w,ee=Dt.r.a*Math.PI/180,Le=Math.abs(Math.cos(ee))*Ot/2+6,Ht=Math.abs(Math.sin(ee))*Ot/2+6,Yt={x:Dt.x-Le,y:Dt.y-Ht,w:Le*2,h:Ht*2};Ct.some(Xt=>!(Yt.x+Yt.w<Xt.x||Xt.x+Xt.w<Yt.x||Yt.y+Yt.h<Xt.y||Xt.y+Xt.h<Yt.y))||(Ct.push(Yt),Dt.ok=1)}),ia._rl=Ct,Ut.forEach(Dt=>{Dt.ok&&(p+=`<text class="ov-rd" transform="translate(${Dt.x.toFixed(1)} ${Dt.y.toFixed(1)}) rotate(${Dt.r.a})">${g(Dt.r.t)}</text>`)})}rn.innerHTML=p;let x=pe.getBoundingClientRect(),l=[],w=k=>{if(!k||k.offsetParent===null)return;let Ut=k.getBoundingClientRect();Ut.width&&Ut.height&&l.push({x:Ut.left-x.left-4,y:Ut.top-x.top-4,w:Ut.width+8,h:Ut.height+8})};$("#ctrl .cgrp").forEach(w),["#clock","#cap",".tbar"].forEach(k=>w(c(k))),c("#layerpop").classList.contains("on")&&w(c("#layerpop"));let B=-8;if(!D.matches){let k=c("#sheet").getBoundingClientRect();l.push({x:0,y:k.top-x.top,w:V.w,h:V.h})}let O=[],W=[];Ua.forEach(k=>{let[Ut,Ct]=ta(k.x,k.y);k.off&&(Ut+=k.off.x*k.off.px,Ct+=k.off.y*k.off.px);let Dt=V.k>=k.minK&&Ut>4&&Ut<V.w-4&&Ct>B&&Ct<V.h+20&&(k.kind!=="live"||D.matches),Ot=null;if(Dt&&k.kind!=="lm"&&k.kind!=="sf"&&k.kind!=="live"&&k.kind!=="zn"&&k.kind!=="stl"){let ee=k.el.classList.contains("live")||k.el.classList.contains("sel")||k.el.classList.contains("seat"),Le=k.kind==="spot"?8:k.kind==="am"?11:s&&!ee&&k.kind!=="mrt"?6:k.kind==="turn"?9:k.kind==="gate"?10:15,Ht=k.kind==="mrt"?k._bw||(k._bw=k.el.querySelector(".b").offsetWidth)||40:Le*2;Ot={x:Ut-Le,y:Ct-Le,w:Ht,h:Le*2,p:k},!k.el.classList.contains("sel")&&l.some(Yt=>!(Ot.x+Ot.w<Yt.x||Yt.x+Yt.w<Ot.x||Ot.y+Ot.h<Yt.y||Yt.y+Yt.h<Ot.y))&&(Dt=!1)}k._hid!==!Dt&&(k._hid=!Dt,k.el.hidden=!Dt),Dt&&(k.sx=Ut,k.sy=Ct,W.push(k),Ot&&O.push(Ot))});{let k=Ct=>{let Dt=Ct.p.el.classList;return Dt.contains("sel")||Ct.p.kind==="me"?200:Dt.contains("live")?95:Dt.contains("seat")?90:Ct.p.kind==="turn"?45:Ct.p.pri},Ut=[];O.filter(Ct=>Ct.p.kind!=="spot").sort((Ct,Dt)=>k(Dt)-k(Ct)).forEach(Ct=>{if(Ut.some(Ot=>!(Ct.p.kind==="turn"&&Ot.p.kind==="turn")&&!(Ct.x+Ct.w<Ot.x+2||Ot.x+Ot.w<Ct.x+2||Ct.y+Ct.h<Ot.y+2||Ot.y+Ot.h<Ct.y+2))&&k(Ct)<200){Ct.p.el.hidden=!0,Ct.p._hid=!0;let Ot=W.indexOf(Ct.p);Ot>=0&&W.splice(Ot,1),Ct.dead=!0}else Ut.push(Ct)});for(let Ct=O.length-1;Ct>=0;Ct--)O[Ct].dead&&O.splice(Ct,1)}let S=[];for(let k=0;k<et.length;k+=4)S.push(et[k][0]*V.k+V.tx,et[k][1]*V.k+V.ty);let bt=[],wt=(k,Ut)=>!(k.x+k.w<Ut.x||Ut.x+Ut.w<k.x||k.y+k.h<Ut.y||Ut.y+Ut.h<k.y);W.slice().sort((k,Ut)=>Ut.pri-k.pri).forEach(k=>{if(!k.lb)return;let Ut=k.el.classList,Ct=Ut.contains("sel")||k.kind==="live",Dt=Ut.contains("live"),Ot;if(k.kind==="lm"||k.kind==="zn"||k.kind==="stl")Ot=[{x:k.sx-k.lw/2,y:k.sy-k.lh/2,w:k.lw,h:k.lh}];else if(k.kind==="live"){let Ht=v(k.sx-k.lw/2,8,V.w-k.lw-8);Ot=[{x:Ht,y:k.sy-k.lh*1.4,w:k.lw,h:k.lh}];let Yt=Math.round(Ht-(k.sx-k.lw/2));k._dx!==Yt&&(k._dx=Yt,k.lb.style.marginLeft=Yt+"px")}else if(k.kind==="sf")Ot=[{x:k.sx+10,y:k.sy-k.lh/2,w:k.lw,h:k.lh}];else if(k.kind==="mrt"){let Ht=k._bw||40,Yt=k.lb.offsetWidth||k.lw;Ot=[{x:k.sx-11+Ht+4,y:k.sy-9,w:Yt,h:k.lh,l:-11+Ht+4,t:-9},{x:k.sx-11-Yt-4,y:k.sy-9,w:Yt,h:k.lh,l:-11-Yt-4,t:-9}]}else if(k.kind==="spot"){let Ht=k.lb.offsetWidth||k.lw,Yt=k.lb.offsetHeight||k.lh,Xt=k.o,Xe=ta(Xt.ends[0].x,Xt.ends[0].y),La=ta(Xt.ends[1].x,Xt.ends[1].y),as=Math.min(Xe[0],La[0])-4,ns=Math.max(Xe[0],La[0])+4,os=Math.min(Xe[1],La[1])-4,ss=Math.max(Xe[1],La[1])+4,rs=(as+ns)/2,is=(os+ss)/2,Un=(ls,cs)=>({x:ls,y:cs,w:Ht,h:Yt,l:ls-k.sx,t:cs-k.sy});Ot=[Un(ns+4,is-Yt/2),Un(as-4-Ht,is-Yt/2),Un(rs-Ht/2,os-2-Yt),Un(rs-Ht/2,ss+2)]}else{let Ht=Dt||Ut.contains("sel")||Ut.contains("seat"),Yt=k.kind==="spot"?10:Ut.contains("sel")?24:s&&!Ht?10:k.kind==="gate"?13:18,Xt=k.lb.offsetWidth||k.lw,Xe=k.lb.offsetHeight||k.lh;Ot=[{x:k.sx+Yt,y:k.sy-9,w:Xt,h:Xe,l:Yt,t:-9},{x:k.sx-Yt-Xt,y:k.sy-9,w:Xt,h:Xe,l:-Yt-Xt,t:-9},{x:k.sx-Xt/2,y:k.sy-Yt-Xe-2,w:Xt,h:Xe,l:-Xt/2,t:-Yt-Xe-2},{x:k.sx-Xt/2,y:k.sy+Yt+2,w:Xt,h:Xe,l:-Xt/2,t:Yt+2}]}let ee=null,Le=1e9;for(let Ht of Ot){if(Ht.x<2||Ht.x+Ht.w>V.w-2||bt.some(Xt=>wt(Ht,Xt))||l.some(Xt=>wt(Ht,Xt))||O.some(Xt=>Xt.p!==k&&(!Dt||Xt.p.el.classList.contains("live"))&&wt(Ht,Xt)))continue;let Yt=Dt?O.filter(Xt=>Xt.p!==k&&wt(Ht,Xt)).length*100:0;for(let Xt=0;Xt<S.length;Xt+=2){let Xe=S[Xt],La=S[Xt+1];Xe>=Ht.x-2&&Xe<=Ht.x+Ht.w+2&&La>=Ht.y-2&&La<=Ht.y+Ht.h+2&&Yt++}if(Yt<Le&&(Le=Yt,ee=Ht,!Yt))break}if(!ee&&Ct&&(ee=Ot[0]),k.lb.classList.toggle("off",!ee),ee){if(bt.push(ee),ee.l!=null){let Ht=ee.l+","+ee.t;k._lp!==Ht&&(k._lp=Ht,k.lb.style.left=ee.l+"px",k.lb.style.top=ee.t+"px")}else if(ee.dx!=null){let Ht="m"+ee.dx;k._lp!==Ht&&(k._lp=Ht,k.lb.style.transform=ee.dx?`translateX(${ee.dx}px)`:"")}}});let _e=100*Math.pow(2,Math.round(Math.log2(90/(V.k*100)))),ca=v(_e,25,800);if(c("#scale-b").style.width=(ca*V.k).toFixed(0)+"px",c("#scale-t").textContent=(ca>=1e3?ca/1e3+" km":ca+" m")+" \xB7 \uB3C4\uBCF4 \uC57D "+Math.max(1,Math.round(ca*1.35/72))+"\uBD84",ia._k!==void 0&&Math.abs(ia._k-V.k)>1e-6){let k=c("#scale");k.classList.add("on"),clearTimeout(ia._st),ia._st=setTimeout(()=>k.classList.remove("on"),1200)}ia._k=V.k,n.onView&&n.onView(V)}function ea(){let e=c("#t-hi"),a="",o="",s=m.sel&&Nt[m.sel.type+":"+m.sel.id];s&&s.type==="spot"?s.cov.forEach(x=>{let l=Tt(x[0],x[1]);a+=`<path class="t-hi" d="${at(l)}"/>`;let w=l.filter((B,O)=>O%3===0);w.push(l[l.length-1]),o+="M"+s.x.toFixed(1)+" "+s.y.toFixed(1)+"L"+w.map(B=>B.x.toFixed(1)+" "+B.y.toFixed(1)).join("L")+"Z"}):s&&s.type==="turn"&&(a=`<path class="t-hi" d="${at(Tt(s.s-70,s.s+70))}"/>`),e.innerHTML=a,c("#t-wedge").setAttribute("d",o);let p=c("#t-route");m.me&&s&&s.type!=="turn"?p.setAttribute("d",`M${m.me.x} ${m.me.y}L${s.x} ${s.y}`):p.setAttribute("d",""),Jt()}let fa=new Map,Me=null,Ra=!1,no=0;pe.addEventListener("pointerdown",e=>{e.button!==0&&e.pointerType==="mouse"||(fa.set(e.pointerId,{x:e.clientX,y:e.clientY}),Ra=!1,no=performance.now(),gt&&(cancelAnimationFrame(gt.raf),gt=null),ce())});function ce(){let e=pe.getBoundingClientRect(),a=[...fa.values()];if(a.length===1)Me={mode:"pan",x:a[0].x,y:a[0].y,tx:V.tx,ty:V.ty,r:e};else if(a.length>=2){let[o,s]=a;Me={mode:"pinch",d:Math.hypot(o.x-s.x,o.y-s.y),cx:(o.x+s.x)/2-e.left,cy:(o.y+s.y)/2-e.top,k:V.k,tx:V.tx,ty:V.ty,r:e}}}M(window,"pointermove",e=>{if(!fa.has(e.pointerId)||!Me)return;fa.set(e.pointerId,{x:e.clientX,y:e.clientY});let a=[...fa.values()];if(Me.mode==="pan"&&a.length===1){let o=a[0].x-Me.x,s=a[0].y-Me.y;if(!Ra&&Math.hypot(o,s)<6)return;Ra||(Ra=!0,pe.classList.add("dragging")),V.tx=Me.tx+o,V.ty=Me.ty+s,we(),Jt()}else if(Me.mode==="pinch"&&a.length>=2){Ra=!0;let[o,s]=a,p=Math.hypot(o.x-s.x,o.y-s.y),x=(o.x+s.x)/2-Me.r.left,l=(o.y+s.y)/2-Me.r.top,w=v(Me.k*p/Me.d,V.kMin,V.kMax),B=(Me.cx-Me.tx)/Me.k,O=(Me.cy-Me.ty)/Me.k;V.k=w,V.tx=x-B*w,V.ty=l-O*w,we(),Jt()}},{passive:!0});function wn(e){fa.has(e.pointerId)&&(fa.delete(e.pointerId),pe.classList.remove("dragging"),fa.size?ce():Me=null,m.placing&&Ye())}M(window,"pointerup",wn),M(window,"pointercancel",wn),pe.addEventListener("click",e=>{if(Ra){e.stopPropagation(),e.preventDefault();return}if(m.placing)return;let a=e.target.closest&&e.target.closest(".m-stand");if(a){let[s,p]=a.dataset.k.split(":");ja(s,p,{fly:!1});return}let o=e.target.closest(".pin[data-key]");if(o){let[s,p]=o.dataset.key.split(":");ja(s,p,{fly:!1});return}if(e.target.closest(".pin.k-me")){En();return}m.sel&&Ha()},!0),pe.addEventListener("dblclick",e=>{let a=pe.getBoundingClientRect();ya(2,e.clientX-a.left,e.clientY-a.top,!0)}),pe.addEventListener("wheel",e=>{e.preventDefault();let a=pe.getBoundingClientRect(),o=Math.exp(-e.deltaY*(e.ctrlKey?.012:.0022));ya(o,e.clientX-a.left,e.clientY-a.top,!1)},{passive:!1}),c("#b-zin").onclick=()=>{let e=He();ya(1.8,(e.x0+e.x1)/2,(e.y0+e.y1)/2,!0)},c("#b-zout").onclick=()=>{let e=He();ya(1/1.8,(e.x0+e.x1)/2,(e.y0+e.y1)/2,!0)},c("#b-fit").onclick=()=>Ia(!0),c("#b-me").onclick=()=>{m.me?(cn(m.me.x,m.me.y,Math.max(V.k,1.1),!0),En()):Oa()};function En(){za("locate","<b>\uB0B4 \uC704\uCE58</b><span>\uB3C4\uBCF4 \uC2DC\uAC04\uC744 \uC774 \uC704\uCE58 \uAE30\uC900\uC73C\uB85C \uACC4\uC0B0\uD574\uC694</span>",'<button class="btn sm ghost" data-act="place">\uB2E4\uC2DC \uC9C0\uC815</button>')}function Ye(){let e=He(),a=c("#cross");a.style.left=(e.x0+e.x1)/2+"px",a.style.top=(e.y0+e.y1)/2+"px"}function Oa(){m.placing=!0,c("#cmapp").classList.add("placing"),Fn(),m.sheet!=="peek"&&sa("peek"),setTimeout(()=>{Ye(),m.me&&cn(m.me.x,m.me.y,Math.max(V.k,1),!0)},30);try{navigator.geolocation&&navigator.geolocation.getCurrentPosition(e=>{if(!m.placing)return;let a=j(e.coords.longitude,e.coords.latitude),o=d.geoBox;a.x>o[0]&&a.x<o[1]&&a.y>o[2]&&a.y<o[3]?(pn(a),za("check","<b>\uD604\uC7AC \uC704\uCE58\uB97C \uCC3E\uC558\uC5B4\uC694</b>")):za("locate","<b>\uC9C0\uAE08\uC740 \uC11C\uD0B7 \uBC16\uC5D0 \uC788\uC5B4\uC694</b><span>\uC9C0\uB3C4\uB97C \uC6C0\uC9C1\uC5EC \uC704\uCE58\uB97C \uC9C1\uC811 \uC9C0\uC815\uD574 \uC8FC\uC138\uC694</span>")},()=>{},{timeout:5e3,maximumAge:6e4})}catch{}}function kn(){m.placing=!1,c("#cmapp").classList.remove("placing")}function pn(e){m.me={x:Math.round(e.x),y:Math.round(e.y)},z.set("me",m.me),kn(),je(),ea(),F(),c("#b-me").setAttribute("aria-pressed","true")}c("#b-place-ok").onclick=()=>{let e=He(),[a,o]=pa((e.x0+e.x1)/2,(e.y0+e.y1)/2);pn({x:a,y:o}),za("check","<b>\uB0B4 \uC704\uCE58\uB97C \uC9C0\uC815\uD588\uC5B4\uC694</b><span>\uC774\uC81C \uB3C4\uBCF4 \uC2DC\uAC04\uACFC \uCD9C\uBC1C \uC2DC\uAC01\uC744 \uD568\uAED8 \uBCF4\uC5EC\uB4DC\uB824\uC694</span>")},c("#b-place-cancel").onclick=()=>kn();function ja(e,a,o){o=o||{},m.sel={type:e,id:a};let s=Nt[e+":"+a];if(mn({type:e,id:a},o.keepStack),je(),ea(),o.fly!==!1){let p=e==="turn"||e==="gate"?Math.max(V.k,1.05):Math.max(V.k,.7);cn(s.x,s.y,p,!0)}else{let[p,x]=ta(s.x,s.y),l=He();(x>l.y1-10||x<l.y0||p<l.x0||p>l.x1)&&cn(s.x,s.y,V.k,!0)}}function Ha(){m.sel=null,m.detail&&m.detail.type!=="item"&&m.detail.type!=="search"&&(m.detail=null,m.stack=[]),je(),ea(),F()}let aa=c("#sheet"),la=c("#body");function Ya(e){let a=aa.offsetHeight,o=parseFloat(getComputedStyle(aa).getPropertyValue("--peek"))||196;return e==="full"?a:e==="half"?a*.54:o}function sa(e){m.sheet=e,aa.classList.toggle("half",e==="half"),aa.classList.toggle("full",e==="full")}let fn=0;(()=>{let e=null,a=p=>{D.matches||p.target.closest(".tab,.srch")&&p.pointerType==="mouse"||(e={y:p.clientY,t0:performance.now(),base:aa.getBoundingClientRect().top,moved:!1,id:p.pointerId,el:p.currentTarget})},o=p=>{if(!e||p.pointerId!==e.id)return;let x=p.clientY-e.y;if(!e.moved&&Math.abs(x)<8)return;e.moved||(e.moved=!0,aa.classList.add("nodrag"));let l=window.innerHeight,w=v(e.base+x,l-aa.offsetHeight,l-120);aa.style.transform=`translateY(${w-(l-aa.offsetHeight)}px)`},s=p=>{if(!(!e||p.pointerId!==e.id)){if(e.moved){let x=p.clientY-e.y,l=x/(performance.now()-e.t0);aa.classList.remove("nodrag"),aa.style.transform="";let w=window.innerHeight,B=e.base+x,O=["full","half","peek"],W={full:w-Ya("full"),half:w-Ya("half"),peek:w-Ya("peek")},S=O.reduce((bt,wt)=>Math.abs(W[bt]-B)<Math.abs(W[wt]-B)?bt:wt);l>.6?S=m.sheet==="full"?"half":"peek":l<-.6&&(S=m.sheet==="peek"?"half":"full"),sa(S),fn=performance.now()}e=null}};[c("#grip"),c("#tabs")].forEach(p=>p.addEventListener("pointerdown",a)),M(window,"pointermove",o),M(window,"pointerup",s),M(window,"pointercancel",s),c("#grip").addEventListener("click",()=>performance.now()-fn>350&&sa(m.sheet==="peek"?"half":m.sheet==="half"?"full":"peek")),c("#grip").addEventListener("keydown",p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),c("#grip").click())})})(),c("#tabs").addEventListener("click",e=>{if(performance.now()-fn<350)return;let a=e.target.closest(".tab");a&&(m.detail=null,m.stack=[],m.tab===a.dataset.tab&&m.sheet==="peek"&&sa("half"),m.tab=a.dataset.tab,m.sel&&(m.sel=null,je(),ea()),m.sheet==="peek"&&sa("half"),F(!0))}),c("#b-search").onclick=()=>{mn({type:"search"}),m.sheet!=="full"&&sa("full"),setTimeout(()=>{let e=c("#q");e&&e.focus()},60)};function mn(e,a){m.detail&&!a&&!(m.detail.type===e.type&&m.detail.id===e.id)&&m.stack.push(m.detail),!a&&!m.detail&&(m.stack=[]),m.detail=e,m.sheet==="peek"&&!D.matches&&sa("half"),F(!0)}function oo(){m.detail=m.stack.pop()||null,m.detail&&m.detail.type!=="item"&&m.detail.type!=="search"?m.sel={type:m.detail.type,id:m.detail.id}:m.sel=null,je(),ea(),F(!0)}let r="",E={};la.addEventListener("scroll",e=>{let a=e.target;a.dataset&&a.dataset.keep&&(E[r+"|"+a.dataset.keep]=a.scrollLeft)},!0);function F(e){let a=Ue(),o,s;m.detail?(s="d:"+m.detail.type+":"+(m.detail.id||""),o=mr(m.detail,a)):(s="t:"+m.tab+":"+(m.tab==="sched"?m.schedDay:m.tab==="plan"?m.planDay:m.tab==="guide"?m.intent:""),o={now:ir,sched:cr,guide:pr,plan:fr}[m.tab](a));let p=s===r&&!e,x=la.scrollTop,l=document.activeElement&&document.activeElement.id==="q",w=l?[document.activeElement.selectionStart,document.activeElement.selectionEnd]:null;la.innerHTML=`<div class="view${p?"":" anim"}">${o}</div>`,r=s;let B=!1;if($("[data-keep]",la).forEach(W=>{let S=E[s+"|"+W.dataset.keep];S!=null&&(W.scrollLeft=S,B=!0)}),p?la.scrollTop=x:(la.scrollTop=0,B||yt(a)),X(),l){let W=c("#q");if(W){W.focus();try{W.setSelectionRange(w[0],w[1])}catch{}}}$(".tab").forEach(W=>W.setAttribute("aria-selected",String(!m.detail&&W.dataset.tab===m.tab)));let O=m.saved.size;c('.tab[data-tab="plan"]').innerHTML="\uB0B4 \uACC4\uD68D"+(O?`<span class="bdg">${O}</span>`:""),nt()}function A(e){let a=e.scrollLeft+On;$(".blk",e).forEach(o=>{let s=o.offsetLeft,p=o.offsetWidth,x=s<a&&s+p>a?Math.min(a-s,Math.max(0,p-64)):0;x!==(+o.dataset.sh||0)&&(o.dataset.sh=x,o.style.setProperty("--sh",x+"px")),o.classList.toggle("tiny",s<a&&s+p-a<60)})}function X(){let e=c(".tl-sc",la);e&&(A(e),e.addEventListener("scroll",()=>A(e),{passive:!0}))}function yt(e){let a=c(".tl-sc",la);if(a){let o=c(".nowl",a),s=o?parseFloat(o.style.left)-On-100:0;a.scrollLeft=Math.max(0,s)}}function nt(){let e=c("#thumb"),a=c(`.tab[data-tab="${m.tab}"]`);!a||!e||(e.style.opacity=m.detail?"0":"1",e.style.width=a.offsetWidth+"px",e.style.transform=`translateX(${a.offsetLeft-3}px)`)}function Kt(e,a,o){let s="";for(let p=0;p<5;p++)s+=`<i class="${p<e?"on":""}"></i>`;return`<span class="lr ${o||""} ${a||""}" aria-hidden="true">${s}</span>`}let ht=e=>`<svg class="sym ${e||""}" viewBox="0 0 1330 708" aria-hidden="true"><use href="#g-sym"/></svg>`,zt=d.series,Gt=e=>{let a=zt[e.series];return`<span class="stag ${a.cls}">${a.code}${a.noRound?"":` <span class="rd">${d.round}</span>`}</span>`},Lt=(e,a)=>`<div class="sh"><h2>${e}</h2>${a?`<span class="aux">${a}</span>`:""}</div>`,Ee=e=>{let a=String(e).replace(/^z/,"");return/^\d+$/.test(a)?+a:a},_t=e=>$t&&$t[e]?$t[e].badge:"ZONE "+e,te=e=>$t&&$t[e]?$t[e].short:"Z"+e,Re=e=>$t&&$t[e]?$t[e].name:"Zone "+e,de=e=>{if(e==null)return"";let a=ye(e);return`<span class="zb ${a?"ok":a===!1?"no":""}">${a===!1?i("lock"):""}${_t(e)}</span>`},Fe=e=>`<button class="star" data-act="save" data-id="${e}" aria-pressed="${m.saved.has(e)}" aria-label="${m.saved.has(e)?"\uB0B4 \uACC4\uD68D\uC5D0\uC11C \uBE7C\uAE30":"\uB0B4 \uACC4\uD68D\uC5D0 \uB2F4\uAE30"}">${i("star")}</button>`,fe=(e,a)=>`<span class="tz">${R(e)}<small>${a||St}</small></span>`,Ce=e=>e.kind==="act"&&ye(Nt["stage:"+e.stage].zone)===!1,Fa=e=>e.kind==="track"&&/스프린트$|결승/.test(e.title),Pa=e=>qt[e]?`${qt[e].d} (${qt[e].w})`:"",An=`${(Te.x0-60).toFixed(0)} ${(Te.y0-60).toFixed(0)} ${(Te.x1-Te.x0+120).toFixed(0)} ${(Te.y1-Te.y0+120).toFixed(0)}`;function De(e){e=e||{};let a=`<svg class="mt" viewBox="${An}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path class="a" d="${At}"/>`;if(e.live&&(a+=`<path class="lv" d="${At}"/>`),(e.arcs||[]).forEach(s=>a+=`<path class="h" d="${at(Tt(s[0],s[1]))}"/>`),e.turn){let s=Nt["turn:"+e.turn];a+=`<path class="h" d="${at(Tt(s.s-70,s.s+70))}"/>`}let o=L(0);return a+=`<circle class="sf" cx="${o.x}" cy="${o.y}" r="34"/>`,e.dot&&(a+=`<circle class="d" cx="${e.dot.x}" cy="${e.dot.y}" r="46"/>`),a+"</svg>"}function Xa(e){let a=Qt.filter(x=>x.series==="f1"),o=a.find(x=>ge(x,e)==="live");if(o)return{state:"live",it:o,on:0,mode:"live",text:`\uC9C0\uAE08 \uC9C4\uD589 \uC911 \xB7 ${o.title}`};let s=a.find(x=>x.s>e);if(!s)return{state:"done",it:null,on:0,mode:"",text:"\uB808\uC774\uC2F1 \uC704\uCF04\uB4DC \uC885\uB8CC"};if(s.s-e<=24*Pe){let x=h(s.s)===h(e);return{state:"soon",it:s,on:5,mode:"soon",text:`${x?"\uC624\uB298 ":""}${st(s.s,e)} \xB7 ${s.title}`}}let p=h(s.s)-h(e);return{state:"upcoming",it:s,on:v(5-p,0,5),mode:"",text:`\uCCAB \uC138\uC158\uAE4C\uC9C0 ${p}\uC77C`}}function ma(e,a,o){o=o||{};let s=ge(e,a),p=Ce(e),x=s==="live"?"live":s==="past"?"past":o.nextId===e.id?"next":"",l=Ze(e),w=m.me&&l&&!o.noWalk?$e(m.me,l):null,B=o.meta!=null?o.meta:g(Ta(e));p&&!o.noLock?B=`${i("lock","s")} ${B} \xB7 ${Re(Nt["stage:"+e.stage].zone)} \uD544\uC694`:w&&o.meta==null&&(B+=` \xB7 \uB3C4\uBCF4 ${w.m}\uBD84`);let O=s==="live"?'<span class="tlive">\uC9C4\uD589 \uC911</span>':e.open?`<small>${o.showDay?K(e.day)+" \xB7 ":""}\uC2DC\uC791</small>`:`<small>${o.showDay?K(e.day)+" \xB7 ":""}${e.approx?"\uC57D ":""}\u2013${e.endMax?"\uCD5C\uB300 ":""}${R(e.e)}</small>`,W=e.kind==="track"?e.series:"";return`<div class="row ${x}"><button class="main" data-act="item" data-id="${e.id}" aria-label="${g(e.title)}, ${R(e.s)} ${St}${s==="live"?", \uC9C4\uD589 \uC911":s==="past"?", \uC885\uB8CC":""}">
      <span class="bar ${W}"></span>
      <span class="tx"><b>${g(e.title)}</b><span class="m">${B}</span></span>
      <span class="tm">${R(e.s)}${O}</span></button>${Fe(e.id)}</div>`}let Uo=(e,a)=>{let o=e.find(s=>s.s>a);return o?o.id:null},Sa=(e,a,o)=>`<div><span class="k">${e}</span><span class="v">${a}${o?`<small>${o}</small>`:""}</span></div>`;function ir(e){if(e<xe){let W=Qt[0],S=h(W.s)-h(e);return`<div class="sec"><div class="hero">
        <div class="top">${Kt(v(5-S,0,5),"","m")}<span style="font-size:13px;font-weight:600;color:var(--text2)">\uCCAB \uC138\uC158\uAE4C\uC9C0 ${S}\uC77C</span></div>
        <div class="ttl">${g(d.title)}</div>
        <div class="main"><div><span class="lbl">\uCCAB \uC138\uC158</span>${fe(W.s)}</div>${De({})}</div>
        <div class="stats" style="--n:2">${Sa("\uB0A0\uC9DC",Y(0))}${Sa("\uD55C\uAD6D \uC2DC\uAC04",dt(W.s))}</div>
        <button class="hint" data-act="demo">${i("clock")}<span>\uB808\uC774\uC2F1 \uC704\uCF04\uB4DC\uAC00 \uC2DC\uC791\uB418\uBA74 \uD2B8\uB799\uACFC \uBB34\uB300 \uC0C1\uD669\uC744 \uC9C0\uB3C4\uC5D0 \uBC14\uB85C \uBCF4\uC5EC\uB4DC\uB824\uC694. <b>\uB370\uBAA8 \uC2DC\uACC4\uB85C \uBBF8\uB9AC \uBCF4\uAE30</b></span>${i("next")}</button>
      </div></div>`+Vo(e,!0)}if(e>=oa)return`<div class="empty">${ht()}<b>\uB808\uC774\uC2F1 \uC704\uCF04\uB4DC\uAC00 \uB05D\uB0AC\uC5B4\uC694</b>\uB2E4\uC74C \uB808\uC774\uC2F1 \uC704\uCF04\uB4DC\uC5D0\uC11C \uB2E4\uC2DC \uBD88\uC744 \uCF24\uAC8C\uC694.<div class="acts"><button class="btn" data-act="demo">\uB370\uBAA8 \uC2DC\uACC4\uB85C \uB2E4\uC2DC \uBCF4\uAE30</button></div></div>`;let a="",o=Va(e),s=ao(e),p=m.seat&&Nt["spot:"+m.seat],x=p?p.cov:[],l=`<button class="hint" data-act="tab" data-id="guide">${i("seat")}<span><b>\uC5B4\uB514\uC11C \uBCFC\uC9C0 \uACE0\uB974\uAE30</b> \xB7 \uCD94\uC6D4, \uCD9C\uBC1C, \uBB34\uB300 \uADFC\uCC98 \uAD00\uB78C\uC11D</span>${i("next")}</button>`;if(o&&!be(o)){let W=(e-o.s)/(o.e-o.s)*100;a+=`<div class="sec"><div class="hero live">
      <div class="top">${Gt(o)}<span class="st live">\uC9C4\uD589 \uC911</span></div>
      <div class="ttl">${g(o.title)}</div>
      ${o.note?`<div class="en">${g(o.note)}</div>`:""}
      <div class="main"><div><span class="lbl">\uC885\uB8CC\uAE4C\uC9C0</span><span class="tz">${J((o.e-e)/Q)}</span></div>${De({live:!0,arcs:x,dot:p})}</div>
      <div class="prog" role="progressbar" aria-label="\uC138\uC158 \uC9C4\uD589" aria-valuenow="${Math.round(W)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${W.toFixed(1)}%"></i></div>
      <div class="stats" style="--n:2">${Sa("\uC9C4\uD589 \uC2DC\uAC04",`${R(o.s)}\u2013${R(o.e)}`,St)}${Sa("\uD55C\uAD6D \uC2DC\uAC04",`${dt(o.s)}\u2013${dt(o.e)}`)}</div>
      ${p?`<div class="hint">${i("eye")}<span>\uB0B4 \uC790\uB9AC <b>${g(p.name)}</b>\uC5D0\uC11C\uB294 ${p.turns.map(S=>S+"\uBC88").join("\xB7")} \uCF54\uB108\uAC00 \uBCF4\uC5EC\uC694</span></div>`:l}
    </div></div>`}else if(s){let W=s.day===h(e),S=p&&m.me?$e(m.me,p):null,bt="";if(p&&W)if(S){let _e=s.s-(S.m+5)*Q;bt=_e-e<=0?`<div class="hint">${i("walk")}<span><b>\uC9C0\uAE08 \uCD9C\uBC1C\uD558\uBA74 \uB9DE\uCDB0 \uB3C4\uCC29\uD574\uC694</b> \xB7 ${g(p.name)}\uAE4C\uC9C0 \uB3C4\uBCF4 \uC57D ${S.m}\uBD84</span></div>`:`<div class="hint">${i("walk")}<span><b>${R(_e)} ${St}\uAE4C\uC9C0 \uCD9C\uBC1C</b>\uD558\uBA74 ${g(p.name)}\uC5D0 5\uBD84 \uC5EC\uC720 \uC788\uAC8C \uB3C4\uCC29\uD574\uC694</span></div>`}else bt=`<button class="hint" data-act="place">${i("locate")}<span><b>\uB0B4 \uC704\uCE58 \uC9C0\uC815\uD558\uAE30</b> \xB7 \uC5B8\uC81C \uCD9C\uBC1C\uD560\uC9C0 \uC54C\uB824\uB4DC\uB824\uC694</span>${i("next")}</button>`;else!p&&W&&(bt=l);let wt=m.saved.has(s.id);a+=`<div class="sec"><div class="hero">
      <div class="top">${Gt(s)}<span class="st next">\uB2E4\uC74C</span><span class="sp"></span>${W?"":`<span class="lbl" style="color:var(--text3)">${Pa(s.day)}</span>`}</div>
      <div class="ttl">${g(s.title)}</div>
      ${s.note?`<div class="en">${g(s.note)}</div>`:""}
      <div class="main"><div><span class="lbl">${Fa(s)?"\uB808\uC774\uC2A4 \uC2DC\uC791":"\uC138\uC158 \uC2DC\uC791"}</span>${fe(s.s)}</div>${De({arcs:x,dot:p})}</div>
      <div class="stats" style="--n:2">${Sa("\uC2DC\uC791\uAE4C\uC9C0",st(s.s,e).replace(" \uB4A4",""))}${Sa("\uD55C\uAD6D \uC2DC\uAC04",dt(s.s))}</div>
      ${bt}
      <div class="acts"><button class="btn ${wt?"":"pri"} flex" data-act="save" data-id="${s.id}" aria-pressed="${wt}">${i(wt?"check":"bell")}${wt?"\uB2F4\uC558\uC5B4\uC694 \xB7 30\uBD84 \uC804 \uC54C\uB9BC":"\uB0B4 \uACC4\uD68D\uC5D0 \uB2F4\uAE30 \xB7 30\uBD84 \uC804 \uC54C\uB9BC"}</button><button class="link" data-act="item" data-id="${s.id}">\uC0C1\uC138</button></div>
    </div></div>`}else a+=`<div class="sec"><div class="empty" style="padding:26px 16px 20px">${ht()}<b>\uC624\uB298 \uD2B8\uB799 \uC77C\uC815\uC774 \uBAA8\uB450 \uB05D\uB0AC\uC5B4\uC694</b>\uBB34\uB300 \uACF5\uC5F0\uC740 \uC544\uB798\uC5D0\uC11C \uC774\uC5B4\uC838\uC694.</div></div>`;let w=Bt.find(W=>m.saved.has(W.id)&&W.e>e&&W.day===h(e)&&W.id!==(o||s||{}).id);if(w){let W=Ze(w),S=m.me&&W?$e(m.me,W):null,bt=g(Ta(w));if(ge(w,e)!=="live"&&S){let wt=w.s-(S.m+5)*Q;bt+=wt-e<=0?" \xB7 \uC9C0\uAE08 \uCD9C\uBC1C\uD558\uC138\uC694":` \xB7 ${R(wt)}\uAE4C\uC9C0 \uCD9C\uBC1C`}a+=`<div class="sec">${Lt("\uB0B4 \uB2E4\uC74C \uC77C\uC815",'<button data-act="tab" data-id="plan">\uC804\uCCB4 \uBCF4\uAE30</button>')}<div class="grp">${ma(w,e,{meta:bt,nextId:w.id})}</div></div>`}let B=Bt.filter(W=>W.kind==="act"&&ge(W,e)==="live"),O=W=>m.me?$e(m.me,Nt["stage:"+W.stage]):null;if(B.sort((W,S)=>{let bt=Ce(W),wt=Ce(S);if(bt!==wt)return bt?1:-1;let _e=O(W),ca=O(S);return _e&&ca?_e.m-ca.m:0}),a+=`<div class="sec">${Lt(B.length?"\uC9C0\uAE08 \uBB34\uB300":"\uBB34\uB300",B.length?`${B.length}\uACF3\uC5D0\uC11C \uACF5\uC5F0 \uC911`:"")}`,B.length)a+='<div class="hs" data-keep="live">'+B.map(W=>{let S=Nt["stage:"+W.stage],bt=Ce(W),wt=O(W),_e=(e-W.s)/(W.e-W.s)*100;return`<button class="lv${bt?" lock":""}" data-act="sel" data-type="stage" data-id="${W.stage}">
        <div class="hd">${bt?`<span class="zb no">${i("lock")}${_t(S.zone)}</span>`:'<span class="st live">\uC9C4\uD589 \uC911</span>'}<span class="sp"></span><span>${g(S.short||S.name)}</span></div>
        <div class="ar">${g(W.title)}</div>
        <div class="prog"><i style="width:${_e.toFixed(1)}%"></i></div>
        <div class="ft"><span>\uC885\uB8CC\uAE4C\uC9C0 ${J((W.e-e)/Q)}</span><span class="sp"></span>${!bt&&wt?`${i("walk","s")} ${wt.m}\uBD84`:""}</div></button>`}).join("")+"</div>";else{let W=Bt.find(bt=>bt.kind==="act"&&bt.s>e&&bt.day===h(e)),S=W&&W.s<=e+2*Pe;a+=W?S?'<p class="note" style="margin-top:0">\uC9C0\uAE08 \uACF5\uC5F0 \uC911\uC778 \uBB34\uB300\uB294 \uC5C6\uC5B4\uC694.</p>':`<div class="grp">${ma(W,e,{nextId:W.id})}</div>`:'<p class="note" style="margin-top:0">\uC624\uB298 \uB0A8\uC740 \uACF5\uC5F0\uC774 \uC5C6\uC5B4\uC694.</p>'}return a+="</div>",a+Vo(e,!1,[(o||s||{}).id,w&&w.id])}function Vo(e,a,o){let s=a?xe:e,p=Bt.filter(x=>x.s>s&&x.s<=s+(a?864e5:2*Pe)&&!(o||[]).includes(x.id)).slice(0,6);return p.length?`<div class="sec">${Lt(a?"\uCCAB\uB0A0 \uC77C\uC815":"2\uC2DC\uAC04 \uC548\uC5D0 \uC2DC\uC791","\uD604\uC9C0 \uC2DC\uAC01")}<div class="grp">${p.map(x=>ma(x,e,{nextId:p[0].id})).join("")}
    <button class="more" data-act="tab" data-id="sched">\uC804\uCCB4 \uC77C\uC815 \uBCF4\uAE30 ${i("next","s")}</button></div></div>`:""}let Tn=d.tl.from,un=d.tl.to,so=3.6,On=104,lr=d.tl.names;function Ho(){return v(h(Ue()),0,ve-1)}function Wo(e,a){let o=h(Ue());return`<div class="seg" role="tablist" aria-label="\uB0A0\uC9DC">${qt.map((s,p)=>`<button role="tab" data-act="${a}" data-id="${p}" aria-selected="${p===e}"><span class="dt">${s.d}</span>${s.w}${p===o?'<span class="td" aria-label="\uC624\uB298"></span>':""}</button>`).join("")}</div>`}function cr(e){let a=m.schedDay==null?Ho():m.schedDay,o=[{id:"track"}].concat(d.tl.rows.map(O=>Nt["stage:"+O])),s=(un-Tn)*so,p=O=>On+(O-Tn)*so,x=O=>{let W=P(O);return W.getUTCHours()*60+W.getUTCMinutes()},l=`<div class="tl-hd"><div class="tl-lab"><span class="lbl" style="color:var(--text3)">${St}</span></div>`;for(let O=Tn;O<=un;O+=60)l+=`<span style="left:${p(O)}px">${String(O/60%24).padStart(2,"0")}:00</span>`;l+="</div>";let w="";o.forEach(O=>{let W=Bt.filter(wt=>wt.day===a&&(O.id==="track"?wt.kind==="track":wt.stage===O.id)),S=O.zone&&ye(O.zone)===!1,bt=`<div class="tl-row"><div class="tl-lab" ${O.id!=="track"?`role="button" tabindex="0" data-act="sel" data-type="stage" data-id="${O.id}" aria-label="${g(O.name)} \uC9C0\uB3C4\uC5D0\uC11C \uBCF4\uAE30"`:""}><b>${O.id==="track"?"\uD2B8\uB799":g(lr[O.id])}</b>${O.zone!=null?de(O.zone).replace(_t(O.zone),te(O.zone)):O.id==="track"?d.tl.trackTag:""}</div>`;for(let wt=Tn;wt<=un;wt+=30)bt+=`<span class="tl-gl${wt%60?" h":""}" style="left:${p(wt)}px"></span>`;W.forEach(wt=>{let _e=ge(wt,e),ca=x(wt.s),k=wt.open?Math.min(un,ca+re(wt)):wt.e>b(a,"23:59")?un:x(wt.e),Ut=Math.max(6,(k-ca)*so-4),Ct=m.saved.has(wt.id);bt+=`<button class="blk ${wt.kind==="track"?wt.series:""} ${Ct?"saved":""} ${_e} ${S?"lock":""}" style="left:${p(ca)+2}px;width:${Ut}px" data-act="item" data-id="${wt.id}" aria-label="${g(wt.title)} ${wt.open?R(wt.s)+" \uC2DC\uC791, \uB05D\uB098\uB294 \uC2DC\uAC01 \uBBF8\uBC1C\uD45C":R(wt.s)+"\uBD80\uD130 "+R(wt.e)+"\uAE4C\uC9C0"} ${St}${_e==="live"?", \uC9C4\uD589 \uC911":""}${Ct?", \uB0B4 \uACC4\uD68D\uC5D0 \uB2F4\uC74C":""}">
        ${Ct?'<svg class="sv" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-star"/></svg>':""}<span class="bi"><b>${g(wt.title)}</b><span class="m">${_e==="live"?"\uC9C4\uD589 \uC911 \xB7 ":""}${wt.open?R(wt.s)+" \uC2DC\uC791":(wt.approx?"\uC57D ":"")+R(wt.s)+"\u2013"+R(wt.e)}</span></span></button>`}),w+=bt+"</div>"});let B="";if(h(e)===a){let O=x(e);O>=Tn&&O<=un&&(B=`<span class="nowl" data-t="${R(e)}" style="left:${p(O)}px"></span>`)}return`${Wo(a,"sday")}
    <div class="tl"><div class="tl-sc" data-keep="tl"><div class="tl-in" style="width:${On+s+24}px">${l}<div style="position:relative">${w}${B}</div></div></div></div>
    ${Vt.map(O=>`<p class="note"><b>${g(O.name)}</b> \xB7 ${O.acts.join(", ")} \xB7 ${O.days} \xB7 \uC2DC\uC791 \uC2DC\uAC01 \uBBF8\uC815, \uD655\uC815\uB418\uBA74 \uC54C\uB824 \uB4DC\uB9B4\uAC8C\uC694</p>`).join("")}
`}let ro=[{id:"all",t:"\uC804\uCCB4"},{id:"overtake",t:"\uCD94\uC6D4 \uD3EC\uC778\uD2B8",f:e=>e.tags.includes("overtake")},{id:"start",t:"\uCD9C\uBC1C\xB7\uD53C\uD2B8",f:e=>e.tags.includes("start")},{id:"podium",t:"\uD3EC\uB514\uC6C0",f:e=>e.tags.includes("podium")},{id:"stage",t:"\uBB34\uB300\uC640 \uAC00\uAE4C\uC6B4",sort:e=>Zt(e,ut)[0].w.d},{id:"mrt",t:Wt.near,sort:e=>Zt(e,kt)[0].w.d}].filter(e=>!(e.id==="stage"&&!ut.length)&&!(e.id==="mrt"&&!kt.length));function dr(e){return`<button class="seat-card" data-act="sel" data-type="spot" data-id="${e.id}">${De({arcs:e.cov,dot:e})}
    <span class="tx"><span class="lbl">\uB0B4 \uC88C\uC11D</span><b>${g(e.name)} ${de(e.zone)}</b><span class="m">${e.turns.map(a=>a+"\uBC88").join("\xB7")} \uCF54\uB108 \xB7 \uC57D ${e.covLen}m \uAD6C\uAC04\uC774 \uBCF4\uC5EC\uC694</span></span>${i("next")}</button>`}function pr(e){let a=ro.find(x=>x.id===m.intent)||ro[0],o=Z.slice();a.f&&(o=o.filter(a.f)),a.sort?o.sort((x,l)=>a.sort(x)-a.sort(l)):o.sort((x,l)=>{let w=ye(x.zone)===!1,B=ye(l.zone)===!1;return w===B?0:w?1:-1});let s=m.seat&&Nt["spot:"+m.seat],p="";return p+=`<div class="sec"><div class="intents" data-keep="intents" role="toolbar" aria-label="\uAD00\uB78C \uBAA9\uC801">${ro.map(x=>`<button class="chip" data-act="intent" data-id="${x.id}" aria-pressed="${x.id===a.id}">${x.t}</button>`).join("")}</div></div>`,p+=`<div class="sec" style="margin-top:18px">${Lt(a.id==="all"?"\uAD00\uB78C\uC11D":a.t,`${o.length}\uACF3`)}<div class="grp">`+o.map(x=>{let l=ye(x.zone)===!1,w=m.me?$e(m.me,x):null,B="";if(a.id==="stage"){let O=Zt(x,ut)[0];B=`<b>${g(O.o.short||O.o.name)} \uB3C4\uBCF4 ${O.w.m}\uBD84</b> \xB7 `}else if(a.id==="mrt"){let O=Zt(x,kt)[0];B=`<b>${g(O.o.name)}${Wt.suffix} \uB3C4\uBCF4 ${O.w.m}\uBD84</b> \xB7 `}return`<button class="spot${l?" lock":""}" data-act="sel" data-type="spot" data-id="${x.id}">${De({arcs:x.cov,dot:x})}
      <span class="tx"><span class="nm">${g(x.name)} ${de(x.zone)}${m.seat===x.id?'<span class="st next">\uB0B4 \uC88C\uC11D</span>':""}</span><p>${B}${g(x.desc)}</p></span>
      ${w?`<span class="rt"><b>${w.m}\uBD84</b>\uB3C4\uBCF4</span>`:`<span class="rt tns" aria-label="${x.turns.map(O=>O+"\uBC88").join(", ")} \uCF54\uB108">${x.turns.map(O=>`<i>${O}</i>`).join("")}</span>`}</button>`}).join("")+"</div></div>",m.me||(p+=`<button class="hint" style="margin-top:12px" data-act="place">${i("locate")}<span><b>\uB0B4 \uC704\uCE58 \uC9C0\uC815\uD558\uAE30</b> \xB7 \uAD00\uB78C\uC11D\uAE4C\uC9C0 \uB3C4\uBCF4 \uC2DC\uAC04\uC744 \uD568\uAED8 \uBCF4\uC5EC\uB4DC\uB824\uC694</span>${i("next")}</button>`),p}function fr(e){let a=m.planDay==null?Ho():m.planDay,o=m.seat&&Nt["spot:"+m.seat],s=`<div class="sec">${o?dr(o):`<div class="seat-card"><span class="ic">${i("ticket")}</span><span class="tx"><span class="lbl">\uB0B4 \uD2F0\uCF13</span><b>${jt()?g(jt().name):"\uD2F0\uCF13 \uBBF8\uC120\uD0DD"}</b><span class="m">${jt()&&jt().zones?"\uC9C0\uC815\uC11D \uC5C6\uC74C \xB7 "+(jt().zones.every(l=>typeof l=="number")?"Zone "+jt().zones.join("\xB7"):jt().zones.map(Re).join("\xB7")):jt()&&jt().planSub?g(jt().planSub):"\uD2F0\uCF13\uC744 \uACE0\uB974\uBA74 \uB4E4\uC5B4\uAC08 \uC218 \uC788\uB294 \uACF3\uC744 \uD45C\uC2DC\uD574\uC694"}</span></span><button class="btn sm ghost" data-act="ticket">\uBCC0\uACBD</button></div>`}</div>`;s+=`<div class="sec" style="margin-top:18px">${Wo(a,"pday")}</div>`;let p=Bt.filter(l=>l.day===a&&m.saved.has(l.id));if(!p.length){let l=Bt.some(w=>w.kind==="track"&&w.series==="f1"&&!m.saved.has(w.id));return s+`<div class="sec" style="margin-top:18px"><div class="empty">${ht()}<b>${Y(a)}\uC5D0 \uB2F4\uC740 \uC77C\uC815\uC774 \uC5C6\uC5B4\uC694</b>\u2606\uB97C \uB20C\uB7EC \uB2F4\uC73C\uBA74 \uC774\uB3D9 \uC2DC\uAC04\uACFC<br>\uACB9\uCE58\uB294 \uC77C\uC815\uC744 \uD568\uAED8 \uCC59\uACA8\uB4DC\uB824\uC694.
      <div class="acts">${l?'<button class="btn pri" data-act="saveF1">F1 \uC138\uC158 \uBAA8\uB450 \uB2F4\uAE30</button>':""}<button class="btn" data-act="tab" data-id="sched">\uC77C\uC815 \uBCF4\uAE30</button></div></div></div>`}s+=`<div class="sec" style="margin-top:22px">${Lt(`${p.length}\uAC1C \uC77C\uC815`,"\uD604\uC9C0 \uC2DC\uAC01")}<div class="grp">`;let x=Uo(p,e);return p.forEach((l,w)=>{if(w>0){let B=p[w-1],O=(l.s-B.e)/Q,W=Ze(B),S=Ze(l),bt=W&&S&&W!==S?$e(W,S):null,wt,_e=!1;O<0?(wt=`${i("warn","s")} ${J(-O)} \uACB9\uCCD0\uC694 \xB7 \uD558\uB098\uB97C \uACE8\uB77C\uC57C \uD574\uC694`,_e=!0):bt&&bt.m>O?(wt=`${i("warn","s")} \uC774\uB3D9 ${bt.m}\uBD84\uC774 \uD544\uC694\uD55C\uB370 ${J(O)}\uBFD0\uC774\uC5D0\uC694`,_e=!0):bt?wt=`${i("walk","s")} \uC774\uB3D9 ${bt.m}\uBD84${bt.cr?" \xB7 \uD2B8\uB799 \uD6A1\uB2E8 \uD3EC\uD568":""} \xB7 \uC5EC\uC720 ${J(O-bt.m)}`:wt=`${i("clock","s")} ${O?J(O)+" \uC26C\uB294 \uC2DC\uAC04":"\uBC14\uB85C \uC774\uC5B4\uC11C"}`,s+=`<div class="pl-con${_e?" warn":""}">${wt}</div>`}s+=ma(l,e,{nextId:x})}),s+='</div><p class="note">\uC774\uB3D9 \uC2DC\uAC04\uC740 \uC9C1\uC120 \uAC70\uB9AC \uAE30\uC900 \uC608\uC0C1\uCE58\uC608\uC694.</p></div>',s}function Ko(){return m.stack.length?`<div class="dt-nav"><button class="bk" data-act="back">${i("back")}\uB4A4\uB85C</button></div>`:""}let qa=`<button class="dt-x" data-act="close" aria-label="\uB2EB\uAE30">${i("x")}</button>`,Mn="";function io(e,a){if(e==null)return"";let o=ye(e);if(o===null){let s=d.zoneNote&&d.zoneNote[e];return s?`<div class="acc">${i("ticket")}<span>${s}</span></div>`:""}return o?"":`<div class="acc no">${i("lock")}<span>${Re(e)} \uC785\uC7A5 \uD2F0\uCF13\uC774 \uC788\uC5B4\uC57C \uB4E4\uC5B4\uAC08 \uC218 \uC788\uC5B4\uC694</span></div>`}function hn(e){if(m.me){let a=$e(m.me,e);return`<button class="tile pri" data-act="route">${i("walk")}\uB3C4\uBCF4 ${a.m}\uBD84<small>${Math.round(a.d)}m \uC9C1\uC120${a.cr?" \xB7 \uD6A1\uB2E8 \uD3EC\uD568":""}</small></button>`}return`<button class="tile" data-act="place">${i("locate")}\uB0B4 \uC704\uCE58<small>\uC9C0\uC815\uD558\uBA74 \uB3C4\uBCF4 \uC2DC\uAC04</small></button>`}function Rn(e,a,o,s){let p=Zt(e,a,1)[0];return`<button class="tile" data-act="sel" data-type="${o}" data-id="${p.o.id}">${i(o==="mrt"?Wt.icon||"train":o==="gate"?"gate":"music")}${g(p.o.short||p.o.name)}<small>${s} \xB7 ${p.w.m}\uBD84</small></button>`}function lo(e,a,o,s){let p=Zt(e,a,1)[0];return`<button class="gi" data-act="sel" data-type="${s}" data-id="${p.o.id}"><span class="k">${o}</span><span class="v">${g(p.o.short||p.o.name)}${s==="gate"?" \uAC8C\uC774\uD2B8":""}${s==="mrt"?" "+p.o.codes.map(x=>`<span class="mrt-c">${x}</span>`).join(" "):""}<small>\uB3C4\uBCF4 \uC57D ${p.w.m}\uBD84</small></span>${i("next","go")}</button>`}function mr(e,a){if(e.type==="search")return wr(a);if(e.type==="item")return yr(he[e.id],a);let o=Nt[e.type+":"+e.id];return Ko()+{spot:ur,stage:hr,gate:xr,mrt:vr,village:br,turn:gr}[e.type](o,a)}function ur(e,a){let o=m.seat===e.id,s=Va(a),p=`<div class="pc-hd"><div class="kicker">${i("seat","s")}${e.kind||"\uADF8\uB79C\uB4DC\uC2A4\uD0E0\uB4DC"}${e.zone!=null?" \xB7 "+de(e.zone):""}${o?'<span class="st next">\uB0B4 \uC88C\uC11D</span>':""}</div><h3>${g(e.name)}</h3>${qa}</div>`;return p+=`<div class="tiles" style="--n:2">${hn(e)}<button class="tile" data-act="${o?"unseat":"seat"}" data-id="${e.id}" aria-pressed="${o}">${i(o?"check":"seat")}${o?"\uB0B4 \uC790\uB9AC":"\uB0B4 \uC790\uB9AC\uB85C"}<small>${o?"\uB20C\uB7EC\uC11C \uD574\uC81C":"\uCD9C\uBC1C \uC2DC\uAC01 \uACC4\uC0B0"}</small></button></div>`,n.seatView&&se[e.id]&&(p+=`<button class="btn pri" style="width:100%;margin-top:10px" data-act="seatview" data-id="${e.id}">\uC790\uB9AC\uC5D0\uC11C \uBCF4\uAE30</button>`),p+=io(e.zone,"\uC774 \uAD6C\uC5ED\uC5D0 \uC785\uC7A5"),p+=`<div class="pc-map">${De({arcs:e.cov,dot:e,live:!!(s&&!be(s))})}<div class="tx"><span class="lbl">\uBCF4\uC774\uB294 \uAD6C\uAC04 \xB7 \uCD94\uC815</span><b>\uC57D ${e.covLen}m</b><div class="tcs">${e.turns.map(x=>`<button class="tchip" data-act="sel" data-type="turn" data-id="${x}" aria-label="${x}\uBC88 \uCF54\uB108 \uBCF4\uAE30">T${x}</button>`).join("")}</div></div></div>`,p+=`<p class="desc">${g(e.desc)}</p>`,p+=`<div class="sec" style="margin-top:22px">${Lt("\uAC00\uB294 \uAE38")}<div class="grp kv">${Et.length?lo(e,Et,"\uAC8C\uC774\uD2B8","gate"):""}${kt.length?lo(e,kt,Wt.short,"mrt"):""}${ut.length?lo(e,ut,"\uAC00\uAE4C\uC6B4 \uBB34\uB300","stage"):""}</div></div>`,p+=Mn,p}function hr(e,a){let o=dn(e.id,a),s=`<div class="pc-hd"><div class="kicker">${i("music","s")}\uBB34\uB300${e.zone!=null?" \xB7 "+de(e.zone):""}${o?'<span class="st live">\uC9C4\uD589 \uC911</span>':""}</div><h3>${g(e.name)}</h3>${qa}</div>`;s+=`<div class="tiles">${hn(e)}${Et.length?Rn(e,Et,"gate","\uAC8C\uC774\uD2B8"):""}${kt.length?Rn(e,kt,"mrt",Wt.short):""}</div>`,s+=io(e.zone),e.desc&&(s+=`<p class="desc">${g(e.desc)}</p>`);let p=Mt(e.id);if(p&&(s+=`<div class="sec" style="margin-top:22px">${Lt("\uB77C\uC778\uC5C5",p.days)}<div class="grp">${p.acts.map(x=>`<div class="row"><div class="main" style="min-height:54px"><span class="bar"></span><span class="tx"><b>${g(x)}</b><span class="m">${g(p.name)}</span></span><span class="tm" style="font-size:12px;font-weight:600;color:var(--text3)">\uC2DC\uC791 \uC2DC\uAC01 \uBBF8\uC815</span></div></div>`).join("")}</div><p class="note">\uC2DC\uC791 \uC2DC\uAC01\uC774 \uD655\uC815\uB418\uBA74 \uC54C\uB824 \uB4DC\uB9B4\uAC8C\uC694.</p></div>`),!p||Bt.some(x=>x.kind==="act"&&x.stage===e.id)){let x=Bt.filter(O=>O.kind==="act"&&O.stage===e.id),l=Uo(x,a),w=h(a);(w<0||w>ve-1?qe:[w].concat(qe.filter(O=>O>w),qe.filter(O=>O<w))).forEach(O=>{let W=x.filter(S=>S.day===O);W.length&&(s+=`<div class="sec" style="margin-top:22px">${Lt(Y(O),O===w?"\uC624\uB298, \uD604\uC9C0 \uC2DC\uAC01":O<w?"\uC9C0\uB09C \uACF5\uC5F0":"\uD604\uC9C0 \uC2DC\uAC01")}<div class="grp">${W.map(S=>ma(S,a,{meta:ge(S,a)==="live"?`\uC885\uB8CC\uAE4C\uC9C0 ${J((S.e-a)/Q)}`:S.open?"\uB05D\uB098\uB294 \uC2DC\uAC01 \uBBF8\uBC1C\uD45C":(S.approx?"\uC57D ":"")+J((S.e-S.s)/Q),nextId:l,noWalk:!0,noLock:!0})).join("")}</div></div>`)})}return s+Mn}function xr(e,a){let o=`<div class="pc-hd"><div class="kicker">${i("gate","s")}\uC785\uC7A5 \uAC8C\uC774\uD2B8${e.side!=null?` \xB7 <span class="zb">${_t(e.side)} \uCABD</span>`:""}</div><h3>${g(e.gname)} \uAC8C\uC774\uD2B8</h3>${qa}</div>`;o+=`<div class="tiles" style="--n:${kt.length?2:1}">${hn(e)}${kt.length?Rn(e,kt,"mrt",Wt.short):""}</div>`;{let p=d.gateDesc(e);p&&(o+=`<p class="desc">${p}</p>`)}let s=Zt(e,Z,3);return o+=`<div class="sec" style="margin-top:22px">${Lt("\uAC00\uAE4C\uC6B4 \uAD00\uB78C\uC11D")}<div class="grp">${s.map(p=>`<button class="spot${ye(p.o.zone)===!1?" lock":""}" data-act="sel" data-type="spot" data-id="${p.o.id}">${De({arcs:p.o.cov,dot:p.o})}<span class="tx"><span class="nm">${g(p.o.name)} ${de(p.o.zone)}</span><p>${p.o.turns.map(x=>x+"\uBC88").join("\xB7")} \uCF54\uB108</p></span><span class="rt"><b>${p.w.m}\uBD84</b>\uB3C4\uBCF4</span></button>`).join("")}</div></div>`+Mn,o}function vr(e,a){let o=`<div class="pc-hd"><div class="kicker">${i(Wt.icon||"train","s")}${Wt.kicker}${e.codes.length?" \xB7 ":""}${e.codes.map(p=>`<span class="mrt-c">${p}</span>`).join(" ")}</div><h3>${g(e.name)}</h3>${qa}</div>`,s=Zt(e,Et,2);return o+=`<div class="tiles" style="--n:1">${hn(e)}</div>`,o+=`<div class="sec" style="margin-top:22px">${Lt("\uAC00\uAE4C\uC6B4 \uAC8C\uC774\uD2B8")}<div class="grp kv">${s.map(p=>`<button class="gi" data-act="sel" data-type="gate" data-id="${p.o.id}"><span class="k">${p.o.side!=null?_t(p.o.side)+" \uCABD":p.o.n?lt(p.o.n)+" \uAC8C\uC774\uD2B8":"\uAC8C\uC774\uD2B8"}</span><span class="v">${g(p.o.gname)} \uAC8C\uC774\uD2B8<small>\uB3C4\uBCF4 \uC57D ${p.w.m}\uBD84</small></span>${i("next","go")}</button>`).join("")}</div></div>`,(e.note||Wt.note)&&(o+=`<p class="note">${g(e.note||Wt.note)}</p>`),o+=Mn,o}function br(e,a){let o=`<div class="pc-hd"><div class="kicker">${i("village","s")}${g(e.label||d.village.label)}${e.zone!=null?" \xB7 "+de(e.zone):""}</div><h3>${g(e.name)}</h3>${qa}</div>`;return o+=`<div class="tiles">${hn(e)}${ut.length?Rn(e,ut,"stage","\uBB34\uB300"):""}${Et.length?Rn(e,Et,"gate","\uAC8C\uC774\uD2B8"):""}</div>`,o+=io(e.zone)+(e.desc||d.village.desc?`<p class="desc">${g(e.desc||d.village.desc)}</p>`:"")+Mn,o}function gr(e,a){let o=Z.filter(p=>p.turns.includes(e.n)),s=`<div class="pc-hd"><div class="kicker">${i("flag","s")}\uCF54\uB108${e.ot?' \xB7 <span class="st next">\uCD94\uC6D4 \uD3EC\uC778\uD2B8</span>':""}</div><h3>${e.n}\uBC88 \uCF54\uB108</h3>${qa}</div>`;return s+=`<div class="pc-map">${De({turn:e.n})}<div class="tx"><span class="lbl">\uCD9C\uBC1C\uC120\uC5D0\uC11C</span><b>${(e.s/1e3).toFixed(2)} km</b></div></div>`,s+=`<div class="sec" style="margin-top:22px">${Lt("\uC774 \uCF54\uB108\uAC00 \uBCF4\uC774\uB294 \uAD00\uB78C\uC11D",`${o.length}\uACF3`)}`,s+=o.length?`<div class="grp">${o.map(p=>{let x=m.me?$e(m.me,p):null;return`<button class="spot${ye(p.zone)===!1?" lock":""}" data-act="sel" data-type="spot" data-id="${p.id}">${De({arcs:p.cov,dot:p})}<span class="tx"><span class="nm">${g(p.name)} ${de(p.zone)}</span><p>${g(p.desc)}</p></span><span class="rt">${x?`<b>${x.m}\uBD84</b>\uB3C4\uBCF4`:""}</span></button>`}).join("")}</div>`:`<div class="empty" style="padding:22px 16px">${d.turnEmpty}</div>`,s+"</div>"}function yr(e,a){let o=ge(e,a),s=Ze(e),p=Ce(e),x=m.saved.has(e.id),l=e.kind==="act"?Nt["stage:"+e.stage]:null,w=Ko();w+=`<div class="pc-hd"><div class="kicker">${e.kind==="track"?Gt(e):`${i("music","s")}${g(l.short||l.name)}`}${o==="live"?'<span class="st live">\uC9C4\uD589 \uC911</span>':o==="past"?'<span class="st done">\uC885\uB8CC</span>':""}</div><h3>${g(e.title)}</h3>${e.kind==="track"&&e.note?`<p>${g(e.note)}</p>`:""}${qa}</div>`,w+=`<div class="sec" style="margin-top:18px"><div class="hero ${o==="live"?"live":""}" style="padding:16px 18px">
    <div class="main" style="margin-top:0"><div><span class="lbl">${Pa(e.day)}</span>${e.approx?`<span class="tz"><span style="font-size:.42em;font-weight:600;color:var(--text2);margin:.6em .25em 0 0;letter-spacing:0">\uC57D</span>${R(e.s)}<small>${St}</small></span>`:fe(e.s)}</div>
      ${e.kind==="track"?De({live:o==="live",arcs:s?s.cov:[],dot:s}):""}</div>
    ${o==="live"?`<div class="prog"><i style="width:${((a-e.s)/(e.e-e.s)*100).toFixed(1)}%"></i></div>`:""}
    <div class="stats">${Sa(o==="live"?"\uC885\uB8CC\uAE4C\uC9C0":o==="past"||o==="open"?"\uC0C1\uD0DC":"\uC2DC\uC791\uAE4C\uC9C0",o==="live"?J((e.e-a)/Q):o==="past"?"\uC885\uB8CC":o==="open"?"\uC2DC\uC791\uD568":st(e.s,a).replace(" \uB4A4",""))}${e.open?Sa("\uB05D\uB098\uB294 \uC2DC\uAC01","\uBBF8\uBC1C\uD45C"):Sa("\uB05D\uB098\uB294 \uC2DC\uAC01",(e.endMax?"\uCD5C\uB300 ":"")+R(e.e),St)}${Sa("\uD55C\uAD6D \uC2DC\uAC04",`${dt(e.s)}`)}</div>
  </div></div>`;let B=e.kind==="act"?`<button class="tile" data-act="sel" data-type="stage" data-id="${l.id}">${i("music")}${g(l.short||l.name)}<small>\uC9C0\uB3C4\uC5D0\uC11C \uBCF4\uAE30</small></button>`:s?`<button class="tile" data-act="sel" data-type="spot" data-id="${s.id}">${i("seat")}${g(s.name)}<small>\uB0B4 \uC790\uB9AC</small></button>`:`<button class="tile" data-act="tab" data-id="guide">${i("seat")}\uC790\uB9AC \uACE0\uB974\uAE30<small>\uAD00\uB78C \uAC00\uC774\uB4DC</small></button>`,O=e.kind==="act"?l:s;w+=`<div class="tiles">${o!=="past"?`<button class="tile ${x?"":"pri"}" data-act="save" data-id="${e.id}" aria-pressed="${x}">${i(x?"check":"bell")}${x?"\uB2F4\uC558\uC5B4\uC694":"\uB0B4 \uACC4\uD68D\uC5D0 \uB2F4\uAE30"}<small>30\uBD84 \uC804 \uC54C\uB9BC</small></button>`:""}${B}${O?hn(O).replace("tile pri","tile"):""}</div>`,p&&(w+=`<div class="acc no">${i("lock")}<span>\uC774 \uBB34\uB300\uB294 ${Re(l.zone)} \uD2F0\uCF13\uC774 \uC788\uC5B4\uC57C \uB4E4\uC5B4\uAC08 \uC218 \uC788\uC5B4\uC694</span></div>`);let W=Bt.filter(S=>S.id!==e.id&&m.saved.has(S.id)&&S.s<e.e&&S.e>e.s);return W.length&&(w+=`<div class="acc warn">${i("warn")}<span>\uB2F4\uC544 \uB454 \uC77C\uC815\uACFC \uC2DC\uAC04\uC774 \uACB9\uCCD0\uC694 \xB7 ${W.map(S=>`<b>${g(S.title)}</b> ${R(S.s)}\u2013${R(S.e)}`).join(", ")}</span></div>`),w}function wr(e){let a=m.q.trim().toLowerCase(),o=`<div class="dt-nav"><button class="bk" data-act="close">${i("back")}\uB2EB\uAE30</button></div>
    <label class="sbox">${i("search")}<input id="q" type="search" placeholder="${g(d.searchPh)}" value="${g(m.q)}" autocomplete="off" enterkeyhint="search" aria-label="\uAC80\uC0C9">${m.q?`<button class="clr" data-act="q" data-id="" aria-label="\uC9C0\uC6B0\uAE30">${i("x","s")}</button>`:""}</label>`;if(!a)return o+`<div class="sgrp">${Lt("\uBE60\uB978 \uCC3E\uAE30")}<div class="qchips">${d.quick.map(S=>`<button class="chip" data-act="q" data-id="${g(S)}">${g(S)}</button>`).join("")}</div></div>`;let s=S=>S.toLowerCase().includes(a),p=Bt.filter(S=>s(S.title)||S.en&&s(S.en)),x=[].concat(Z.filter(S=>s(S.name)),ut.filter(S=>s(S.name)),Et.filter(S=>s(S.gname)||s(S.gname+" \uAC8C\uC774\uD2B8")),kt.filter(S=>s(S.name)||S.codes.some(bt=>s(bt))),Ft.filter(S=>s(S.name)||s(String(S.label||d.village.label).toLowerCase())||s("\uBE4C\uB9AC\uC9C0"))),l=a.match(/^t?(\d{1,2})(번)?( ?코너)?$/),w=l&&Nt["turn:"+ +l[1]]?[Nt["turn:"+ +l[1]]]:[],B=Vt.map(S=>({b:S,a:S.acts.filter(bt=>s(bt))})).filter(S=>S.a.length);if(!p.length&&!x.length&&!w.length&&!B.length)return o+`<div class="sgrp"><div class="empty">${ht()}<b>\uCC3E\uB294 \uACB0\uACFC\uAC00 \uC5C6\uC5B4\uC694</b>\uC601\uBB38 \uC774\uB984\uC73C\uB85C\uB3C4 \uAC80\uC0C9\uD574 \uBCF4\uC138\uC694.</div></div>`;p.length&&(o+=`<div class="sgrp">${Lt("\uC77C\uC815","\uD604\uC9C0 \uC2DC\uAC01")}<div class="grp">${p.slice(0,12).map(S=>ma(S,e,{showDay:!0})).join("")}</div></div>`),B.forEach(({b:S,a:bt})=>{o+=`<div class="sgrp">${Lt(g(S.name))}<div class="grp"><button class="spot" data-act="sel" data-type="stage" data-id="${S.stage}"><span class="ic rd">${i("music")}</span><span class="tx"><span class="nm">${bt.map(g).join(", ")}</span><p>${g(S.name)} \xB7 ${S.days} \xB7 \uC2DC\uC791 \uC2DC\uAC01 \uBBF8\uC815</p></span></button></div></div>`});let O={spot:"seat",stage:"music",gate:"gate",mrt:Wt.icon||"train",village:"village"},W={spot:"\uADF8\uB79C\uB4DC\uC2A4\uD0E0\uB4DC",stage:"\uBB34\uB300",gate:"\uAC8C\uC774\uD2B8",mrt:Wt.layer,village:d.village.label,turn:"\uCF54\uB108"};return(x.length||w.length)&&(o+=`<div class="sgrp">${Lt("\uC7A5\uC18C")}<div class="grp">${x.concat(w).map(S=>`<button class="spot" data-act="sel" data-type="${S.type}" data-id="${S.id}">${S.type==="spot"?De({arcs:S.cov,dot:S}):S.type==="turn"?De({turn:S.n}):`<span class="ic ${S.type==="stage"?"rd":""}">${i(O[S.type])}</span>`}<span class="tx"><span class="nm">${g(S.type==="gate"?S.gname:S.name)}${S.type==="gate"?" \uAC8C\uC774\uD2B8":""}${S.zone?" "+de(S.zone):""}</span><p>${S.type==="spot"&&S.kind?S.kind:W[S.type]}</p></span><span class="rt">${m.me?`<b>${$e(m.me,S).m}\uBD84</b>\uB3C4\uBCF4`:""}</span></button>`).join("")}</div></div>`),o}la.addEventListener("input",e=>{e.target.id==="q"&&(m.q=e.target.value,F())});function Go(e){m.saved.has(e)?m.saved.delete(e):m.saved.add(e),z.set("saved",[...m.saved]);let a=he[e];if(m.saved.has(e)){let o=Bt.find(s=>s.id!==e&&m.saved.has(s.id)&&s.s<a.e&&s.e>a.s);za(o?"warn":"bell",`<span class="lbl">\uB0B4 \uC77C\uC815</span><b>${g(a.title)} \xB7 \uB2F4\uC558\uC5B4\uC694</b><span>${o?`\uB2F4\uC544 \uB454 \uC77C\uC815\uACFC \uACB9\uCCD0\uC694 \xB7 ${g(o.title)} ${R(o.s)} ${St}`:`${Y(a.day)} ${R(a.s)} ${St} \xB7 30\uBD84 \uC804\uC5D0 \uC54C\uB824\uB4DC\uB824\uC694`}</span>`,`<button class="btn sm ghost" data-act="goplan" data-id="${a.day}">\uBCF4\uAE30</button>`)}uo(),F()}function jo(e){m.detail=null,m.stack=[],m.tab=e,m.sel&&(m.sel=null,je(),ea()),m.sheet==="peek"&&sa("half"),F(!0)}function Yo(e){let a=e.target.closest("[data-act]");if(!a)return;let o=a.dataset.act,s=a.dataset.id;switch(e.stopPropagation(),o){case"sel":ja(a.dataset.type,s,{});break;case"item":m.sel=null,je(),ea(),mn({type:"item",id:s});break;case"save":Go(s);break;case"tab":wa(),jo(s);break;case"goplan":m.planDay=+s,Fn(),jo("plan");break;case"back":oo();break;case"close":m.detail=null,m.stack=[],m.sel=null,je(),ea(),F(!0);break;case"intent":m.intent=s,F(!0);break;case"sday":m.schedDay=+s,F(!0);break;case"pday":m.planDay=+s,F(!0);break;case"seat":m.seat=s,z.set("seat",s),je(),F(),Sn(),za("check",`<span class="lbl">\uB0B4 \uC88C\uC11D</span><b>${g(Nt["spot:"+s].name)} \xB7 \uB0B4 \uC790\uB9AC\uB85C \uC9C0\uC815\uD588\uC5B4\uC694</b><span>\uCD9C\uBC1C \uC2DC\uAC01\uACFC \uC774\uB3D9 \uC2DC\uAC04\uC744 \uC774 \uC790\uB9AC \uAE30\uC900\uC73C\uB85C \uACC4\uC0B0\uD574\uC694</span>`);break;case"unseat":m.seat=null,z.set("seat",null),je(),F(),Sn();break;case"place":Fn(),wa(),Oa();break;case"route":if(m.sel){let p=Nt[m.sel.type+":"+m.sel.id];Er([m.me,p])}break;case"ticket":xn();break;case"demo":_n();break;case"seatview":n.seatView(se[s]);break;case"saveF1":{let p=Bt.filter(x=>x.kind==="track"&&x.series==="f1");p.forEach(x=>m.saved.add(x.id)),z.set("saved",[...m.saved]),uo(),F(!0),za("bell",`<span class="lbl">\uB0B4 \uC77C\uC815</span><b>F1 \uC138\uC158 ${p.length}\uAC1C\uB97C \uB2F4\uC558\uC5B4\uC694</b><span>\uC2DC\uC791 30\uBD84 \uC804\uC5D0 \uC54C\uB824\uB4DC\uB824\uC694</span>`);break}case"q":if(m.q=s,F(),!s){let p=c("#q");p&&p.focus()}break}}function Er(e){let a=He(),o=1e9,s=1e9,p=-1e9,x=-1e9;e.forEach(B=>{o=Math.min(o,B.x),s=Math.min(s,B.y),p=Math.max(p,B.x),x=Math.max(x,B.y)});let l=70,w=v(Math.min((a.x1-a.x0-l*2)/Math.max(60,p-o),(a.y1-a.y0-l*2)/Math.max(60,x-s)),V.kMin,V.kMax);ft({k:w,tx:(a.x0+a.x1)/2-(o+p)/2*w,ty:(a.y0+a.y1)/2-(s+x)/2*w},!0)}la.addEventListener("click",Yo),c("#toast").addEventListener("click",Yo),la.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&e.target.matches('[role="button"][data-act]')&&(e.preventDefault(),e.target.click())});let co=0;function za(e,a,o,s){let p=c("#toast");p.innerHTML=`<div class="tst glass"><span class="ti ${e==="clock"?"sg":""}">${i(e,"s")}</span><div class="tx">${a}</div>${o||""}<button class="x" data-x aria-label="\uC54C\uB9BC \uB2EB\uAE30">${i("x","s")}</button></div>`,p.classList.add("on"),clearTimeout(co),co=setTimeout(Fn,s||5200),p.querySelector("[data-x]").onclick=Fn}function Fn(){c("#toast").classList.remove("on")}let Za=c("#modal"),ze=c("#dlg"),Pn=null;function po(e){Bn(),Pn=document.activeElement,ze.innerHTML='<div class="gp"><span></span></div>'+e,Za.classList.add("on"),Za.setAttribute("aria-hidden","false"),ze.setAttribute("tabindex","-1"),ze.scrollTop=0,setTimeout(()=>{(ze.querySelector("[autofocus]")||ze).focus({preventScroll:!0})},30)}function wa(){Za.classList.contains("on")&&(Za.classList.remove("on"),Za.setAttribute("aria-hidden","true"),Pn&&Pn.focus&&Pn.focus())}Za.addEventListener("click",e=>{e.target.matches("[data-close]")&&(m.ticket||Nn("none"),wa())}),M(document,"keydown",e=>{if(e.key!=="Escape"||!n.active())return;e.stopImmediatePropagation();let a=c("#splash");a&&!a.hidden||(c("#layerpop").classList.contains("on")?Bn():Za.classList.contains("on")?(m.ticket||Nn("none"),wa()):m.placing?kn():m.detail?(m.detail=null,m.stack=[],m.sel=null,je(),ea(),F(!0)):n.exit())},!0);function xn(e){let a=m.ticket;po(`<h3>${e?"\uC5B4\uB5A4 \uD2F0\uCF13\uC73C\uB85C \uAC00\uC138\uC694?":"\uB0B4 \uD2F0\uCF13"}</h3><p class="sub">${g(d.ticketSub)}</p>
    <div class="grp opts" role="radiogroup" aria-label="\uD2F0\uCF13">${Ea.map(o=>`<button class="opt" role="radio" aria-checked="${a===o.id}" data-tk="${o.id}"><span class="tx"><b>${g(o.name)}${o.zl?` <span class="zb">${o.zl==="ALL"?"ALL ZONES":o.badge||(o.zones&&$t&&$t[o.zones[0]]?$t[o.zones[0]].badge:o.zl.replace("Z","ZONE "))}</span>`:""}</b><span>${g(o.sub)}</span></span><span class="rd"></span></button>`).join("")}</div>
    ${d.ticketNote?`<p class="note">${g(d.ticketNote)}</p>`:""}`),$("[data-tk]",ze).forEach(o=>o.onclick=()=>{$("[data-tk]",ze).forEach(s=>s.setAttribute("aria-checked",String(s===o))),setTimeout(()=>{Nn(o.dataset.tk),wa()},160)})}function Nn(e){let a=m.ticket;m.ticket=e,z.set("ticket",e);let o=jt();m.seat=o?o.seat:null,z.set("seat",m.seat),Sn(),je(),F(!0),n.onTicket(o?{id:o.id,name:o.name,zl:o.zl}:null),a!==e&&o&&za("ticket",`<span class="lbl">\uD2F0\uCF13</span><b>${g(o.name)}</b><span>${o.zones?"\uC790\uBB3C\uC1E0\uAC00 \uBD99\uC740 \uACF3\uC740 \uC774 \uD2F0\uCF13\uC73C\uB85C \uB4E4\uC5B4\uAC08 \uC218 \uC5C6\uC5B4\uC694":o.toast||"\uBAA8\uB4E0 \uC7A5\uC18C\uB97C \uC81C\uD55C \uC5C6\uC774 \uBCF4\uC5EC\uC918\uC694"}</span>`)}c("#b-ticket").onclick=()=>xn(),c("#b-ticket-d").onclick=()=>xn();let Xo=d.presets;function _n(){let e=Ue(),a=v(h(e),0,ve-1),o=Math.round((e-le-a*864e5)/Q);po(`<h3>\uB370\uBAA8 \uC2DC\uACC4</h3><p class="sub">\uB808\uC774\uC2F1 \uC704\uCF04\uB4DC\uC758 \uC6D0\uD558\uB294 \uC21C\uAC04\uC73C\uB85C \uC774\uB3D9\uD574 \uC9C0\uB3C4\uC640 \uC77C\uC815\uC774 \uC5B4\uB5BB\uAC8C \uBC14\uB00C\uB294\uC9C0 \uBCFC \uC218 \uC788\uC5B4\uC694.</p>
    <div class="big-t"><span class="tz" id="dm-t">${R(e)}<small>${St}</small></span><span class="d" id="dm-d">${Y(a)}</span></div>
    <div class="seg" style="margin-top:16px" role="tablist" aria-label="\uB0A0\uC9DC">${qt.map((x,l)=>`<button role="tab" aria-selected="${l===a}" data-dd="${l}"><span class="dt">${x.d}</span>${x.w}</button>`).join("")}</div>
    <input class="rng" id="dm-r" type="range" min="${d.demoRange[0]}" max="${d.demoRange[1]}" step="5" value="${v(o,d.demoRange[0],d.demoRange[1])}" aria-label="\uC2DC\uAC01 (${St})">
    <div class="rng-l">${[0,1,2,3].map(x=>{let l=d.demoRange[0]+Math.round((d.demoRange[1]+1-d.demoRange[0])*x/3);return`<span>${String(Math.floor(l/60)).padStart(2,"0")}:${String(l%60).padStart(2,"0")}</span>`}).join("")}</div>
    <div class="sh"><h2>\uBC14\uB85C \uAC00\uAE30</h2></div>
    <div class="pre">${Xo.map((x,l)=>`<button data-pre="${l}"><b>${qt[x.d].w} ${x.t} <span style="font-size:12px;font-weight:500;color:var(--text3)">${St}</span></b>${g(x.l)}</button>`).join("")}</div>
    <div class="sh"><h2>\uC2DC\uACC4 \uC18D\uB3C4</h2></div>
    <div class="seg" role="tablist" aria-label="\uC2DC\uACC4 \uC18D\uB3C4">${[[0,"\uC815\uC9C0"],[1,"\uC2E4\uC81C \uC18D\uB3C4"],[60,"60\uBC30"]].map(([x,l])=>`<button role="tab" aria-selected="${ke.demo&&ke.speed===x}" data-sp="${x}">${l}</button>`).join("")}</div>
    <div class="acts"><button class="btn flex" data-real>\uC2E4\uC81C \uC2DC\uAC01\uC73C\uB85C</button><button class="btn pri flex" data-close-dlg>\uC644\uB8CC</button></div>`);let s=a,p=()=>{let x=+c("#dm-r",ze).value,l=le+s*864e5+x*Q;Qe(l,ke.demo?ke.speed:1,!0),c("#dm-t",ze).innerHTML=`${R(l)}<small>${St}</small>`,c("#dm-d",ze).textContent=Y(s)};c("#dm-r",ze).oninput=p,$("[data-dd]",ze).forEach(x=>x.onclick=()=>{s=+x.dataset.dd,$("[data-dd]",ze).forEach(l=>l.setAttribute("aria-selected",String(l===x))),p()}),$("[data-pre]",ze).forEach(x=>x.onclick=()=>{let l=Xo[+x.dataset.pre];Qe(b(l.d,l.t),ke.demo&&ke.speed?ke.speed:1,!0),m.schedDay=null,m.planDay=null,wa(),F(!0)}),$("[data-sp]",ze).forEach(x=>x.onclick=()=>{Qe(Ue(),+x.dataset.sp,!0),$("[data-sp]",ze).forEach(l=>l.setAttribute("aria-selected",String(l===x)))}),c("[data-real]",ze).onclick=()=>{m.schedDay=null,m.planDay=null,wa(),n.setReal()},c("[data-close-dlg]",ze).onclick=wa}c("#clock").onclick=_n,c("#clock-d").onclick=_n;let qo=()=>{let e=Xa(Ue());e.it?(m.sel=null,je(),ea(),mn({type:"item",id:e.it.id}),!D.matches&&m.sheet!=="full"&&sa("half")):_n()};c("#cap").onclick=qo,c("#hchip-d").onclick=qo;function Zo(){let e=(n.theme?n.theme():document.documentElement.dataset.theme)==="light"?"light":"dark";po(`<h3>${g(d.info.title)}</h3><p class="sub">${g(d.info.sub)}</p>
    <div class="sh"><h2>\uD654\uBA74 \uD14C\uB9C8</h2></div>
    <div class="seg" role="tablist" aria-label="\uD654\uBA74 \uD14C\uB9C8">${[["dark","\uB2E4\uD06C"],["light","\uB77C\uC774\uD2B8"]].map(([a,o])=>`<button role="tab" aria-selected="${e===a}" data-th="${a}">${o}</button>`).join("")}</div>
    <div class="sh"><h2>\uB370\uC774\uD130\uC640 \uC815\uD655\uB3C4</h2></div>
    <ul class="src grp">
      ${d.info.src.map(([a,o])=>`<li><b>${a}</b>${o}</li>`).join(`
      `)}
    </ul>
    <div class="acts"><button class="btn flex" data-act2="place">${i("locate")}\uB0B4 \uC704\uCE58 \uB2E4\uC2DC \uC9C0\uC815</button><button class="btn flex" data-act2="reset">\uCC98\uC74C \uC0C1\uD0DC\uB85C</button></div>
    <div class="acts" style="margin-top:8px"><button class="btn pri flex" data-close-dlg>\uB2EB\uAE30</button></div>`),$("[data-th]",ze).forEach(a=>a.onclick=()=>{let o=a.dataset.th;n.setTheme(o),$("[data-th]",ze).forEach(s=>s.setAttribute("aria-selected",String(s===a)))}),c('[data-act2="place"]',ze).onclick=()=>{wa(),Oa()},c('[data-act2="reset"]',ze).onclick=()=>{["ticket","seat","me","saved","layers","clock"].forEach(a=>z.del(a)),m.ticket=null,m.seat=null,m.me=null,m.saved=new Set,m.detail=null,m.stack=[],m.sel=null,m.tab="now",n.onTicket(null),wa(),je(),ea(),Sn(),F(!0),setTimeout(()=>xn(!0),200)},c("[data-close-dlg]",ze).onclick=wa}c("#b-info").onclick=Zo,c("#b-info-d").onclick=Zo;function Sn(){let e=jt(),a=e&&e.zones?e.zl==="ALL"?"ALL":e.zl:"",o=a.length<=4?a:"";c("#b-ticket").innerHTML=`${i("ticket")}${o?`<span class="zt">${o}</span>`:""}`,c("#b-ticket").setAttribute("aria-label","\uB0B4 \uD2F0\uCF13: "+(e?e.name:"\uC120\uD0DD \uC548 \uD568")),c("#b-ticket-d").innerHTML=i("ticket","s"),c("#b-ticket-d").setAttribute("aria-label","\uB0B4 \uD2F0\uCF13: "+(e?e.name:"\uC120\uD0DD \uC548 \uD568"))}let kr=[["spot","\uAD00\uB78C\uC11D","seat"],["stage","\uBB34\uB300","music"],["village",d.village.label,"village"],["mrt",Wt.layer,Wt.icon||"train"],["gate","\uC785\uC7A5 \uAC8C\uC774\uD2B8","gate"],["turn","\uCF54\uB108 \uBC88\uD638","flag"],["amen","\uD3B8\uC758\uC2DC\uC124","wc"]].filter(([e])=>e==="spot"||e==="turn"||e==="amen"?!0:e==="stage"?ut.length:e==="village"?Ft.length:e==="mrt"?kt.length:Et.length),Ar=d.amenLegend;function Qo(){c("#layerpop").innerHTML='<div class="hd lbl">\uC9C0\uB3C4\uC5D0 \uD45C\uC2DC</div>'+kr.map(([e,a,o])=>`<button class="tg-row" role="switch" data-ly="${e}" aria-checked="${!!m.layers[e]}">${i(o)}${a}<span class="sw"></span></button>`).join("")+(m.layers.amen&&xt&&xt.amen?`<div class="am-lg"><p>\uAC70\uB9AC \uB2E8\uACC4\uB85C \uD655\uB300\uD558\uBA74 \uC9C0\uB3C4\uC5D0 \uBCF4\uC5EC\uC694</p>${Ar.map(([e,a])=>`<span>${i(e)}${a}</span>`).join("")}</div>`:"")}c("#layerpop").addEventListener("click",e=>{let a=e.target.closest("[data-ly]");if(!a)return;let o=a.dataset.ly;if(m.layers[o]=m.layers[o]?0:1,z.set("layers",m.layers),a.setAttribute("aria-checked",String(!!m.layers[o])),o==="amen"){Qo(),ho();let s=c('#layerpop [data-ly="amen"]');s&&s.focus()}je()});function Bn(){c("#layerpop").classList.remove("on"),c("#b-layers").setAttribute("aria-expanded","false")}c("#b-layers").onclick=e=>{e.stopPropagation();let a=!c("#layerpop").classList.contains("on");c("#layerpop").classList.toggle("on",a),c("#b-layers").setAttribute("aria-expanded",String(a)),ho(),Jt()},M(document,"pointerdown",e=>{let a=e.composedPath?e.composedPath()[0]:e.target;c("#layerpop").classList.contains("on")&&!(a.closest&&a.closest("#layerpop,#b-layers"))&&Bn()});let fo="",mo=-1,vn=null,Jo="",ts="",Tr=30;function es(e,a){return a<e.s-Tr*Q?0:a<e.s?1:a<e.e?2:3}function uo(){let e=Ue();vn={},Bt.forEach(a=>vn[a.id]=es(a,e))}function In(e){let a=Ue(),o=`<span class="lamp"></span>${ke.demo&&!ke.speed?i("pause","s"):""}<span class="t">${R(a)}</span><span class="z">${St}</span>${ke.demo?'<span class="demo">\uB370\uBAA8</span>':""}`;(o!==ts||e)&&(ts=o,["#clock","#clock-d"].forEach(B=>{c(B).innerHTML=o,c(B).setAttribute("aria-label",`${d.tz.name} ${R(a)}, \uD55C\uAD6D \uC2DC\uAC04 ${dt(a)}${ke.demo?", \uB370\uBAA8 \uC2DC\uACC4 \uC5F4\uAE30":""}`)}));let s=Xa(a),p=s.state+s.text+s.on;if(p!==Jo||e){Jo=p;let B=s.state==="soon"?"soon":s.state==="live"?"live":"",O=c("#cap");O.className="cap glass "+B,O.innerHTML=`<span class="r1"><b>${g(d.title)}</b></span><span class="r2">${Kt(s.on,s.mode,"")}<span>${g(s.text)}</span></span>`,O.setAttribute("aria-label",d.title+", "+s.text);let W=c("#hchip-d");W.className="lchip "+B,W.innerHTML=`${Kt(s.on,s.mode,"")}<span>${g(s.text)}</span>`,W.setAttribute("aria-label",s.text+(s.it?", \uC138\uC158 \uC0C1\uC138 \uBCF4\uAE30":""))}{let B=c("#cap"),O=c("#b-exit");B.offsetHeight&&(O.style.height=B.offsetHeight+"px")}let x=Va(a);c("#t-live").style.display=x&&!be(x)?"":"none";let l=Bt.filter(B=>ge(B,a)==="live"||B.kind==="act"&&B.s>a&&B.s-a<=30*Q).map(B=>B.id+ge(B,a)).join(",");(l!==fo||e)&&(fo=l,je());let w=Math.floor(a/Q);(w!==mo||e)&&(mo=w,m.detail&&m.detail.type==="search"||F()),vn?Bt.forEach(B=>{let O=es(B,a),W=vn[B.id];if(O===W)return;vn[B.id]=O;let S=Ze(B),bt=m.me&&S?$e(m.me,S):null;O===1&&m.saved.has(B.id)?za("bell",`<span class="lbl">${st(B.s,a)} \uC2DC\uC791</span><b>${g(B.title)}</b><span>${R(B.s)} ${St} \xB7 ${g(Ta(B))}${bt?" \xB7 \uB3C4\uBCF4 \uC57D "+bt.m+"\uBD84":""}</span>`,B.kind==="act"?`<button class="btn sm ghost" data-act="sel" data-type="stage" data-id="${B.stage}">\uC9C0\uB3C4</button>`:`<button class="btn sm ghost" data-act="item" data-id="${B.id}">\uBCF4\uAE30</button>`,9e3):O===2&&(m.saved.has(B.id)||B.kind==="track"&&B.series==="f1")&&za("clock",`<span class="lbl sg">\uC9C0\uAE08 \uC9C4\uD589 \uC911</span><b>${g(B.title)}</b><span>${g(Ta(B))}</span>`,`<button class="btn sm ghost" data-act="item" data-id="${B.id}">\uBCF4\uAE30</button>`,9e3)}):uo()}function ho(){let e=c("#layerpop");if(!e.classList.contains("on"))return;let a=pe.getBoundingClientRect(),o=c("#ctrl .cgrp").getBoundingClientRect();D.matches?(e.style.bottom="",e.style.top=o.top-a.top+"px"):(e.style.top="",e.style.bottom=a.bottom-o.bottom+"px")}function zn(){let e=pe.getBoundingClientRect();if(V.w=e.width,V.h=e.height,D.matches)["#ctrl","#clock","#scale","#toast","#cm-attr"].forEach(a=>{let o=c(a);o&&(o.style.bottom="",o.style.top="",o.style.right="")});else{let a=window.innerHeight-Ya("peek");c("#ctrl").style.bottom=window.innerHeight-a+14+"px",c("#ctrl").style.top="",c("#clock").style.bottom=window.innerHeight-a+14+"px",c("#scale").style.bottom=window.innerHeight-a+60+"px",c("#scale").style.left="16px",c("#toast").style.top=c("#cap").getBoundingClientRect().bottom+10+"px";let o=c("#cm-attr");o&&(o.style.bottom=window.innerHeight-a+18+"px",o.style.right="74px")}ho(),nt(),Jt()}let xo=0;M(window,"resize",()=>{n.active()&&(clearTimeout(xo),xo=setTimeout(()=>{let[e,a]=pa(V.w/2,V.h/2);zn(),V.tx=V.w/2-e*V.k,V.ty=V.h/2-a*V.k,we(),Jt()},60))}),D.addEventListener&&M(D,"change",()=>{n.active()&&(zn(),Ia(!1),F(!0))}),aa.addEventListener("transitionend",e=>{e.target===aa&&Jt()}),ln(),Qo(),Sn(),sa("peek"),zn(),m.me&&c("#b-me").setAttribute("aria-pressed","true"),Ia(!1),In(!0),F(!0);let Mr=setInterval(()=>In(!1),1e3);H.push(()=>clearInterval(Mr)),c("#b-exit").onclick=()=>n.exit(),c("#b-exit-d").onclick=()=>n.exit();let vo=0;function Rr(){c("#b-exit-d .t").textContent=n.exitLabel(),c("#b-exit").setAttribute("aria-label",n.exitAria()),c("#b-exit-d").setAttribute("aria-label",n.exitAria()),zn(),vo?we():Ia(!1),In(!0),F(),Jt(),!vo&&!m.ticket&&setTimeout(()=>xn(!0),300),vo++}function Fr(){H.splice(0).forEach(e=>{try{e()}catch{}}),gt&&cancelAnimationFrame(gt.raf),clearTimeout(ie._t),clearTimeout(co),clearTimeout(xo),clearTimeout(ia._st),window.__gantry&&window.__gantry.S===m&&delete window.__gantry}let Sr={enter:Rr,closeOverlays(){Bn(),wa()},destroy:Fr,S:m,tk:jt,id:d.id,V,go:ft,fit:Ia,select:ja,clearSel:Ha,layout:zn,w2s:ta,s2w:pa,setSheet:sa,STAND_OF:se};return window.__gantry={S:m,V,setClock:Qe,tm:b,select:ja,fit:Ia,openTicket:xn,pickTicket:Nn,setSheet:sa,toggleSave:Go,setMe:pn,now:Ue,renderSheet:F,heroState:Xa},Sr}var Cr=`<svg width="0" height="0" style="position:absolute" aria-hidden="true">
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
</div>`,$n=n=>String(n).replace(/[&<>"]/g,f=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[f]);function Us(n){let f=n.markup;return Cr.replace('aria-label="\uC2F1\uAC00\uD3EC\uB974 \uB9C8\uB9AC\uB098 \uBCA0\uC774 \uC2A4\uD2B8\uB9AC\uD2B8 \uC11C\uD0B7 \uC9C0\uB3C4"',`aria-label="${$n(f.aria)}"`).replace("<h1>\uC2F1\uAC00\uD3EC\uB974 \uADF8\uB791\uD504\uB9AC</h1>",`<h1>${$n(n.title)}</h1>`).replace('<span class="rd">R17</span></span><span>\uB9C8\uB9AC\uB098 \uBCA0\uC774 \uC2A4\uD2B8\uB9AC\uD2B8 \uC11C\uD0B7</span>',`<span class="rd">${$n(n.round)}</span></span><span>${$n(f.circuit)}</span>`).replace('<span class="tnum">10.09\u201311</span>',`<span class="tnum">${$n(f.dates)}</span>`)}var Vs={track:{pts:[[1629.8,527.7],[1608.7,376.6],[1598.9,257.6],[1595.3,243.5],[1588.9,234.6],[1576.4,229.7],[1552.2,232],[1532.8,226.7],[1509.8,215.4],[1499.8,207],[1494.2,199.4],[1488.4,191.8],[1477.7,179.6],[1468,177],[1457.4,178],[1444.7,190.7],[1435.4,211.9],[1430.1,265.5],[1430.1,289.6],[1433.2,308.4],[1439,323.8],[1447.6,342.3],[1479.2,429.5],[1489.6,483.4],[1492.4,523.1],[1490,539.8],[1480.3,557.4],[1465.2,568],[1446.8,576.5],[1432.7,579.3],[1068.5,558],[1039.2,552.5],[997.1,536.5],[738.9,388.1],[730,382.9],[714.5,376.1],[705.9,379.2],[697,392.3],[648.5,473.9],[612.2,544.5],[605.9,556.4],[599.1,558.1],[590.8,553.9],[498.8,458],[476.4,442.5],[458.7,431.7],[438.7,435.7],[432.7,440.5],[418.1,453.9],[402.5,482.2],[314.7,638.9],[246.5,760.2],[229.6,788.8],[230.3,804],[233,821.2],[239.1,833.5],[255.7,848.1],[277.3,863.1],[294.9,874.3],[315.4,881.3],[326.5,885],[329.6,892.6],[323.6,904.5],[321.2,914.8],[320,928.3],[328.5,957.1],[337,969],[350.7,982.1],[372.6,1002.2],[416.7,1037.3],[426,1046.5],[434.7,1065.2],[446.4,1081.6],[458.1,1096.3],[462.8,1098.2],[472.9,1098.4],[481.1,1096.6],[488,1091.6],[491.7,1086.9],[494.5,1081.6],[544.4,828.4],[568.7,702.6],[578.4,661],[596.7,605.5],[603.1,599.3],[612.8,592.9],[625.7,590.6],[636,592.2],[643.3,598],[686.7,634.8],[788.2,723.4],[813.1,735.6],[837.4,742.2],[872,746.3],[1158.1,761.4],[1259.7,767.2],[1279.6,767.6],[1298.9,768.9],[1302.4,774.7],[1301.9,785.7],[1302.9,804.3],[1310.1,823.1],[1318.8,832.5],[1329.8,839.1],[1347.3,843.7],[1485.1,858.3],[1574.4,863.1],[1593.8,864.1],[1602.3,863.1],[1608.9,859.9],[1615.3,851.2],[1650.6,797.7],[1658.2,785.6],[1661,771.8],[1658.2,743.8],[1629.8,527.7]],L:4930.9,W:1948,H:1659,turns:{"1":288.9,"2":405.5,"3":476.9,"4":786.8,"5":862.2,"6":1325.5,"7":1669.2,"8":1879.4,"9":2101.8,"10":2511.2,"11":2668.8,"12":2765,"13":2935.9,"14":3488.5,"15":3714.9,"16":4224,"17":4288.5,"18":4580.7,"19":4663.6}},bm:{water:"M1697.2 25.2l-48 0 2.8-27.1-33.4-1.8-2.4-16 0-20.8 8.3-78.8 35.8-105.6 15.6-30.2 21.3-30zM-612.5 -494.9l0-45 16.7-21.2 1.2-16.1 9-21.9-0.6-6.5-7.8-13.1 4.8-11.2 29.2-20.2 3-14.8 6-3.6 10.7 0.6 3 1.8 1.2 4.7-11.3 33.2-46 89-2.4 13.6-13.1 7.2-3 4.1 0 19zM-576.1 -606.8l9.6-3 0-8.9-3.6-5.3 6.6-6.5-1.8-3-13.2 0-8.9 5.3-4.2 7.8 0.6 2.9 10.7 4.2 1.2 3.5zM610.8 -756.2l-7.8-17.8 74.1-26.7 22.6-11.3 40.6-35 13.8 11.9-35.8 32-20.9 12.5-24.5 10.6zM803.9 -884.9l-29.5 29.6-13.2-12.4 17.1-17.2zM1058.6 -275.9l2.9 7.7-0.6 8.3-8.3 14.2-6.6 4.2-8.3 1.2-7.8-1.2-8.4-4.8 32.3-36.1zM93.2 -42.8l15.5-19 50.2 40.9-15.6 18.4zM-577.9 -300.8l12 3.5 3.6 6-4.2 2.9-13.8-0.5-4.7-4.2 1.2-3.6zM1456.8 1531.6l-3 19 2.4 49.2 17.3 0 23.3-4.1 19.1-6.6 5.3 13.7-23.2 2.3-20.9 7.7-0.6 5.4-28.7 19-13.7 20.7-6 37.4 3 47.4-11.9-1.8-3.6-29.6-6-10.1-8.4-0.6-17.9 14.2-14.9 19-14.3 23.2-10.8 24.9-7.7 34.9 3.6 8.3 5.9 1.8 21.5 0 15.5-4.1 1.2 5.9-13.7 3-10.7 7.1-6.6 10.1-1.2 17.8 6 20.1-4.8 3-7.8-22.5-1.8-32.1-8.3-4.7-16.1 3.5-19.1 12.5-16.2 19.6-5.9 14.2-0.6 41.5-4.8 5.9-40.6 21.4-1.2 4.1-6 2.4-3 4.8-3.5 28.4-6 11.3-23.3 14.8-7.2 7.1-2.9 32.6-9.6 17.8 2.4 20.8 7.8 5.3-4.8 7.1-11.4-7.7-1.8-20.7-1.7-1.2-10.2 5.3-7.2-4.7 84.2-129.9 73.5-121.6 43.5-77.6 30.5-64.7 53.7-136.4 28.1-123.3 10.7-64.7 4.2-40.9 7.8 1.2 4.7-79.5 0-47.4 12.6 4.2 0 55.1-3.6 73 4.8 14.2 16.7 20.7 40 29.1 27.4 14.2-4.1 4.2 11.9 7.1-3.6 9.5 6.6 1.8 0 4.1-26.9 3 1.2 4.1-17.3 4.8-41.2 19-29.2 23.1-10.8 15.4-7.2 18.4zM1485.4 1449.2l18.5-16 0.6-6.6-8.9-13-6-3-6.6 3.6-4.7 9.5-4.8 17.8 0.6 4.7 4.2 3zM1419.7 1644.9l-6.5 2.3-1.2 5.4 6 7.7 2.9 0.6 3-0.6 4.2-5.9 1.8-6-3.6-4.1zM1037.1 1292l-19.7 13.7-29.9 24.3-7.8 10.1-13.7 24.9-6 18.4-1.1 21.3-4.2 17.8-46.6 69.4-9.5 9.5-26.9 18.3-10.2 10.1-16.1 23.7-6.5 6.6-9.6 7.1-7.8 1.8-7.7 0-3.6 5.3 4.2 3-14.9 23.1 2.9 1.8 6-6.5 4.2-1.8 4.8-0.6 4.7 1.8 4.8 5.3 1.2 4.1-0.6 8.9-1.2 4.8-9.5 15.4-10.2 11.3-11.3 10.1-35.8 53.3-0.6 7.7-3 7.7-10.2 16.6-8.9 10.1-3.6 0.6-2.4-1.8-1.8-5.3-1.2 0 3 14.8-4.2 0.6 1.8 10.7-1.2 3-9.5 13-8.4 7.7-11.3 7.1-128.4-82.4 31.6-48-20.3-12.5-16.7-75.3-75.8 14.8-19.7-12.4-31.6 48-53.2-32.6 5.4-8.3 3.6 0.6 3-1.2 6.5-11.3 4.8 2.4 0 6.5 4.8 1.2 0.6-28.4-1.2-7.2 68.1 3.6 2.9-58.7-25-1.2-1.8 30.8-26.9-1.2 1.8-35.5 51.9 2.3 3-49.2-37.6-1.8 2.4-37.3 31.6 1.2-0.6 6.5 11.4 0.6 2.4-48.1-49.6-3.5 0.6-10.1-1.8-0.6 0-2.4 6.6 0 0.6-11.8 4.8 0 1.2-20.2-4.8 0 0-4.7 11.9 0.6 1.8-16-11.3-0.6 0.6-9.5 4.1 0 0.6-7.7 34.7-4.2 55.5-155.4 1.8 0-0.6 4.2 3.6 0.6 16.1-32.6-8.4-6.5-3.5-32.1 10.1-2.9 15.5 13.6 7.8-7.7-17.3-15.4-61.5 21.9 37-224.7 17.9 4.7 43.6-3 80.6 3 5.4 7.1-3 4.2 8.3 6.5 13.8 5.9 8.3 0.6 7.8-0.6 7.1-1.8 7.2-3.5 4.8-3.6-1.8-4.1 7.2-7.1 111 5.3 17.3 11.9 6 13.6 16.1 29.7 20.9 32.6 13.1 15.4 37.6 23.1 52.6 3 156.4-7.7 3-103.8 3-3.6 116.4 7.7 115.8 3 170.8 10.1 43.5-2.4 53.8-35.6 1.6-2.2 0-344.5-36.9-270-4.7-44.5-10.2-51.6-5.9-17.2-3-18.9 8.9-58.2-20.9-13.6 3-3.6 20.3 12.5 1.4-13.5 48 0 0 1224.3-20.7-7.6-181.5-45-12.6-4.2-25-15.4-87.2-27.9-80-17.2-100.3-30.8 3-9.5-40-13.1-1.2 4.8-23.9-8.3-14.9-3-13.7 0.6-16.2 3-26.2 13-19.1 20.8-7.8 14.2-4.8 13.7-1.8 13.6 0.6 15.4 3 14.8 7.2 13.1 8.9 11.8 3.6 7.8 3.6 15.4-4.8 32.6-6.5 16zM-612.5 586.6l2.4 1.5 53.7 56.4 17.3 13-1.2 22.5 1.8 23.8 6 21.9 14.3 39.7 7.2 7.7 13.1 7.7 22.7 0 1.2-3.5 12-3.6 42.9-19.5 29.3-19.6 28.1-24.3 44.1-7.7 79.4 1.7 44.8 7.8 77 24.9 22.7 14.2-2.4 4.7 40 24.4 3-4.8 65.7 40.9 10.7 14.3 1.2 12.4 34.1 39.7 44.7 62.9-3 1.8 60.9 71.7 43 59.3 15 15.5 20.2 5.3 16.2 0.6 17.9-6.5 34.6-22 68.7-79.4 10.1-15.5 0-12.4 41.2-76.5 14.3-2.4-1.2-4.7 2.4-0.6-0.6-4.2 2.4-0.6-1.2-6.5 7.8-1.2-1.2-4.7 3-0.6-0.6-4.2 3-0.6-1.2-7.1 10.7-1.7-1.2-6 4.2-0.6-0.6-3.5 38.8-6.6 13.1 0.6 31.1 6.6-37 224.7-62.1-45.6 2.4-13.7 12.5-22.5-4.8-4.2-4.7 3-17.9 19.6-12.6 1.2-10.7 3.5 1.2 8.3-3.6 5.9 5.4 7.7-50.2 46.3-26.3 38 1.8 3.5-8.9 8.3-11.4 7.7 4.8 7.7-18.5 10.7 0.6 3-39.4 21.3-0.6-1.8-31.7 16.6-25.6 4.2 0 3-90.8-14.3-35.2-11.2-56.1-62.3-17.9-32.6-14.4-38-4.1-23.1-1.8-32 5.9-49.2-20.8-86-47.2-34.4-87.8-40.3-59.7-19-5.3 4.1-26.3-6.5-21.5-2.4-19.1 1.8-23.3 7.7-69.2 33.2-35.9 14.9-49.5 18.3-16.7 11.3-22.7-5.9-39.4-22.6-19.1-18.3-19.1-32.7-7.8-16-7.2-23.1-2.4-11.3 0.6-20.1 3-27.3-2.4-19-13.1-8zM583.3 412.6l4.2-7.1 8.4 5.3-5.4 8.3-6 0-4.8 3-21.4-13.7 0-5.3-3-4.7 5.9-8.9 8.4 5.3-4.8 6.5zM1047.2 215.1l-8.3-1.8-6-3.5-6.6-7.7-1.8-8.3 0.6-8.3 1.8-4.8 3.6-4.7 7.2-5.4 10.1-2.3 7.8 1.2 8.9 5.3 6 8.9 1.2 10.1-2.4 8.3-6.6 8.3-7.1 3.5zM569.6 376.4l6 0.6 4.7-3 20.9 12.5 0 5.9 2.4 5.4-4.7 8.9-8.4-5.4 4.2-7.1-17.9-10.7-4.2 6-8.4-4.8zM1429.3 2156.6l38.8-59.8 4.8 2.9-36 56.9zM1269.6 2156.6l-15.2 0-74.7-47.4 4.8-7.1zM1626.3 1868.4l-4.2-2.9 15.6-17.2-31.1-4.2 0-3.5 38.2 0.6 52.4-43.3 0 6.8-50 41.8zM1612.6 1874.4l4.8 3.5-38.8 56.4-100.3 156.5-4.8-2.9 103.9-161.9zM1514.7 1704.2l5.9 11.2-23.2 16.6-22.1 9.5-0.6-5.3 18.5-8.9 13.7-12.5zM1022.7 1379.2l8.4 3 3.6 7.7-2.4 7.7-7.2 4.1-7.7-2.3-4.8-7.2 2.4-8.8 3.6-2.4zM1135 1134.3l4.2-11.3 1.1-11.8 10.8 17.2zM1083.6 1101.1l12-3.6 10.7 0 10.8 1.8 9.5 3 1.2 3.5-10.7-1.8-6 1.8 0.6 2.4-4.8 4.1-8.3 4.8-10.2-4.8-9.5-2.3 2.9 4.7 0.6 4.2-1.2 2.3-2.9 14.9-7.8 1.2-16.7-15.5 9.5-9.5 9-6.5 8.9-4.1 1.2 1.2-1.8 5.9 1.8 0.6 2.4-6.5zM275.9 922.6l3-0.6 1.1 3.5-7.1 8.3-3 0-0.6-1.1 0.6-2.4zM603.6 667l3 1.8-4.8 9.5-1.2 13-5.3 0 2.4-12.5zM352.9 245.9l0 6-1.8 4.1-5.4 6-5.4 2.3zM1281.2 1994.8l6 3.5-0.6 4.8-6.6 1.1-2.3-5.9zM1063.3 1147.9l0.6 7.7 4.2 5.4 7.2 2.9 7.1-2.3 7.2-6.6 25.7-16 5.3 3.6 4.8 7.1-11.9 6.5-38.2 37.4-4.8 11.8-10.8-8.8-6.5-7.8-3.6-7.1 3-1.8-1.8-5.9-1.8 0.6 0.6 4.2-1.8 0.6-4.2-13.7 0-9.5 2.4-19.5 6.6-10.1 13.7 14.2zM1120 1118.9l3.6-1.8 7.8 1.2-1.2 14.2-1.8 5.3-7.2-0.5-4.7 2.3-1.2-0.6 1.8-2.3-5.4-8.3zM-401.1 1024l5.3 4.7-55.5 65.3-5.4-5.4zM-476.4 1125.4l-68.6 78.9-6-4.8 68.7-79.4zM1236.5 1790.2l4.7 1.7-3.5 6.6 0 10.6-7.2-1.7-6 7.1 0 2.9-5.3-0.6-0.6 3.6-5.4 0.6-1.2 5.3 2.4 6 3.6 1.7 13.1-7.1 3.6-6.5 2.4 0 1.2 3-2.4 4.1-2.4-0.6-0.6 4.8 2.4 1.2-7.8 8.3-2.4-0.6-7.1 5.9-7.2 0.6-1.2 3 3 0.5-5.4 2.4-0.6 3-4.2-4.2-4.7 1.8-1.8 1.8 1.2 2.4-4.2 0.6-3.6 5.9-2.4-1.2 7.8-16-0.6-3 5.9-5.3 9-19 7.2-8.3 7.1-0.6 3-5.9 3.6-0.6 1.2-4.2-2.4-0.6 3-2.3zM-205.3 1664.4l-6-1.1 1.2-5.4 6 0.6 0.6 4.2zM-56.7 1212l9.6 4.7-3 6.5-10.2-4.7zM533.2 206.2l-1.8 0.6-3-1.8 0.6-4.1 3.6-0.6 1.8 1.2 0.6 1.8zM1696.3 25.2l0-310.3 19-26.4 59.1-58.1 35.8-29.6 34-23.2 25.7-21.9 23.3-14.3 30.4-30.8 12.6 11.9 4.7-4.8-13.1-11.8 29.9-35 31-7.1 4.8 3.5 6.5-2.3 24.5-43.9-2.4-8.3-10.7-5.4-3.6-16.6 8.4-21.3 5.3-35.6-0.6-40.9-4.1-22 67.4-20.7 1.2 53.9 6-0.5-1.2-65.3-61.5-94.9-21.5-10.6-1.8 4.7 16.1 7.1-18.5 10.1-25-1.8-54.4-17.8-17.7-20.1 297.6 0 19.8 32.6 152.3-14.2 128.9 26.5 0 30.7-5.3 11 5.3 82.4 0 411.4-93.7-0.5 16.7 35 42.4 1.8 13.1 29.7-130.1 44.4-110.5 16.6-235.8 2.4 0-29-16.7-14.3-17.3-8.3-20.9-5.3-35.8 3.5-17.9 8.3-20.3 15.5-13.8 17.7-7.7 20.8-12 45.1-8.9 52.8-3 46.2 1.6 47.3zM2504.5 2156.6l-29.1 0 22.6-39.7 6.5-25.5 0-157.3-8.9-27.7-46-94.3-10.7 3.6-3.6-4.8 7.1-23.1-0.6-19.6 62.7-46.2zM1696.3 847.4l26.7-48.2 4.8-66.4-31.5-229.9 0-478.6 137.6 0 5 50.9 8.3 48.6 50.8 212.9 21.5 68.2 59.1 164.8 54.9 124 59.7 122.7 71 124.6 74.1 116.8 92.5 129.9 99.7 122.7 74 79.3 0 332.3-57.9 42.7-10.7-14.3-4.2 2.4-81.2-116.2-22.7 17.8-90.7-81.9-8.4 11.9-14.3-9.5 8.9-10.1-151.6-115.6-13.7-0.6-8.4-3-34.6-27.9-34.1-17.7-28-19-29.3-14.3-177.9-99.6-49.4-18.4zM2486 1325.2l18.5 15.9 0 11.3-17.9-18.9zM2331.4 1722.6l10.7 2.3 6.6 4.8 8.4 7.7 7.7 11.8 1.8 16.6-4.8 5.4-10.1 0-18.5-19-7.2-20.7 3-6zM1696.3 1797.7l36.9-30.1 10.1-1.2 34.7-25.5 26.8 1.2 8.4-2.9 0 4.7-10.8 3-26.8 1.8-4.8 2.9-3 6.5-22.7 11.9-9.5 1.8-39.3 32.9zM1848.4 1528l3.6-3.5 17.9 4.7 14.9-1.7 11.4-7.2 0-7.7 3 0 9.5 7.7 13.7 3.6 4.2-11.9 21.5 36.8-10.1 7.7-3-7.1-7.8-4.7-12.5 0.5-7.2 4.2-1.8 7.1-6.5 1.8 1.1-7.7-8.3-4.8-13.7 0-14.4 8.9-6.5-14.8zM2047.8 1569.6l7.2-11.9 11.3-10.1 11.4-2.9 7.7 4.1 6.6 8.9 0 5.9-3.6 4.2-10.7 2.4 4.1 13.6-2.3 7.1-4.8 5.3-15.5 7.2-0.6 6.5-21.5 24.3-9 6.5-7.2 1.8-6.5-8.3 3-10.7 14.3-21.3-0.6-6zM1856.8 1732l-0.6-4.1 70.4-8.9 9-3 8.3-13-0.6-24.9-7.1-45.7 1.2-9.5 12.5-17.2 28.7-19.5-5.4-19-7.8-7.1-15.5-5.4 2.4-4.1 19.1 4.7 6-3.5 34-34.4 18.5-24.3-20.9-24.4-32.2-4.7 0.6-11.9 17.9-17.2 34 22 1.2 5.3-9.6 12.5 4.8 7.1 8.4 5.9 23.9-39.1 13.7 0.6-17.3 27.3-7.2 17.2-1.8 14.2-16.1 10.1-6 7.1-3 14.8-5.3 10.1-25.1 10.1 1.8 10.1 10.7 14.8-1.2 3.5-54.3 29.7-3.6 10.1 5.4 57.5-3.6 33.2-5.3 4.2-54.4 4.1zM1821.5 1487.1l1.8-1.2 1.2 3 1.2 20.2 14.3 7.7 1.8-1.2-2.9-9.5 0-19.6 2.9 20.8 7.2 14.8-4.8 3.6-22.1-14.8zM1871.7 1491.3l7.2 2.9-0.6 4.8-6.6-1.2-1.8-5.3zM1814.4 1473.5l3.6-2.4 2.3 3.6 1.2 8.3-1.7 1.2zM2272.9 1641.3l9.5 7.7 3 7.1 3.6 19.6 7.2 8.3-3 8.3-17.9-27.3 0.6-16zM2146.9 751.2l8.4-0.6 1.2 3.6-9.6 9.5 1.2 10.6-10.1 4.2-0.6 5.3 7.7 13.7-1.2 4.7 3 5.9 6.6 6.6 0 2.9-6.6 3-3.6-2.4-1.2-8.9-7.7-10.7-0.6-7.7-6-5.3-0.6-7.7 6-7.1 3-10.7 7.1-0.6 1.2-4.7zM2220.3 416.7l3.6-6.5 9.6-4.1 23.9 0 7.1 3.5 4.2 5.4-0.6 77.1-5.4 6.5-11.3 2.3-12.5-2.3-8.4-9.5-7.8-15.4zM2358.3 514l9.5-1.2 57.3 29.7 6.6 5.9 7.2 16-2.4 13-6.6 4.8-13.1-3-20.3-14.8-28.7-2.4-13.1-8.3-5.4-10.1-1.2-12.4 4.2-11.9zM2504.5 473.8l-5.9-8.4 0-7.7 5.9-8.6zM2273.5 464.8l-1.8-3 22.7 0 13.1-5.9 18.5 0 6.6 5.3 23.9 52.2-5.4-3.6-20.3-45-16.1-6.6-19.7 6.6z",pit:[[1484.8,862.1],[1530.8,859.1],[1592.3,857.3],[1600,856.2],[1606,853.2],[1610.8,848.5],[1643,798],[1647.2,789.7],[1650.2,777.9],[1651.4,765.4],[1598.9,372.9],[1596.5,337.9],[1586.9,272],[1583.9,263.1],[1576.2,254.8],[1570.2,250.7],[1561.8,247.7],[1539.7,243.6],[1530.2,239.4],[1508.1,224],[1507.5,218.7]],exits:[[-492,-335],[-307,-223],[-447,-268],[-496,-390],[-434,-310],[-521,-343],[339,-775],[401,-852],[195,-29],[79,-46],[105,-112],[72,-113],[14,-184],[705,-415],[753,-467],[708,-512],[1626,-347],[1577,-392],[153,-302],[-6,-117],[835,-284],[889,-310],[837,-259],[-380,1056],[-405,965],[-276,821],[-252,804],[-243,768],[-302,777],[-309,803],[-570,1261],[-450,1353],[-549,1302],[-386,1409],[-213,1518],[-235,1983],[-265,2132],[-280,2077],[279,377],[392,365],[412,388],[109,46],[216,407],[213,1505],[228,1318],[213,1558],[164,1545],[187,1259],[233,1251],[185,1433],[241,1414],[356,1842],[222,1385],[-94,1614],[251,1523],[411,1877],[716,411],[758,372],[633,283],[669,390],[719,421],[746,398],[579,295],[1002,1669],[1059,1672],[1245,539],[1174,289],[1199,265],[1279,1613],[1110,1532],[1159,1526],[1094,1498],[-566,409],[-588,448],[-592,1714],[-524,1721],[-138,1519],[-73,1537],[437,1278],[328,1820],[250,1347],[196,1333],[190,1401],[-76,1574],[171,2084],[386,1852],[69,2078],[158,2153],[256,2118],[342,1891],[39,2055],[278,2151],[382,1917],[308,1875],[255,1945],[624,621],[583,526],[558,560],[642,576],[616,579],[568,2150],[1223,541],[2166,1737],[2136,1783],[2108,1870],[1962,2026]],shore:"",green:"",pier:"",deck:"",b0:"",b1:"",b2:"",roads:{},rbridge:{}},evt:{zones:{z1:"M1504.4 -384.2l-19.9 19.6-8.1 1.5-73.9 73.4 42.3 77.8 1.1 29.2-1.9 7.4-10.6 11.2-6.7-1.2-24.5-48.3-4.1-1.3-42.5 50.1-0.1 6.5 22.3 44.4 43.3-51.5 5.9 1.6 11.7 25.8 4.3 0.3 6.2-6.4 5.7-1.1 6.3 11.1-1.9 7.4-6.7 7.6-5.7 1.2-3.3-3.2-2 27.9-5.3 8.4-0.9 6.6 4.3 1.2 2.1 6.4-5.5 73-6.3 10.2-12.7 7.9 0.5 47-15.7 31.3 6.2 79-3 39.7 8.9 82.1-1.4 16.1-3.4 8.7-7.5 15-8.5 11.8 5.4 16-2.1-12.8 2.3-10.7 8.1-11.5 7.1-14.6 5.2-2 12.7 33.2 8.4 16.2 7.6 7.1 5 16.8 12-18.1 6.2 3.7 16.3 47.6 12.3 74.7 12.9-38.2-4.7-1.7-0.5-16.7-4.7-1.2-1.5-34.4 2.7-15.3 4.3 2.3 10.7-35.3 9.5-18.2-6.7-6.9-2.4-15.1 4.7-20.5 6.4 1.4 4.8 9.7 0.8 12.8-3.6 13.1 8.6-10.5 9.4-20.2 15.3 4.7 3.8 5-0.3 10.1-3.4 7.2 4 9.1-3.2 12.3-17.2 39.3-31.1 81.8-8.3 17.9-7.1 10.8-3.1 1.1 0.1 12.4 2.5 7.8-2.5 12.5 6.7-5.6 1.5-12 7.3-10.3 2.4-8.5 18.2-35.4 30.3-70.6 10.3-20.2 9.1-9.5 3.4 2.1 2.6 56.6 7.5-6.1-8.3-77.1 1.7-10.3-3.7-21.1 4.1-12 8.2-7.2 8.4-2 3.8 3-0.1 7.7 2.4-6.7 5-5.3 10-1.3 2.1 5.7-5.4 9.7-5.5 3.9-7.8-1.3 2.7 6.6-1.5 7.3 2.1 26.8 8.3-9.7 6.7-0.5 2.8 4.2-1.4 7.3-4.3 5.9-5.1 3.8-5.8 0.4 0.9 13.6 26.8-15.8 7.6 2.7 2.5 18.6-4.1 9-11.2 5.7-5.7 8.7-5.8 2-4-2.8 0.6-7.5 10.4-10.7-9.4 6.2-5.2 0.6 8.2 56.4-2.3 6.9-9 6.2-4.2 7.8 3.6 26.7 5.5-4.2 8.8-1.2 4.6 4 6 42.2-14.1-109.8 2.2-6.9 5.3-5.3 7.8 0.1 14.6-8 6.2 0.8 15.1 103 8.3 80.4 2.6 6.4-1.4 7 3.8 43.8-4.5 8.1-13.6 5.4 1.1 8.5-4.1 8.3-13.5 3.3 11.4 90.4-3.5 23.6-7.2 13.7-37 56-12.5 12.2-10 3.6-6.9-0.5 1.8 3.2-1.6 4.4-6.4 3.3-8.7-2-1.9-4.6 2.9-4.3-26.9-2.3 1.8 3.2-1.7 4.3-8.6 3-6-1.8-2.6-3.2 3.2-6.4-25.2-2.2-2.4 2.6-6.6 1.6-5.5-1.7-2-2.8-10.8-0.2-3.1 4.1-7 1.4-43.3-3.5-5.5-2.1-2.5-5.2-1.3 4.5-9.4 6.9 13.8 1.3 5.8-1.3 14 2.8 9.6-1.4 8.3 5 6.5-1.7 110.8 9.1 33-6.4 0.3-6.6 7.4-5.3 5.6 1.3 3.3 5.7 9.6-2.5 42-32.3 30.3-48.9 10.9-62.6-1.2-18.9-16.2-197-24.5-185.5 4.4-9 34.8-30.7-5-11.9 2.4-8 65.2-62.2 4.9-13.6-9.1-17.8-5.8-2-7.4 2.9-63.1 64.7-4.1 7.7-0.7 6.5 8 14-0.8 7-18.4 17.3-5.7 1.2-3.8-3.1-11-95.7-5.7-3.3-8.4-16.5 0.5-12 5.1-10-6.6-27.6-10.3 10.5-9 0.2-5.2-4.6-11.2-21.2 1-15.6 20.6-21-3.3-11.4 2.8-28.3 3.2-6.4-14-13.4 0.9-17.6-16.5-17.7-20.6-108.1-26.5 2.4-9.3-5.5-1.7-30.6-14.9-26.7 2-6.9 10.8-10.5-1.7-47-48.8 9.1 8.6 2.5 3.2 5.4-0.4 10.6-6.3 6.7-32.8 9.8-8-5 0.3-12.9 8.2-7.8 2-8.9 43.3-42.4-31.3-55 1.8-9 22.9-22.4zM1502.3 543.4l-9.2 3.7-0.5 2.6-7.4 4.3-22.5-0.1 2.2 0.6-11.5 5.5-6.8 1 1.4 4.7 10.4-5.2 12.6-3.3 14.5 2.2 6 4.3-1.8 7-6.9 1.4-36.5 17.1 7.6 9.4-4.3 9.7-8.2 0.2-6.7-7.3 0 5.6 5 6.6 40 18.3 4.4 9.8 0.5 18.5 6.1-4.1 6.2 3.6 6.7 12.7 1.5 15 6.3 11.3 14.5 5.2-4.1-78.8-11-39.5-11.9-26.9-3.5-2 3.1-2.6 2.8-8.5zM1481.6 532.6l-11.9 10.1-5 6.7-15.2 4.7 19.4-3.6-16.3 3.2 11.1-1.2-2 0.4-29.7 2.7-6.8 4.1-0.1 2.6-8.8 3-42.2-1.2-2.5 3.7 3.4 3.5-4.5 4.2 4.7 3.6 12.7 0.8-1.5-3 2.3-5.5 5-2.1 40.6 0.5-3.5-2.8 0.1-3.3 8.9-3.8 2.5-3.8 31.2-4.6 5.4-6.7 3.9-11.6z",z2:"M1237.4 575.8l0.3 37.9 7.1 123.4-7.5 4.5-72.9-3.5 2.1 11.3 41.6 1.1 50.3 5.8 10.1-1.8 21.3 2 15.2 4.4 6.6 6.2 2.9 10.8-1.9 16 4.7 19.2 5.6 8.5 8.5 3.9 4.6 4.7 0.5-9-2.7-6 2.6-4.7 1.4-25.5 18.7-6.7 6.1 3.3 2.9 4.3-2.7 37.5 9.6 4.5 0.9 9.5 22 2.8 6.6-22.4 4.4-1.6 7 0.8 7.3 5.4-3.5 11.7 7.4-0.6 7.8 5.3-2.2 4.3-3.6 1.5 11-0.2 5.9 2.8 28.7 3.6 2.5-3.6 8.3-1.1 14.9 1.6 3 2.4-0.7 2.6 92.6 2.3 6-43.9-0.7-11.4-3.9-9.5-14.9-9-10.5-11.8-6.8-3.2-16.2 4.8-20.9 15.2-6.5-4.5 4.3-25.4 3.2-50.2-21.8-6.3-3.7 40.3-4.8 26.2 1.9 6.4-5 12.5-5.3 1.3-6.8-3.1-15.2-20.4-8.7 18.5-15 4.6-22.2-4.9-67.4-24.5-37.8-9.2-5-13.1 1.5-4.3 5.5-3.6-6.8-1.4-4.6-5.8-9.5-1.2-5.1-9.6 2.1-5.6 10-5.4-7.4-3.6-4.7-7.5 0.5-7.9 8.6-5.3 13.7 1.4-2.9-18-6 1.2-6.8-3.5-12.9-20.2 1.6-7.1 16.7-9.5-16.1-1.5-4.9-5-2-33.1-35.1-1.7zM1284.8 778.6l-86.6-3.5-29.9 63 0.9 4.9 12.5 5.5 2.9 3.6 0.9 13.4 14.4 4 8.9 16 6.7 21.4 5.7 39.6-3.1 28.8 5.8-4.9 8.4 0-0.8-55.6-11.4-39.1 2.3-6.4 6.5-2.8 65.7-0.4 0.6-7.4 9-4.3 6.1 2 3.3 4.9-0.6 4.7 16-0.1-3.3-5.9 3.5-6.5-0.9-4.6-10.3-3.7-9.7-7.7-7 2.4-7.7-4.8-0.2-7.2 2.8-6.1-4.1-11.1-1.9-27.5zM1258.6 540.3l-5.1 9.4-13 4.1-1.3 7.1 130.2 7.7 3.1-5.4-30-0.1-29.2-3.7-3.7-1.9-7.6 0.5-8.2-3.3 1.6-1.9 15.5-0.1 3.3-4.4-48.5-7z",z3:"M810.8 721.1l19.4 6.7 20.1 3.5 102.6 6.9 19.4-10.6-115.5-7.3-7.1-3.7-20.4-20.9-3.1 10.4-10.3 10.1zM988.9 728.5l11.5 5.4 6 6.8 54.3 4.6 42.6-0.3 56.9 3.9 1.5-10.1-94.7-5.6-19.8-10.5-14.8 0.5-13.6 7-22.4-1.3z",z4:"M406.9 493.1l-49.8 90.4 10.4 7.1-0.8 8.1 12.8 8.2-2.4 9.9 4.1 2 2.2 5.3-4 12.2-8.4 10.3-9.5-0.8-7.1 6.9-14.9-5.3-12 18.9-4.3 1-10.7-3.8-47.7 85.3 11.6 6.8 6.5-1.6 24.1 12.6 2.4 7 20.1 10.8 41.9-21.5 5.9 1 5.5 6.8-0.3 6.7-32.9 18.9 19.6 14.4 14.6 4.6 10 11.6-0.2 10.2-15.8 23-6.7 5.3 2.1 8.7-3.4 7.8-10.2 10.6 6.4-1.8 4.8 2.4 2.7 6.1-1.8 7.1-11.1 5.3-6.1-3.4-2.9-7.9-18.3 19.9-1.6 18.3 6.7 16.8 9.9 14.6 38.4 32.1 8.3-8.9-0.7-9.3 5-11.9-7.5-10.1-0.1-6.3 30.3-19.5-6-1.5-4.5-6.3 2.2-8.4 9-4.1 5.5 1.8 3.1 4.4 4.6-9.7 12.2-4.3-1.8-5.6 2.8-5.5 8.2-4.2 7.4 1.9 22.3-32.2 40.6-8.3 2.9-14.4-9.7 0.5-4.7-8.2 1.7-5 5.5-3.8 9.5 3.1 1.8-9.2-6.8 3.8-5.7-0.6-5.7-7.3 0.5-6.7 9.8-6.1 6 2.6 3.4 5.6 1.6-13.4 2.7-2.8 8.9-49.9 1.7-35.8-2.2-5.3 7.4-33-4.6-4.7 0.5-7.7 16.4-47.2 3.8-3.8 8.2-1.8 2.1-3.4-1.6-4.8 18.1-26.1-13.3-4-34.3-31-26.9 13.7-20.9 20.8-7.3 1.9-10.9-4.5-34.9 20.5-7.9 0.2-5.5-6.3 0.8-7.1 27.3-17.4-69.2-29-2.3-5.2 6-12.6 6.5-4.2 5.5 0.8 4.7-8.6zM626 599.2l-7.1 0.2-5.3 3.5-5 4.3-7.1 10.8-15.6 50.5-22.4 110.6-5 47.7-6.9 40.2 9.1 1.7 3.9-6.4 5.1-1.6 11 1.9 3.8 7.2-19.4 42.7-4.5 3.7 0.9 4.2-2.9 7.6-6.2 3.8-13.1-1.3-1.3 6.5 5.4-2.3 6 1.2 3.6 4.4-0.1 5.4-4.9 8.8-6.8 1.3-6.1-3-1.7 9 7.5 3.1 2.4 7-4.5 8-9.1 1.3-6.5 35.1 7.5-3.4 5.9 2 2.6 4 0 9.9-2.5 6-5.1 2.5-7.4-2.1-3.9-4.7-7.1 36.2 7 1.9 4.4-21.4 5.3-3.9 5.6 0.7 3.8 4.9 0 30.7 2.9 3.9 7.3-4.5 4.1-7 0-54.6 4.2-33.1 9-36.1 8.2-23.4 27-59.1 8-8 34.9-1.9 24.9 2.5 9.1-1.9 12.2-8.3 5.2 2.6 9.1 17 15.2 2.6 16.4-2.5 9.2-8.9 40-6.5 7.6 3 5.7-1.8 45 7.5 2.4-1 3.1-59.3-47.7-7.6-6.5 8-19.1 1.7-8.1 12.2-16 2.1-7.3-3.1-8.1-15.1-6.7-2.8-1.8-5.7 4.3-19 18.2-25.2 4.8-1.8 22.6 2 15.3-7.8-10.8-7.8-4.9-0.6-28.2-25.4-2.5 3 2.8 5.6-1.8 6.8-37.2 50.7 0.4 21.2-4.9 3.9-10.6 0.1-2.4 14.7-8.1 10.3-15.2 4.1-10.9-5.4-6-7-23.9 15.2-15.1 1.1-5.3-2.5-3.9-7.2-6.3 3-8-5-5.2-17.4 3.3-21.6 10.1-14.9 17.8-14.2 3.4-18.9 21.9-36.1-4.4-11.4-27.8 18.7-5.9 1.4-8-4.2-7.4-12-1-5.1 2.7-8.1 32.8-20.9 10.4-23.8 9.8-16.2-13.3-10.6zM569.9 305.7l-10 14-7.3 16.3 5.1-1.7 6.7 2.5 3.6 5.8-0.9 6.1-9.1 4.8-6.7-2.6-4.3-5.7-9 15.6 1.1 8-8.5 4.3-4.4 14.6-7.5 4.2-11.9 21.8-9.1 7.9-8.7 1.2-7.3 10.2 23.7 18.2 16.1 15.4 0.4-6.4 4.3-4.7 4.3-1 7.6 3.6 3 5.8-0.7 6.6-4.1 4.6-6.9 0.6 14.9 14.9 0.1-8.2 3.5-4.2 5.7-1.5 7.2 3.2 3.1 5.6-0.7 7-4.5 4.3-7.3 0.5 38.4 39.7 5.5 5.1 4.5 0.4 18.5-34.9-5.4 1.9-7.8-3-2.2-10.8 9.5-5.7 11.1 7.3 25.4-49.1-7.2-0.9-4.9-5.4-17.5 31-5.1 1.5-5.6-2-11.4 7.2-6.5-1.9-4.9-8.8 2-5.6 9.6-5.5 0.7-7.6-5.7-8.5 7.8-16.9-8.2-10.9-13.4 5-23.8-12.2-5.8-11.4 8.6-20.5 3.4-3.3 10.4-2.1 16.1 6 9.5 6.9 3.9 11.2-5.1 11.6 6.4-2.2 7.3 4 8.1-15.3 17.9-8.7 7 1.1 11.7 7 3.1 4.9-0.4 5.6-13.4 27.3 7.6 2.2 4.2 7.1 36.6-67.5-39.8-26.6-24.9 15.3-11.7-0.2-4.9-3.8-8.8-16.3 2.8-8.3 12.4-7.9-10.6-6-4.8 3.4-6.1-0.6-19.2-10.5zM650.1 526.9l-5.6 12.9 9 3.1 2.4 5.2-0.8 6.3-7.6 5-8.4-6.1-7 14.3-2.4 11.6 16.1 6.9 31.5 27.4-1.2-5.3 3-6.1 6.1-3.5 6.1 1.9 2.1 4.5-1.7 6.8-5.7 4.4-5.4-0.2 28.1 25.3 1.4-4.8 3.9-3.7 8.8 0.1 2.6 7.4-1.9 5.2-5.1 3.7 16 13.4 4.8-7.6 9.2 0.2 2.6 5.5-1.6 6.7-6.6 4.4 20.6 16.5 4.1-7.7 8.4-1.1 3.9 8.4-2.5 6.1-5.1 2.9 20.9 16.3 13.8 6.2 6-7.9-4.4-9.4 1.2-6.5 7.1-4.5 5.3 1.2 2.7 3.4 1.9-3.1-47.3-47.9-5.1 3.3-5.1-1.5-3.7-7.1 0.6-5.6-33.6-29.9-13.1 12.9-9-0.4-6.3-3.2-6.6-10.9 6-18.8-3.3-4.3 0.5-5.7-45.6-42.1zM276.2 876.9l-3.3 4.4 4.3 16.9-14 23.3-0.6 5.2-5 3.8 4.3 7.7-0.2 6.8-7.7 5.1-7.4-2.7-6.5 3.9-10.1-4.8-5.1 11.2 10.3 11 75.8 54 10.4-3.1 7.3 1.5 5.7 7.6 4.6-1.6 4.5 1 11.5 8.3 13.3-12.7-5.8-1-3.7-5.2 1.7-6.4 4.3-3.3-28.4-26.1-8.9-4.1 0.4 5.9-6 2.5-6.3-2.1-6.8 1.9-5.1-1.4-6.4-6.6-0.3-6.8 6.8-4.1-9.3-23.6-2.2-8.4 0.7-6.7 7.4-4.2 4.7 4.2 3.3 12 4.1-1-1.2-19 4.1-19.5-5.6-8.6-16.1-4.4-11.6-7.1zM514.8 1085.3l-6.9-0.8-7.6 10.6-21.6 18.1-3 4.1 4.9 10.4-5.2 4.5-10.9 1.3-4.7 8.4 2.2 6-4.1 8.1 4.8 1.3 15.1-13.2 13.7-27.5 20.6-25.7z"},zlab:{z1:[1546.7,164.7],z2:[1398.7,758.8],z3:[880.5,725.1],z4:[436.8,726]},stands:{padangA:{name:"Padang A",d:"M410 493.4l-43.5 77.3 18.1 8.9 11.2-6.4 2.6-0.3 3.3 2.8-1.3-1.8 0.2-3.1 5.7-3.8 14.6-26.9-22.5-10.6 10.7-20.8-0.5-3.8 5.3-9.8z",c:[401.1,546.8],ends:[[414.3,494.4],[392.3,581.6]]},padangB:{name:"Padang B",d:"M311.6 669.5l-35.2 62.9 31.2 17 21.1-39.2-2.4-6.2 8.6-5.4 3.3-5.7-0.5-5.5 3.5-2.7-6.5 1.7-2.3-1.4-5-7.4z",c:[324.8,698.2],ends:[[293.3,744],[336.4,681.3]]},stamford:{name:"Stamford",d:"M635.2 381.1l-3.2 5.4-3.1-0.6-2.1 3.7-6.1-2.3-10.5 20.7 3.8 5.6 0.2 3.7-12.8 7.8-9.5 17.9 7.6 5.9-2.7 5.8 4.6 2.7 0.1 2.9 6 9 7.5 4.2 2.4-1.4 17.3-32.8 1.5-5.2 3-3.7 17.5-36.1z",c:[618.2,427.2],ends:[[635,381],[602.9,469.1]]},connaught:{name:"Connaught",d:"M572.5 603.3l-21.3 60 4.8 1.6 1.3 2.3-8.2 35.6 5.1 2.1 28.8-99.2z",c:[560.5,658.9],ends:[[575.8,603.7],[548.2,703.2]]},empress:{name:"Empress",d:"M291.9 926.4l12.5 39.8 4.2 1.4 10.5 11.8 0.1 2.6-2.3 1.3 9.3 14.1 10.7-3.4-11.3-15.6-21.6-52.6z",c:[315.3,970],ends:[[293.8,925.4],[328.8,998]]},turn2:{name:"Turn 2",d:"M1516.9 121.8l6.1 20.1 62.8 0.8 6 3.5 3.2 5.7 14.3-3.3-4.2-13.6-4.3-8.4-4.5-5-6.9-3.1-13-0.3z",c:[1580.9,133.9],ends:[[1516.4,127.8],[1610.4,136.7]]},chicane2:{name:"Chicane @ Turn 2",d:"M1467.6 234.6l8.7 111.1 8-1.4 1.6-12.4 8.6-0.1 0.6-2.3-1-20.1 8.8 1.8-1.1-17.6 1.4-4.6-1.6-42.9z",c:[1491.6,306.1],ends:[[1491.5,345.8],[1491.7,234.6]]},t1:{name:"Turn 1",d:"M1609.8 151.4l-14.1 3.4 17.1 96.4 3.7-2.2 1.9 1.2 1.2 13.5 8.2-7.9z",c:[1614.4,225.2],ends:[[1620.7,263.5],[1602.5,152.6]]},pitexit:{name:"Pit Exit",d:"M1578.9 283.4l-7.4 5.2 4 23.6 6.4-8.9z",c:[1577,296.9],ends:[[1576.2,283.6],[1577.9,312]]},republic:{name:"Republic",d:"M1451.7 554l-12.8 5.8 14.3 0.2 1.6-2.2 2-0.1 1-0.9 1.5-0.2-1-0.5 1.6-0.8 5.1-1.2-8-0.2z",c:[1456.7,556.1],ends:[[1439,560.1],[1465.1,554.3]]},raffles:{name:"Raffles",d:"M1484.3 601.7l0.2 13.5 12.5 7.1-0.2-5.8-2.1-5.4-3.9-2.4-0.8-4.2z",c:[1491.2,611.4],ends:[[1497.7,621.8],[1484.8,601.4]]},pit:{name:"Pit",d:"M1636.8 377.2l-10.9 7.7 19.9 138.5 9.5-8.2 2.8-0.6zM1647.7 538.2l4.5 40 9.2-6 3.6 1.1-4.4-39.3-8.8 6.4-2.9-0.4z",c:[1650.8,516],ends:[[1659.3,577.2],[1631.6,377.9]]},superpit:{name:"Super Pit",d:"M1666.6 589.7l-8.1 6.5-4.4 0.2 4.9 44.3 2.9 1.7 0.9 10.4 1.9 3.3 6 2.2-3.4 9.5 2 14.9 7.6-2.9z",c:[1664.7,642.1],ends:[[1657.9,590.8],[1670.1,682.6]]},bayfront:{name:"Bayfront",d:"M1296.4 824.2l-3.8 2.5 2.3 2.8-1.3 2.8 1.6 2.4-1.7 1.7 1.4 2-1.8 2.2 1.2 1.7 11.1-7.3zM1306.1 849.7l1.1 0.9 3-1.5 2 0.8 2.9-1.8 4.8 2.3 4.7-1.3-12.9-7.1-1.4 1.8 3 0.4 0.3 3.2z",c:[1304.7,841.2],ends:[[1290.1,829.9],[1321,853.7]]},promenade:{name:"Promenade",d:"M1426.6 864.8l51.6 4.2-5.1-6.3-44.7-4.2z",c:[1451.6,863.8],ends:[[1426.9,861.5],[1478.4,866.3]]},skyline:{name:"Skyline",d:"M1468.9 845.4l-1.6 3.2 31 2.7 1.5-3.1z",c:[1483.6,848.4],ends:[[1467.4,847],[1499.7,849.7]]},marinabay:{name:"Marina Bay",d:"M1660.1 835.6l-7.2 6 0.7 2-0.9 1.6-6.9 5.5 0.7 2.7-3 2.7 0.9 1.8-0.7 1.2 2.5 2.6 21.6-17.9z",c:[1650.6,849.9],ends:[[1662,837.3],[1642.8,858.6]]}},gates:[{id:"g1",n:"1",name:"Republic Blvd",pt:[1059.5,278.5],xy:[1494,-48]},{id:"g2",n:"2",name:"Temasek Ave",pt:[792.9,484.8],xy:[1291.6,547.7]},{id:"g3a",n:"3A",name:"Stamford",pt:[386.4,184.7],xy:[495.8,417.4]},{id:"g3b",n:"3B",name:"Stamford",pt:[425.3,169.6],xy:[535.4,367.1]},{id:"g4",n:"4",name:"Empress",pt:[64.3,388],xy:[232.1,957.6]},{id:"g5",n:"5",name:"Fullerton",pt:[141.6,578],xy:[467.7,1143]},{id:"g6",n:"6",name:"Jubilee",pt:[200.4,552.4],xy:[548,1084.5]},{id:"g7",n:"7",name:"Marina Square",pt:[445.9,356.8],xy:[720.3,608.5]},{id:"g8",n:"8",name:"Helix",pt:[593.2,741.6],xy:[1214,872]}],stages:[{id:"padang",pt:[240.5,249.5],xy:[359,631.4]},{id:"downtown",pt:[307.2,313.6],xy:[503.6,664.2]},{id:"garage",pt:[199.9,378.4],xy:[415.2,844.5]},{id:"waterside",pt:[151.2,412.2],xy:[363.9,934.9]},{id:"dbsot",pt:[372,489.3],xy:[725,843]},{id:"wharf",pt:[1125.3,221.6],xy:[1585,-270]},{id:"barge",pt:[1127.2,372.8],xy:[1642.5,4.7]}],villages:[{id:"v4",pt:[276,346],xy:[493.2,735.5]},{id:"v1",pt:[1106,252.8],xy:[1560,-160]}],platforms:[{id:"empressP",name:"Empress Platform",pt:[114.8,413],xy:[319.7,963.4]},{id:"t1P",name:"Turn 1 Platform",pt:[1042,458],xy:[1615.5,273.8]}],underpass:[{n:"A",pt:[374.4,284.8],xy:[575.4,575]},{n:"B",pt:[400.8,267.3],xy:[596.3,526.9]},{n:"C",pt:[411.6,304.7],xy:[643.4,571.1]},{n:"D",pt:[390,325.6],xy:[623.5,611.9]}],overpass:[1930,3698,1390,1280,4358,1050,812,210],trackmarks:{start:16,finish:4790,podium:4758},amen:{wc:[[1489.9,613],[1314.4,848],[1296.3,833],[1491.5,85.7],[1498.7,25.8],[1677.8,569.7],[1672.7,511.4],[1663.8,459],[1698.7,792],[1353.7,816.6],[1320,736],[1335.9,859],[1493.6,671.2],[1424.9,555.9],[662.2,566.5],[587.3,326.7],[417.6,591.8],[477.5,630.1],[337.5,675.8],[431.4,742.6],[1533.8,837.7],[274.3,982.5],[556.1,902.5],[542.4,652.7],[524.4,764.1],[422,925.6],[1512.5,279],[1521.1,-138.4],[1556.9,828.6],[667.1,803.5],[464.2,654.7],[406,789.3],[334.3,1007.6],[532.3,678.9],[1655.6,247.1],[1473.6,-91.5],[1572.9,-106.4]],fnb:[[457,902.5],[363.4,901.3],[271.8,962.1],[528,1024.5],[463.8,778],[797.8,682.4],[1303.4,862.6],[1623.8,874.7],[1681.5,590.5],[1666.7,491.8],[1634.1,315.1],[1528.1,316.8],[1444,598.5],[1300.8,709.9],[1416.9,561.4],[591.1,347.1]],bar:[[428,710.7],[294.6,994.3],[1698.4,530.2],[1528.8,-39.5],[1568,49.4],[1491.9,367.5],[1457.6,552.4],[1510,-114.1],[439.7,845.2],[430.2,890.5],[389.8,936.7],[542.2,945.4],[362,676.7],[338.4,707.6],[401.8,601],[411.9,574.1],[459.7,635.7],[523,654.7],[596.5,469.5],[602.6,413.2],[581.5,850.6]],water:[[1455.3,553.4],[645,370.7],[1473.5,-121.4],[1514.6,39.5],[1640.1,238.6],[1552.4,318.5],[1654.4,527.6],[1659.7,584.5],[1396,860.9],[1374.3,816.7],[545.4,921.6],[432.6,783.8],[256.2,969.6],[541.3,604.2],[513.1,791.9]],aid:[[395.8,583.6],[528.1,720.5],[558.2,343.9],[817.7,700.8],[1440.6,554.5],[1505.8,415.9],[1443.5,837.5],[583,826.8],[307,977],[1480,71.9],[1542.8,-106.3],[1518.6,-206.5]],info:[[537.4,433.4],[526.6,810.7],[445.4,758],[252.7,939.7],[470.5,1125.4],[740.6,626.7],[1444.6,825.6],[1304.4,554.8],[1663.9,275],[1488.7,-78.8]],merch:[[705.3,810],[760.1,648.4],[1266.2,550.4],[1654.1,303.5],[1457.4,-102.8],[1546.9,16.1],[553.5,450.1],[460.1,802.2],[283,947.4]],tix:[[1442.5,-77.7],[516.5,382.5],[1227.2,978.7],[452.1,1147.8],[213.4,962.2],[1300.2,545]],walk:[[685,607.7],[717.3,640.6],[742.9,662.9],[771.9,688],[1362.8,831.3],[1422.6,839.4],[1465.3,594.5],[1298.3,747.6],[1439.7,564.6],[1467.7,553.1],[1461,552.2],[1416,861.3],[1545.3,873.1],[1586.3,875.9],[1626,341.2],[1689.3,780.8],[1623.3,291.5],[1549.7,263.5],[534,972],[554.5,876.1],[588.2,714.4],[514.2,1076.6],[367.4,1015.8],[358.5,960.1],[531.4,465.4],[554.1,487.4],[612.7,499.8],[645.9,438.7],[669.9,374.4],[301.9,904]],screen:[[1520.6,-226.3],[1461.7,-209.8],[1511.9,868.1],[1361.3,854.9],[1612.3,839.8],[328.1,729.9],[421.6,554.7],[355,656.7],[270.4,693.7],[362.9,530.3],[383,605.3],[446.2,794.4]]}},roadlab:[["FORT CANNING LINK",-270,-81,35.4,4],["FORT CANNING LINK",-71,107,35.2,4],["KIRK TERRACE",-48,-438,-70.9,1],["TEMASEK BOULEVARD",950,348,-59.8,2],["TEMASEK BOULEVARD",1098,91,-58.2,2],["BUSSORAH STREET",1178,-492,54.8,1],["MUSCAT STREET",1087,-567,45.3,1],["HAJI LANE",1028,-523,51.6,1],["PERCIVAL ROAD",-293,-25,5.6,1],["BAIN STREET",481,-81,37.9,1],["LIANG SEAH STREET",766,-174,47.9,1],["TAN QUEE LAN STREET",804,-220,46.8,1],["WATERLOO STREET",265,-296,-50,1],["ROCHOR CANAL ROAD",720,-795,-36.6,1],["JAVA ROAD",1505,-534,59.5,1],["JALAN KLAPA",1157,-847,57.4,1],["SULTAN GATE",1238,-581,58.5,1],["KANDAHAR STREET",1139,-642,54.3,1],["SUNGEI ROAD",630,-794,-22.8,1],["ALIWAL STREET",1266,-674,58.1,1],["JALAN PINANG",994,-695,49.4,1],["VICTORIA LANE",927,-828,51.9,1],["OLDHAM LANE",-395,-340,-75.5,1],["PURVIS STREET",611,-16,38,1],["MOUNT SOPHIA",-318,-512,53.1,1],["NIVEN ROAD",3,-714,-77.9,1],["ADIS ROAD",-125,-470,-89.8,1],["PENANG LANE",-574,-101,86.2,1],["PRINSEP LINK",133,-394,40.5,1],["MANILA STREET",488,-301,38.6,1],["CHENG YAN PLACE",561,-388,43.2,1],["BENCOOLEN LINK",326,-452,39.6,1],["SHORT STREET",162,-705,-48.5,1],["MCNALLY STREET",194,-653,40.1,1],["UPPER WILKIE ROAD",-247,-826,32.7,1],["SOPHIA ROAD",-432,-785,57.8,1],["SOPHIA ROAD",-99,-583,11.2,1],["WILKIE ROAD",-274,-761,43.6,1],["FORT CANNING ROAD",-513,-42,-39.1,4],["REPUBLIC BOULEVARD",1414,-25,-45.8,5],["HANDY ROAD",-339,-348,36.9,1],["EAST COAST PARKWAY",1122,-22,42.2,5],["EAST COAST PARKWAY",1322,781,87.9,5],["EAST COAST PARKWAY",1307,361,81.2,5],["MAYO STREET",474,-842,38.1,1],["MINTO ROAD",1416,-706,-49.6,1],["REPUBLIC AVENUE",1502,-421,-36.1,5],["SEAH STREET",616,80,38.3,1],["BAGHDAD STREET",1168,-539,-28.2,1],["ARAB STREET",1030,-575,49.2,1],["PRINSEP STREET",322,-715,-50.4,1],["WILKIE TERRACE",-65,-667,-52.6,1],["PAHANG STREET",1298,-619,-34.6,1],["REPUBLIC AVENUE",1498,-227,-78.8,4],["REPUBLIC AVENUE",1966,-739,62.4,4],["REPUBLIC AVENUE",1752,-421,-25.1,4],["BEACH ROAD",1566,-633,-32.9,3],["BEACH ROAD",1202,-425,-35.4,3],["BEACH ROAD",891,-145,-44.9,3],["BEACH ROAD",559,314,-62.1,3],["BEACH ROAD",1784,-796,-40.2,3],["QUEEN STREET",780,-731,-49.5,2],["QUEEN STREET",509,-417,-51.6,2],["QUEEN STREET",241,-95,-49.8,2],["PENANG LANE",-537,-276,-73.1,2],["ARAB STREET",843,-764,44.8,2],["FORT CANNING ROAD",-220,-111,8.7,3],["JALAN SULTAN",1342,-684,59.1,3],["MIDDLE ROAD",190,-480,34,3],["MIDDLE ROAD",520,-221,41.3,3],["MIDDLE ROAD",832,68,36.8,3],["NORTH BRIDGE ROAD",1273,-855,-17,3],["NORTH BRIDGE ROAD",979,-574,-49.4,3],["NORTH BRIDGE ROAD",707,-254,-52.9,3],["NORTH BRIDGE ROAD",401,152,-53.8,3],["NORTH BRIDGE ROAD",174,504,-61.9,3],["PRINSEP STREET",-77,-245,-50.4,4],["BRAS BASAH ROAD",-71,-217,36.7,4],["BRAS BASAH ROAD",361,122,36.9,4],["BRAS BASAH ROAD",702,366,30.4,4],["SELEGIE ROAD",49,-504,-76.2,4],["REPUBLIC BOULEVARD",1479,-23,-81.4,4],["REPUBLIC BOULEVARD",1484,456,79,4],["JALAN BESAR",547,-827,-56.8,4],["ORCHARD ROAD",-460,-303,17.9,4],["ORCHARD ROAD",-145,-150,38.8,4],["PENANG ROAD",-284,-163,-32.5,4],["VICTORIA STREET",1010,-781,-43,4],["VICTORIA STREET",728,-471,-47.9,4],["VICTORIA STREET",458,-149,-51.1,4],["VICTORIA STREET",202,121,-46,4],["BENCOOLEN STREET",409,-644,-50.3,4],["BENCOOLEN STREET",144,-318,-49.4,4],["CLEMENCEAU AVENUE",-594,199,83,4],["STAMFORD ROAD",-25,-32,57,4],["STAMFORD ROAD",499,460,41,4],["STAMFORD ROAD",144,237,32.3,4],["SUNGEI ROAD",385,-831,23.3,5],["ROCHOR ROAD",960,-182,47.6,5],["ROCHOR ROAD",677,-492,51.4,5],["OPHIR ROAD",661,-730,21.2,5],["OPHIR ROAD",992,-478,39.6,5],["OPHIR ROAD",1221,-133,69.4,5],["OPHIR ROAD",1366,255,56.4,5],["ROCHOR CANAL ROAD",356,-822,13.5,5],["NICOLL HIGHWAY",1569,-481,-36.9,5],["NICOLL HIGHWAY",1229,-235,-36.1,5],["NICOLL HIGHWAY",673,418,-58.8,5],["NICOLL HIGHWAY",898,64,-51,5],["NICOLL HIGHWAY",1830,-685,-32.3,5],["CENTRAL EXPRESSWAY",-564,866,40.3,5],["CENTRAL EXPRESSWAY",-574,184,83.7,5],["RAFFLES LINK",729,514,-73,1],["RAFFLES BOULEVARD",859,457,29.8,4],["RAFFLES BOULEVARD",1254,571,3.7,4],["OLD PARLIAMENT LANE",206,880,-54.7,1],["EMPRESS PLACE",235,967,35.4,1],["COLEMAN STREET",-40,416,31.2,1],["TELOK AYER STREET",-76,1529,-59.2,1],["TELOK AYER STREET",-277,1897,-71.6,1],["WALLICH STREET",-432,2119,-14.2,1],["UPPER CIRCULAR ROAD",-139,859,39.1,1],["CARPENTER STREET",-187,926,34.2,1],["HONGKONG STREET",-234,991,30.9,1],["UPPER HOKIEN STREET",-404,1205,28.8,1],["LORONG TELOK",-95,1088,-62.6,1],["MOSQUE STREET",-509,1411,29.1,1],["TEMPLE STREET",-540,1537,29.2,1],["TAN TYE PLACE",-469,581,-55.2,1],["BOON TAT STREET",-78,1712,29.3,1],["MAXWELL LINK",-91,2067,-58.2,1],["STANLEY STREET",-157,1786,-58.5,1],["KADAYANALLUR STREET",-494,1824,-33.8,1],["ERSKINE ROAD",-476,1728,63.1,1],["CLUB STREET",-379,1642,45.4,1],["CIRCULAR ROAD",-57,1078,70.3,1],["MALACCA STREET",146,1409,5.3,1],["MARKET STREET",97,1608,88.5,1],["MARKET STREET",100,1331,-86,1],["PHILLIP STREET",31,1315,-74,1],["AMOY STREET",-276,1736,-62.1,1],["MARINA VIEW LINK",297,1728,-88.4,1],["PECK SEAH STREET",-505,2037,-80.4,1],["D\u2019ALMEIDA STREET",196,1473,-85.2,1],["BOON TAT LINK",20,1890,-58.4,1],["NEW MARKET ROAD",-532,1030,-46.1,1],["TEMASEK AVENUE",1061,268,-19.2,1],["MCCALLUM STREET",-207,1877,29.3,1],["SHEARES LINK",1168,1592,33.4,1],["MOHAMED ALI LANE",-385,1530,25,1],["LOKE YEW STREET",-15,283,37.2,1],["ANN SIANG ROAD",-408,1721,57.1,1],["TRAS STREET",-575,2058,-79.9,1],["CONNAUGHT DRIVE",332,887,50.3,1],["CLARKE QUAY",-567,610,37.1,1],["MARINA GROVE",1990,2110,32.4,1],["MARINA GROVE",1743,1957,33.9,1],["MARINA VIEW",398,1744,-56.5,1],["RIVER VALLEY ROAD",-484,493,34.6,4],["RIVER VALLEY ROAD",-124,698,8.3,4],["CANNING RISE",-104,335,60.8,1],["STANLEY ST",-149,1975,-59.1,1],["HIGH STREET",-11,645,36.8,2],["NORTH BOAT QUAY",-63,744,32,2],["PARLIAMENT PLACE",142,765,38.7,2],["COLEMAN STREET",198,543,28.8,2],["SUPREME COURT LANE",191,670,-60.2,2],["ST ANDREW\u2019S ROAD",309,648,-60.8,2],["TEMASEK AVENUE",1225,289,36.1,2],["SOUTH CANAL ROAD",-144,1141,28.2,2],["FULLERTON SQUARE",399,1253,63,2],["CHULIA STREET",98,1262,12.2,2],["MARINA VIEW",252,1977,-57.6,2],["FOUNTAIN OF WEALTH",1049,236,-2.5,2],["STRAITS VIEW",432,1873,-57.4,2],["MARINA WAY",563,2021,-57,2],["MERCHANT ROAD",-562,858,42.2,2],["NORTH CANAL ROAD",-231,1083,26.8,2],["COMMERCE STREET",253,1915,32.8,2],["SHENTON LANE",72,2021,-58.4,2],["BATTERY ROAD",270,1253,-27.3,2],["MARINA SOUTH AVENUE",1834,1932,-58.5,2],["SOUTH BRIDGE ROAD",-458,1562,-60.8,3],["SOUTH BRIDGE ROAD",-122,985,-59.1,3],["CECIL STREET",-224,2011,-57.8,3],["CECIL STREET",-5,1652,-58.5,3],["TANJONG PAGAR ROAD",-598,1791,89.6,3],["MERCHANT ROAD",-447,959,35.9,3],["MCCALLUM STREET",-73,1958,31.2,3],["TEMASEK AVENUE",1264,669,88.4,3],["MAXWELL ROAD",-536,1857,50.3,3],["MAXWELL ROAD",-317,2110,44.2,3],["BAYFRONT AVENUE",797,2023,-56.8,3],["BAYFRONT AVENUE",1024,1670,-56.6,3],["BAYFRONT AVENUE",1233,1307,-71.4,3],["BAYFRONT AVENUE",1265,889,-87.9,3],["MARINA GARDENS DRIVE",1599,1987,-56.6,3],["MARINA GARDENS DRIVE",1838,1766,-13.8,3],["MARINA GARDENS DRIVE",2235,1858,32.8,3],["PARK STREET",159,2096,32.3,3],["CHINA STREET",-182,1403,-57.5,3],["HILL STREET",49,366,-63.2,4],["NEW BRIDGE ROAD",-476,1132,-49.9,4],["NEW BRIDGE ROAD",-275,894,-49.8,4],["UPPER CROSS STREET",-496,1352,31.5,4],["COLLYER QUAY",197,1530,1.4,4],["CHURCH STREET",5,1385,46.9,4],["CENTRAL BOULEVARD",657,2072,31.6,4],["CENTRAL BOULEVARD",305,1844,30.3,4],["UPPER PICKERING STREET",-369,1161,28.8,4],["PICKERING STREET",-193,1259,29.4,4],["EU TONG SEN STREET",-508,1135,-49.7,4],["EU TONG SEN STREET",-235,816,-50.7,4],["SHEARES AVENUE",999,2022,-56.6,4],["SHEARES AVENUE",1218,1665,-62.4,4],["SHEARES AVENUE",1327,1262,-85.8,4],["MARINA BOULEVARD",411,1669,32.7,4],["MARINA BOULEVARD",764,1896,32.7,4],["MARINA BOULEVARD",1118,2122,32.8,4],["CROSS STREET",36,1659,29.3,4],["CROSS STREET",-329,1452,30.2,4],["RAFFLES AVENUE",1459,752,-55.9,4],["RAFFLES AVENUE",1049,755,3,4],["RAFFLES AVENUE",671,622,40.5,4],["HAVELOCK ROAD",-545,1059,31.5,4],["ESPLANADE DRIVE",504,937,-79.3,5],["SHENTON WAY",1,2022,-58.9,5],["RAFFLES QUAY",196,1706,-57.1,5],["FULLERTON ROAD",426,1239,-66.5,5],["COLLYER QUAY",314,1494,-49.5,5],["ROBINSON ROAD",-104,2e3,-58.1,5],["ROBINSON ROAD",126,1649,-52.7,5],["EAST COAST PARKWAY",1339,780,-86.8,5],["EAST COAST PARKWAY",1433,381,-46.4,5],["EAST COAST PARKWAY",1854,240,-11.6,5],["EAST COAST PARKWAY",2265,156,-11.6,5],["TANJONG RHU VIEW",2143,-151,-.3,1],["RHU CROSS",1978,-95,77.9,1],["RHU CROSS",2081,184,80.3,1],["TANJONG RHU ROAD",2345,-64,-2.4,2],["TANJONG RHU ROAD",2094,56,-42.8,2],["MARINA COASTAL EXPRESSWAY",2375,2055,-35.8,5],["MARINA SOUTH DRIVE",2386,2038,-49.2,1],["GARDENS BY THE BAY",1824,1630,-53.9,1]],src:{osm:"OpenFreeMap planet 20260927_080001_pt (OpenStreetMap contributors, ODbL)",cpm:"Formula 1 Singapore Airlines Singapore Grand Prix 2026 \xB7 Circuit Park Map (as of 10 Sep 2026)"}};var Be={id:"sgp26",raceId:"f1-2026-17-singaporegrandprix",round:"R17",proj:{lon0:103.8495,lat0:1.2965,kxLat:1.29},tz:{off:8,abbr:"SGT",name:"\uC2F1\uAC00\uD3EC\uB974 \uC2DC\uAC04",utc:"UTC+8"},day0:[2026,9,9],days:[{d:"10.09",w:"\uAE08",en:"FRI"},{d:"10.10",w:"\uD1A0",en:"SAT"},{d:"10.11",w:"\uC77C",en:"SUN"}],title:"\uC2F1\uAC00\uD3EC\uB974 \uADF8\uB791\uD504\uB9AC",heroEn:"Singapore Grand Prix \xB7 \uCCAB \uC2A4\uD504\uB9B0\uD2B8 \uC704\uCF04\uB4DC",markup:{aria:"\uC2F1\uAC00\uD3EC\uB974 \uB9C8\uB9AC\uB098 \uBCA0\uC774 \uC2A4\uD2B8\uB9AC\uD2B8 \uC11C\uD0B7 \uC9C0\uB3C4",circuit:"\uB9C8\uB9AC\uB098 \uBCA0\uC774 \uC2A4\uD2B8\uB9AC\uD2B8 \uC11C\uD0B7",dates:"10.09\u201311"},overtake:[1,7,14,16],pitFallback:[4700,225],geoBox:[-400,2300,-500,2e3],zones:{1:{badge:"ZONE 1",short:"Z1",name:"Zone 1"},2:{badge:"ZONE 2",short:"Z2",name:"Zone 2"},3:{badge:"ZONE 3",short:"Z3",name:"Zone 3"},4:{badge:"ZONE 4",short:"Z4",name:"Zone 4"}},zoneNote:{1:"Zone 1 \uAD6C\uC5ED \xB7 Zone 1 \uD2F0\uCF13\uC774\uB098 Premier \uC6CC\uD06C\uC5B4\uBC14\uC6C3\uC774 \uC788\uC5B4\uC57C \uB4E4\uC5B4\uAC08 \uC218 \uC788\uC5B4\uC694"},spots:[{id:"pit",name:"Pit",zone:1,all:1,ll:[103.86478,1.29085],R:175,L:230,tags:["start","podium"],desc:"\uCD9C\uBC1C\xB7\uD53C\uB2C8\uC2DC \uC9C1\uC120. \uADF8\uB9AC\uB4DC, \uD53C\uD2B8 \uC2A4\uD1B1, \uD53C\uB2C8\uC2DC, \uD3EC\uB514\uC6C0\uC744 \uD55C \uC790\uB9AC\uC5D0\uC11C \uBD10\uC694."},{id:"superpit",name:"Super Pit",zone:1,all:1,ll:[103.8647,1.2924],R:170,L:120,tags:["start","podium"],desc:"\uCD9C\uBC1C\xB7\uD53C\uB2C8\uC2DC \uC9C1\uC120 \uBD81\uCABD\uC758 \uC0C1\uC704 \uC88C\uC11D. \uD53C\uD2B8\uB808\uC778\uACFC \uD3EC\uB514\uC6C0 \uCABD \uC2DC\uC57C."},{id:"pitexit",name:"Pit Exit",zone:1,all:1,ll:[103.86465,1.2935],R:160,L:90,tags:["start"],desc:"\uD53C\uD2B8 \uCD9C\uAD6C \uCABD. \uD53C\uD2B8 \uC2A4\uD1B1 \uB4A4 \uD2B8\uB799\uC73C\uB85C \uB3CC\uC544\uC624\uB294 \uCC28\uC640 \uC5B8\uB354\uCEF7 \uC2F8\uC6C0\uC744 \uBD10\uC694."},{id:"t1",name:"Turn 1",zone:1,all:1,ll:[103.86455,1.2945],R:190,L:110,tags:["overtake","start"],desc:"\uBA54\uC778 \uC9C1\uC120 \uB05D \uCCAB \uBE0C\uB808\uC774\uD0B9 \uC9C0\uC810. \uC624\uD504\uB2DD \uB7A9 \uACBD\uD569\uACFC \uCD94\uC6D4\uC774 \uC7A6\uC544\uC694."},{id:"chicane2",name:"Chicane @ Turn 2",zone:1,all:1,ll:[103.86295,1.29525],R:170,L:90,tags:["start"],desc:"1~3\uBC88 \uCF54\uB108\uB85C \uC774\uC5B4\uC9C0\uB294 \uC624\uD504\uB2DD \uC2DC\uD000\uC2A4\uB97C \uAC00\uAE4C\uC774\uC11C \uBD10\uC694."},{id:"republic",name:"Republic",zone:1,all:1,ll:[103.8633,1.2911],R:160,L:110,tags:["mrt"],desc:"4~5\uBC88 \uCF54\uB108. \uBAA8\uB4E0 \uAD6C\uC5ED\uC5D0 \uB4E4\uC5B4\uAC08 \uC218 \uC788\uB294 \uC88C\uC11D\uC774\uACE0, \uD30C\uB2F9 \uBB34\uB300\uAE4C\uC9C0\uB294 \uAC78\uC5B4\uC11C 20\uBD84\uCBE4 \uAC78\uB824\uC694."},{id:"bayfront",name:"Bayfront",zone:1,all:1,ll:[103.8606,1.2893],R:165,L:120,tags:["overtake"],desc:"16~17\uBC88 \uCF54\uB108. \uBCA4\uC800\uBBFC \uC2DC\uC5B4\uC2A4 \uBE0C\uB9AC\uC9C0 \uC544\uB798, \uAE34 \uC9C1\uC120 \uB05D \uBE0C\uB808\uC774\uD0B9 \uAD6C\uAC04\uC774\uC5D0\uC694."},{id:"marinabay",name:"Marina Bay",zone:1,all:1,ll:[103.86505,1.28915],R:160,L:110,tags:["landmark"],desc:"\uB9C8\uC9C0\uB9C9 18~19\uBC88 \uCF54\uB108. \uB4A4\uB85C \uC2F1\uAC00\uD3EC\uB974 \uD50C\uB77C\uC774\uC5B4\uAC00 \uBCF4\uC5EC\uC694."},{id:"stamford",name:"Stamford",zone:4,ll:[103.85625,1.2938],R:185,L:130,tags:["overtake"],desc:"7~8\uBC88 \uCF54\uB108. \uBE0C\uB808\uC774\uD0B9 \uAD6C\uAC04\uC774\uB77C \uCD94\uC6D4\uC774 \uC790\uC8FC \uB098\uC624\uB294 \uC790\uB9AC\uB85C \uAF3D\uD600\uC694."},{id:"padang",name:"Padang",zone:4,ll:[103.85255,1.2903],R:160,L:150,tags:["stage","landmark"],desc:"10\uBC88 \uCF54\uB108. \uD30C\uB2F9 \uBB34\uB300 \uD5E4\uB4DC\uB77C\uC774\uB108 \uACF5\uC5F0\uC7A5\uAE4C\uC9C0 \uBA87 \uBD84\uC774\uBA74 \uAC00\uC694."},{id:"connaught",name:"Connaught",zone:4,ll:[103.85415,1.28985],R:150,L:110,tags:["overtake"],desc:"14\uBC88 \uCF54\uB108. \uC5D0\uC2A4\uD50C\uB7EC\uB124\uC774\uB4DC \uB4DC\uB77C\uC774\uBE0C \uB05D \uD558\uB4DC \uBE0C\uB808\uC774\uD0B9 \uAD6C\uAC04."},{id:"empress",name:"Empress",zone:4,ll:[103.85175,1.28845],R:140,L:90,tags:[],desc:"11\uBC88 \uCF54\uB108. \uC564\uB354\uC2A8 \uBE0C\uB9AC\uC9C0 \uC55E \uC881\uC740 \uC9C4\uC785\uBD80."},{id:"orange",name:"Orange @ Empress",zone:4,ll:[103.85215,1.28795],R:130,L:70,tags:[],desc:"12\uBC88 \uCF54\uB108 \uCD9C\uAD6C\uB97C \uB2E4\uB978 \uAC01\uB3C4\uC5D0\uC11C \uBD10\uC694."}],standOf:{pit:"pit",superpit:"superpit",pitexit:"pitexit",t1:"t1",chicane2:"chicane2",republic:"republic",bayfront:"bayfront",marinabay:"marinabay",stamford:"stamford",padang:"padangB",connaught:"connaught",empress:"empress"},extraStands:["padangA","turn2","raffles","promenade","skyline"],stages:[{id:"padang",name:"Padang Stage",zone:4,ll:[103.8537,1.2903],desc:"\uD30C\uB2F9 \uC794\uB514 \uAD11\uC7A5\uC758 \uBA54\uC778 \uBB34\uB300. \uBAA8\uB4E0 \uD2F0\uCF13\uC5D0 \uC774 \uBB34\uB300 \uC785\uC7A5\uC774 \uD3EC\uD568\uB3FC\uC694."},{id:"wharf",name:"Wharf Stage",zone:1,ll:[103.8622,1.2881],desc:""},{id:"barge",name:"Barge Stage",zone:1,ll:[103.8611,1.2873],desc:"2026\uB144 \uC0C8\uB85C \uC0DD\uAE34 \uBB34\uB300. \uB9C8\uB9AC\uB098 \uBCA0\uC774\uB97C \uB0B4\uB824\uB2E4\uBCF4\uB294 \uC57D\xA03,000\u2060\u33A1 \uADDC\uBAA8\uC758 \uACC4\uB2E8\uC2DD \uBB34\uB300\uC608\uC694."},{id:"downtown",name:"Downtown",zone:4,ll:[103.8549,1.2884],desc:""},{id:"waterside",name:"Waterside",zone:4,ll:[103.8578,1.2886],desc:""},{id:"dbsot",name:"DBS Foundation Outdoor Theatre",short:"DBS Outdoor Theatre",zone:4,ll:[103.8563,1.2885],desc:""},{id:"garage",name:"The Garage",zone:4,ll:[103.8541,1.2893],desc:"\uB9E4\uC77C DJ \uACF5\uC5F0\uC774 \uC5F4\uB824\uC694. \uC2DC\uC791 \uC2DC\uAC01\uC740 \uC544\uC9C1 \uBC1C\uD45C\uB418\uC9C0 \uC54A\uC558\uC5B4\uC694."}],gates:[{id:"g1",n:"1",name:"Republic Blvd",side:1},{id:"g2",n:"2",name:"Temasek Ave",side:2},{id:"g3a",n:"3A",name:"Stamford",side:4},{id:"g3b",n:"3B",name:"Stamford",side:4},{id:"g4",n:"4",name:"Empress",side:4},{id:"g5",n:"5",name:"Fullerton",side:4},{id:"g6",n:"6",name:"Jubilee",side:4},{id:"g7",n:"7",name:"Marina Square",side:4},{id:"g8",n:"8",name:"Helix",side:2}],gateDesc:n=>`Zone ${n.side} \uCABD\uC73C\uB85C \uB4E4\uC5B4\uAC00\uB294 \uAC8C\uC774\uD2B8\uC608\uC694. \uC785\uC7A5\uD560 \uB54C \uAC00\uBC29 \uAC80\uC0AC\uAC00 \uC788\uC73C\uB2C8 \uC5EC\uC720 \uC788\uAC8C \uB3C4\uCC29\uD558\uC138\uC694.`,transit:{items:[{id:"cityhall",name:"City Hall",codes:["NS25","EW13"],ll:[103.8525,1.2931]},{id:"esplanade",name:"Esplanade",codes:["CC3"],ll:[103.8556,1.2935]},{id:"promenade",name:"Promenade",codes:["CC4","DT15"],ll:[103.8603,1.2934]},{id:"raffles",name:"Raffles Place",codes:["NS26","EW14"],ll:[103.8514,1.284]},{id:"bayfrontm",name:"Bayfront",codes:["CE1","DT16"],ll:[103.859,1.282]},{id:"nicoll",name:"Nicoll Highway",codes:["CC5"],ll:[103.8636,1.2999]}],xy:{cityhall:[350,384],esplanade:[656,333],promenade:[1282,423],raffles:[218,1433],bayfrontm:[1110,1538],nicoll:[1591,-368]},layer:"MRT\uC5ED",kicker:"MRT\uC5ED",short:"MRT",near:"MRT\uC640 \uAC00\uAE4C\uC6B4",suffix:"\uC5ED",aria:" MRT\uC5ED ",note:"\uACB0\uC2B9\uC774 \uB05D\uB09C \uB4A4\uC5D0\uB294 \uC5ED\uC774 \uD06C\uAC8C \uBD90\uBCBC\uC694. \uC5F0\uC7A5 \uC6B4\uD589\uC740 SMRT\xB7SBS Transit \uACF5\uC9C0\uB97C \uD655\uC778\uD558\uC138\uC694."},village:{items:[{id:"v1",name:"F1 Village @ Zone 1",zone:1,ll:[103.8621,1.2905]},{id:"v4",name:"F1 Village @ Zone 4",zone:4,ll:[103.8546,1.2912]}],label:"F1 \uBE4C\uB9AC\uC9C0",desc:"\uBA39\uAC70\uB9AC\uC640 \uC990\uAE38 \uAC70\uB9AC\uAC00 \uBAA8\uC778 \uAD6C\uC5ED\uC774\uC5D0\uC694."},landmarks:[{t:"\uB9C8\uB9AC\uB098 \uBCA0\uC774 \uC0CC\uC988",xy:[1249,1404],r:1},{t:"\uC2F1\uAC00\uD3EC\uB974 \uD50C\uB77C\uC774\uC5B4",xy:[1509,781],r:1},{t:"\uB9C8\uB9AC\uB098 \uBCA0\uC774",en:"Marina Bay",xy:[930,1075],r:1,w:1},{t:"\uC5D0\uC2A4\uD50C\uB7EC\uB124\uC774\uB4DC",xy:[700,742],r:2},{t:"\uD30C\uB2F9",xy:[393,646],r:2},{t:"\uC120\uD14D \uC2DC\uD2F0",xy:[1040,115],r:2},{t:"\uB0B4\uC154\uB110 \uAC24\uB7EC\uB9AC",xy:[219,700],r:2},{t:"\uC544\uD2B8\uC0AC\uC774\uC5B8\uC2A4 \uBBA4\uC9C0\uC5C4",xy:[1083,1158],r:2},{t:"\uB9C8\uB9AC\uB098 \uC2A4\uD018\uC5B4",xy:[868,640],r:3},{t:"\uD480\uB7EC\uD134 \uD638\uD154",xy:[398,1138],r:3},{t:"\uB798\uD50C\uC2A4 \uC2DC\uD2F0",xy:[428,300],r:3},{t:"\uBA40\uB77C\uC774\uC5B8",xy:[557,1088],r:3},{t:"\uC804\uC7C1\uAE30\uB150\uACF5\uC6D0",xy:[592,412],r:3},{t:"\uD5EC\uB9AD\uC2A4 \uBE0C\uB9AC\uC9C0",xy:[1252,975],r:3},{t:"\uBE45\uD1A0\uB9AC\uC544 \uADF9\uC7A5",xy:[213,900],r:3},{t:"\uC544\uC2DC\uC544 \uBB38\uBA85 \uBC15\uBB3C\uAD00",xy:[221,1001],r:3},{t:"\uC2F1\uAC00\uD3EC\uB974\uAC15",en:"Singapore River",xy:[-60,1e3],r:3,w:1}],track:[[0,"14:05","14:50","pcca","Porsche Carrera Cup Asia \xB7 Practice","\uD3EC\uB974\uC250 \uCE74\uB808\uB77C\uCEF5 \uC544\uC2DC\uC544 \uC5F0\uC2B5",""],[0,"16:30","17:30","f1","Formula 1 \xB7 Practice 1","F1 \uC5F0\uC2B5 \uC8FC\uD589 1",""],[0,"20:30","21:14","f1","Formula 1 \xB7 Sprint Qualifying","F1 \uC2A4\uD504\uB9B0\uD2B8 \uC608\uC120",""],[1,"15:00","15:30","pcca","Porsche Carrera Cup Asia \xB7 Qualifying","\uD3EC\uB974\uC250 \uCE74\uB808\uB77C\uCEF5 \uC544\uC2DC\uC544 \uC608\uC120",""],[1,"17:00","17:30","f1","Formula 1 \xB7 Sprint","F1 \uC2A4\uD504\uB9B0\uD2B8","21\uB7A9 \uB610\uB294 60\uBD84"],[1,"19:45","20:20","pcca","Porsche Carrera Cup Asia \xB7 First Race","\uD3EC\uB974\uC250 \uCE74\uB808\uB77C\uCEF5 \uC544\uC2DC\uC544 \uB808\uC774\uC2A4 1","12\uB7A9 \uB610\uB294 30\uBD84"],[1,"21:00","22:00","f1","Formula 1 \xB7 Qualifying","F1 \uC608\uC120",""],[2,"15:40","16:15","pcca","Porsche Carrera Cup Asia \xB7 Second Race","\uD3EC\uB974\uC250 \uCE74\uB808\uB77C\uCEF5 \uC544\uC2DC\uC544 \uB808\uC774\uC2A4 2",""],[2,"18:00","18:30","cer","Formula 1 \xB7 Drivers\u2019 Parade","F1 \uB4DC\uB77C\uC774\uBC84 \uD37C\uB808\uC774\uB4DC",""],[2,"19:44","19:46","cer","National Anthem","\uAD6D\uAC00 \uC5F0\uC8FC",""],[2,"20:00","22:00","f1","Formula 1 \xB7 Grand Prix","F1 \uADF8\uB791\uD504\uB9AC \uACB0\uC2B9","62\uB7A9 \uB610\uB294 120\uBD84"]],acts:[[0,"wharf","F1 Drivers\u2019 Fan Forum","14:30","15:10"],[0,"barge","TOKiMONSTA","15:15","16:15"],[0,"downtown","Borderline","15:30","16:15"],[0,"dbsot","Momocurly","17:45","18:30"],[0,"waterside","Shingo Nakamura","17:45","18:45"],[0,"barge","Major Lazer Soundsystem","18:00","19:00"],[0,"downtown","Spacey Jane","18:30","19:15"],[0,"wharf","Split Enz","19:15","20:15"],[0,"padang","CORTIS","19:30","20:20"],[0,"barge","DJ Snake","21:25","22:30"],[0,"padang","JJ Lin","22:30","23:45"],[1,"wharf","F1 Drivers\u2019 Fan Forum","15:10","15:40"],[1,"waterside","Tinzo + Jojo","15:30","16:45"],[1,"downtown","Ezra Collective","15:45","16:30"],[1,"barge","Flight Facilities DJ Set","15:50","16:45"],[1,"dbsot","Pleasantry","16:00","16:45"],[1,"waterside","Ape Drums","17:45","18:45"],[1,"downtown","Ocean Alley","17:45","18:30"],[1,"barge","Rev Run","18:00","19:00"],[1,"padang","Zara Larsson","18:45","19:45"],[1,"wharf","Goo Goo Dolls","19:30","20:30"],[1,"waterside","HYO","19:50","20:50"],[1,"padang","The Killers","22:30","23:45"],[2,"barge","ZHU","15:45","16:30"],[2,"downtown","The Rubens","15:45","16:30"],[2,"waterside","Monochrome","15:45","16:45"],[2,"dbsot","Lola Amour","16:30","17:15"],[2,"barge","Mark Ronson","17:00","18:00"],[2,"downtown","PREP","17:15","18:00"],[2,"wharf","Janet Jackson","18:15","19:15"],[2,"padang","James Arthur","18:15","19:15"],[2,"padang","Lana Del Rey","22:25","23:55",1]],tba:{stage:"garage",name:"The Garage",days:"\uAE08\xB7\uD1A0\xB7\uC77C",acts:["DJ Admin","SHANE 2SWEET","TeenagePop"]},quietTitles:["\uAD6D\uAC00 \uC5F0\uC8FC"],series:{f1:{code:"F1",cls:"f1"},pcca:{code:"PCCA",cls:"",noRound:!0},cer:{code:"F1",cls:"f1"}},tickets:[{id:"pit",name:"Pit \uADF8\uB79C\uB4DC\uC2A4\uD0E0\uB4DC",zl:"Z1",zones:[1,2,3,4],seat:"pit",sub:"\uBAA8\uB4E0 \uAD6C\uC5ED \uC785\uC7A5 \xB7 \uCD9C\uBC1C\xB7\uD53C\uB2C8\uC2DC \uC9C1\uC120 \uC9C0\uC815\uC11D"},{id:"stamford",name:"Stamford \uADF8\uB79C\uB4DC\uC2A4\uD0E0\uB4DC",zl:"Z4",zones:[4],seat:"stamford",sub:"Zone 4 \uC785\uC7A5 \xB7 7~8\uBC88 \uCF54\uB108 \uC9C0\uC815\uC11D"},{id:"premier",name:"Premier \uC6CC\uD06C\uC5B4\uBC14\uC6C3",zl:"ALL",zones:[1,2,3,4],seat:null,sub:"\uBAA8\uB4E0 \uAD6C\uC5ED \uC790\uC720 \uAD00\uB78C \xB7 \uC9C0\uC815\uC11D \uC5C6\uC74C"},{id:"walk4",name:"Zone 4 \uC6CC\uD06C\uC5B4\uBC14\uC6C3",zl:"Z4",zones:[4],seat:null,sub:"Zone 4 \uC790\uC720 \uAD00\uB78C \xB7 \uC9C0\uC815\uC11D \uC5C6\uC74C"},{id:"none",name:"\uD2F0\uCF13 \uC5C6\uC74C \xB7 \uB458\uB7EC\uBCF4\uAE30",zl:"",zones:null,seat:null,sub:"\uC785\uC7A5 \uC81C\uD55C \uC5C6\uC774 \uBAA8\uB4E0 \uC7A5\uC18C\uB97C \uAC19\uC740 \uBC29\uC2DD\uC73C\uB85C \uBCF4\uC5EC\uC918\uC694"}],ticketSub:"\uB4E4\uC5B4\uAC08 \uC218 \uC788\uB294 \uAD6C\uC5ED\uACFC \uB0B4 \uC790\uB9AC\uB97C \uC9C0\uB3C4\uC5D0 \uD45C\uC2DC\uD574\uC694. \uC5B8\uC81C\uB4E0 \uBC14\uAFC0 \uC218 \uC788\uC5B4\uC694.",ticketNote:"\uAD6C\uC5ED\uBCC4 \uC785\uC7A5 \uBC94\uC704\uB294 2026 \uD2F0\uCF13 \uC548\uB0B4\uB97C \uBC14\uD0D5\uC73C\uB85C \uD55C \uB300\uD45C \uC608\uC2DC\uC608\uC694. \uC2E4\uC81C \uC785\uC7A5 \uBC94\uC704\uB294 \uD2F0\uCF13\uC5D0 \uC801\uD78C \uB0B4\uC6A9\uC744 \uB530\uB77C\uC694.",tl:{from:840,to:1440,rows:["padang","wharf","barge","downtown","waterside","dbsot"],names:{padang:"Padang",wharf:"Wharf",barge:"Barge",downtown:"Downtown",waterside:"Waterside",dbsot:"DBS Outdoor Theatre"},trackTag:'<span class="stag f1">F1 <span class="rd">PCCA</span></span>'},turnEmpty:"\uC774 \uCF54\uB108 \uAC00\uAE4C\uC774\uC5D0 \uD45C\uC2DC\uB41C \uADF8\uB79C\uB4DC\uC2A4\uD0E0\uB4DC\uAC00 \uC5C6\uC5B4\uC694.<br>\uC6CC\uD06C\uC5B4\uBC14\uC6C3 \uAD6C\uC5ED\uC5D0\uC11C \uBCFC \uC218 \uC788\uB294\uC9C0 \uD604\uC7A5 \uC548\uB0B4\uB97C \uD655\uC778\uD558\uC138\uC694.",searchPh:"\uC544\uD2F0\uC2A4\uD2B8, \uBB34\uB300, \uAD00\uB78C\uC11D, \uAC8C\uC774\uD2B8, \uC5ED",quick:["Lana Del Rey","The Killers","CORTIS","Stamford","Padang","City Hall","7\uBC88 \uCF54\uB108"],presets:[{d:0,t:"16:20",l:"\uC5F0\uC2B5 \uC8FC\uD589 1 \xB7 10\uBD84 \uC804"},{d:0,t:"19:40",l:"CORTIS \uACF5\uC5F0 \uC911"},{d:1,t:"16:40",l:"\uC2A4\uD504\uB9B0\uD2B8 \xB7 20\uBD84 \uC804"},{d:1,t:"17:12",l:"\uC2A4\uD504\uB9B0\uD2B8 \uC9C4\uD589 \uC911"},{d:2,t:"19:30",l:"\uACB0\uC2B9 \xB7 30\uBD84 \uC804"},{d:2,t:"20:50",l:"\uACB0\uC2B9 \uC9C4\uD589 \uC911"}],demoRange:[720,1439],amen:{wc:["wc","\uD654\uC7A5\uC2E4"],fnb:["food","\uC2DD\uC74C\uB8CC"],bar:["bar","\uBC14"],water:["drop","\uBB3C \uBCF4\uAE09"],aid:["aid","\uC751\uAE09 \uCC98\uCE58"],info:["info","\uC548\uB0B4 \xB7 \uBD84\uC2E4\uBB3C"],merch:["shirt","\uAD7F\uC988"],tix:["ticket","\uD2F0\uCF13 \uBD80\uC2A4"],walk:["eye","\uC6CC\uD06C\uC5B4\uBC14\uC6C3 \uAD00\uB78C \uC9C0\uC810"],screen:["screen","\uB300\uD615 \uC2A4\uD06C\uB9B0"]},amenLegend:[["wc","\uD654\uC7A5\uC2E4"],["food","\uC2DD\uC74C\uB8CC"],["bar","\uBC14"],["drop","\uBB3C \uBCF4\uAE09"],["aid","\uC751\uAE09 \uCC98\uCE58"],["info","\uC548\uB0B4"],["shirt","\uAD7F\uC988"],["ticket","\uD2F0\uCF13 \uBD80\uC2A4"],["eye","\uAD00\uB78C \uC9C0\uC810"],["screen","\uB300\uD615 \uC2A4\uD06C\uB9B0"]],info:{title:"\uC2F1\uAC00\uD3EC\uB974 \uADF8\uB791\uD504\uB9AC \uC11C\uD0B7 \uB9F5",sub:"\uB9C8\uB9AC\uB098 \uBCA0\uC774 \uC2A4\uD2B8\uB9AC\uD2B8 \uC11C\uD0B7 \xB7 4.927km \xB7 19\uAC1C \uCF54\uB108 \xB7 \uACB0\uC2B9 62\uB7A9 \xB7 \uBC18\uC2DC\uACC4 \uBC29\uD5A5",src:[["\uD2B8\uB799 \uD615\uC0C1","bacinger/f1-circuits (MIT) \uC88C\uD45C\uB97C \uC2E4\uCE21 \uBE44\uC728 \uADF8\uB300\uB85C \uC0AC\uC6A9\uD574\uC694"],["\uBC14\uD0D5 \uC9C0\uB3C4","\xA9 OpenStreetMap \uAE30\uC5EC\uC790 (ODbL) \xB7 OpenFreeMap 2026-09-27\uD310\uC5D0\uC11C \uAC74\uBB3C\xB7\uB3C4\uB85C\xB7\uBB3C\uAC00\xB7\uACF5\uC6D0\xB7MRT \uCD9C\uAD6C\uB97C \uADF8\uB300\uB85C \uADF8\uB838\uC5B4\uC694"],["\uD2B8\uB799 \uC138\uC158 \uC2DC\uAC04","Formula 1 \uACF5\uC2DD \uD0C0\uC784\uD14C\uC774\uBE14 \xB7 \uC2F1\uAC00\uD3EC\uB974 \uC2DC\uAC04(SGT \xB7 UTC+8) \xB7 \uBC14\uB014 \uC218 \uC788\uC5B4\uC694"],["\uBB34\uB300 \uACF5\uC5F0","\uC2F1\uAC00\uD3EC\uB974 GP \uC8FC\uCD5C\uCE21 2026 \uB77C\uC778\uC5C5 \uBC1C\uD45C \xB7 \uBC14\uB014 \uC218 \uC788\uC5B4\uC694"],["\uAD00\uB78C\uC11D\xB7\uAC8C\uC774\uD2B8\xB7\uAD6C\uC5ED","\uC2F1\uAC00\uD3EC\uB974 GP \uACF5\uC2DD \uC11C\uD0B7 \uD30C\uD06C \uB9F5(2026-09-10 \uAE30\uC900)\uC744 \uD2B8\uB799\uC5D0 \uB9DE\uCDB0 \uC2E4\uCE21 \uC9C0\uB3C4 \uC704\uB85C \uC62E\uACBC\uC5B4\uC694. \uACF5\uC2DD \uB9F5\uC740 \uCD95\uCC99\uC774 \uC5C6\uB294 \uC548\uB0B4\uB3C4\uB77C \uD2B8\uB799\uC5D0\uC11C \uBA3C \uACF3\uC77C\uC218\uB85D \uC624\uCC28\uAC00 \uCEE4\uC694. \uAD00\uB78C\uC11D\uC5D0\uC11C \uBCF4\uC774\uB294 \uAD6C\uAC04\uC740 \uCD94\uC815\uCE58\uC608\uC694"],["\uB3C4\uBCF4 \uC2DC\uAC04","\uC9C1\uC120 \uAC70\uB9AC \xD7 1.35, \uBD84\uB2F9 72m, \uD2B8\uB799 \uD6A1\uB2E8 1\uD68C\uB2F9 3\uBD84\uC744 \uB354\uD55C \uC608\uC0C1\uCE58\uC608\uC694"],["\uC54C\uB9BC","\uC774 \uD654\uBA74\uC744 \uC5F4\uC5B4 \uB450\uC5C8\uC744 \uB54C \uB2F4\uC740 \uC77C\uC815 \uC2DC\uC791 30\uBD84 \uC804\uC5D0 \uB5A0\uC694"]]}};var Hs=`/* \uB9CC\uB4E0 \uD30C\uC77C: src/styles/tokens.css\uB97C \uC9C0\uB3C4 \uD638\uC2A4\uD2B8 \uBC94\uC704\uB85C */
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
`;var Ws=`/* Live circuit map \u2014 generated by tools/map-css.py from the prototype, re-based on the product DS.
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
`;var Ks=`/* \uC11C\uD0B7 \uB9F5 \uBC14\uD0D5 \uC9C0\uB3C4 \u2014 \uC2E4\uCE21(OpenStreetMap) \uBC14\uD0D5 + \uACF5\uC2DD \uC11C\uD0B7 \uD30C\uD06C \uB9F5\uC758 \uD589\uC0AC \uBC30\uCE58.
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
`;var Gs=`/* the product's 2D map chrome, laid over the 3D picture seen from above */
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
`;var js=`/* \uB9CC\uB4E0 \uD30C\uC77C: \uC9C0\uB3C4 \uC704 \uAE00\uC790\uC640 \uD540\uC740 \uC571 \uD14C\uB9C8\uAC00 \uC544\uB2C8\uB77C 3D \uC7A5\uBA74\uC758 \uB0AE/\uBC24\uC744 \uB530\uB978\uB2E4 */
#cm #mapwrap[data-scene="night"]{--bg:#07080B;--surface:#0E1015;--surface2:#14171E;--surface3:#1C2029;--line:rgba(255,255,255,.07);--line2:rgba(255,255,255,.13);--text:#F4F5F7;--text2:#A5A9B4;--text3:#7C818E;--brand:#F2F4F7;--onbrand:#0B0C10;--signal:#FFD400;--signal-ink:#FFD400;--signal-line:rgba(255,212,0,.28);--signal-wash:rgba(255,212,0,.07);--f1:#E10600;--wec:#2E7DFF;--imsa:#14D19B;--wrc:#FF8A00;--gtwc:#A77BFF;--scrim:rgba(0,0,0,.6);--grid:rgba(255,255,255,.04);--fill:#1C2029;--seg-on:#2C313C;--seg-on-shadow:none;--tab-on:#2A2E38;--glass:rgba(14,16,21,.74);--glass-hi:rgba(255,255,255,.07);--glass-line:rgba(255,255,255,.09);--elev:0 12px 32px rgba(0,0,0,.5),0 2px 6px rgba(0,0,0,.35);--elev-s:0 4px 14px rgba(0,0,0,.4);--land:#07080B;--dots:rgba(242,244,247,.06);--grid-dot:rgba(242,244,247,.06);--water:#11141A;--shore:rgba(255,255,255,.06);--park:rgba(244,245,247,.025);--bldg:#171A21;--bldg-line:rgba(255,255,255,.06);--stand:#4B505B;--stand-lock:#262A32;--trk-case:#000;--trk:#8E939E;--trk-hi:#F4F5F7;--pitlane:#3C414B;--halo:rgba(7,8,11,.92);--seg-bg:rgba(255,255,255,.04);--bm-green:#0E1310;--bm-water:#0C1219;--bm-shore:rgba(150,175,205,.14);--bm-b0:#13161C;--bm-b1:#171A21;--bm-b2:#1B1F27;--bm-bline:rgba(255,255,255,.055);--bm-hw:#2A2F38;--bm-pri:#252931;--bm-sec:#21252C;--bm-ter:#1E2128;--bm-min:#1A1D23;--bm-svc:#16181E;--bm-path:rgba(244,245,247,.16);--bm-case:transparent;--bm-bcase:#07080B;--bm-deck:#1B1E25;--bm-pier:#101318;--bm-zone:rgba(244,245,247,.035);--bm-zline:rgba(244,245,247,.30);--bm-hatch:rgba(244,245,247,.07);--bm-xstand:#2E323B;--bm-plat:#7C818E;--bm-exit:#7C818E;--bm-rdlab:#6C717D;--bm-op:#C9CCD3;--bm-opline:#07080B}
#cm #mapwrap[data-scene="day"]{--bg:#07080B;--surface:#0E1015;--surface2:#14171E;--surface3:#1C2029;--line:rgba(255,255,255,.07);--line2:rgba(255,255,255,.13);--text:#F4F5F7;--text2:#A5A9B4;--text3:#7C818E;--brand:#F2F4F7;--onbrand:#0B0C10;--signal:#FFD400;--signal-ink:#FFD400;--signal-line:rgba(255,212,0,.28);--signal-wash:rgba(255,212,0,.07);--f1:#E10600;--wec:#2E7DFF;--imsa:#14D19B;--wrc:#FF8A00;--gtwc:#A77BFF;--scrim:rgba(0,0,0,.6);--grid:rgba(255,255,255,.04);--fill:#1C2029;--seg-on:#2C313C;--seg-on-shadow:none;--tab-on:#2A2E38;--glass:rgba(14,16,21,.74);--glass-hi:rgba(255,255,255,.07);--glass-line:rgba(255,255,255,.09);--elev:0 12px 32px rgba(0,0,0,.5),0 2px 6px rgba(0,0,0,.35);--elev-s:0 4px 14px rgba(0,0,0,.4);--land:#07080B;--dots:rgba(242,244,247,.06);--grid-dot:rgba(242,244,247,.06);--water:#11141A;--shore:rgba(255,255,255,.06);--park:rgba(244,245,247,.025);--bldg:#171A21;--bldg-line:rgba(255,255,255,.06);--stand:#4B505B;--stand-lock:#262A32;--trk-case:#000;--trk:#8E939E;--trk-hi:#F4F5F7;--pitlane:#3C414B;--halo:rgba(7,8,11,.92);--seg-bg:rgba(255,255,255,.04);--bm-green:#0E1310;--bm-water:#0C1219;--bm-shore:rgba(150,175,205,.14);--bm-b0:#13161C;--bm-b1:#171A21;--bm-b2:#1B1F27;--bm-bline:rgba(255,255,255,.055);--bm-hw:#2A2F38;--bm-pri:#252931;--bm-sec:#21252C;--bm-ter:#1E2128;--bm-min:#1A1D23;--bm-svc:#16181E;--bm-path:rgba(244,245,247,.16);--bm-case:transparent;--bm-bcase:#07080B;--bm-deck:#1B1E25;--bm-pier:#101318;--bm-zone:rgba(244,245,247,.035);--bm-zline:rgba(244,245,247,.30);--bm-hatch:rgba(244,245,247,.07);--bm-xstand:#2E323B;--bm-plat:#7C818E;--bm-exit:#7C818E;--bm-rdlab:#6C717D;--bm-op:#C9CCD3;--bm-opline:#07080B;--bg:#F2F3F5;--surface:#FFFFFF;--surface2:#F7F8FA;--surface3:#EBEDF1;--line:rgba(16,18,24,.09);--line2:rgba(16,18,24,.16);--text:#14161C;--text2:#565B67;--text3:#6A6E78;--brand:#14161C;--onbrand:#FFFFFF;--signal:#FFD400;--signal-ink:#8C6800;--signal-line:rgba(145,108,0,.30);--signal-wash:rgba(255,212,0,.14);--f1:#C10500;--wec:#1C5FD1;--imsa:#00926A;--wrc:#C06400;--gtwc:#6F45CC;--scrim:rgba(20,22,28,.35);--grid:rgba(0,0,0,.04);--fill:#E6E8EC;--seg-on:#FFFFFF;--seg-on-shadow:0 1px 2px rgba(16,18,24,.12);--tab-on:#ECEEF1;--glass:rgba(255,255,255,.8);--glass-hi:rgba(255,255,255,.6);--glass-line:rgba(16,18,24,.08);--elev:0 12px 32px rgba(16,18,24,.14),0 2px 6px rgba(16,18,24,.08);--elev-s:0 4px 14px rgba(16,18,24,.12);--land:#F2F3F5;--dots:rgba(20,22,28,.07);--grid-dot:rgba(20,22,28,.07);--water:#E2E5EA;--shore:rgba(16,18,24,.08);--park:rgba(20,22,28,.03);--bldg:#E6E8EC;--bldg-line:rgba(16,18,24,.1);--stand:#9DA1AA;--stand-lock:#D7DAE0;--trk-case:#FFFFFF;--trk:#6A6E78;--trk-hi:#14161C;--pitlane:#B3B7BF;--halo:rgba(242,243,245,.95);--seg-bg:rgba(0,0,0,.04);--bm-green:#E2E8E1;--bm-water:#D2DBE5;--bm-shore:rgba(40,70,110,.18);--bm-b0:#E4E6EA;--bm-b1:#DEE1E6;--bm-b2:#D6DAE0;--bm-bline:rgba(16,18,24,.08);--bm-hw:#FFFFFF;--bm-pri:#FFFFFF;--bm-sec:#FFFFFF;--bm-ter:#FDFDFD;--bm-min:#FAFAFB;--bm-svc:#F6F7F8;--bm-path:rgba(20,22,28,.22);--bm-case:#D3D6DC;--bm-bcase:#BFC3CA;--bm-deck:#EDEFF2;--bm-pier:#E9EBEE;--bm-zone:rgba(20,22,28,.035);--bm-zline:rgba(20,22,28,.34);--bm-hatch:rgba(20,22,28,.07);--bm-xstand:#BFC3CA;--bm-plat:#6A6E78;--bm-exit:#6A6E78;--bm-rdlab:#7A7E88;--bm-op:#FFFFFF;--bm-opline:#8E929B}
`;function Ys({cam:n,state:f,ui:d,setTime:t,canvas:c,embed:$,ownBack:g,backLabel:v,post:i,autoOrbit:u,hostInit:D,appClock:z,themeUi:H=!0}){let M=document.getElementById("cmroot"),_=document.getElementById("app"),G=M.attachShadow({mode:"open"});G.innerHTML='<style></style><div id="cmhost"><div id="cm"></div></div>',G.firstChild.textContent=Hs+Ws+Ks+Gs+js;let I=G.getElementById("cmhost"),T=G.getElementById("cm"),j=Date.UTC(Be.day0[0],Be.day0[1],Be.day0[2])-Be.tz.off*36e5,C=null,q=!1,y=!1,U=null,L=0,N=0,tt=-1,ot={ms:0,speed:0,demo:!0},et=new Set,at=()=>j+f.day*864e5+f.min*6e4,At=()=>et.forEach(Q=>{try{Q()}catch(mt){console.error(mt)}});function Tt(Q){let mt=Math.floor((Q-j)/864e5),St=(Q-j-mt*864e5)/6e4;mt<0?t(0,720):mt>2?t(2,1439):t(mt,St<360?1439:St)}let It={},ne={get:(Q,mt)=>Object.prototype.hasOwnProperty.call(It,Q)?It[Q]:mt,set:(Q,mt)=>{It[Q]=mt,i("store",{op:"set",key:Q,value:mt})},del:Q=>{delete It[Q],i("store",{op:"del",key:Q})}},pt=()=>{let Q=document.documentElement.dataset.theme;return Q==="light"||Q==="dark"?Q:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"},xt=()=>{I.dataset.theme=pt()};new MutationObserver(xt).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),matchMedia("(prefers-color-scheme: dark)").addEventListener("change",xt);let oe={base:0,at:0,speed:1,demo:!1},Z=()=>{let Q=D&&D.clock;Q&&isFinite(Q.now)?(oe.base=Q.now,oe.at=Date.now(),oe.speed=Q.speed==null?1:Q.speed,oe.demo=!!Q.demo):(oe.base=Date.now(),oe.at=oe.base,oe.speed=1,oe.demo=!1)},ut=()=>oe.base+(Date.now()-oe.at)*oe.speed,Et=Q=>Q>=j+12*36e5&&Q<j+3*864e5,lt=()=>{let Q=ut();Et(Q)&&Tt(Q)};z&&(Z(),lt(),D.onClock=()=>{Z(),q&&lt(),At()});let kt={store:ne,root:T,CK:z?{get demo(){return oe.demo},get speed(){return oe.speed}}:{get demo(){return ot.demo},get speed(){return ot.speed}},now:()=>z?ut():ot.ms,setClock:(Q,mt)=>{if(z){i("clock",{t:Q,speed:mt??1});return}ot.ms=Q,ot.speed=mt??1,ot.demo=!0,Tt(Q),At()},setReal:()=>{if(z){i("clock",{real:!0});return}ot.ms=Date.now(),ot.speed=1,ot.demo=!1,Tt(ot.ms),At()},onClock:Q=>(et.add(Q),()=>et.delete(Q)),active:()=>q,exit:()=>{$?i("close",{}):Nt()},exitLabel:()=>v||"3D\uB85C \uBCF4\uAE30",exitAria:()=>v?v+"\uB85C \uB3CC\uC544\uAC00\uAE30":"3D\uB85C \uBCF4\uAE30",theme:pt,setTheme:Q=>{Q==="light"||Q==="dark"?document.documentElement.dataset.theme=Q:delete document.documentElement.dataset.theme,xt(),i("theme",{theme:Q})},onTicket:Q=>i("ticket",Q||{}),seatView:Q=>{Q&&(Nt(!0),d.enterSeat(Q,"mid"))},onView:Q=>{y&&$t(Q)}},Ft={x:0,y:0};function Pt(){let Q=T.querySelector("#map");if(!Q)return;let mt=Q.getBoundingClientRect(),St=c.getBoundingClientRect();mt.width>0&&mt.height>0&&(Ft.x=mt.left-St.left,Ft.y=mt.top-St.top)}addEventListener("resize",()=>{q&&(Pt(),y&&$t(C.V))});function Wt(Q){let mt=c.clientWidth||1,St=c.clientHeight||1;return{tx:(mt/2-Ft.x-Q.tx)/Q.k,tz:(St/2-Ft.y-Q.ty)/Q.k,dist:n.flatDist(Q.k,St,mt/St),yaw:Ka.yaw,pitch:Ka.pitch,fov:Ka.fov}}function $t(Q){n.snap(Wt(Q))}function se(){D&&D.store&&Object.assign(It,D.store),T.innerHTML=Us(Be),xt(),C=Is(kt,Vs,Be);let Q=document.createElement("div");Q.className="cgrp glass g3d",Q.innerHTML='<button type="button" id="b-3d" aria-label="3D\uB85C \uBCF4\uAE30">3D</button>',T.querySelector("#ctrl").appendChild(Q),Q.firstChild.addEventListener("click",()=>Nt());let mt=document.createElement("button");mt.type="button",mt.className="rbtn glass",mt.id="b-3d-m",mt.setAttribute("aria-label","3D\uB85C \uBCF4\uAE30"),mt.textContent="3D";let St=T.querySelector(".tbar");St.insertBefore(mt,St.firstChild),mt.addEventListener("click",()=>Nt()),g||I.classList.add("noexit"),H||new MutationObserver(()=>{for(let le of T.querySelectorAll("[data-th]")){let qt=le.parentElement,ve=qt&&qt.previousElementSibling;qt&&qt.style.display!=="none"&&(qt.style.display="none",ve&&ve.classList.contains("sh")&&(ve.style.display="none"))}}).observe(T,{childList:!0,subtree:!0}),setInterval(()=>{q&&(z?Math.floor(ut()/6e4)!==tt&&(tt=Math.floor(ut()/6e4),lt()):ot.speed>0&&(ot.ms+=1e3*ot.speed,Tt(ot.ms),At()))},1e3)}function me(){if(q||f.seat)return;q=!0,y=!1,clearTimeout(L),U={yaw:n.cur.yaw,pitch:n.cur.pitch},z?lt():(ot.ms=at(),ot.speed=0,ot.demo=!0),M.hidden=!1,M.classList.remove("show"),C||se(),C.enter(),At();let Q=C.V,mt=c.clientWidth||1,St=c.clientHeight||1,le=ae(St/2/(Math.tan(Se(mt/St)/2)*n.cur.dist)*1.15,Q.kMin,Q.kMax);Pt();let qt=T.querySelector("#map"),ve=qt&&qt.clientWidth||mt,qe=qt&&qt.clientHeight||St;C.go({k:le,tx:ve/2-n.cur.tx*le,ty:qe/2-n.cur.tz*le},!1);let b=f.sel&&Object.keys(C.STAND_OF).find(dt=>C.STAND_OF[dt]===f.sel);b&&C.select("spot",b,{fly:!1}),n.setFlat(!0),n.setAuto(!1);let P=f.reduce?.01:1;n.flyTo(Wt(C.V),P),_.classList.add("flat");let R=++N,it=()=>{if(!(!q||R!==N)){if(n.flying()){requestAnimationFrame(it);return}y=!0,Pt(),$t(C.V),M.classList.add("show"),C.layout(),Pt(),$t(C.V)}};requestAnimationFrame(it),i("mode",{mode:"top"})}let Se=Q=>{let mt=tn*Math.PI/180;return Q<1&&(mt=2*Math.atan(Math.tan(mt/2)/Math.max(Q,.45)*.72)),mt};function Nt(Q){if(!q)return;q=!1,y=!1,clearTimeout(L),N++,C.closeOverlays(),M.classList.remove("show"),L=setTimeout(()=>{q||(M.hidden=!0)},260),_.classList.remove("flat");let mt=C.S.sel&&C.S.sel.type==="spot"?C.STAND_OF[C.S.sel.id]:null;mt&&!Q&&d.select(mt,!1),n.setFlat(!1);let St=n.cur,le=c.clientWidth||1,qt=c.clientHeight||1,ve=qt/2/Math.tan(Se(le/qt)/2),qe=ae(ve/(C.V.k*1.15),160,3e3);Q?n.goal.fov=n.cur.fov=tn:n.flyTo({tx:St.tx,tz:St.tz,dist:qe,yaw:U?U.yaw:2.15,pitch:U?ae(U.pitch,.3,.9):.6,fov:tn},f.reduce?.01:1),u(),i("mode",{mode:"3d"})}let Ge=null;function Pe(Q){!C||Q===Ge||(Ge=Q,T.querySelector("#mapwrap").dataset.scene=Q?"night":"day")}return{enter:me,leave:Nt,scene:Pe,toggle:()=>q?Nt():me(),isOn:()=>q,api:()=>C,clock:ot}}var Yn=[[-90,[.006,.009,.028],[.05,.044,.066],[1,.4,.2],0,[.034,.04,.066],1,15e-5],[-14,[.006,.009,.028],[.05,.044,.066],[1,.4,.2],0,[.034,.04,.066],1,15e-5],[-8,[.018,.028,.085],[.15,.11,.16],[1,.4,.2],0,[.052,.06,.105],.9,15e-5],[-4,[.045,.07,.19],[.48,.27,.25],[1,.4,.2],0,[.105,.115,.19],.68,15e-5],[0,[.09,.13,.3],[.86,.44,.26],[1,.36,.14],.28,[.185,.185,.265],.4,14e-5],[4,[.12,.19,.4],[.92,.56,.32],[1,.52,.24],.8,[.19,.205,.29],.22,12e-5],[10,[.13,.24,.5],[.8,.66,.5],[1,.74,.48],1.02,[.225,.255,.35],.11,1e-4],[25,[.11,.25,.58],[.6,.7,.86],[1,.9,.76],1.15,[.255,.315,.44],.05,8e-5],[60,[.1,.24,.6],[.52,.68,.9],[1,.95,.86],1.2,[.26,.335,.47],.03,7e-5],[90,[.1,.24,.6],[.52,.68,.9],[1,.95,.86],1.2,[.26,.335,.47],.03,7e-5]],Xs=[[-90,null],[-14,null],[-8,[.06,.062,.115]],[-4,[.15,.15,.26]],[0,[.33,.3,.4]],[4,[.52,.48,.52]],[10,[.64,.64,.68]],[25,null],[60,null],[90,null]],Ga=(n,f,d)=>[ue(n[0],f[0],d),ue(n[1],f[1],d),ue(n[2],f[2],d)];function Xn(n,f){let d=0;for(;d<Yn.length-2&&n>Yn[d+1][0];)d++;let t=Yn[d],c=Yn[d+1],$=ae((n-t[0])/(c[0]-t[0]),0,1),g=Ga(t[1],c[1],$),v=Ga(t[2],c[2],$),i=Ga(t[3],c[3],$),u=ue(t[4],c[4],$),D=Ga(t[5],c[5],$),z=ue(t[6],c[6],$),H=ue(t[7],c[7],$),M=Xs[d][1]||t[2],_=Xs[d+1][1]||c[2],G=Ga(M,_,$),I=Math.PI/180,T=Math.cos(n*I),j=[Math.sin(f*I)*T,Math.sin(n*I),-Math.cos(f*I)*T],C=[i[0]*u,i[1]*u,i[2]*u],q=We.land,y=Math.max(j[1],0),U=[q[0]*(C[0]*y+D[0]),q[1]*(C[1]*y+D[1]),q[2]*(C[2]*y+D[2])],L=Ga(Ga(G,v,.3),g,.2);return{alt:n,az:f,sunDir:new Float32Array(j),sunCol:new Float32Array(C),sunK:u,ambSky:new Float32Array(D),ambGnd:new Float32Array([D[0]*.55+.02*u,D[1]*.52+.02*u,D[2]*.48+.02*u]),skyZen:new Float32Array(g),skyHor:new Float32Array(v),skyHor2:new Float32Array(G),sunGlow:new Float32Array([i[0]*u*.9,i[1]*u*.8,i[2]*u*.7]),fogCol:new Float32Array(L),fogDen:H,night:z,flood:z,exposure:1,land:new Float32Array(q),outCol:new Float32Array(Ga(U,L,.6)),bloomK:ue(.05,.55,z)}}var Ke=Math.PI/180;function Cn(n,f,d){let t=n/864e5+24405875e-1,c=(t-2451545)/36525,$=(280.46646+c*(36000.76983+c*3032e-7))%360,g=357.52911+c*(35999.05029-1537e-7*c),v=.016708634-c*(42037e-9+1267e-10*c),i=Math.sin(g*Ke)*(1.914602-c*(.004817+14e-6*c))+Math.sin(2*g*Ke)*(.019993-101e-6*c)+Math.sin(3*g*Ke)*289e-6,u=125.04-1934.136*c,D=$+i-.00569-.00478*Math.sin(u*Ke),z=23+(26+(21.448-c*(46.815+c*(59e-5-c*.001813)))/60)/60+.00256*Math.cos(u*Ke),H=Math.asin(Math.sin(z*Ke)*Math.sin(D*Ke)),M=Math.tan(z*Ke/2)**2,_=4/Ke*(M*Math.sin(2*$*Ke)-2*v*Math.sin(g*Ke)+4*v*M*Math.sin(g*Ke)*Math.cos(2*$*Ke)-.5*M*M*Math.sin(4*$*Ke)-1.25*v*v*Math.sin(2*g*Ke)),T=((((n/6e4%1440+1440)%1440+_+4*d)%1440+1440)%1440/4-180)*Ke,j=f*Ke,C=Math.sin(j)*Math.sin(H)+Math.cos(j)*Math.cos(H)*Math.cos(T),q=90-Math.acos(Math.max(-1,Math.min(1,C)))/Ke,y=(Math.atan2(Math.sin(T),Math.cos(T)*Math.sin(j)-Math.tan(H)*Math.cos(j))/Ke+180+360)%360;return{alt:q,az:y}}function qs(n,f,d,t,c,$){let g=Date.UTC(n,f-1,d,0,0)-t*36e5,v=900,i=1260;for(let u=0;u<30;u++){let D=(v+i)/2;Cn(g+D*6e4,c,$).alt>-.833?v=D:i=D}return(v+i)/2}var Zs={};for(let[n,f]of Object.entries(Be.standOf))Zs[f]=Be.spots.find(d=>d.id===n);var en={raw:Be,day0:Be.day0,tz:Be.tz.off,tzAbbr:Be.tz.abbr,days:Be.days,sessions:Be.track,spotOfStand:Zs,landmarks:Be.landmarks,stages:Be.stages,gates:Be.gates,transit:Be.transit,range:[720,1439],info:Be.info};var Rt=n=>document.getElementById(n),Ie=(n,f,d)=>{let t=document.createElement(n);return f&&(t.className=f),d!=null&&(t.textContent=d),t},qn=n=>String(Math.floor(n/60)).padStart(2,"0")+":"+String(Math.round(n)%60).padStart(2,"0"),Qs=n=>{let[f,d]=n.split(":").map(Number);return f*60+d},Js=We.lat,tr=We.lon;function er(n){let{meta:f,cam:d,state:t,VENUE:c,R:$}=n,v=Object.keys(f.stands).map((b,P)=>{let R=f.stands[b],it=c.spotOfStand[b];return{id:b,i:P,...R,zone:it?it.zone:null,desc:it?it.desc:"",turnsNear:null}}),i=f.turns.map(b=>[b.n,b.s]);for(let b of v){let P=null,R=1e9;for(let[Y,J]of i){let st=Math.abs(J-b.ts);st=Math.min(st,f.trackLen-st),st<R&&(R=st,P=Y)}b.turn=R<160?P:null;let it=i.slice().sort((Y,J)=>Y[1]-J[1]),dt=it.find(Y=>Y[1]>b.ts)||it[0],h=it.slice().reverse().find(Y=>Y[1]<=b.ts)||it[it.length-1];b.where=b.turn?`${b.turn}\uBC88 \uCF54\uB108 \uADFC\uCC98`:`${h[0]}\uBC88\uACFC ${dt[0]}\uBC88 \uCF54\uB108 \uC0AC\uC774`}let u=c.sessions.map(b=>({day:b[0],a:Qs(b[1]),b:Qs(b[2]),series:b[3],ko:b[5],note:b[6]})),[D,z,H]=c.day0,M=[0,1,2].map(b=>qs(D,z+1,H+b,c.tz,Js,tr)),_=Rt("standlist"),G={};Rt("standcount").textContent=String(v.length);let I=v.slice().sort((b,P)=>(b.zone||9)-(P.zone||9)||b.ts-P.ts);for(let b of I){let P=Ie("li");P.dataset.id=b.id;let R=Ie("button","srow");R.type="button",R.setAttribute("aria-expanded","false");let it=Ie("span");it.append(Ie("b",null,b.name),Ie("small",null,b.where)),R.append(it),b.zone&&R.append(Ie("span","zb","Zone "+b.zone));let dt=Ie("div","sbody");b.desc&&dt.append(Ie("p",null,b.desc));let h=Ie("div","sfacts");h.innerHTML=`<span>\uAE38\uC774 <b>${Math.round(b.len)}m</b></span><span>\uD2B8\uB799\uAE4C\uC9C0 <b>${Math.round(b.td)}m</b></span>`,dt.append(h);let Y=Ie("button","btn","\uC790\uB9AC\uC5D0\uC11C \uBCF4\uAE30");Y.type="button",Y.addEventListener("click",()=>q(b.id)),dt.append(Y),R.addEventListener("click",()=>j(t.sel===b.id?null:b.id,!0)),P.append(R,dt),_.append(P),G[b.id]={li:P,b:R}}function T(){for(let b of v){let P=G[b.id],R=t.sel===b.id;P.li.classList.toggle("on",R),P.b.setAttribute("aria-expanded",R?"true":"false"),P.li.hidden=!!(t.zone&&b.zone!==t.zone)}}function j(b,P){if(t.sel=b,T(),$t(),!b)return;let R=f.stands[b];if(G[b].li.scrollIntoView({block:"nearest",behavior:t.reduce?"auto":"smooth"}),P){let it=R.look[0]-R.c[0],dt=R.look[1]-R.c[1],h=Math.max(R.len,60);d.flyTo({tx:(R.c[0]+R.look[0])/2,tz:(R.c[1]+R.look[1])/2,dist:ae(h*3,220,520),yaw:Math.atan2(it,dt)+.5,pitch:.52},1.5)}}{let b=Rt("zoneseg"),P=[...new Set(v.map(dt=>dt.zone).filter(dt=>dt!=null))].sort((dt,h)=>dt-h),R=c.raw.zones||{};b.hidden=!P.length,b.innerHTML='<button type="button" data-z="" aria-pressed="true">\uC804\uCCB4</button>'+P.map(dt=>`<button type="button" data-z="${dt}" aria-pressed="false">${R[dt]&&R[dt].name||"Zone "+dt}</button>`).join("");let it=document.querySelector('.opt[data-layer="gates"]');it&&(it.hidden=!(f.gates&&f.gates.length))}Rt("zoneseg").addEventListener("click",b=>{let P=b.target.closest("button");if(P){t.zone=P.dataset.z?+P.dataset.z:null;for(let R of Rt("zoneseg").children)R.setAttribute("aria-pressed",R===P?"true":"false");t.sel&&t.zone&&v.find(R=>R.id===t.sel).zone!==t.zone&&(t.sel=null),T(),$t()}});function C(b,P){let R=f.stands[b],it=R.rows[P],dt=n.crowd.seatNear(b,it[0],it[2]);if(!dt)return it;let h=dt.eye,Y=Math.atan2(-R.dn[0],-R.dn[1]),J=Math.atan2(it[3]-h[0],it[4]-h[2])-Y;J=Math.atan2(Math.sin(J),Math.cos(J)),J=ae(J,-.45,.45);let st=Math.max(18,Math.hypot(it[3]-h[0],it[4]-h[2]));return[h[0],h[1],h[2],h[0]+Math.sin(Y+J)*st,h[2]+Math.cos(Y+J)*st]}function q(b,P){let R=f.stands[b];t.sel=b,t.seat=b,P&&(t.row=P);let it=C(b,t.row);d.enterSeat(it.slice(0,3),[it[3],.9,it[4]],t.reduce?.01:1.6),Rt("seatname").textContent=/grandstand/i.test(R.name)?R.name:R.name+" \uAD00\uB78C\uC11D";let dt=v.find(h=>h.id===b);Rt("seatsub").textContent=dt.where+` \xB7 \uB208\uB192\uC774 ${it[1].toFixed(1)}m`;for(let h of Rt("rowseg").children)h.setAttribute("aria-pressed",h.dataset.r===t.row?"true":"false");Rt("seathud").hidden=!1,Rt("top").hidden=!0,Rt("panel").classList.remove("open"),Et(!0,matchMedia("(pointer: coarse)").matches?"\uB04C\uC5B4\uC11C \uB458\uB7EC\uBCF4\uACE0, \uB450 \uC190\uAC00\uB77D\uC73C\uB85C \uB2F9\uACA8 \uBCF4\uC138\uC694":"\uB04C\uC5B4\uC11C \uB458\uB7EC\uBCF4\uACE0, \uD720\uB85C \uB2F9\uACA8 \uBCF4\uC138\uC694"),T(),$t()}function y(){if(!t.seat)return;let b=t.seat,P=f.stands[b];t.seat=null;let R=P.look[0]-P.c[0],it=P.look[1]-P.c[1];d.leaveSeat({tx:(P.c[0]+P.look[0])/2,tz:(P.c[1]+P.look[1])/2,dist:ae(Math.max(P.len,60)*3,220,520),yaw:Math.atan2(R,it)+.5,pitch:.52}),Rt("seathud").hidden=!0,Rt("top").hidden=!1,Et(!1),$t()}Rt("seatback").addEventListener("click",y),Rt("rowseg").addEventListener("click",b=>{let P=b.target.closest("button");P&&t.seat&&(t.row=P.dataset.r,U())});function U(){let b=C(t.seat,t.row),P={yaw:d.seat.gyaw,pitch:d.seat.gpitch,fov:d.seat.gfov};d.enterSeat(b.slice(0,3),[b[3],.9,b[4]],t.reduce?.01:.6),d.seat.yaw=d.seat.gyaw=P.yaw,d.seat.pitch=d.seat.gpitch=P.pitch,d.seat.fov=d.seat.gfov=P.fov;let R=v.find(it=>it.id===t.seat);Rt("seatsub").textContent=R.where+` \xB7 \uB208\uB192\uC774 ${b[1].toFixed(1)}m`;for(let it of Rt("rowseg").children)it.setAttribute("aria-pressed",it.dataset.r===t.row?"true":"false")}let L=Rt("dayseg");c.days.forEach((b,P)=>{let R=Ie("button",null,b.w);R.type="button",R.dataset.d=P,R.setAttribute("aria-label",`${b.d.replace(".","\uC6D4 ")}\uC77C ${b.w}\uC694\uC77C`),L.append(R)}),L.addEventListener("click",b=>{let P=b.target.closest("button");P&&n.setTime(+P.dataset.d,t.min)});let N=Rt("tslider"),[tt,ot]=c.range;N.min=tt,N.max=ot,N.addEventListener("input",()=>n.setTime(t.day,+N.value));let et=b=>(b-tt)/(ot-tt)*100,at=null,At=.12,Tt=[0,0];function It(){let b=[],P=h=>Math.round(255*Math.pow(ae(h*(2.51*h+.03)/(h*(2.43*h+.59)+.14),0,1),.45454545454545453));for(let h=tt;h<=ot;h+=15){let Y=Date.UTC(D,z,H+t.day,0,0)-c.tz*36e5+h*6e4,J=Cn(Y,Js,tr),st=Xn(J.alt,J.az),K=[0,1,2].map(rt=>P(st.skyHor[rt]*.55+st.skyZen[rt]*.45));b.push(`rgb(${K[0]},${K[1]},${K[2]}) ${et(h).toFixed(1)}%`)}Rt("tbsky").style.background=`linear-gradient(90deg, ${b.join(",")})`;let R=Rt("tbsess");R.textContent="";for(let h of u)if(h.day===t.day){let Y=Ie("span",h.series==="f1"?"":"o");Y.style.left=et(h.a)+"%",Y.style.width=Math.max(.6,et(h.b)-et(h.a))+"%",R.append(Y)}let it=M[t.day];Rt("tbsun").style.left=et(it)+"%",Rt("tbsun").firstElementChild.textContent="\uD574\uB118\uC774 "+qn(it);let dt=Rt("tbchips");dt.textContent="";for(let h of u)if(h.day===t.day){let Y=Ie("button","chip",`${h.ko} ${qn(h.a)}`);Y.type="button",Y.dataset.a=h.a,Y.dataset.b=h.b,Y.addEventListener("click",()=>n.setTime(t.day,Math.min(h.a+Math.min(10,(h.b-h.a)/2),h.b-1))),dt.append(Y)}for(let h of L.children)h.setAttribute("aria-pressed",+h.dataset.d===t.day?"true":"false")}let ne=-1;function pt(){ne!==t.day&&(It(),ne=t.day),N.value=Math.round(t.min),N.setAttribute("aria-valuetext",`${c.days[t.day].w}\uC694\uC77C ${qn(t.min)}`),Rt("tbtime").textContent=qn(t.min);let b=u.filter(h=>h.day===t.day),P=b.find(h=>t.min>=h.a&&t.min<h.b),R=b.filter(h=>h.a>t.min).sort((h,Y)=>h.a-Y.a)[0],it=Rt("tbstate"),dt;if(P)dt=`${P.ko} \uC9C4\uD589 \uC911`;else if(R){let h=Math.round(R.a-t.min);dt=`${R.ko} ${h>=60?Math.floor(h/60)+"\uC2DC\uAC04"+(h%60?" "+h%60+"\uBD84":""):h+"\uBD84"} \uB4A4`}else dt="\uC624\uB298 \uD2B8\uB799 \uC77C\uC815\uC774 \uB05D\uB0AC\uC5B4\uC694";it.classList.toggle("live",!!P),it.lastElementChild.textContent=dt,at=P&&P.series==="f1"?{...P,cars:22}:null,Tt[0]=R&&R.series==="f1"&&!P&&R.a-t.min<=5?1:0,Tt[1]=P?1:0,At=P?P.series==="f1"?1:.55:R&&R.a-t.min<60?.5:.12;for(let h of Rt("tbchips").children)h.setAttribute("aria-pressed",t.min>=+h.dataset.a&&t.min<+h.dataset.b?"true":"false");$t()}let xt={btnset:Rt("popset"),btninfo:Rt("popinfo")};for(let[b,P]of Object.entries(xt))Rt(b).addEventListener("click",()=>{let R=P.hidden;for(let[it,dt]of Object.entries(xt))dt.hidden=!0,Rt(it).setAttribute("aria-pressed","false");P.hidden=!R,Rt(b).setAttribute("aria-pressed",R?"true":"false"),$t()});Rt("popset").addEventListener("click",b=>{let P=b.target.closest(".opt");if(P){let it=P.dataset.layer;t.layers[it]=!t.layers[it],P.setAttribute("aria-pressed",t.layers[it]?"true":"false"),$t();return}let R=b.target.closest("#qseg button");if(R){t.quality=R.dataset.q,t.scale=1,t.degrade=0;for(let it of Rt("qseg").children)it.setAttribute("aria-pressed",it===R?"true":"false")}});let oe=We.sources(f);for(let[b,P]of oe){let R=Ie("li");R.append(Ie("b",null,b),document.createTextNode(P)),Rt("srclist").append(R)}Rt("mtoggle").addEventListener("click",()=>{Rt("panel").classList.toggle("open"),setTimeout($t,300)}),Rt("pclose").addEventListener("click",()=>{Rt("panel").classList.remove("open"),setTimeout($t,300)});function Z(){for(let[b,P]of Object.entries(xt))if(!P.hidden)return P.hidden=!0,Rt(b).setAttribute("aria-pressed","false"),!0;return innerWidth<860&&Rt("panel").classList.contains("open")?(Rt("panel").classList.remove("open"),setTimeout($t,300),!0):!1}addEventListener("keydown",b=>{if(b.key==="Escape"){t.seat&&y();for(let[P,R]of Object.entries(xt))R.hidden=!0,Rt(P).setAttribute("aria-pressed","false");Rt("panel").classList.remove("open")}}),Rt("gl").addEventListener("keydown",b=>{let P=b.key,R=!0;t.seat?P==="ArrowLeft"?d.seat.gyaw+=.12:P==="ArrowRight"?d.seat.gyaw-=.12:P==="ArrowUp"?d.seat.gpitch+=.08:P==="ArrowDown"?d.seat.gpitch-=.08:R=!1:P==="ArrowLeft"?d.goal.yaw+=.15:P==="ArrowRight"?d.goal.yaw-=.15:P==="ArrowUp"?d.goal.pitch+=.08:P==="ArrowDown"?d.goal.pitch-=.08:P==="+"||P==="="?d.goal.dist*=.85:P==="-"?d.goal.dist*=1.18:R=!1,R&&(b.preventDefault(),d.goal.pitch=ae(d.goal.pitch,.14,1.5),d.goal.dist=ae(d.goal.dist,45,3600),d.poke())});let ut=0;function Et(b,P){let R=Rt("hint");b?(R.textContent=P,R.classList.remove("off"),clearTimeout(ut),ut=setTimeout(()=>R.classList.add("off"),5200)):R.classList.add("off")}let lt=Rt("labels"),kt=[],Ft=(b,P,R,it,dt,h,Y,J={})=>{dt.classList.add("lb",b),dt.hidden=!0,lt.append(dt),kt.push({kind:b,x:P,y:R,z:it,node:dt,pri:h,w:Y,h:b==="stand"?28:22,shown:!1,...J})};for(let b of v){let P=Ie("div"),R=Ie("button");R.type="button",R.tabIndex=-1,R.append(Ie("i"),document.createTextNode(b.name)),R.addEventListener("click",()=>{Rt("panel").classList.contains("open")===!1&&innerWidth<860&&Rt("panel").classList.add("open"),j(b.id,!0)}),P.append(R),Ft("stand",b.c[0],b.roof?b.roof+7:b.top+5,b.c[1],P,20+(b.len>80?5:0),b.name.length*7.4+34,{id:b.id,zone:b.zone})}for(let b of f.turns)Ft("turn",b.x,2.5,b.z,Ie("div",null,String(b.n)),10,22,{cx:b.cx,cz:b.cz});for(let b of c.landmarks){let P=Ie("div",b.w?"w":null,b.t);Ft("place",b.xy[0],f.placeH&&f.placeH[b.t]||4,b.xy[1],P,b.r===1?30:b.r===2?8:4,b.t.length*13+4,{r:b.r})}for(let b of f.gates)Ft("gate",b.xy[0],6,b.xy[1],Ie("div",null,"\uAC8C\uC774\uD2B8 "+b.n),6,52);let Pt=!0,Wt=null,$t=()=>{Pt=!0,Wt=null},se=$.heights,[me,Se]=f.bbox;function Nt(b,P,R,it){let dt=P-b[0],h=R-b[1],Y=it-b[2],J=Math.hypot(dt,Y),st=Math.min(900,Math.ceil(J/5));for(let K=2;K<st;K++){let rt=K/st;if(J*(1-rt)<40)break;let vt=Math.floor((b[0]+dt*rt-me)/se.cell),Vt=Math.floor((b[2]+Y*rt-Se)/se.cell);if(!(vt<0||Vt<0||vt>=se.w||Vt>=se.h)&&se.d[Vt*se.w+vt]*se.step>b[1]+h*rt+1.5)return!0}return!1}function Ge(b,P,R){let it=[],dt=b.vp,h=t.layers;if(!Wt){Wt=[];let K=St();for(let rt of[Rt("top"),Rt("timebar"),Rt("seathud"),Rt("popset"),Rt("popinfo"),document.querySelector(".tools"),Rt("panel")]){if(!rt||rt.hidden)continue;let vt=rt.getBoundingClientRect();vt.width&&vt.top<K.bottom&&Wt.push([vt.left-K.left,vt.top-K.top,vt.right-K.left,vt.bottom-K.top])}}for(let K of Wt)it.push(K);let Y=d.cur.dist>1500&&!b.seat,J=Math.hypot(b.eye[0]-d.cur.tx,b.eye[1],b.eye[2]-d.cur.tz),st=[];for(let K of kt){let rt=!0;if(K.kind==="stand"?rt=h.stands&&!b.seat:K.kind==="turn"?rt=h.turns:K.kind==="place"?rt=h.places:K.kind==="gate"&&(rt=h.gates&&!b.seat),rt&&!b.seat&&K.kind==="turn"&&J>2600&&(rt=!1),rt&&!b.seat&&K.kind==="place"&&K.r===3&&J>1700&&(rt=!1),rt&&!b.seat&&K.kind==="place"&&K.r===2&&J>3600&&(rt=!1),rt){let vt=na.proj(dt,K.x,K.y,K.z);vt[3]<=.5?rt=!1:(K.sx=(vt[0]/vt[3]*.5+.5)*P,K.sy=(.5-vt[1]/vt[3]*.5)*R,K.d=vt[3],(K.sx<-40||K.sx>P+40||K.sy<-20||K.sy>R+20)&&(rt=!1),b.seat&&K.kind==="turn"&&K.d>420&&(rt=!1),b.seat&&K.kind==="place"&&K.d>2600&&(rt=!1),rt&&!b.seat&&K.kind==="turn"&&K.d>Math.max(700,d.cur.dist*2.4)&&(rt=!1),rt&&(b.seat||b.eye[1]<420)&&(K.kind==="place"||K.kind==="turn")&&Nt(b.eye,K.x,K.y,K.z)&&(rt=!1))}rt?st.push(K):K.shown&&(K.node.hidden=!0,K.shown=!1)}st.sort((K,rt)=>rt.pri+(rt.id===t.sel?100:0)-(K.pri+(K.id===t.sel?100:0))||K.d-rt.d);for(let K of st){let rt=K.kind==="stand"&&Y&&K.id!==t.sel,vt=rt?16:K.w,Vt=rt?16:K.h,Mt=K.sx-vt/2,Bt=K.sy-Vt,he=Mt+vt,re=K.sy,Qt=Mt<4||he>P-4||Bt<4;if(!Qt){for(let xe of it)if(Mt<xe[2]+4&&he>xe[0]-4&&Bt<xe[3]+3&&re>xe[1]-3){Qt=!0;break}}if(Qt){K.shown&&(K.node.hidden=!0,K.shown=!1);continue}it.push([Mt,Bt,he,re]),K.node.style.transform=`translate3d(${Math.round(Mt)}px,${Math.round(Bt)}px,0)`,K.shown||(K.node.hidden=!1,K.shown=!0),K.kind==="stand"&&(K.node.classList.toggle("mini",rt),K.node.classList.toggle("sel",K.id===t.sel),K.node.classList.toggle("dim",!!(t.zone&&K.zone!==t.zone)))}}function Pe(b,P,R){if(t.seat)return;let it=n.frame;if(!it)return;let dt=St(),h=Bs(it.invVp,b-dt.left,P-dt.top,dt.width,dt.height);if(h.d[1]>=-1e-4)return;let Y=null;for(let J of v){if(t.zone&&J.zone!==t.zone)continue;let st=(J.top*.5-h.o[1])/h.d[1];if(st<=0)continue;let K=h.o[0]+h.d[0]*st,rt=h.o[2]+h.d[2]*st;Q(K,rt,J.ring,4)&&(!Y||st<Y.t)&&(Y={id:J.id,t:st})}if(Y){j(Y.id,!0),innerWidth<860&&Rt("panel").classList.add("open");return}if(R){let J=-h.o[1]/h.d[1];d.flyTo({tx:h.o[0]+h.d[0]*J,tz:h.o[2]+h.d[2]*J,dist:Math.max(d.cur.dist*.55,120)},.9)}}function Q(b,P,R,it){let dt=!1;for(let h=0,Y=R.length-1;h<R.length;Y=h++){let[J,st]=R[h],[K,rt]=R[Y];st>P!=rt>P&&b<(K-J)*(P-st)/(rt-st)+J&&(dt=!dt)}if(dt||!it)return dt;for(let h=0,Y=R.length-1;h<R.length;Y=h++){let[J,st]=R[h],[K,rt]=R[Y],vt=K-J,Vt=rt-st,Mt=ae(((b-J)*vt+(P-st)*Vt)/(vt*vt+Vt*Vt||1),0,1);if(Math.hypot(b-J-vt*Mt,P-st-Vt*Mt)<it)return!0}return!1}let mt=null,St=()=>mt||(mt=Rt("gl").getBoundingClientRect());addEventListener("resize",()=>{mt=null,$t()});let le=0;function qt(b,P,R){(b.moving||Pt)&&(Ge(b,P,R),Pt=!1);let it=performance.now();if(!Rt("popset").hidden&&it-le>500){le=it;let dt=$.info(),h=t.tier==="high"?"PC":"\uBAA8\uBC14\uC77C \xB7 \uD1A0\uC2A4";Rt("meter").textContent=`\uC9C0\uAE08 ${h} \uD488\uC9C8 \xB7 ${dt.w}\xD7${dt.h}`+(t.ms?` \xB7 \uD504\uB808\uC784 ${t.ms.toFixed(0)}ms`:"")+` \xB7 \uC0BC\uAC01\uD615 ${Math.round(dt.tris/1e4)}\uB9CC \uAC1C`}}function ve(b,P){if(t.seat)return{x:0,y:0};if(b>=860)return{x:Math.min(.3,372/b),y:Math.min(.2,110/P)};let R=Rt("timebar").offsetHeight||190;return{x:0,y:Math.min(.3,(R-60)/P)}}function qe(){pt(),T(),Et(!0,matchMedia("(pointer: coarse)").matches?"\uB04C\uC5B4\uC11C \uB3CC\uB9AC\uACE0, \uB450 \uC190\uAC00\uB77D\uC73C\uB85C \uC62E\uAE30\uAC70\uB098 \uB2F9\uACA8 \uBCF4\uC138\uC694":"\uB04C\uC5B4\uC11C \uB3CC\uB9AC\uACE0, \uD720\uB85C \uB2F9\uACA8 \uBCF4\uC138\uC694")}return{tap:Pe,hint:Et,time:pt,frame:qt,ready:qe,offset:ve,closeTop:Z,dirtyKey:()=>(t.sel||"")+"|"+(t.zone||"")+"|"+(t.seat||"")+"|"+t.row+"|"+JSON.stringify(t.layers),crowd:()=>At,sig:b=>(b[0]=Tt[0],b[1]=Tt[1],b),liveSession:()=>at,standState:b=>{let P=v[b];return!P||t.seat?0:t.zone&&P.zone!==t.zone?2:P.id===t.sel?1:0},select:j,enterSeat:q,leaveSeat:y}}var ar=n=>((n+9)%18+18)%18<2,Ir=(n,f,d)=>{let t=Math.sin(n*127.1+f*311.7+d*74.7)*43758.5453;return t-Math.floor(t)};function Zn(n,f,d){let t=!1;for(let c=0,$=d.length-1;c<d.length;$=c++){let g=d[c][0],v=d[c][1],i=d[$][0],u=d[$][1];v>f!=u>f&&n<(i-g)*(f-v)/(u-v)+g&&(t=!t)}return t}function nr(n,f){let d=Object.keys(f.stands).map((y,U)=>{let L=f.stands[y],N=0;for(let[tt,ot]of L.ring)N=Math.max(N,Math.hypot(tt-L.cc[0],ot-L.cc[1]));return{id:y,i:U,cc:L.cc,ax:L.ax,dn:L.dn,d0:L.d0,dr:L.dr,rr:L.rr,frontH:L.frontH,rowsN:L.rowsN,ring:L.ring,rad:N,yaw:Math.atan2(-L.dn[0],-L.dn[1])}}),t=Object.fromEntries(d.map(y=>[y.id,y])),c=(y,U,L,N)=>{let tt=y.d0+(U+.66)*y.dr,ot=(L+.5)*.52;return N[0]=y.cc[0]+y.dn[0]*tt+y.ax[0]*ot,N[1]=y.frontH+U*y.rr,N[2]=y.cc[1]+y.dn[1]*tt+y.ax[1]*ot,N},$=(y,U,L)=>{if(U<0||U>=y.rowsN||ar(L))return!1;let N=c(y,U,L,[0,0,0]);return Zn(N[0]+y.ax[0]*.24,N[2]+y.ax[1]*.24,y.ring)&&Zn(N[0]-y.ax[0]*.24,N[2]-y.ax[1]*.24,y.ring)&&Zn(N[0]-y.dn[0]*.3,N[2]-y.dn[1]*.3,y.ring)&&Zn(N[0]+y.dn[0]*.1,N[2]+y.dn[1]*.1,y.ring)};function g(y,U,L){let N=t[y],tt=Math.round(((U-N.cc[0])*N.dn[0]+(L-N.cc[1])*N.dn[1]-N.d0)/N.dr-.66),ot=Math.floor(((U-N.cc[0])*N.ax[0]+(L-N.cc[1])*N.ax[1])/.52);for(let et=0;et<40;et++)for(let at=-Math.min(et,3);at<=Math.min(et,3);at++)for(let At of et?[-et,et]:[0]){let Tt=Math.min(N.rowsN-1,Math.max(0,tt+at)),It=ot+At;if($(N,Tt,It)){let ne=c(N,Tt,It,[0,0,0]);return{s:N,k:Tt,j:It,eye:[ne[0]+N.dn[0]*.03,ne[1]+1.16,ne[2]+N.dn[1]*.03]}}}return null}let v=new Float32Array(n.MAXSEAT*6),i=new Float32Array(n.MAXWALK*6),u=n.walkers,D=u.length/4,z=72,H=new Float32Array(Math.max(n.MAXSEAT,n.MAXWALK)*6);function M(y,U,L,N){let tt=[];for(let ot=0;ot<U.length-1;ot++){let et=U[ot],at=U[ot+1],At=new Uint32Array(14),Tt=new Uint8Array(Math.max(0,at-et));for(let pt=et;pt<at;pt++){let xt=y[pt*6]-L,oe=y[pt*6+2]-N,Z=xt*xt+oe*oe<2.6?0:1+Math.min(11,Math.max(0,Math.floor((Math.atan2(xt,oe)+Math.PI)/(Math.PI/6))));Tt[pt-et]=Z,At[Z+1]++}for(let pt=1;pt<14;pt++)At[pt]+=At[pt-1];let It=Array.from(At,pt=>pt+et),ne=At.slice(0,13);H.set(y.subarray(et*6,at*6));for(let pt=0;pt<at-et;pt++)y.set(H.subarray(pt*6,pt*6+6),(et+ne[Tt[pt]]++)*6);tt.push(It)}return tt}function _(y,U,L,N,tt,ot,et){let at=[],At=[],Tt=[],It=[];for(let lt of d){if(Math.hypot(y-lt.cc[0],L-lt.cc[1])>lt.rad+z)continue;let kt=(y-lt.cc[0])*lt.ax[0]+(L-lt.cc[1])*lt.ax[1],Ft=(y-lt.cc[0])*lt.dn[0]+(L-lt.cc[1])*lt.dn[1]-lt.d0,Pt=Math.max(0,Math.floor((Ft-z)/lt.dr)),Wt=Math.min(lt.rowsN-1,Math.ceil((Ft+z)/lt.dr)),$t=Math.floor((kt-z)/.52),se=Math.ceil((kt+z)/.52);for(let me=Pt;me<=Wt;me++){let Se=lt.frontH+me*lt.rr,Nt=lt.d0+(me+.66)*lt.dr,Ge=lt.cc[0]+lt.dn[0]*Nt,Pe=lt.cc[1]+lt.dn[1]*Nt,Q=(Se-U)*(Se-U);for(let mt=$t;mt<=se;mt++){if(ar(mt))continue;let St=(mt+.5)*.52,le=Ge+lt.ax[0]*St,qt=Pe+lt.ax[1]*St,ve=(le-y)*(le-y)+Q+(qt-L)*(qt-L);ve>z*z||(at.push(ve),At.push(lt.i),Tt.push(me),It.push(mt))}}}let ne=Uint32Array.from(at.keys()).sort((lt,kt)=>at[lt]-at[kt]),pt=0,xt=z,oe=[0,0,0];for(let lt of ne){if(pt>=N){xt=Math.sqrt(at[lt]);break}let kt=d[At[lt]],Ft=Tt[lt],Pt=It[lt];if(!$(kt,Ft,Pt))continue;c(kt,Ft,Pt,oe);let Wt=0;if(tt&&tt.s===kt){if(Pt===tt.j&&Ft===tt.k)Wt=3;else if(Ft===tt.k&&Math.abs(Pt-tt.j)===1)Wt=1;else if(Ft<tt.k&&Ft>=tt.k-3){let se=oe[0]-y,me=oe[2]-L,Se=Math.hypot(se,me)||1;Se<3.4&&(se*tt.dir[0]+me*tt.dir[1])/Se>.93&&(Wt=1)}}let $t=pt*6;v[$t]=oe[0],v[$t+1]=oe[1],v[$t+2]=oe[2],v[$t+3]=kt.yaw,v[$t+4]=Ir(Pt,Ft,kt.i),v[$t+5]=Wt,pt++}let Z=Math.min(ot,pt),ut=Math.min(et,pt-Z),Et=tt&&pt?M(v,[0,Z,Z+ut,pt],y,L):null;return n.setSeats(v,pt,[y,U,L,pt?xt:0],ot,et,Et),pt}let G=new Float32Array(D),I=new Uint32Array(D);function T(y,U,L,N,tt,ot){let et=0;for(let It=0;It<D;It++){let ne=u[It*4]-y,pt=u[It*4+1]-U,xt=ne*ne+pt*pt;xt<N*N&&(G[It]=xt,I[et++]=It)}let at=I.subarray(0,et).slice().sort((It,ne)=>G[It]-G[ne]),At=Math.min(L,et);for(let It=0;It<At;It++){let ne=at[It],pt=It*6;i[pt]=u[ne*4],i[pt+1]=0,i[pt+2]=u[ne*4+1],i[pt+3]=u[ne*4+2],i[pt+4]=u[ne*4+3],i[pt+5]=2}let Tt=Math.min(tt,At);return n.setWalkers(i,At,tt,ot&&At?M(i,[0,Tt,At],y,U):null),At}let j={key:"",x:1e9,y:0,z:1e9},C={seats:0,walkers:0};function q(y,U,L){let N=U.seat?t[U.seat]:null,tt,ot,et,at,At=null;N?([tt,ot,et]=y.seat.eye,at="s"+U.seat):(at=y.cur.dist<(j.key==="o"?600:520)?"o":"f",tt=y.cur.tx,ot=0,et=y.cur.tz),at+="|"+L.seats+"|"+L.walkers+"|"+L.seatHi;let Tt=Math.hypot(tt-j.x,ot-j.y,et-j.z);if(at===j.fullKey&&(at[0]==="f"||Tt<(N?.05:12)))return C;if(j={key:at[0],fullKey:at,x:tt,y:ot,z:et},at[0]==="f")return n.setSeats(v,0,[0,0,0,0]),n.setWalkers(i,0),C={seats:0,walkers:0},C;if(N){let It=g(U.seat,tt,et);It&&(At={...It,dir:[-Math.sin(y.seat.gyaw),-Math.cos(y.seat.gyaw)]})}return C={seats:_(tt,ot,et,N?L.seats:0,At,N?L.seatHi:0,L.seatMid),walkers:T(tt,et,L.walkers,N?420:700,N?L.walkNear:Math.round(L.walkNear*.5),!!N)},C}return{update:q,seatNear:g,counts:()=>C}}var Ur="M200,0h300c154.5,0 197.1,37.3 199.9,184h-144.9c-4.7,-48.9 -26.1,-62 -86.9,-62h-236c-70.4,0 -88,17.6 -88,88v280c0,70.4 17.6,88 88,88h236c70.4,0 88,-17.6 88,-88v-39h-206v-122h350v171c0,160 -40,200 -200,200h-300c-160,0 -200,-40 -200,-200v-300c0,-160 40,-200 200,-200zM764,700l235,-700h300l235,700h-146.9l-53,-158h-370.2l-53,158zM1004.9,420h288.2l-100,-298h-88.2zM1618,700v-700h187.2l339,481.6l17.4,33.3l-7.6,-36.4v-478.5h144v700h-187.2l-339,-481.6l-17.4,-33.3l7.6,36.4v478.5zM2451,0h528c48.8,0 61,12.2 61,61c0,48.8 -12.2,61 -61,61l-192,0v578h-144v-578h-192c-48.8,0 -61,-12.2 -61,-61c0,-48.8 12.2,-61 61,-61zM3128,700v-700h470c147.2,0 184,36.8 184,184v74.5c0,113.4 -27.9,143.1 -138.8,144l164.8,297.5h-175.7l-164.8,-297.5h-195.6v297.5zM3585.2,280.5c42.2,0 52.8,-10.6 52.8,-52.8v-26.5c0,-63.4 -15.8,-79.2 -79.2,-79.2h-286.8v158.5zM3816,0h181.4l187.7,227.1l9.2,33.5l12.5,-33.5l187.7,-227.1h181.4l-308,372.6v327.4h-144v-327.4z";var Ca="#0b0c0e",_a="#F2F4F7",Vr=/(?:^#?|&)site=0(?:&|$)/.test(location.hash)?"":"gantryracing.com",nn=["Know when it\u2019s lights out.","F1 \xB7 WEC \xB7 WRC \xB7 IMSA \uACBD\uAE30 \uC77C\uC815, \uD55C\uAD6D \uC2DC\uAC04\uC73C\uB85C","\uC138\uC158 \uC2DC\uAC01, \uCE74\uC6B4\uD2B8\uB2E4\uC6B4, \uC911\uACC4 \uC815\uBCF4\uAE4C\uC9C0 \uD55C\uACF3\uC5D0\uC11C",Vr],No='"Pretendard Variable", "Pretendard", system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',ua=2048,Hr=1024,Qn=128,Ba=1.2;function or(n,f,d,t,c){let $=t/700;n.save(),n.translate(f,d),n.scale($*Ba,$),n.fillStyle=c,n.beginPath();let g=61;n.moveTo(g,0),n.lineTo(1330-g,0),n.arc(1330-g,g,g,-Math.PI/2,Math.PI/2),n.lineTo(g,122),n.arc(g,g,g,Math.PI/2,Math.PI*1.5),n.fill();for(let v=0;v<5;v++)for(let i of[330,610])n.beginPath(),n.arc(105+v*280,i,98,0,Math.PI*2),n.fill();return n.restore(),1330*$*Ba}function Wr(n,f,d,t,c){let $=t/700;return n.save(),n.translate(f,d),n.scale($*Ba,$),n.fillStyle=c,n.fill(new Path2D(Ur)),n.restore(),4576*$*Ba}function an(n,f,d,t,c){let $=t/700*Ba,g=6326*$,v=f-g/2,i=d-t/2;or(n,v,i,t,c),Wr(n,v+1750*$,i,t,c)}function Jn(n,f,d,t,c,$,g=700,v=0){n.save(),n.font=`${g} ${c}px ${No}`,n.textBaseline="middle",n.fillStyle=$;let i=n.measureText(t).width*Ba,u=v?1330*v/700*Ba+v*.7*Ba:0,D=f-(i+u)/2;v&&(or(n,D,d-v/2,v,$),D+=u),n.translate(D,d+c*.04),n.scale(Ba,1),n.fillText(t,0,0),n.restore()}function sr(n){n.width=ua,n.height=Hr;let f=n.getContext("2d"),d=(c,$)=>(f.fillStyle=$,f.fillRect(0,c*Qn,ua,Qn),c*Qn+Qn/2),t;return t=d(0,Ca),an(f,ua/2,t,74,_a),t=d(1,_a),an(f,ua/2,t,74,Ca),t=d(2,Ca),Jn(f,ua/2,t,nn[0],64,_a,700,56),t=d(3,Ca),Jn(f,ua/2,t,nn[1],56,_a,700),t=d(4,_a),nn[3]?Jn(f,ua/2,t,nn[3],62,Ca,700,56):an(f,ua/2,t,74,Ca),t=d(5,Ca),Jn(f,ua/2,t,nn[2],56,_a,600),t=d(6,Ca),an(f,ua*.25,t,60,_a),an(f,ua*.75,t,60,_a),t=d(7,_a),an(f,ua*.25,t,60,Ca),an(f,ua*.75,t,60,Ca),n}async function rr(){try{document.fonts&&document.fonts.load&&await Promise.race([Promise.all([document.fonts.load(`700 56px ${No}`,nn.join("")),document.fonts.load(`600 56px ${No}`,nn[2])]),new Promise(n=>setTimeout(n,2500))])}catch{}}var Kr={x:0,y:0},Gr=We.lat,jr=We.lon,ha=document.getElementById("gl"),e0=new URLSearchParams(location.search),Oe=new URLSearchParams(location.hash.replace(/^#/,"")),sn=Oe.get("embed")==="1";(Oe.get("theme")==="light"||Oe.get("theme")==="dark")&&(document.documentElement.dataset.theme=Oe.get("theme"));var Io=Oe.get("strict")==="1",Aa=(n,f)=>{if(!(!sn||parent===window))try{parent.postMessage({type:"gantry3d",ev:n,...f},Io?location.origin:"*")}catch{}},on={store:null,clock:null,waiters:[]};sn&&addEventListener("message",n=>{let f=n.data;n.source!==parent||Io&&n.origin!==location.origin||!f||f.type!=="gantry3d"||(f.cmd==="init"?(on.store=f.store||{},on.clock=f.clock||null,on.waiters.splice(0).forEach(d=>d())):f.cmd==="clock"&&(on.clock=f.clock||null,on.onClock&&on.onClock()))});Aa("hello",{});var Yr=performance.now(),to=!sn||Oe.get("back")!=="0",ct={day:We.start.day,min:We.start.min,quality:"auto",tier:"high",scale:1,sel:null,seat:null,row:"mid",ticket:"none",layers:{stands:!0,turns:!0,places:!0,gates:!1},live:null,reduce:matchMedia("(prefers-reduced-motion: reduce)").matches},_o={high:{dpr:2,maxPx:28e5,dprOut:2,maxOut:62e5,msaa:4,shadow:4096,hq:!0,refl:!0,bloom:6,trees:1,fence:!0,ao:!0,seats:2800,seatHi:220,seatMid:900,walkers:2e3,walkNear:420,treeHi:260,carNear:8,carReach:140},lite:{dpr:1.6,maxPx:11e5,dprOut:3,maxOut:33e5,msaa:4,shadow:2048,hq:!1,refl:!1,bloom:4,trees:.5,fence:!0,seats:900,seatHi:60,seatMid:240,walkers:500,walkNear:100,treeHi:80,carNear:3,carReach:70}};function Bo(){if(ct.quality!=="auto")return ct.quality;if(ct.forceLite)return"lite";let n=matchMedia("(pointer: coarse)").matches,f=Math.min(innerWidth,innerHeight)<700,d=navigator.deviceMemory||8,t=navigator.hardwareConcurrency||8;return n||f||d<=4||t<=4?"lite":"high"}async function Xr(){let n=document.getElementById("load"),f=document.getElementById("loadbar"),d=document.getElementById("loadmsg"),t,c=rr();try{t=await Ps(ha,"",(h,Y)=>{let J=(h/1048576).toFixed(1);Aa("progress",{n:h,total:Y||0}),f.style.transform=`scaleX(${Y?h/Y:Math.min(.95,h/25e5)})`,d.textContent=`\uC9C0\uB3C4\uB97C \uBC1B\uB294 \uC911\uC774\uC5D0\uC694 \xB7 ${J}MB`})}catch(h){d.textContent=h.message==="nowebgl2"?"\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 3D \uC9C0\uB3C4\uB97C \uADF8\uB9B4 \uC218 \uC5C6\uC5B4\uC694. \uCD5C\uC2E0 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.":"\uC9C0\uB3C4\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uD398\uC774\uC9C0\uB97C \uC0C8\uB85C \uACE0\uCCD0 \uC8FC\uC138\uC694.",f.parentElement.hidden=!0,console.error(h),Aa("fail",{reason:h.message==="nowebgl2"?"nowebgl2":"load"});return}let $=document.createElement("canvas");c.then(()=>t.setAds(sr($)));let g=t.meta,v=g.trackLen,i=g.trackStep,u=t.trackline,D=u.length/4,z=_s(ha,g.bbox,{onTap:(h,Y,J)=>at.tap(h,Y,J),onInput:()=>at.hint(!1)}),H=86,M=36,_=10,G=34,I=new Float32Array(D);for(let h=0;h<D;h++){let Y=(h+D-3)%D,J=(h+3)%D,st=u[Y*4+2]*u[J*4+3]-u[Y*4+3]*u[J*4+2];I[h]=Math.abs(Math.asin(ae(st,-1,1)))/(6*i)}let T=new Float32Array(D);for(let h=0;h<D;h++)T[h]=Math.min(H,Math.sqrt(M/Math.max(I[h],1e-4)));for(let h=0;h<2;h++){for(let Y=0;Y<D*2;Y++){let J=Y%D,st=(Y+1)%D;T[st]=Math.min(T[st],Math.sqrt(T[J]*T[J]+2*_*i))}for(let Y=D*2;Y>0;Y--){let J=Y%D,st=(Y-1+D)%D;T[st]=Math.min(T[st],Math.sqrt(T[J]*T[J]+2*G*i))}}let j=0;for(let h=0;h<D;h++)j+=i/T[h];let C=22,q=[];for(let h=0;h<C;h++)q.push({s:v*(h*.6180339)%v,pace:.955+.045*(h*7%C)/C,lat:(h*5%7-3)*.35,tint:Os[h>>1]});let y=new Float32Array(168),U=t.TR_N,L=new Float32Array(24*(U+1)*8),N=(h,Y,J,st,K,rt)=>{let vt=(h%v+v)%v/i,Vt=Math.floor(vt)%D,Mt=(Vt+1)%D,Bt=vt-Math.floor(vt),he=ue(u[Vt*4],u[Mt*4],Bt),re=ue(u[Vt*4+1],u[Mt*4+1],Bt),Qt=ue(u[Vt*4+2],u[Mt*4+2],Bt),xe=ue(u[Vt*4+3],u[Mt*4+3],Bt),oa=Math.hypot(Qt,xe)||1;Qt/=oa,xe/=oa,J[st]=he-xe*(Y+rt),J[st+1]=.42,J[st+2]=re+Qt*(Y+rt),J[st+3]=K,J[st+4]=he-xe*(Y-rt),J[st+5]=.42,J[st+6]=re+Qt*(Y-rt),J[st+7]=K};function tt(h,Y){for(let J=0;J<Y;J++){let st=q[J],K=Math.floor(st.s/i)%D;st.s=((st.s+T[K]*st.pace*h)%v+v)%v;let rt=st.s/i,vt=Math.floor(rt)%D,Vt=(vt+1)%D,Mt=rt-Math.floor(rt),Bt=ue(u[vt*4],u[Vt*4],Mt),he=ue(u[vt*4+1],u[Vt*4+1],Mt),re=ue(u[vt*4+2],u[Vt*4+2],Mt),Qt=ue(u[vt*4+3],u[Vt*4+3],Mt),xe=Math.hypot(re,Qt)||1;re/=xe,Qt/=xe;let oa=T[K]*st.pace*.34;for(let be=0;be<=U;be++)N(st.s-2.6-oa*be/U,st.lat,L,(J*(U+1)+be)*8,1-be/U,.42);let Ae=J*7;y[Ae]=Bt-Qt*st.lat,y[Ae+1]=he+re*st.lat,y[Ae+2]=re,y[Ae+3]=Qt,y[Ae+4]=st.tint[0],y[Ae+5]=st.tint[1],y[Ae+6]=st.tint[2]}}let ot=nr(t,g),et={R:t,meta:g,cam:z,state:ct,lapSec:j,project:null,frame:null,setTime:kt,VENUE:en,crowd:ot},at=er(et),At=g.stageMeta||[],Tt=new Float32Array(7),It=new Float32Array(2),ne=h=>{let[Y,J]=h.split(":").map(Number);return Y*60+J},pt=(en.raw.acts||[]).map(h=>({day:h[0],stage:h[1],a:ne(h[3]),b:ne(h[4])})),xt=new Float32Array(t.MAXBEAM*6*8),oe=h=>[0,2/3,1/3].map(Y=>ae(Math.abs(((h+Y)%1+1)%1*6-3)-1,0,1));function Z(){for(let h=0;h<7;h++){let Y=At[h];Tt[h]=Y&&pt.some(J=>J.day===ct.day&&J.stage===Y.id&&ct.min>=J.a&&ct.min<J.b)?1:0}}function ut(h,Y,J){if(Y.night<.3)return 0;let st=0,K=(rt,vt,Vt,Mt,Bt,he)=>{let re=st*8;xt[re]=rt,xt[re+1]=vt,xt[re+2]=Vt,xt[re+3]=Mt[0],xt[re+4]=Mt[1],xt[re+5]=Mt[2],xt[re+6]=Bt,xt[re+7]=he,st++};for(let rt=0;rt<At.length&&rt<7;rt++){if(!Tt[rt])continue;let vt=At[rt];if(Math.hypot(vt.x-h.eye[0],vt.z-h.eye[2])>2200)continue;let Vt=vt.w>20?8:5;for(let Mt=0;Mt<Vt&&st+6<=t.MAXBEAM*6;Mt++){let Bt=(Mt+.5)/Vt-.5,he=vt.x-vt.fz*Bt*(vt.w-2)+vt.fx*(vt.d/2-.4),re=vt.z+vt.fx*Bt*(vt.w-2)+vt.fz*(vt.d/2-.4),Qt=vt.h-.2,xe=Math.sin(J*.8+Mt*1.3+rt)*.6+Bt*1.2,oa=.62+.34*Math.sin(J*.55+Mt*2.1+rt*.7),Ae=vt.fx*Math.cos(oa)-vt.fz*xe*.6,be=vt.fz*Math.cos(oa)+vt.fx*xe*.6,ge=Math.sin(oa),Ze=Math.hypot(Ae,ge,be);Ae/=Ze,ge/=Ze,be/=Ze;let Ta=h.eye[0]-he,Ea=h.eye[1]-Qt,m=h.eye[2]-re,jt=ge*m-be*Ea,ye=be*Ta-Ae*m,ke=Ae*Ea-ge*Ta,Ue=Math.hypot(jt,ye,ke)||1;jt/=Ue,ye/=Ue,ke/=Ue;let Qe=34+vt.h*2.2,Ve=.3,Ne=3.4,$e=oe(J*.045+rt*.31+Mt%2*.45),Zt=.2*Y.night,pe=[.25*Zt+$e[0]*Zt,.25*Zt+$e[1]*Zt,.25*Zt+$e[2]*Zt],xa=he-jt*Ve,rn=Qt-ye*Ve,ka=re-ke*Ve,va=he+jt*Ve,Da=Qt+ye*Ve,Je=re+ke*Ve,V=he+Ae*Qe,Te=Qt+ge*Qe,ta=re+be*Qe,pa=V+jt*Ne,ln=Te+ye*Ne,ba=ta+ke*Ne,ie=V-jt*Ne,ga=Te-ye*Ne,ra=ta-ke*Ne;K(xa,rn,ka,pe,-1,0),K(va,Da,Je,pe,1,0),K(pa,ln,ba,pe,1,1),K(xa,rn,ka,pe,-1,0),K(pa,ln,ba,pe,1,1),K(ie,ga,ra,pe,-1,1)}}return st}let Et=null,lt="";function kt(h,Y){ct.day=h,ct.min=ae(Y,en.range[0],en.range[1]),at.time()}function Ft(){let h=ct.day+":"+ct.min.toFixed(2);if(h!==lt){lt=h;let[Y,J,st]=en.day0,K=Date.UTC(Y,J,st+ct.day,0,0)-en.tz*36e5+ct.min*6e4,rt=Cn(K,Gr,jr);Et=Xn(rt.alt,rt.az)}return Et}function Pt(h){if(!h.settled)return null;let Y=Math.atan(Math.tan(h.fovy/2)*Math.max(h.aspect,.3)),J=Math.hypot(h.dir[0],h.dir[2]);return J<.5?null:{az:Math.atan2(h.dir[0],h.dir[2]),half:Y/J+.35}}let Wt=performance.now(),$t=0,se=0,me=0,Se=0,Nt=0,Ge=0,Pe=-1,Q="",mt=0,St=!1,le=[],qt=0,ve=-1e9,qe=2e4,b=!1;function P(h){if(requestAnimationFrame(P),document.hidden){Wt=h;return}let Y=(h-Wt)/1e3;Wt=h;let J=Math.max(0,Math.min(Y,.1));$t+=J,ct.tier=Bo();let st=_o[ct.tier],K=ha.clientWidth,rt=ha.clientHeight,vt=Math.max(K*rt,1),Mt=Math.min(devicePixelRatio||1,st.dprOut,Math.sqrt(st.maxOut/vt)),Bt=Math.min(Mt,st.dpr,Math.sqrt(st.maxPx/vt)),he=Math.max(2,Math.round(K*Mt)),re=Math.max(2,Math.round(rt*Mt));(ha.width!==he||ha.height!==re)&&(ha.width=he,ha.height=re),z.setAuto(ct.tier==="high"&&!ct.noAuto);let Qt=z.update(J,$t,K/Math.max(rt,1),ct.reduce,dt.isOn()?Kr:at.offset(K,rt)),xe=Ft(),oa=at.liveSession(),Ae=oa?oa.cars||C:0;Ae&&tt(ct.reduce?0:J,Ae);for(let Ve=0;Ve<17;Ve++)t.standState[Ve]=at.standState(Ve);let be=_o[ct.tier],ge=ct.degrade>=4?.35:ct.degrade>=3?.6:1;ot.update(z,ct,{seats:Math.round(be.seats*ge),walkers:Math.round(be.walkers*ge),seatHi:Math.round(be.seatHi*ge),seatMid:Math.round(be.seatMid*ge),walkNear:Math.round(be.walkNear*ge)});let Ze=ct.day*1e4+ct.min;Ze!==Pe&&Z();let Ea=Qt.moving||Ae>0||Ze!==Pe||he!==Nt||re!==Ge||ct.tier!==Q||ct.selKey!==at.dirtyKey();if(Pe=Ze,Nt=he,Ge=re,Q=ct.tier,ct.selKey=at.dirtyKey(),Ea?mt=0:mt+=J,ct.tier==="lite"&&ct.reduce&&mt>1.2&&se%4!==0&&!ct.noRest){se++,St=!1;return}let jt={...st,scale:ct.scale*Bt/Mt};Bt*ct.scale>=1.5&&(jt.msaa=Math.min(jt.msaa,2));let ye=ct.degrade||0;ye>=1&&(jt.msaa=Math.min(jt.msaa,2)),ye>=2&&(jt.ao=!1,jt.refl=!1),ye>=3&&(jt.bloom=Math.min(jt.bloom,3),jt.treeHi*=.5),ye>=4&&(jt.trees*=.5,jt.shadow=Math.min(jt.shadow,2048)),ct.qOver&&Object.assign(jt,ct.qOver),dt.isOn()&&dt.scene(xe.night>.5);let ke=Qt.seat?0:ae((tn-z.cur.fov)/(tn-Ka.fov),0,1),Ue=ke>.001?{...xe,fogDen:xe.fogDen*ue(1,ae(1500/z.cur.dist,.06,1),ke),fogFar:ue(1,Math.max(1,z.cur.dist/2500),ke)}:xe;t.render({width:he,height:re,vp:Qt.vp,invVp:Qt.invVp,eye:Qt.eye,near:Qt.near,far:Qt.far,proj:Qt.proj,dof:Qt.seat?1:0,sector:ct.noCull?null:Pt(Qt),noCull:!!ct.noCull,env:Ue,time:(ct.reduce?0:$t)+(ct.tOff||0),crowd:at.crowd(),cars:{n:Ae,data:y,trail:L},vignette:Qt.seat?.5:.38,stage:Tt,sig:at.sig(It),beams:{data:xt,n:ut(Qt,xe,(ct.reduce?0:$t)+(ct.tOff||0))}},jt),et.frame=Qt,at.frame(Qt,K,rt,xe);let Qe=St;if(St=!0,ct.adapt!==!1&&se>45&&Y<.25&&Qe&&(le.push(Y*1e3),le.length>24&&le.shift(),le.length===24&&se%12===0)){let Ve=le.slice().sort(($e,Zt)=>$e-Zt),Ne=Ve[12];if(ct.ms=Ne,Ne>19){if(Se=0,++me>=(Ne>28?1:2)){me=0,le.length=0,qe=h-ve<8e3?Math.min(qe*2,16e4):2e4,qt=h+qe;let $e=ae(Math.sqrt(16.5/Ne),.7,.92);for(let Zt=Ne>34?2:1;Zt>0;Zt--){let pe=ct.degrade||0;pe<3?ct.degrade=pe+1:ct.scale>.81?ct.scale=Math.max(.8,ct.scale*$e):pe<4?ct.degrade=4:ct.scale>.63?ct.scale=Math.max(.62,ct.scale*$e):ct.tier==="high"&&ct.quality==="auto"?(ct.forceLite=!0,ct.scale=1,ct.degrade=0):b||(b=!0,Aa("slow",{ms:Math.round(Ne)}))}}}else Ne<18.2?(me=0,++Se>=10&&h>qt&&(ct.degrade||ct.scale<1)&&(Se=0,ve=h,le.length=0,ct.scale<1?ct.scale=Math.min(1,ct.scale/.9):ct.degrade--)):(me=0,Se=0)}se++}let it={...ha.clientWidth<ha.clientHeight?We.hero.tall:We.hero.wide};et.hero=it,ct.reduce?z.snap(it):(z.snap({...it,dist:it.dist*1.8,yaw:it.yaw-.5,pitch:.74}),z.flyTo(it,2.8)),at.ready();try{t.warm(_o[Bo()].hq)}catch(h){console.error(h)}n.classList.add("done"),setTimeout(()=>{n.hidden=!0},600),requestAnimationFrame(P),ha.addEventListener("webglcontextlost",h=>{h.preventDefault(),n.hidden=!1,n.classList.remove("done"),d.textContent="\uD654\uBA74\uC744 \uB2E4\uC2DC \uC900\uBE44\uD558\uB294 \uC911\uC774\uC5D0\uC694"}),ha.addEventListener("webglcontextrestored",()=>location.reload());let dt=Ys({cam:z,state:ct,ui:at,setTime:kt,canvas:ha,embed:sn,ownBack:to,backLabel:sn&&to&&Oe.get("back")||"",post:Aa,hostInit:on,appClock:sn&&Oe.get("clock")==="app",themeUi:Oe.get("themeui")!=="0",autoOrbit:()=>z.setAuto(ct.tier==="high"&&!ct.noAuto)});document.getElementById("btn2d").addEventListener("click",()=>dt.enter());{let h=["front","mid","back"],Y=(K,rt)=>{g.stands[K]&&at.enterSeat(K,h.includes(rt)?rt:"mid")},J=Oe.get("day"),st=Oe.get("t");if((J!==null||st!==null)&&kt(J!==null?ae(+J|0,0,2):ct.day,st!==null&&isFinite(+st)?+st:ct.min),Oe.get("seat")?Y(Oe.get("seat"),Oe.get("row")):Oe.get("sel")&&g.stands[Oe.get("sel")]&&at.select(Oe.get("sel"),!0),sn){let K=document.getElementById("embedback"),rt=document.getElementById("seatshare");to&&Oe.get("back")&&(document.getElementById("embedbackt").textContent=Oe.get("back")),Oe.get("eb")&&(document.querySelector(".eyebrow span:last-child").textContent=Oe.get("eb")),K.hidden=!to,rt.hidden=Oe.get("share")==="0",K.addEventListener("click",()=>Aa("close",{})),addEventListener("keydown",Vt=>{Vt.key!=="Escape"||dt.isOn()||ct.seat||document.querySelector(".pop:not([hidden])")||document.getElementById("panel").classList.contains("open")||Aa("close",{})},!0),rt.addEventListener("click",()=>Aa("share",{seat:ct.seat,row:ct.row,day:ct.day,min:Math.round(ct.min)}));let vt="";setInterval(()=>{let Vt=(ct.seat||"")+"|"+ct.row;Vt!==vt&&(vt=Vt,Aa("seat",{seat:ct.seat,row:ct.row}))},250),addEventListener("message",Vt=>{let Mt=Vt.data;Vt.source!==parent||Io&&Vt.origin!==location.origin||!Mt||Mt.type!=="gantry3d"||(Mt.cmd==="seat"?Y(Mt.seat,Mt.row):Mt.cmd==="leave"?at.leaveSeat():Mt.cmd==="flat"?Mt.on?dt.enter():dt.leave():Mt.cmd==="back"?dt.isOn()?document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0})):at.closeTop()||(ct.seat?at.leaveSeat():Aa("close",{})):Mt.cmd==="time"?kt(ae(+Mt.day|0,0,2),+Mt.min):Mt.cmd==="theme"&&(Mt.theme==="light"||Mt.theme==="dark")&&(document.documentElement.dataset.theme=Mt.theme))}),Aa("ready",{ms:Math.round(performance.now()-Yr),tier:Bo()})}}window.__gantry3d={api:et,ui:at,cam:z,state:ct,setTime:kt,crowd:ot,stageOn:Tt,carData:y,flat:dt,render:()=>new Promise(h=>requestAnimationFrame(()=>requestAnimationFrame(h)))}}Xr();})();
