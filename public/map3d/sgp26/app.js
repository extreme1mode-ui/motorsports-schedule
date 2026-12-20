(()=>{var na={ident(){let n=new Float32Array(16);return n[0]=n[5]=n[10]=n[15]=1,n},mul(n,m,p=new Float32Array(16)){for(let t=0;t<4;t++)for(let c=0;c<4;c++)p[t*4+c]=n[c]*m[t*4]+n[4+c]*m[t*4+1]+n[8+c]*m[t*4+2]+n[12+c]*m[t*4+3];return p},persp(n,m,p,t){let c=1/Math.tan(n/2),$=new Float32Array(16);return $[0]=c/m,$[5]=c,$[10]=(t+p)/(p-t),$[11]=-1,$[14]=2*t*p/(p-t),$},ortho(n,m,p,t,c,$){let v=new Float32Array(16);return v[0]=2/(m-n),v[5]=2/(t-p),v[10]=-2/($-c),v[12]=-(m+n)/(m-n),v[13]=-(t+p)/(t-p),v[14]=-($+c)/($-c),v[15]=1,v},lookAt(n,m,p){let t=n[0]-m[0],c=n[1]-m[1],$=n[2]-m[2],v=Math.hypot(t,c,$)||1;t/=v,c/=v,$/=v;let x=p[1]*$-p[2]*c,i=p[2]*t-p[0]*$,u=p[0]*c-p[1]*t;v=Math.hypot(x,i,u)||1,x/=v,i/=v,u/=v;let C=c*u-$*i,S=$*x-t*u,G=t*i-c*x,F=new Float32Array(16);return F[0]=x,F[1]=C,F[2]=t,F[4]=i,F[5]=S,F[6]=c,F[8]=u,F[9]=G,F[10]=$,F[12]=-(x*n[0]+i*n[1]+u*n[2]),F[13]=-(C*n[0]+S*n[1]+G*n[2]),F[14]=-(t*n[0]+c*n[1]+$*n[2]),F[15]=1,F},invert(n){let m=new Float32Array(16),p=n[0],t=n[1],c=n[2],$=n[3],v=n[4],x=n[5],i=n[6],u=n[7],C=n[8],S=n[9],G=n[10],F=n[11],W=n[12],Z=n[13],I=n[14],M=n[15],Y=p*x-t*v,P=p*i-c*v,Q=p*u-$*v,b=t*i-c*x,U=t*u-$*x,z=c*u-$*i,_=C*Z-S*W,at=C*I-G*W,rt=C*M-F*W,tt=S*I-G*Z,st=S*M-F*Z,Ft=G*M-F*I,Tt=Y*Ft-P*st+Q*tt+b*rt-U*at+z*_;return Tt?(Tt=1/Tt,m[0]=(x*Ft-i*st+u*tt)*Tt,m[1]=(c*st-t*Ft-$*tt)*Tt,m[2]=(Z*z-I*U+M*b)*Tt,m[3]=(G*U-S*z-F*b)*Tt,m[4]=(i*rt-v*Ft-u*at)*Tt,m[5]=(p*Ft-c*rt+$*at)*Tt,m[6]=(I*Q-W*z-M*P)*Tt,m[7]=(C*z-G*Q+F*P)*Tt,m[8]=(v*st-x*rt+u*_)*Tt,m[9]=(t*rt-p*st-$*_)*Tt,m[10]=(W*U-Z*Q+M*Y)*Tt,m[11]=(S*Q-C*U-F*Y)*Tt,m[12]=(x*at-v*tt-i*_)*Tt,m[13]=(p*tt-t*at+c*_)*Tt,m[14]=(Z*P-W*b-I*Y)*Tt,m[15]=(C*b-S*P+G*Y)*Tt,m):na.ident()},proj(n,m,p,t){return[n[0]*m+n[4]*p+n[8]*t+n[12],n[1]*m+n[5]*p+n[9]*t+n[13],n[2]*m+n[6]*p+n[10]*t+n[14],n[3]*m+n[7]*p+n[11]*t+n[15]]}};function yn(n,m,p,t=""){let c=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DShadow;
`+t+`
`,$=(S,G)=>{let F=n.createShader(S);if(n.shaderSource(F,c+G),n.compileShader(F),!n.getShaderParameter(F,n.COMPILE_STATUS)){let W=n.getShaderInfoLog(F),Z=(c+G).split(`
`).map((I,M)=>M+1+": "+I).join(`
`);throw new Error("shader: "+W+`
`+Z.slice(0,6e3))}return F},v=n.createProgram();if(n.attachShader(v,$(n.VERTEX_SHADER,m)),n.attachShader(v,$(n.FRAGMENT_SHADER,p)),n.linkProgram(v),!n.getProgramParameter(v,n.LINK_STATUS))throw new Error("link: "+n.getProgramInfoLog(v));let x={},i=n.getProgramParameter(v,n.ACTIVE_UNIFORMS);for(let S=0;S<i;S++){let G=n.getActiveUniform(v,S),F=G.name.replace(/\[0\]$/,"");x[F]=n.getUniformLocation(v,G.name)}let u={},C=n.getProgramParameter(v,n.ACTIVE_ATTRIBUTES);for(let S=0;S<C;S++){let G=n.getActiveAttrib(v,S);u[G.name]=n.getAttribLocation(v,G.name)}return{p:v,u:x,a:u}}function Ja(n,m,p,t,c,$,v,x=null,i){let u=n.createTexture();return n.bindTexture(n.TEXTURE_2D,u),n.texImage2D(n.TEXTURE_2D,0,t,m,p,0,c,$,x),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,v),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,v),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,i||n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,i||n.CLAMP_TO_EDGE),u}function Pa(n,m,p){let t=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,t),m&&n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,m,0),p&&n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,p,0),t}var ne=(n,m,p)=>Math.max(m,Math.min(p,n)),ue=(n,m,p)=>n+(m-n)*p;var vo=`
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
`,Kn=`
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
}`,Gn=`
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
    float fresW = 0.04 + 0.96 * pow(1.0 - max(dot(-Vd, N), 0.0), 5.0);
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
      alb = mix(alb, mix(alb, hue(hash(vec2(bi, seed * 5.0))) * mix(0.22, 0.45, pitB) + 0.04, fascia * 0.8), sl);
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
}`,bo=`
layout(location=0) in vec2 aPos;
layout(location=1) in vec4 aCol;
out vec3 vW; out vec3 vC; flat out float vKind;
uniform float uY;
void main(){
  vec3 p = vec3(aPos.x * 0.1, uY, aPos.y * 0.1);
  vW = p; vC = toLin(aCol.rgb); vKind = aCol.a * 255.0;
  gl_Position = uVP * vec4(p, 1.0);
}`,cs=`
layout(location=0) in vec2 aPos;
out vec3 vW; out vec3 vC; flat out float vKind;
uniform vec3 uLand;
void main(){
  vec3 p = vec3(aPos.x, 0.0, aPos.y);
  vW = p; vC = uLand; vKind = 9.0;
  gl_Position = uVP * vec4(p, 1.0);
}`,jn=`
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
  } else if (vKind < 1.5 || vKind > 8.5) {
    // paving slabs (smaller on the footpaths than on the open ground)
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
  col += alb * FLOODC * lf.x * uFlood * (vKind < 0.5 ? 1.1 : (vKind > 8.5 ? 0.6 : (vKind < 1.5 ? 0.9 : 1.4)));
  float road = step(1.5, vKind) * step(vKind, 2.5);
  col += alb * STREETC * uNight * (lf.y * 0.75 + road * 0.30);
  col = mix(uOut, col, lf.w);
  o = vec4(fog(col, vW), 1.0);
}`,ds=`
layout(location=0) in vec2 aPos;
layout(location=1) in float aS;
layout(location=2) in vec2 aAC;
layout(location=3) in float aKind;
out vec3 vW; out float vS; out float vA; out float vCurv; flat out float vKind;
void main(){
  vec3 p = vec3(aPos.x * 0.1, 0.0, aPos.y * 0.1);
  vW = p; vS = aS * 0.1; vA = aAC.x / 127.0; vCurv = aAC.y; vKind = aKind;
  gl_Position = uVP * vec4(p, 1.0);
}`,ps=`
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
  float graze = pow(1.0 - max(V.y, 0.0), 4.0);
  float rough = 0.75 + 0.5 * vnoise(vW.xz * 1.3);
  col += FLOODC * uFlood * gloss * (0.05 * pow(1.0 - V.y, 3.0) + acc * graze * rough * 1.1);
  col += skyColor(reflect(-V, up)) * gloss * graze * 0.35;
  o = vec4(fog(col, vW), 1.0);
}`,fs=`
layout(location=0) in vec2 aPos;
out vec3 vW;
void main(){
  vec3 p = vec3(aPos.x * 0.1, 0.0, aPos.y * 0.1);
  vW = p;
  gl_Position = uVP * vec4(p, 1.0);
}`,ms=`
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
  float fres = 0.02 + 0.98 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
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
}`,us=`
out vec2 vP;
void main(){
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)) * 2.0 - 1.0;
  vP = p; gl_Position = vec4(p, 1.0, 1.0);   // at the far end of depth: drawn only where nothing stands in front
}`,hs=`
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
}`,go=`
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
}`,yo=`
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
}`,Yn=`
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
}`,Xn=`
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
}`,wo=`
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
}`,Eo=`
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
  float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  col += alb * hemi * rim * 0.6;
  o = vec4(fog(col, vW), 1.0);
}`,ko=`
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aCol;
layout(location=2) in vec2 aUV;
out vec3 vC; out vec2 vUV; out vec3 vW;
void main(){ vW = aPos; vC = aCol; vUV = aUV; gl_Position = uVP * vec4(aPos, 1.0); }`,Ao=`
in vec3 vC; in vec2 vUV; in vec3 vW;
out vec4 o;
void main(){
  float a = 1.0 - abs(vUV.x); a = a * a * (1.0 - vUV.y) * (1.0 - vUV.y) * smoothstep(0.0, 0.04, vUV.y);
  float f = exp(-distance(vW, uCam) * uFogDen);
  o = vec4(vC * a * f, 0.0);
}`,To=`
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
}`,Mo=`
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
  float fres = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
  col += gloss * fres * (skyColor(R) * 0.6 + FLOODC * fl * 0.9 * smoothstep(0.55, 0.95, R.y));
  col += gloss * FLOODC * fl * 0.6 * pow(max(R.y, 0.0), 24.0);
  if (vPart > 1.5 && vPart < 2.5) col += vec3(1.0, 0.06, 0.03) * (0.6 + 2.4 * uNight);
  o = vec4(fog(col, vW), 1.0);
}`,Ro=`
layout(location=0) in vec4 aPos;   // xyz, t (1 at the car, 0 at the tail)
out float vT; out vec3 vW;
void main(){ vec3 p = aPos.xyz; p.y *= uMirY; vW = p; vT = aPos.w; gl_Position = uVP * vec4(p, 1.0); }`,Fo=`
in float vT; in vec3 vW;
uniform float uK;
out vec4 o;
void main(){
  vec3 c = mix(vec3(1.0, 0.10, 0.04), vec3(1.0, 0.55, 0.30), vT * vT * vT) * vT * vT * uK;
  float f = exp(-distance(vW, uCam) * uFogDen);
  o = vec4(c * f, 0.0);
}`,So=`
layout(location=0) in vec3 aPos;
layout(location=1) in float aS;
layout(location=2) in float aT;
out vec3 vW; out vec2 vUV;
void main(){
  vec3 p = aPos * 0.1;
  vW = p; vUV = vec2(aS * 0.1, aT * 2.5);
  gl_Position = uVP * vec4(p, 1.0);
}`,zo=`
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
}`,xs=`
layout(location=0) in vec4 aPos;
uniform mat4 uLVP;
invariant gl_Position;
void main(){ vec3 p = aPos.xyz * 0.1; gl_Position = uLVP * vec4(p, 1.0); }`,vs=`
layout(location=0) in vec3 aPos;
layout(location=2) in vec4 aInst;
uniform mat4 uLVP;
void main(){
  float s = aInst.z; float ang = aInst.w * 6.2831; float cs = cos(ang), sn = sin(ang);
  vec3 shape = vec3(mix(0.84, 1.16, fract(aInst.w * 7.31)), mix(0.86, 1.18, fract(aInst.w * 13.7)), 1.0); shape.z = shape.x;
  vec3 lp = aPos * shape; lp.xz = vec2(lp.x * cs - lp.z * sn, lp.x * sn + lp.z * cs);
  gl_Position = uLVP * vec4(vec3(aInst.x, 0.0, aInst.y) + lp * s, 1.0);
}`,qn="void main(){}",bs=`
layout(location=0) in vec2 aPos;
uniform mat4 uLVP; uniform float uY;
void main(){ gl_Position = uLVP * vec4(aPos.x, uY, aPos.y, 1.0); }`,Lo=`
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
}`,$o=`
in vec2 vQ; in vec3 vW;
uniform float uCar; uniform float uK;
out vec4 o;
void main(){
  float r = uCar > 0.5 ? max(abs(vQ.x), abs(vQ.y)) : length(vQ);
  float a = (1.0 - smoothstep(uCar > 0.5 ? 0.55 : 0.15, 1.0, r)) * uK;
  a *= 1.0 - smoothstep(120.0, 260.0, distance(vW, uCam));
  o = vec4(0.0, 0.0, 0.0, a);
}`,Co=`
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
}`,gs=`
out vec2 vUV;
void main(){
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUV = p; gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,Do=`
in vec2 vUV; uniform sampler2D uTex; uniform vec2 uTexel; uniform float uFirst; uniform float uExposure; uniform float uKnee;
out vec4 o;
vec3 pre(vec3 c){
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
}`,ys=`
in vec2 vUV; uniform sampler2D uTex; uniform vec2 uTexel;
out vec4 o;
void main(){
  vec2 t = uTexel;
  vec3 s = texture(uTex, vUV).rgb * 4.0;
  s += (texture(uTex, vUV + vec2(t.x, 0.0)).rgb + texture(uTex, vUV - vec2(t.x, 0.0)).rgb + texture(uTex, vUV + vec2(0.0, t.y)).rgb + texture(uTex, vUV - vec2(0.0, t.y)).rgb) * 2.0;
  s += texture(uTex, vUV + t).rgb + texture(uTex, vUV - t).rgb + texture(uTex, vUV + vec2(t.x, -t.y)).rgb + texture(uTex, vUV + vec2(-t.x, t.y)).rgb;
  o = vec4(s / 16.0, 1.0);
}`,ws=`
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
}`,Es=`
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
}`;var pa=n=>{let m=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/m,n[1]/m,n[2]/m]},Ca=(n,m)=>[n[0]-m[0],n[1]-m[1],n[2]-m[2]],tn=(n,m)=>[n[1]*m[2]-n[2]*m[1],n[2]*m[0]-n[0]*m[2],n[0]*m[1]-n[1]*m[0]];function Dn(){let n=[],m=1,p=0,t=(S,G,F,W,Z,I,M)=>{let Y=tn(Ca(G,S),Ca(F,S)),P=Y[0]*(W[0]+Z[0]+I[0])+Y[1]*(W[1]+Z[1]+I[1])+Y[2]*(W[2]+Z[2]+I[2]),Q=M+p*.25;P<0?n.push(...S,...W,Q,m,...F,...I,Q,m,...G,...Z,Q,m):n.push(...S,...W,Q,m,...G,...Z,Q,m,...F,...I,Q,m)},c=(S,G,F,W)=>{let Z=pa(tn(Ca(G,S),Ca(F,S)));t(S,G,F,Z,Z,Z,W)},$=(S,G,F,W,Z)=>{c(S,G,F,Z),c(S,F,W,Z)};return{out:n,box:(S,G,F,W="")=>{let Z=(M,Y,P)=>[S[0]+M*G[0],S[1]+Y*G[1],S[2]+P*G[2]],I={"x+":[[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1]],"x-":[[-1,-1,1],[-1,1,1],[-1,1,-1],[-1,-1,-1]],"y+":[[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1]],"y-":[[-1,-1,1],[-1,-1,-1],[1,-1,-1],[1,-1,1]],"z+":[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],"z-":[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]]};for(let M in I){if(W.includes(M))continue;let Y=I[M].map(P=>Z(...P));$(Y[0],Y[1],Y[2],Y[3],F)}},limb:(S,G,F,W,Z,I=4)=>{let M=pa(Ca(G,S)),Y=Math.abs(M[1])>.9?[1,0,0]:[0,1,0],P=pa(tn(M,Y)),Q=tn(M,P),b=(_,at)=>Array.from({length:I},(rt,tt)=>{let st=tt/I*Math.PI*2,Ft=[P[0]*Math.cos(st)+Q[0]*Math.sin(st),P[1]*Math.cos(st)+Q[1]*Math.sin(st),P[2]*Math.cos(st)+Q[2]*Math.sin(st)];return[[_[0]+Ft[0]*at,_[1]+Ft[1]*at,_[2]+Ft[2]*at],Ft]}),U=b(S,F),z=b(G,W);for(let _=0;_<I;_++){let at=(_+1)%I;t(U[_][0],z[_][0],z[at][0],U[_][1],z[_][1],z[at][1],Z),t(U[_][0],z[at][0],U[at][0],U[_][1],z[at][1],U[at][1],Z)}},ball:(S,G,F,W=1,Z=null)=>{let I=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],M=[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]].map(b=>b.map(U=>I[U])),Y=(b,U)=>pa([(b[0]+U[0])/2,(b[1]+U[1])/2,(b[2]+U[2])/2]);for(let b=0;b<W;b++){let U=[];for(let[z,_,at]of M){let rt=Y(z,_),tt=Y(_,at),st=Y(at,z);U.push([z,rt,st],[rt,_,tt],[st,tt,at],[rt,tt,st])}M=U}let P=b=>[S[0]+b[0]*G[0],S[1]+b[1]*G[1],S[2]+b[2]*G[2]],Q=b=>pa([b[0]/G[0],b[1]/G[1],b[2]/G[2]]);for(let b of M)Z&&!Z(pa([b[0][0]+b[1][0]+b[2][0],b[0][1]+b[1][1]+b[2][1],b[0][2]+b[1][2]+b[2][2]]))||t(P(b[0]),P(b[1]),P(b[2]),Q(b[0]),Q(b[1]),Q(b[2]),F)},torso:(S,G,F,W,Z,I,M,Y=8)=>{let P=(z,_,at)=>Array.from({length:Y},(rt,tt)=>{let st=tt/Y*Math.PI*2;return[[Math.cos(st)*at[0],z,_+Math.sin(st)*at[1]],pa([Math.cos(st)/at[0],0,Math.sin(st)/at[1]])]}),Q=P(S,F,Z),b=P(G,F+W,I),U=[0,G+.075,F+W];for(let z=0;z<Y;z++){let _=(z+1)%Y;t(Q[z][0],b[_][0],b[z][0],Q[z][1],b[_][1],b[z][1],M),t(Q[z][0],Q[_][0],b[_][0],Q[z][1],Q[_][1],b[_][1],M);let at=pa([b[z][1][0]*.5,.86,b[z][1][2]*.5]),rt=pa([b[_][1][0]*.5,.86,b[_][1][2]*.5]);t(b[z][0],b[_][0],U,at,rt,[0,1,0],M)}},lathe:(S,G,F,W)=>{let Z=S.map((I,M)=>{let Y=S[Math.max(0,M-1)],P=S[Math.min(S.length-1,M+1)],Q=-(P[2]+P[3]-(Y[2]+Y[3]))*.5/Math.max(P[0]-Y[0],1e-4);return Array.from({length:G},(b,U)=>{let z=U/G*Math.PI*2;return[[Math.cos(z)*I[2],I[0],I[1]+Math.sin(z)*I[3]],pa([Math.cos(z)/I[2]*I[3],Q,Math.sin(z)])]})});for(let I=0;I<Z.length-1;I++)for(let M=0;M<G;M++){let Y=(M+1)%G,P=Z[I],Q=Z[I+1],b=m;W&&(m=(W[I]+W[I+1])/2),t(P[M][0],Q[Y][0],Q[M][0],P[M][1],Q[Y][1],Q[M][1],F),t(P[M][0],P[Y][0],Q[Y][0],P[M][1],P[Y][1],Q[Y][1],F),m=b}},quad:$,ao:S=>{m=S},grp:S=>{p=S}}}var ja=8;function ks(n){n.ao(.78),n.box([0,.435,.01],[.215,.022,.2],0),n.box([0,.64,-.215],[.215,.2,.02],0,"y-"),n.ao(.6),n.box([0,.37,-.12],[.26,.028,.028],5,"x+x-"),n.box([.2,.185,-.12],[.022,.185,.022],5,"y+y-"),n.ao(1)}function As(){let n=Dn();ks(n);let m=n.out.length/ja;n.ao(.9),n.torso(.46,.97,-.085,-.02,[.165,.105],[.195,.095],1),n.ao(1),n.grp(3),n.ball([0,1.125,-.095],[.098,.118,.108],2),n.grp(0),n.ao(.75),n.grp(3),n.limb([0,.99,-.1],[0,1.06,-.1],.05,.045,3,4),n.grp(0);for(let p of[-1,1])n.ao(.95),n.grp(p<0?1:2),n.limb([p*.215,.935,-.1],[p*.235,.67,-.03],.052,.042,1,5),n.grp(0),n.ao(.9),n.grp(p<0?1:2),n.limb([p*.235,.67,-.03],[p*.1,.6,.15],.04,.034,3,5),n.grp(0),n.ao(.85),n.limb([p*.095,.52,-.08],[p*.105,.535,.3],.078,.062,4,5),n.ao(.7),n.limb([p*.105,.535,.3],[p*.105,.06,.33],.058,.045,4,5),n.ao(.6),n.box([p*.105,.035,.37],[.045,.035,.1],6,"y-z-");return{v:new Float32Array(n.out),seatVerts:m,verts:n.out.length/ja}}function Ts(){let n=Dn();ks(n);let m=n.out.length/ja;n.lathe([[.45,-.07,.165,.118],[.6,-.082,.15,.1],[.8,-.092,.178,.108],[.925,-.096,.192,.098],[.985,-.096,.118,.074],[1.012,-.096,.052,.05]],12,1,[.72,.82,.95,1,1,.9]),n.ao(.74),n.grp(3),n.lathe([[1.005,-.096,.047,.047],[1.075,-.094,.044,.046]],8,3),n.grp(0),n.ao(1),n.grp(3),n.ball([0,1.128,-.09],[.094,.116,.104],10,2),n.grp(0),n.grp(3),n.ball([0,1.112,.012],[.014,.022,.02],10,1),n.grp(0);let p=t=>(t[1]>.16||t[2]<-.28)&&!(t[2]>.48&&t[1]<.66);n.grp(3),n.ball([0,1.137,-.098],[.101,.119,.11],7,2,p),n.grp(0),n.ao(.85),n.grp(3),n.ball([0,1.035,-.168],[.088,.115,.046],9,1),n.grp(0),n.ao(1),n.grp(3),n.box([0,1.168,.035],[.078,.007,.062],8),n.grp(0);for(let t of[-1,1])n.ao(1),n.ball([t*.196,.926,-.096],[.054,.052,.054],1,1),n.ao(.95),n.grp(t<0?1:2),n.limb([t*.212,.925,-.096],[t*.238,.675,-.03],.051,.043,1,8),n.grp(0),n.ao(.9),n.grp(t<0?1:2),n.ball([t*.238,.675,-.03],[.043,.043,.043],3,1),n.grp(0),n.grp(t<0?1:2),n.limb([t*.238,.675,-.03],[t*.105,.603,.145],.04,.031,3,8),n.grp(0),n.grp(t<0?1:2),n.ball([t*.085,.6,.168],[.042,.024,.046],3,1),n.grp(0),n.ao(.86),n.limb([t*.095,.525,-.07],[t*.105,.535,.295],.082,.066,4,8),n.ball([t*.105,.535,.3],[.066,.066,.066],4,1),n.ao(.72),n.limb([t*.105,.535,.3],[t*.105,.075,.33],.058,.044,4,8),n.ao(.62),n.ball([t*.105,.042,.372],[.047,.042,.112],6,1);return{v:new Float32Array(n.out),seatVerts:m,verts:n.out.length/ja}}function Ms(){let n=Dn();n.ao(.78),n.box([0,.435,.01],[.215,.022,.2],0,"y-"),n.box([0,.64,-.215],[.215,.2,.02],0,"y-");let m=n.out.length/ja;return n.ao(.9),n.torso(.46,.97,-.085,-.02,[.2,.105],[.235,.095],1,6),n.ao(1),n.grp(3),n.ball([0,1.125,-.095],[.098,.118,.108],2),n.grp(0),n.ao(.82),n.box([0,.525,.11],[.165,.07,.2],4,"y-z-"),n.ao(.7),n.box([0,.26,.315],[.155,.26,.05],4,"y+y-"),{v:new Float32Array(n.out),seatVerts:m,verts:n.out.length/ja}}function Rs(){let n=Dn();return n.ao(.95),n.torso(.88,1.4,0,0,[.21,.1],[.24,.095],1,6),n.ao(1),n.grp(3),n.ball([0,1.565,0],[.098,.118,.108],2,0),n.grp(0),n.ao(.75),n.box([0,.45,0],[.15,.45,.07],4,"y+y-"),{v:new Float32Array(n.out),seatVerts:0,verts:n.out.length/ja}}function Fs(){let n=Dn();n.ao(.95),n.torso(.88,1.4,0,0,[.165,.1],[.195,.095],1),n.ao(1),n.grp(3),n.ball([0,1.565,0],[.098,.118,.108],2),n.grp(0),n.ao(.75),n.grp(3),n.limb([0,1.42,0],[0,1.49,0],.05,.045,3,4),n.grp(0);for(let m of[-1,1])n.ao(.95),n.grp(m<0?1:2),n.limb([m*.215,1.365,0],[m*.245,1.09,.01],.052,.042,1,5),n.grp(0),n.ao(.9),n.grp(m<0?1:2),n.limb([m*.245,1.09,.01],[m*.235,.84,.07],.04,.034,3,5),n.grp(0),n.ao(.8),n.limb([m*.085,.9,0],[m*.095,.48,.02],.082,.06,4,5),n.ao(.68),n.limb([m*.095,.48,.02],[m*.095,.06,0],.058,.045,4,5),n.ao(.55),n.box([m*.095,.035,.04],[.045,.035,.1],6,"y-");return{v:new Float32Array(n.out),seatVerts:0,verts:n.out.length/ja}}function Ss(){let n=[],m=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],p=[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]],t=(i,u)=>pa([(i[0]+u[0])/2,(i[1]+u[1])/2,(i[2]+u[2])/2]),c=7,$=()=>(c=c*16807%2147483647,c/2147483647),v=(i,u,C)=>{for(let[S,G,F]of p){let W=m[S],Z=m[G],I=m[F],M=t(W,Z),Y=t(Z,I),P=t(I,W);for(let Q of[[W,M,P],[M,Z,Y],[P,Y,I],[M,Y,P]])for(let b of Q){let U=1+.16*Math.sin(b[0]*7.1+b[1]*5.3+b[2]*6.7+i[0]),z=b[1]<0?b[1]*.55:b[1];n.push(i[0]+b[0]*u[0]*U,i[1]+z*u[1]*U,i[2]+b[2]*u[2]*U,0,i[0],i[1]-u[1]*.3,i[2],C)}}};v([0,7,0],[2.1,1.9,2.1],1);for(let i=0;i<5;i++){let u=i/5*Math.PI*2+.4,C=1.45+$()*.35;v([Math.cos(u)*C,5.7+$()*.9,Math.sin(u)*C],[1.4+$()*.3,1.25+$()*.3,1.4+$()*.3],.8+$()*.25)}let x=(i,u,C,S)=>{let F=pa(Ca(u,i)),W=Math.abs(F[1])>.9?[1,0,0]:[0,1,0],Z=pa(tn(F,W)),I=tn(F,Z),M=(Y,P,Q)=>{let b=Q/5*Math.PI*2;return[Y[0]+(Z[0]*Math.cos(b)+I[0]*Math.sin(b))*P,Y[1]+(Z[1]*Math.cos(b)+I[1]*Math.sin(b))*P,Y[2]+(Z[2]*Math.cos(b)+I[2]*Math.sin(b))*P]};for(let Y=0;Y<5;Y++){let P=(Y+1)%5,Q=[M(i,C,Y),M(u,S,Y),M(u,S,P),M(i,C,Y),M(u,S,P),M(i,C,P)],b=[(i[0]+u[0])/2,(i[1]+u[1])/2,(i[2]+u[2])/2];for(let U=0;U<6;U+=3){let z=tn(Ca(Q[U+1],Q[U]),Ca(Q[U+2],Q[U])),_=Ca(Q[U],b),at=Ca(_,[F[0]*(_[0]*F[0]+_[1]*F[1]+_[2]*F[2]),F[1]*(_[0]*F[0]+_[1]*F[1]+_[2]*F[2]),F[2]*(_[0]*F[0]+_[1]*F[1]+_[2]*F[2])]),rt=z[0]*at[0]+z[1]*at[1]+z[2]*at[2]<0?[Q[U],Q[U+2],Q[U+1]]:[Q[U],Q[U+1],Q[U+2]];for(let tt of rt){let st=(tt[0]-i[0])*F[0]+(tt[1]-i[1])*F[1]+(tt[2]-i[2])*F[2];n.push(tt[0],tt[1],tt[2],1,i[0]+F[0]*st,i[1]+F[1]*st,i[2]+F[2]*st,1)}}}};x([0,0,0],[0,4.3,0],.3,.2);for(let i=0;i<3;i++){let u=i/3*Math.PI*2+1.1;x([0,3.9,0],[Math.cos(u)*1.4,5.7,Math.sin(u)*1.4],.15,.07)}return new Float32Array(n)}function zs(){let n=[],m=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],p=[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]],t=(x,i)=>pa([(x[0]+i[0])/2,(x[1]+i[1])/2,(x[2]+i[2])/2]);for(let[x,i,u]of p){let C=m[x],S=m[i],G=m[u],F=t(C,S),W=t(S,G),Z=t(G,C);for(let I of[[C,F,Z],[F,S,W],[Z,W,G],[F,W,Z]])for(let M of I)n.push(M[0]*3,(M[1]<0?M[1]*1.5:M[1]*2.6)+6.3,M[2]*3,0,0,5.6,0,.92)}let c=.28,$=4.4,v=[[c,c],[-c,c],[-c,-c],[c,-c]];for(let x=0;x<4;x++){let i=v[x],u=v[(x+1)%4];for(let C of[[i[0],0,i[1]],[u[0],$,u[1]],[u[0],0,u[1]],[i[0],0,i[1]],[i[0],$,i[1]],[u[0],$,u[1]]])n.push(C[0],C[1],C[2],1,0,C[1],0,1)}return new Float32Array(n)}function Rr(){let n=[],m=(x,i)=>[x[0]-i[0],x[1]-i[1],x[2]-i[2]],p=(x,i)=>[x[1]*i[2]-x[2]*i[1],x[2]*i[0]-x[0]*i[2],x[0]*i[1]-x[1]*i[0]],t=x=>{let i=Math.hypot(x[0],x[1],x[2])||1;return[x[0]/i,x[1]/i,x[2]/i]},c=(x,i,u,C,S)=>{let G=p(m(i,x),m(u,x)),F=G[0]*C[0]+G[1]*C[1]+G[2]*C[2]<0;for(let W of F?[x,u,i]:[x,i,u])n.push(W[0],W[1],W[2],C[0],C[1],C[2],S)},$=(x,i,u,C,S)=>{let G=(M,Y,P,Q)=>[M,P?Y[1]:Y[0],Y[2]+Q*Y[3]],F=[(x+u)/2,(i[0]+i[1]+C[0]+C[1])/4,(i[2]+C[2])/2],W=(M,Y,P,Q)=>{let b=t(p(m(Y,M),m(P,M))),U=[(M[0]+P[0])/2-F[0],(M[1]+P[1])/2-F[1],(M[2]+P[2])/2-F[2]],z=b[0]*U[0]+b[1]*U[1]+b[2]*U[2]<0?[-b[0],-b[1],-b[2]]:b;c(M,Y,P,z,S),c(M,P,Q,z,S)},Z=[G(x,i,0,-1),G(x,i,0,1),G(x,i,1,1),G(x,i,1,-1)],I=[G(u,C,0,-1),G(u,C,0,1),G(u,C,1,1),G(u,C,1,-1)];W(Z[0],Z[1],Z[2],Z[3]),W(I[0],I[1],I[2],I[3]);for(let M=0;M<4;M++){let Y=(M+1)%4;W(Z[M],Z[Y],I[Y],I[M])}},v=(x,i,u,C)=>{let G=Math.sign(i);for(let F=0;F<14;F++){let W=F/14*Math.PI*2,Z=(F+1)/14*Math.PI*2,I=(z,_)=>[x+Math.cos(z)*u,.02+u+Math.sin(z)*u,_],M=z=>[Math.cos(z),Math.sin(z),0],Y=i-C/2,P=i+C/2;for(let[z,_,at]of[[I(W,Y),I(Z,Y),I(Z,P)],[I(W,Y),I(Z,P),I(W,P)]]){let rt=M((W+Z)/2);c(z,_,at,rt,1)}let Q=G>0?P:Y,b=[x,.02+u,Q];c(b,I(W,Q),I(Z,Q),[0,0,G],1);let U=z=>[x+Math.cos(z)*u*.62,.02+u+Math.sin(z)*u*.62,Q+G*.012];c([x,.02+u,Q+G*.012],U(W),U(Z),[0,0,G],4)}};$(-2.25,[.09,.14,0,.72],1.45,[.09,.14,0,.42],3),$(.35,[.16,.6,0,.3],2.62,[.2,.33,0,.09],0),$(-2.05,[.18,.48,0,.13],.35,[.16,.62,0,.33],0),$(-1.35,[.46,.6,0,.07],-.25,[.6,.98,0,.12],0);for(let x of[-1,1]){$(-1.75,[.14,.32,x*.4,.14],.3,[.14,.52,x*.55,.21],0),$(.3,[.14,.5,x*.55,.21],.55,[.2,.44,x*.5,.14],3),$(-.25,[.66,.7,x*.26,.022],.62,[.6,.64,x*.1,.022],3),$(2.22,[.07,.3,x*.93,.015],2.78,[.07,.2,x*.93,.015],0),$(-2.72,[.34,.98,x*.5,.015],-2.22,[.34,.98,x*.5,.015],0);for(let[i,u]of[[1.72,.8],[-1.7,.8]])$(i-.28,[.3,.33,x*.5,.3],i-.2,[.3,.33,x*.5,.3],3),$(i+.12,[.4,.43,x*.5,.3],i+.2,[.4,.43,x*.5,.3],3);v(1.72,x*.82,.345,.33),v(-1.7,x*.8,.345,.4)}$(.5,[.6,.64,0,.022],.68,[.42,.46,0,.022],3),$(2.28,[.085,.115,0,.93],2.78,[.085,.115,0,.93],0),$(2.24,[.15,.2,0,.9],2.52,[.13,.17,0,.9],3),$(-2.7,[.86,.9,0,.5],-2.3,[.8,.84,0,.5],3),$(-2.66,[.94,.98,0,.5],-2.42,[.91,.95,0,.5],0),$(-2.6,[.38,.42,0,.5],-2.34,[.36,.4,0,.5],3),$(-2.52,[.4,.82,0,.025],-2.36,[.4,.82,0,.025],3),$(-2.76,[.36,.48,0,.07],-2.72,[.36,.48,0,.07],2);{let x=[.02,.7,0],i=.125,u=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],C=[[0,2,4],[4,2,1],[1,2,5],[5,2,0],[4,3,0],[1,3,4],[5,3,1],[0,3,5]],S=(G,F)=>t([(G[0]+F[0])/2,(G[1]+F[1])/2,(G[2]+F[2])/2]);for(let[G,F,W]of C){let Z=u[G],I=u[F],M=u[W],Y=S(Z,I),P=S(I,M),Q=S(M,Z);for(let b of[[Z,Y,Q],[Y,I,P],[Q,P,M],[Y,P,Q]]){let U=b.map(rt=>[x[0]+rt[0]*i,x[1]+rt[1]*i,x[2]+rt[2]*i]),z=p(m(U[1],U[0]),m(U[2],U[0])),at=z[0]*b[0][0]+z[1]*b[0][1]+z[2]*b[0][2]<0?[0,2,1]:[0,1,2];for(let rt of at)n.push(U[rt][0],U[rt][1],U[rt][2],b[rt][0],b[rt][1],b[rt][2],5)}}}return new Float32Array(n)}var Ls=[[.85,.06,.05],[.02,.35,.33],[.95,.45,.02],[.05,.12,.45],[.02,.28,.16],[.8,.8,.82],[.05,.25,.75],[.9,.25,.45],[.1,.1,.11],[.55,.75,.1],[.95,.95,.92]];async function $s(n,m,p){let t=n.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!t)throw new Error("nowebgl2");let $=!!(t.getExtension("EXT_color_buffer_float")||t.getExtension("EXT_color_buffer_half_float")),v=t.getParameter(t.MAX_SAMPLES)||0,x=async r=>{let E=await fetch(r);if(!E.ok)throw new Error("load "+r);let B=+E.headers.get("Content-Length")||0;if(!E.body||!E.body.getReader)return new Uint8Array(await E.arrayBuffer());let y=E.body.getReader(),j=[],vt=0;for(;;){let{done:ut,value:kt}=await y.read();if(ut)break;j.push(kt),vt+=kt.length,p&&p(vt,B)}let ot=new Uint8Array(vt),Wt=0;for(let ut of j)ot.set(ut,Wt),Wt+=ut.length;return ot},i=async(r,E)=>{let B=new DataView(r.buffer,r.byteOffset,r.byteLength),y=8,j=0,vt=0,ot=[];for(;y<r.length;){let kt=B.getUint32(y),Kt=String.fromCharCode(r[y+4],r[y+5],r[y+6],r[y+7]);if(Kt==="IHDR")j=B.getUint32(y+8),vt=B.getUint32(y+12);else if(Kt==="IDAT")ot.push(r.subarray(y+8,y+8+kt));else if(Kt==="IEND")break;y+=12+kt}let Wt=kt=>{if(!E)return!0;if(kt.length<E.len)return!1;let Kt=0;for(let Gt=0;Gt<E.len;Gt++)Kt=Kt+kt[Gt]>>>0;return Kt===E.sum};if(typeof DecompressionStream<"u"&&new Blob([]).stream)try{let kt=new Uint8Array(await new Response(new Blob(ot).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),Kt=new Uint8Array(j*vt);for(let Gt=0;Gt<vt;Gt++)Kt.set(kt.subarray(Gt*(j+1)+1,(Gt+1)*(j+1)),Gt*j);if(Wt(Kt))return Kt}catch{}let ut=URL.createObjectURL(new Blob([r],{type:"image/png"}));try{let kt=await new Promise((jt,Ue)=>{let xe=new Image;xe.onload=()=>jt(xe),xe.onerror=()=>Ue(new Error("scene image")),xe.src=ut}),Kt=document.createElement("canvas");Kt.width=j,Kt.height=vt;let Gt=Kt.getContext("2d",{willReadFrequently:!0});Gt.drawImage(kt,0,0);let ee=Gt.getImageData(0,0,j,vt).data,It=new Uint8Array(j*vt);for(let jt=0;jt<j*vt;jt++)It[jt]=ee[jt*4];if(!Wt(It))throw new Error("scene data");return It}finally{URL.revokeObjectURL(ut)}},[u,C,S]=await Promise.all([fetch(m+"scene.json").then(r=>r.json()),x(m+"scene.png"),new Promise((r,E)=>{let B=new Image;B.onload=()=>r(B),B.onerror=()=>E(new Error("light")),B.src=m+"light.jpg"})]),G=(await i(C,u.bin)).subarray(0,u.bin.len),F=G.buffer.slice(G.byteOffset,G.byteOffset+G.byteLength),W=u.sections,Z=r=>new Uint8Array(F,W[r].off,W[r].len),I=(r,E=t.ARRAY_BUFFER,B=t.STATIC_DRAW)=>{let y=t.createBuffer();return t.bindBuffer(E,y),t.bufferData(E,r,B),y},M=r=>{let E=t.createVertexArray();return t.bindVertexArray(E),r(),t.bindVertexArray(null),E},Y=M(()=>{I(Z("solid_v")),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.SHORT,!1,16,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.BYTE,!0,16,8),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,1,t.UNSIGNED_BYTE,!1,16,11),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.UNSIGNED_BYTE,!0,16,12),I(Z("solid_i"),t.ELEMENT_ARRAY_BUFFER)}),P=(r,E)=>M(()=>{I(Z(r)),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.SHORT,!1,8,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.UNSIGNED_BYTE,!0,8,4),I(Z(E),t.ELEMENT_ARRAY_BUFFER)}),Q=P("g1_v","g1_i"),b=P("g2_v","g2_i"),U=M(()=>{I(Z("water_v")),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.SHORT,!1,4,0),I(Z("water_i"),t.ELEMENT_ARRAY_BUFFER)}),z=M(()=>{I(Z("track_v")),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.SHORT,!1,12,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,1,t.UNSIGNED_SHORT,!1,12,4),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.BYTE,!1,12,6),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,1,t.UNSIGNED_BYTE,!1,12,8),I(Z("track_i"),t.ELEMENT_ARRAY_BUFFER)}),_=W.fence_v.count,at=new Uint32Array(_/4*6);for(let r=0,E=0;r<_/4;r++){let B=r*4;at[E++]=B,at[E++]=B+1,at[E++]=B+2,at[E++]=B,at[E++]=B+2,at[E++]=B+3}let rt=M(()=>{I(Z("fence_v")),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.SHORT,!1,12,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,1,t.UNSIGNED_SHORT,!1,12,6),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,1,t.UNSIGNED_BYTE,!1,12,8),I(at,t.ELEMENT_ARRAY_BUFFER)}),tt=3e4,st=M(()=>{I(new Float32Array([-tt,-tt,tt,-tt,tt,tt,-tt,-tt,tt,tt,-tt,tt])),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,8,0)}),Ft=new Float32Array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1]),Tt=W.lamps.count,Xt=M(()=>{I(Ft),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,8,0),I(Z("lamps")),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,20,0),t.vertexAttribDivisor(1,1),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.FLOAT,!1,20,12),t.vertexAttribDivisor(2,1)}),oe=W.vlamps?W.vlamps.count:0,dt=oe?M(()=>{I(Ft),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,8,0),I(Z("vlamps")),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,20,0),t.vertexAttribDivisor(1,1),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.FLOAT,!1,20,12),t.vertexAttribDivisor(2,1)}):null,xt=u.solidChunks||[{o:0,n:W.solid_i.count,b:[-1e5,0,-1e5,1e5,500,1e5]}],ie=(r,E,B)=>{let y=B?-E[4]:E[1],j=B?-E[1]:E[4],vt=0,ot=0,Wt=0,ut=0,kt=0;for(let Kt=0;Kt<8;Kt++){let Gt=Kt&1?E[3]:E[0],ee=Kt&2?j:y,It=Kt&4?E[5]:E[2],jt=r[0]*Gt+r[4]*ee+r[8]*It+r[12],Ue=r[1]*Gt+r[5]*ee+r[9]*It+r[13],xe=r[3]*Gt+r[7]*ee+r[11]*It+r[15];jt<-xe&&vt++,jt>xe&&ot++,Ue<-xe&&Wt++,Ue>xe&&ut++,xe<=0&&kt++}return!(vt===8||ot===8||Wt===8||ut===8||kt===8)},q=[],pt=[];function Mt(r,E,B){B.length=0;for(let y of xt)if(ie(r,y.b,E)){let j=B.length;j&&B[j-2]+B[j-1]===y.o?B[j-1]+=y.n:B.push(y.o,y.n)}return B}function it(r,E=!0){t.bindVertexArray(Y);for(let B=0;B<r.length;B+=2)t.drawElements(t.TRIANGLES,r[B+1],t.UNSIGNED_INT,r[B]*4),fe.draws++,E&&(fe.tris+=r[B+1]/3)}let gt=(()=>{let r=new Int16Array(F.slice(W.water_v.off,W.water_v.off+W.water_v.count*4)),E=new Uint32Array(F.slice(W.water_i.off,W.water_i.off+W.water_i.count*4)),B=[];for(let y=0;y<E.length;y+=3){let j=r[E[y]*2]*.1,vt=r[E[y]*2+1]*.1,ot=r[E[y+1]*2]*.1,Wt=r[E[y+1]*2+1]*.1,ut=r[E[y+2]*2]*.1,kt=r[E[y+2]*2+1]*.1,Kt=Math.abs((ot-j)*(kt-vt)-(ut-j)*(Wt-vt))/2,Gt=Math.min(40,Math.max(1,Math.round(Kt/1500)));for(let ee=0;ee<Gt;ee++){let It=(ee*.61803+.21)%1,jt=(ee*.75487+.37)%1;It+jt>1&&(It=1-It,jt=1-jt),B.push(j+(ot-j)*It+(ut-j)*jt,vt+(Wt-vt)*It+(kt-vt)*jt)}}return new Float32Array(B)})();function St(r){for(let E=0;E<gt.length;E+=2){let B=gt[E],y=gt[E+1],j=r[3]*B+r[11]*y+r[15];if(j<=.5||j>6e3)continue;let vt=r[0]*B+r[8]*y+r[12],ot=r[1]*B+r[9]*y+r[13];if(Math.abs(vt)<j*1.08&&Math.abs(ot)<j*1.08)return!0}return!1}let Ct=W.trees.count,Pt=u.treeCells||[{off:0,n:Ct,x:0,z:0,r:1e6}],Nt=I(Z("trees")),he=r=>M(()=>{I(r),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,32,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,1,t.FLOAT,!1,32,12),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.FLOAT,!1,32,16),t.bindBuffer(t.ARRAY_BUFFER,Nt),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,4,t.FLOAT,!1,16,0),t.vertexAttribDivisor(2,1)}),me=Ss(),Fe=zs(),_t=me.length/8,He=Fe.length/8,Oe=he(me),X=he(Fe),ft=(r,E,B,y)=>{let j=r[0]*E+r[8]*B+r[12],vt=r[1]*E+r[9]*B+r[13],ot=r[3]*E+r[11]*B+r[15],Wt=Math.hypot(r[0],r[4],r[8])*y,ut=Math.hypot(r[1],r[5],r[9])*y,kt=Math.hypot(r[3],r[7],r[11])*y;return!(ot<-kt||j-Wt>ot+kt||j+Wt<-(ot+kt)||vt-ut>ot+kt||vt+ut<-(ot+kt))};function At(r,E,B,y){let j=[],vt=[];for(let ot of Pt){let Wt=Math.min(ot.n,Math.max(1,Math.round(ot.n*B)));if(!Wt||r&&!ra&&!ft(r,ot.x,ot.z,ot.r+14))continue;((E?Math.hypot(ot.x-E[0],ot.z-E[2],E[1])-ot.r:1e9)<y?vt:j).push(ot.off,Wt)}t.bindBuffer(t.ARRAY_BUFFER,Nt);for(let[ot,Wt,ut]of[[vt,Oe,_t],[j,X,He]])if(ot.length){t.bindVertexArray(Wt);for(let kt=0;kt<ot.length;kt+=2)t.vertexAttribPointer(2,4,t.FLOAT,!1,16,ot[kt]*16),t.drawArraysInstanced(t.TRIANGLES,0,ut,ot[kt+1]),fe.draws++,fe.tris+=ut/3*ot[kt+1]}}let pe=As(),Zt=Ts(),ge=Ms(),g=Fs(),D=Rs(),K=3200,J=2200,wt=new Float32Array(K*6),V=new Float32Array(J*6),k=0,nt=0,et=0,R=0,ct=0,bt=new Float32Array(4),Rt=I(wt,t.ARRAY_BUFFER,t.DYNAMIC_DRAW),Ht=I(V,t.ARRAY_BUFFER,t.DYNAMIC_DRAW),$t=(r,E)=>M(()=>{I(r.v),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,32,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,32,12),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.FLOAT,!1,32,24),t.bindBuffer(t.ARRAY_BUFFER,E),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.FLOAT,!1,24,0),t.vertexAttribDivisor(3,1),t.enableVertexAttribArray(4),t.vertexAttribPointer(4,2,t.FLOAT,!1,24,16),t.vertexAttribDivisor(4,1)}),Vt=$t(pe,Rt),ye=$t(Zt,Rt),re=$t(ge,Rt),Qt=$t(g,Ht),Le=$t(D,Ht),je=null,Te=null,we=new Uint8Array(12);function Ee(r,E,B,y=0,j=1e9,vt=null){je=vt,k=Math.min(E,K),nt=Math.min(y,k),et=Math.min(j,k-nt),bt.set(B),k&&(t.bindBuffer(t.ARRAY_BUFFER,Rt),t.bufferSubData(t.ARRAY_BUFFER,0,r,0,k*6))}function Xe(r,E,B=1e9,y=null){Te=y,R=Math.min(E,J),ct=Math.min(B,R),R&&(t.bindBuffer(t.ARRAY_BUFFER,Ht),t.bufferSubData(t.ARRAY_BUFFER,0,r,0,R*6))}let va=64,Ma,f=0,te=M(()=>{Ma=I(new Float32Array(va*6*8),t.ARRAY_BUFFER,t.DYNAMIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,32,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,32,12),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.FLOAT,!1,32,24)}),be=Rr(),ke=be.length/7,$e=24,ia=new Float32Array($e*7),Be,We=M(()=>{I(be),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,28,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,28,12),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,1,t.FLOAT,!1,28,24),Be=I(ia,t.ARRAY_BUFFER,t.DYNAMIC_DRAW),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.FLOAT,!1,28,0),t.vertexAttribDivisor(3,1),t.enableVertexAttribArray(4),t.vertexAttribPointer(4,3,t.FLOAT,!1,28,16),t.vertexAttribDivisor(4,1)}),Jt=W.car_v&&W.carf_v?{}:null;if(Jt){let r=(E,B)=>{let y={inst:new Float32Array($e*7),n:0,count:W[B].count};return y.vao=M(()=>{y.vbuf=I(new Float32Array(F.slice(W[E].off,W[E].off+W[E].len))),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,28,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,28,12),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,1,t.FLOAT,!1,28,24),y.buf=I(y.inst,t.ARRAY_BUFFER,t.DYNAMIC_DRAW),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.FLOAT,!1,28,0),t.vertexAttribDivisor(3,1),t.enableVertexAttribArray(4),t.vertexAttribPointer(4,3,t.FLOAT,!1,28,16),t.vertexAttribDivisor(4,1),y.ibuf=I(new Uint16Array(F.slice(W[B].off,W[B].off+W[B].len)),t.ELEMENT_ARRAY_BUFFER)}),y};Jt.near=r("car_v","car_i"),Jt.far=r("carf_v","carf_i"),Jt.frame=null,Jt.all={count:Jt.far.count,vao:M(()=>{t.bindBuffer(t.ARRAY_BUFFER,Jt.far.vbuf),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,3,t.FLOAT,!1,28,0),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,28,12),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,1,t.FLOAT,!1,28,24),t.bindBuffer(t.ARRAY_BUFFER,Be),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.FLOAT,!1,28,0),t.vertexAttribDivisor(3,1),t.enableVertexAttribArray(4),t.vertexAttribPointer(4,3,t.FLOAT,!1,28,16),t.vertexAttribDivisor(4,1),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,Jt.far.ibuf)})}}function Ce(r,E,B){if(Jt.frame===r)return;Jt.frame=r;let y=r.cars.data,j=r.cars.n,vt=[];for(let ut=0;ut<j;ut++){let kt=y[ut*7]-r.eye[0],Kt=y[ut*7+1]-r.eye[2];vt.push([Math.sqrt(kt*kt+r.eye[1]*r.eye[1]+Kt*Kt),ut])}vt.sort((ut,kt)=>ut[0]-kt[0]);let ot=Jt.near,Wt=Jt.far;ot.n=0,Wt.n=0;for(let[ut,kt]of vt){let Kt=ut<B&&ot.n<E?ot:Wt;Kt.inst.set(y.subarray(kt*7,kt*7+7),Kt.n*7),Kt.n++}for(let ut of[ot,Wt])ut.n&&(t.bindBuffer(t.ARRAY_BUFFER,ut.buf),t.bufferSubData(t.ARRAY_BUFFER,0,ut.inst,0,ut.n*7))}let se=8,ln=new Float32Array($e*(se+1)*2*4),qa,qe=new Uint16Array($e*se*6);for(let r=0,E=0;r<$e;r++)for(let B=0;B<se;B++){let y=r*(se+1)*2+B*2;qe[E++]=y,qe[E++]=y+1,qe[E++]=y+2,qe[E++]=y+1,qe[E++]=y+3,qe[E++]=y+2}let cn=M(()=>{qa=I(ln,t.ARRAY_BUFFER,t.DYNAMIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.FLOAT,!1,16,0),I(qe,t.ELEMENT_ARRAY_BUFFER)});function Ra(r,E){if(!r.cars||!r.cars.n||!r.cars.trail)return;let B=ce("trail",Ro,Fo);Ge(B,r,E),t.uniform1f(B.u.uK,.25+1.6*r.env.night),t.enable(t.BLEND),t.blendFuncSeparate(t.ONE,t.ONE,t.ONE,t.ONE),t.depthMask(!1),t.bindVertexArray(cn),t.drawElements(t.TRIANGLES,r.cars.n*se*6,t.UNSIGNED_SHORT,0),fe.draws++,t.disable(t.BLEND),t.depthMask(!0)}let Ze=t.createVertexArray(),N=t.createTexture();t.bindTexture(t.TEXTURE_2D,N),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.NONE),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,S),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);let Ae=t.createTexture();t.bindTexture(t.TEXTURE_2D,Ae),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([11,12,14,255]));let Qe=t.getExtension("EXT_texture_filter_anisotropic");function wa(r){t.bindTexture(t.TEXTURE_2D,Ae),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,r),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.REPEAT),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),Qe&&t.texParameterf(t.TEXTURE_2D,Qe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,t.getParameter(Qe.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}let Ea={},ce=(r,E,B,y="")=>{let j=r+"|"+y;return Ea[j]||(Ea[j]=yn(t,vo+E,vo+B,y)),Ea[j]},oa=(r,E)=>(Ea[r]||(Ea[r]=yn(t,gs,E)),Ea[r]),Oa=yn(t,xs,qn),ba=yn(t,vs,qn),Ba=yn(t,bs,qn),la=M(()=>{I(Ft),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,8,0),t.bindBuffer(t.ARRAY_BUFFER,Ht),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,24,0),t.vertexAttribDivisor(1,1)}),Ia=M(()=>{I(Ft),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,8,0),t.bindBuffer(t.ARRAY_BUFFER,Be),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,28,0),t.vertexAttribDivisor(1,1)}),Et={w:0,h:0,ok:!0};function fa(r,E){if(!Et.ok)return!1;if(Et.w===r&&Et.h===E)return!0;Et.depthTex&&(t.deleteTexture(Et.depthTex),t.deleteFramebuffer(Et.depthFbo),t.deleteTexture(Et.tex),t.deleteFramebuffer(Et.fbo)),Et.w=r,Et.h=E,Et.hw=Math.max(2,r>>1),Et.hh=Math.max(2,E>>1),Et.depthTex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,Et.depthTex),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,r,E,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),Et.depthFbo=Pa(t,null,Et.depthTex),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE);let B=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE;Et.tex=Ja(t,Et.hw,Et.hh,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,t.LINEAR),Et.fbo=Pa(t,Et.tex);for(let y of["bA","bB"])Et[y]&&(t.deleteTexture(Et[y].t),t.deleteFramebuffer(Et[y].f));Et.bA={w:Et.hw,h:Et.hh},Et.bB={w:Math.max(2,Et.hw>>1),h:Math.max(2,Et.hh>>1)};for(let y of[Et.bA,Et.bB])y.t=Ja(t,y.w,y.h,sa,Fa,Ua,t.LINEAR),y.f=Pa(t,y.t);return B=B&&t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE,t.bindFramebuffer(t.FRAMEBUFFER,null),Et.ok=B,Et.checked=!1,B}let mt={w:0,h:0,samples:0},Me={hdr:$,msaa:v,r11:$&&!!t.getExtension("EXT_color_buffer_float")},sa,Fa,Ua,Va,dn,wn=()=>{Va=Me.hdr?t.RGBA16F:t.RGBA8,dn=Me.hdr?t.HALF_FLOAT:t.UNSIGNED_BYTE,Me.hdr&&Me.r11?(sa=t.R11F_G11F_B10F,Fa=t.RGB,Ua=t.UNSIGNED_INT_10F_11F_11F_REV):(sa=Va,Fa=t.RGBA,Ua=dn)};wn();function pn(){for(let r of["msFbo","resFbo","reflFbo","ldrFbo"])mt[r]&&t.deleteFramebuffer(mt[r]);for(let r of["msColor","msDepth","reflDepth"])mt[r]&&t.deleteRenderbuffer(mt[r]);for(let r of["resTex","reflTex","ldrTex"])mt[r]&&t.deleteTexture(mt[r]);if(mt.bloom)for(let r of mt.bloom)t.deleteFramebuffer(r.f),t.deleteTexture(r.t)}function no(r,E,B,y,j){pn(),Object.assign(mt,{w:r,h:E,samples:B,refl:y,bl:j}),mt.msFbo=t.createFramebuffer(),t.bindFramebuffer(t.FRAMEBUFFER,mt.msFbo),mt.msColor=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,mt.msColor),B>1?t.renderbufferStorageMultisample(t.RENDERBUFFER,B,sa,r,E):t.renderbufferStorage(t.RENDERBUFFER,sa,r,E),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,mt.msColor),mt.msDepth=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,mt.msDepth),B>1?t.renderbufferStorageMultisample(t.RENDERBUFFER,B,t.DEPTH_COMPONENT24,r,E):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,r,E),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,mt.msDepth);let vt=t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE;if(mt.resTex=Ja(t,r,E,sa,Fa,Ua,t.LINEAR),mt.resFbo=Pa(t,mt.resTex),vt=vt&&t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE,y){let ut=Math.max(2,r>>1),kt=Math.max(2,E>>1);mt.reflTex=Ja(t,ut,kt,Va,t.RGBA,dn,t.LINEAR),mt.reflFbo=Pa(t,mt.reflTex),mt.reflDepth=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,mt.reflDepth),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,ut,kt),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,mt.reflDepth),mt.rw=ut,mt.rh=kt}else mt.reflTex=mt.reflFbo=mt.reflDepth=null;mt.ldrTex=Ja(t,r,E,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,t.LINEAR),mt.ldrFbo=Pa(t,mt.ldrTex),mt.bloom=[];let ot=r,Wt=E;for(let ut=0;ut<j;ut++){ot=Math.max(2,ot>>1),Wt=Math.max(2,Wt>>1);let kt=Ja(t,ot,Wt,sa,Fa,Ua,t.LINEAR);mt.bloom.push({t:kt,f:Pa(t,kt),w:ot,h:Wt}),vt=vt&&t.checkFramebufferStatus(t.FRAMEBUFFER)===t.FRAMEBUFFER_COMPLETE}return t.bindFramebuffer(t.FRAMEBUFFER,null),vt}function Ke(r,E,B,y,j){if(B=Math.min(B,Me.msaa),mt.w===r&&mt.h===E&&mt.samples===B&&mt.refl===y&&mt.bl===j)return;let vt=B;for(let ot=0;ot<6;ot++){if(no(r,E,B,y,j))return;Me.r11?(Me.r11=!1,wn()):B>1&&Me.hdr&&!Me.triedNoMs?(Me.triedNoMs=!0,Me.msaa=0,B=0):Me.hdr?(Me.hdr=!1,wn(),Me.msaa=v,B=Math.min(vt,v)):(Me.msaa=0,B=0)}}let le={size:0,tex:null,fbo:null,mat:na.ident(),key:""};function ma(r){le.size!==r&&(le.tex&&(t.deleteTexture(le.tex),t.deleteFramebuffer(le.fbo)),le.size=r,le.key="",le.tex=t.createTexture(),t.bindTexture(t.TEXTURE_2D,le.tex),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,r,r,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_COMPARE_FUNC,t.LEQUAL),le.fbo=Pa(t,null,le.tex),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE),t.bindFramebuffer(t.FRAMEBUFFER,null))}let[Je,ta,ga,Re]=u.bbox;function Ha(r,E){let B=r.map(Kt=>Kt.toFixed(4)).join(",")+"|"+E.toFixed(3)+"|"+le.size;if(B===le.key)return;let y=performance.now();if(le.key&&y-(le.t||0)<80)return;le.t=y,le.key=B;let j=[(Je+ga)/2,0,(ta+Re)/2],vt=[j[0]+r[0]*4e3,j[1]+r[1]*4e3,j[2]+r[2]*4e3],ot=na.lookAt(vt,j,Math.abs(r[1])>.99?[0,0,-1]:[0,1,0]),Wt=[1e9,1e9,1e9],ut=[-1e9,-1e9,-1e9];for(let Kt of[Je,ga])for(let Gt of[0,300])for(let ee of[ta,Re]){let It=na.proj(ot,Kt,Gt,ee);for(let jt=0;jt<3;jt++)Wt[jt]=Math.min(Wt[jt],It[jt]),ut[jt]=Math.max(ut[jt],It[jt])}let kt=na.ortho(Wt[0],ut[0],Wt[1],ut[1],-ut[2]-10,-Wt[2]+10);le.mat=na.mul(kt,ot),le.texel=Math.max(ut[0]-Wt[0],ut[1]-Wt[1])/le.size,t.bindFramebuffer(t.FRAMEBUFFER,le.fbo),t.viewport(0,0,le.size,le.size),t.enable(t.DEPTH_TEST),t.depthMask(!0),t.depthFunc(t.LEQUAL),t.clearDepth(1),t.clear(t.DEPTH_BUFFER_BIT),t.colorMask(!1,!1,!1,!1),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(1.5,2),t.disable(t.CULL_FACE),t.disable(t.BLEND),t.useProgram(Oa.p),t.uniformMatrix4fv(Oa.u.uLVP,!1,le.mat),t.bindVertexArray(Y),t.drawElements(t.TRIANGLES,W.solid_i.count,t.UNSIGNED_INT,0),E>0&&(t.useProgram(ba.p),t.uniformMatrix4fv(ba.u.uLVP,!1,le.mat),At(null,null,E,-1)),t.disable(t.POLYGON_OFFSET_FILL),t.colorMask(!0,!0,!0,!0),t.bindFramebuffer(t.FRAMEBUFFER,null)}let fe={draws:0,tris:0},En=new Float32Array(17),kn={};function Ge(r,E,B){let y=r.u,j=E.env;t.useProgram(r.p),y.uVP&&t.uniformMatrix4fv(y.uVP,!1,E.vp),y.uCam&&t.uniform3fv(y.uCam,E.eye),y.uSunDir&&t.uniform3fv(y.uSunDir,j.sunDir),y.uSunCol&&t.uniform3fv(y.uSunCol,j.sunCol),y.uAmbSky&&t.uniform3fv(y.uAmbSky,j.ambSky),y.uAmbGnd&&t.uniform3fv(y.uAmbGnd,j.ambGnd),y.uFogCol&&t.uniform3fv(y.uFogCol,j.fogCol),y.uFogDen&&t.uniform1f(y.uFogDen,j.fogDen),y.uFogFar&&t.uniform1f(y.uFogFar,j.fogFar||1),y.uNight&&t.uniform1f(y.uNight,j.night),y.uFlood&&t.uniform1f(y.uFlood,j.flood),y.uTime&&t.uniform1f(y.uTime,E.time),y.uMirY&&t.uniform1f(y.uMirY,B),y.uPreExp&&t.uniform1f(y.uPreExp,$?1:j.exposure),y.uSkyZen&&t.uniform3fv(y.uSkyZen,j.skyZen),y.uSkyHor&&t.uniform3fv(y.uSkyHor,j.skyHor),y.uSkyHor2&&t.uniform3fv(y.uSkyHor2,j.skyHor2),y.uSunGlow&&t.uniform3fv(y.uSunGlow,j.sunGlow),y.uBox&&t.uniform4f(y.uBox,Je,ta,1/(ga-Je),1/(Re-ta)),y.uLight&&(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,N),t.uniform1i(y.uLight,0)),y.uShadow&&(t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,le.tex),t.uniform1i(y.uShadow,1)),y.uShadowMat&&t.uniformMatrix4fv(y.uShadowMat,!1,le.mat),y.uShadowP&&t.uniform2f(y.uShadowP,E.shadowOn?le.size>2048?2:1:0,le.texel||1)}let Wa=(r,E)=>{t.bindVertexArray(r),t.drawElements(t.TRIANGLES,E,t.UNSIGNED_INT,0),fe.draws++,fe.tris+=E/3},An=new Float32Array(4),fn=new Float32Array(7),Tn=new Float32Array(2),ka=new Float32Array(28);(u.stageMeta||[]).slice(0,7).forEach((r,E)=>{ka[E*4]=r.x+r.fx*r.d*.5,ka[E*4+1]=r.z+r.fz*r.d*.5,ka[E*4+3]=E*.31});let Mn=new Float32Array(17).fill(.4);Object.values(u.stands).forEach((r,E)=>{E<17&&(Mn[E]=Math.max(r.rr,.05))});function ea(r,E,B,y){let j=ce("solid",Kn,Gn,y);if(Ge(j,r,B),t.uniform1f(j.u.uCrowd,r.crowd),t.uniform1fv(j.u.uStand,En),j.u.uNear&&t.uniform4fv(j.u.uNear,k?bt:An),j.u.uStage&&t.uniform1fv(j.u.uStage,r.stage||fn),j.u.uSig&&t.uniform2fv(j.u.uSig,r.sig||Tn),j.u.uAds&&(t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Ae),t.uniform1i(j.u.uAds,3)),j.u.uRowH&&t.uniform1fv(j.u.uRowH,Mn),B>0&&t.depthMask(!1),it(B>0?q:pt),t.depthMask(!0),B>0&&(k||R)){if(j=ce("people",wo,Eo,y),Ge(j,r,B),t.uniform1f(j.u.uOcc,.1+.8*r.crowd),j.u.uLive&&t.uniform1f(j.u.uLive,r.sig?r.sig[1]:0),j.u.uStageL){let de=r.stage||fn;for(let ve=0;ve<7;ve++)ka[ve*4+2]=de[ve];t.uniform4fv(j.u.uStageL,ka)}let vt=E.people==null?1:E.people,ot=Math.floor(k*vt),Wt=Math.floor(R*vt),ut=Math.min(nt,ot),kt=(de,ve,Ie,ca,Ga)=>{Ga<=0||(t.bindVertexArray(de),t.bindBuffer(t.ARRAY_BUFFER,Ie),t.vertexAttribPointer(3,4,t.FLOAT,!1,24,ca*24),t.vertexAttribPointer(4,2,t.FLOAT,!1,24,ca*24+16),t.drawArraysInstanced(t.TRIANGLES,0,ve.verts,Ga),fe.draws++,fe.tris+=ve.verts/3*Ga)},Kt=Math.min(et,ot-ut),Gt=Math.min(ct,Wt),ee=r.sector,It=!1;if(ee&&ee.half<3){It=!0;for(let de=0;de<12;de++){let ve=-Math.PI+(de+.5)*Math.PI/6-ee.az;ve=Math.atan2(Math.sin(ve),Math.cos(ve)),we[de]=Math.abs(ve)<=ee.half+Math.PI/12?1:0}}let jt=(de,ve,Ie,ca,Ga,un)=>{if(Ga<=0)return;if(!It||!un)return kt(de,ve,Ie,ca,Ga);let Aa=-1,aa=-1;for(let Sa=0;Sa<13;Sa++)Sa===0||we[Sa-1]?(Aa<0&&(Aa=un[Sa]),aa=un[Sa+1]):Aa>=0&&(kt(de,ve,Ie,Aa,aa-Aa),Aa=-1);Aa>=0&&kt(de,ve,Ie,Aa,aa-Aa)},Ue=je&&ot===k?je:null,xe=Te&&Wt===R?Te:null;jt(ye,Zt,Rt,0,ut,Ue&&Ue[0]),jt(Vt,pe,Rt,ut,Kt,Ue&&Ue[1]),jt(re,ge,Rt,ut+Kt,ot-ut-Kt,Ue&&Ue[2]),jt(Qt,g,Ht,0,Gt,xe&&xe[0]),jt(Le,D,Ht,Gt,Wt-Gt,xe&&xe[1])}if(E.trees>0&&(j=ce("tree",Yn,Xn,y),Ge(j,r,B),At(r.vp,r.eye,E.trees,B>0?E.treeHi||0:-1)),r.cars&&r.cars.n)if(j=ce("car",To,Mo,y),Ge(j,r,B),Jt&&B<0){let vt=Jt.all;t.bindVertexArray(vt.vao),t.drawElementsInstanced(t.TRIANGLES,vt.count,t.UNSIGNED_SHORT,0,r.cars.n),fe.draws++,fe.tris+=vt.count/3*r.cars.n}else if(Jt){Ce(r,E.carNear||4,E.carReach||90);for(let vt of[Jt.near,Jt.far])vt.n&&(t.bindVertexArray(vt.vao),t.drawElementsInstanced(t.TRIANGLES,vt.count,t.UNSIGNED_SHORT,0,vt.n),fe.draws++,fe.tris+=vt.count/3*vt.n)}else t.bindVertexArray(We),t.drawArraysInstanced(t.TRIANGLES,0,ke,r.cars.n),fe.draws++,fe.tris+=ke/3*r.cars.n}function ua(r){if(!f)return;let E=ce("beam",ko,Ao);Ge(E,r,1),t.enable(t.BLEND),t.blendFuncSeparate(t.ONE,t.ONE,t.ONE,t.ONE),t.depthMask(!1),t.bindVertexArray(te),t.drawArrays(t.TRIANGLES,0,f),fe.draws++,t.disable(t.BLEND),t.depthMask(!0)}function Ka(r,E,B,y){let j=ce("lamp",go,yo);Ge(j,r,E),t.uniform2f(j.u.uPx,B,y),t.uniform1f(j.u.uSize,.45),t.uniform1f(j.u.uMinPx,1.25);let vt=r.env.flood*5;if(t.uniform3f(j.u.uColor,1*vt,.97*vt,.9*vt),t.enable(t.BLEND),t.blendFuncSeparate(t.ONE,t.ONE,t.ONE,t.ONE),t.depthMask(!1),t.bindVertexArray(Xt),t.drawArraysInstanced(t.TRIANGLES,0,6,Tt),fe.draws++,dt){let ot=r.env.night*3.2;t.uniform3f(j.u.uColor,1*ot,.86*ot,.62*ot),t.uniform1f(j.u.uSize,.6),t.bindVertexArray(dt),t.drawArraysInstanced(t.TRIANGLES,0,6,oe),fe.draws++}t.disable(t.BLEND),t.depthMask(!0)}let ra=!1;function Rn(r,E){ra=!!r.noCull,fe.draws=0,fe.tris=0;let B=Math.max(2,Math.round(r.width*E.scale)),y=Math.max(2,Math.round(r.height*E.scale));Ke(B,y,E.msaa,!!E.refl,E.bloom);let j=(E.hq?`#define HQ
`:"")+`#define X 1
`;r.cars&&r.cars.n&&(ia.set(r.cars.data.subarray(0,r.cars.n*7)),t.bindBuffer(t.ARRAY_BUFFER,Be),t.bufferSubData(t.ARRAY_BUFFER,0,ia,0,r.cars.n*7),r.cars.trail&&(t.bindBuffer(t.ARRAY_BUFFER,qa),t.bufferSubData(t.ARRAY_BUFFER,0,r.cars.trail,0,r.cars.n*(se+1)*8))),f=0,r.beams&&r.beams.n&&(f=Math.min(r.beams.n,va*6),t.bindBuffer(t.ARRAY_BUFFER,Ma),t.bufferSubData(t.ARRAY_BUFFER,0,r.beams.data,0,f*8)),r.shadowOn=E.shadow>0&&r.env.sunDir[1]>.035&&r.env.sunK>.02,r.shadowOn?(ma(E.shadow),Ha(r.env.sunDir,E.trees)):le.tex||ma(16),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.disable(t.BLEND),r.noCull?(q.length=0,q.push(0,W.solid_i.count)):Mt(r.vp,!1,q);let vt=E.refl&&mt.reflFbo&&(r.noCull||St(r.vp));vt&&(r.noCull?(pt.length=0,pt.push(0,W.solid_i.count)):Mt(r.vp,!0,pt),t.bindFramebuffer(t.FRAMEBUFFER,mt.reflFbo),t.viewport(0,0,mt.rw,mt.rh),t.clearColor(0,0,0,0),t.clearDepth(1),t.depthMask(!0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.disable(t.CULL_FACE),ea(r,E,-1,`#define X 1
`),r.env.flood>.01&&Ka(r,-1,mt.rw,mt.rh),Ra(r,-1)),t.bindFramebuffer(t.FRAMEBUFFER,mt.msFbo),t.viewport(0,0,B,y),t.clearColor(0,0,0,0),t.clearDepth(1),t.depthMask(!0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.enable(t.DEPTH_TEST),t.depthMask(!0),t.enable(t.CULL_FACE),t.cullFace(t.BACK),t.colorMask(!1,!1,!1,!1),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(2,6),t.disable(t.CULL_FACE),t.useProgram(Ba.p),t.uniformMatrix4fv(Ba.u.uLVP,!1,r.vp),t.uniform1f(Ba.u.uY,-.6),t.bindVertexArray(st),t.drawArrays(t.TRIANGLES,0,6),fe.draws++,t.enable(t.CULL_FACE),t.polygonOffset(1,2),t.useProgram(Oa.p),t.uniformMatrix4fv(Oa.u.uLVP,!1,r.vp),it(q,!1),t.disable(t.POLYGON_OFFSET_FILL),t.colorMask(!0,!0,!0,!0),t.depthMask(!1),t.depthFunc(t.LEQUAL),t.disable(t.CULL_FACE);let ot=ce("sky",us,hs,j);Ge(ot,r,1),t.uniformMatrix4fv(ot.u.uInvVP,!1,r.invVp),t.bindVertexArray(Ze),t.drawArrays(t.TRIANGLES,0,3),fe.draws++,ot=ce("ground",cs,jn,j),Ge(ot,r,1),t.uniform3fv(ot.u.uLand,r.env.land),t.uniform3fv(ot.u.uOut,r.env.outCol),t.bindVertexArray(st),t.drawArrays(t.TRIANGLES,0,6),fe.draws++,ot=ce("flat",bo,jn,j),Ge(ot,r,1),t.uniform1f(ot.u.uY,0),t.uniform3fv(ot.u.uOut,r.env.outCol),Wa(Q,W.g1_i.count);let Wt=j+(E.refl?`#define REFL
`:"");ot=ce("water",fs,ms,Wt),Ge(ot,r,1),t.uniform3fv(ot.u.uOut,r.env.outCol),ot.u.uInvRes&&t.uniform2f(ot.u.uInvRes,1/B,1/y),ot.u.uRefl&&(t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,mt.reflTex),t.uniform1i(ot.u.uRefl,2)),Wa(U,W.water_i.count),ot=ce("flat",bo,jn,j),Ge(ot,r,1),Wa(b,W.g2_i.count),ot=ce("track",ds,ps,j),Ge(ot,r,1),t.uniform3f(ot.u.uMarks,u.marks.start,u.marks.finish,u.trackLen),Wa(z,W.track_i.count),(R||r.cars&&r.cars.n)&&E.blobs!==!1&&(ot=ce("blob",Lo,$o),Ge(ot,r,1),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),R&&(t.uniform1f(ot.u.uCar,0),t.uniform1f(ot.u.uK,.4),t.bindVertexArray(la),t.drawArraysInstanced(t.TRIANGLES,0,6,R),fe.draws++),r.cars&&r.cars.n&&(t.uniform1f(ot.u.uCar,1),t.uniform1f(ot.u.uK,.55),t.bindVertexArray(Ia),t.drawArraysInstanced(t.TRIANGLES,0,6,r.cars.n),fe.draws++),t.disable(t.BLEND)),t.colorMask(!1,!1,!1,!1),t.depthMask(!0),t.depthFunc(t.LESS),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(2,6),t.useProgram(Ba.p),t.uniformMatrix4fv(Ba.u.uLVP,!1,r.vp),t.uniform1f(Ba.u.uY,0),t.bindVertexArray(st),t.drawArrays(t.TRIANGLES,0,6),fe.draws++,t.disable(t.POLYGON_OFFSET_FILL),t.colorMask(!0,!0,!0,!0),t.depthFunc(t.LEQUAL),t.enable(t.DEPTH_TEST),t.depthMask(!0),t.enable(t.CULL_FACE),t.cullFace(t.BACK),ea(r,E,1,j),t.disable(t.CULL_FACE),E.fence&&(ot=ce("fence",So,zo,j),Ge(ot,r,1),t.enable(t.BLEND),t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE),t.depthMask(!1),Wa(rt,at.length),t.disable(t.BLEND),t.depthMask(!0)),r.env.flood>.01&&Ka(r,1,B,y),ua(r),Ra(r,1),t.bindFramebuffer(t.READ_FRAMEBUFFER,mt.msFbo),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,mt.resFbo),t.blitFramebuffer(0,0,B,y,0,0,B,y,t.COLOR_BUFFER_BIT,t.NEAREST);let ut=!1;if(E.ao&&r.proj&&fa(B,y)){if(t.bindFramebuffer(t.READ_FRAMEBUFFER,mt.msFbo),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,Et.depthFbo),!Et.checked)for(let It=0;It<8&&t.getError()!==t.NO_ERROR;It++);if(t.blitFramebuffer(0,0,B,y,0,0,B,y,t.DEPTH_BUFFER_BIT,t.NEAREST),!Et.checked){Et.checked=!0;let It=t.getError();It!==t.NO_ERROR&&(Et.ok=!1,Et.err=It)}ut=Et.ok}if(t.disable(t.DEPTH_TEST),t.depthMask(!1),t.bindVertexArray(Ze),ut){let It=oa("ao",Co);t.useProgram(It.p),t.bindFramebuffer(t.FRAMEBUFFER,Et.fbo),t.viewport(0,0,Et.hw,Et.hh),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,Et.depthTex),t.uniform1i(It.u.uDepth,0),t.uniform4f(It.u.uProj,r.proj[0],r.proj[5],r.proj[8],r.proj[9]),t.uniform2f(It.u.uNF,r.near,r.far),t.uniform2f(It.u.uRes,Et.hw,Et.hh),t.drawArrays(t.TRIANGLES,0,3),fe.draws++}let kt=1,Kt=ut&&r.dof>0;if(Kt){let It=oa("down",Do);t.useProgram(It.p),t.activeTexture(t.TEXTURE0),t.uniform1i(It.u.uTex,0),t.uniform1f(It.u.uFirst,0),t.uniform1f(It.u.uExposure,1),t.uniform1f(It.u.uKnee,1);let jt=mt.resTex,Ue=B,xe=y;for(let de of[Et.bA,Et.bB])t.bindFramebuffer(t.FRAMEBUFFER,de.f),t.viewport(0,0,de.w,de.h),t.bindTexture(t.TEXTURE_2D,jt),t.uniform2f(It.u.uTexel,1/Ue,1/xe),t.drawArrays(t.TRIANGLES,0,3),jt=de.t,Ue=de.w,xe=de.h}if(mt.bloom.length){let It=oa("down",Do),jt=oa("up",ys);t.useProgram(It.p),t.activeTexture(t.TEXTURE0),t.uniform1i(It.u.uTex,0),t.uniform1f(It.u.uExposure,kt),t.uniform1f(It.u.uKnee,Me.hdr?1:.78);let Ue=mt.resTex,xe=B,de=y;for(let ve=0;ve<mt.bloom.length;ve++){let Ie=mt.bloom[ve];t.bindFramebuffer(t.FRAMEBUFFER,Ie.f),t.viewport(0,0,Ie.w,Ie.h),t.bindTexture(t.TEXTURE_2D,Ue),t.uniform2f(It.u.uTexel,1/xe,1/de),t.uniform1f(It.u.uFirst,ve===0?1:0),t.drawArrays(t.TRIANGLES,0,3),Ue=Ie.t,xe=Ie.w,de=Ie.h}t.useProgram(jt.p),t.uniform1i(jt.u.uTex,0),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE);for(let ve=mt.bloom.length-1;ve>0;ve--){let Ie=mt.bloom[ve],ca=mt.bloom[ve-1];t.bindFramebuffer(t.FRAMEBUFFER,ca.f),t.viewport(0,0,ca.w,ca.h),t.bindTexture(t.TEXTURE_2D,Ie.t),t.uniform2f(jt.u.uTexel,1/Ie.w,1/Ie.h),t.drawArrays(t.TRIANGLES,0,3)}t.disable(t.BLEND)}t.bindFramebuffer(t.FRAMEBUFFER,mt.ldrFbo),t.viewport(0,0,B,y);let Gt=oa("comp",ws);t.useProgram(Gt.p),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,mt.resTex),t.uniform1i(Gt.u.uTex,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,mt.bloom.length?mt.bloom[0].t:mt.resTex),t.uniform1i(Gt.u.uBloom,1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,ut?Et.tex:mt.resTex),t.uniform1i(Gt.u.uAo,2),t.uniform1f(Gt.u.uAoK,ut?.9:0),ut&&t.uniform2f(Gt.u.uAoT,1/Et.hw,1/Et.hh),t.uniform3f(Gt.u.uDof,Kt?r.dof:0,r.near||1,r.far||14e3),Kt?(t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Et.bA.t),t.uniform1i(Gt.u.uBlurA,3),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,Et.bB.t),t.uniform1i(Gt.u.uBlurB,4),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,Et.depthTex),t.uniform1i(Gt.u.uDepthC,5)):(t.uniform1i(Gt.u.uBlurA,0),t.uniform1i(Gt.u.uBlurB,0),t.uniform1i(Gt.u.uDepthC,0)),t.uniform1f(Gt.u.uExposure,kt),t.uniform1f(Gt.u.uBloomK,mt.bloom.length?r.env.bloomK/Math.max(1,mt.bloom.length*.55):0),t.uniform1f(Gt.u.uVig,r.vignette),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,n.width,n.height);let ee=oa("sharp",Es);t.useProgram(ee.p),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,mt.ldrTex),t.uniform1i(ee.u.uTex,0),t.uniform2f(ee.u.uTexel,1/B,1/y),t.uniform1f(ee.u.uSharp,ne(.3+(n.width/B-1)*1.1,.3,.9)),t.drawArrays(t.TRIANGLES,0,3),kn={ao:ut,dof:Kt,r11:Me.r11,out:n.width+"x"+n.height,mirror:!!vt,chunks:q.length/2,w:B,h:y,samples:mt.samples,hdr:Me.hdr,draws:fe.draws,tris:Math.round(fe.tris),carShapes:Jt?r.cars&&r.cars.n?[Jt.near.n,Jt.far.n]:[0,0]:null}}function mn(r){let E=(r?`#define HQ
`:"")+`#define X 1
`;ce("solid",Kn,Gn,E),ce("people",wo,Eo,E),ce("tree",Yn,Xn,E),ce("car",To,Mo,E),ce("blob",Lo,$o),ce("beam",ko,Ao),ce("trail",Ro,Fo),ce("lamp",go,yo),ce("fence",So,zo,E),r&&(oa("ao",Co),ce("solid",Kn,Gn,`#define X 1
`),ce("tree",Yn,Xn,`#define X 1
`))}return{gl:t,meta:u,HDR:$,maxSamples:v,render:Rn,warm:mn,standState:En,TR_N:se,setSeats:Ee,setWalkers:Xe,setAds:wa,MAXSEAT:K,MAXWALK:J,MAXBEAM:va,walkers:new Float32Array(F.slice(W.walkers.off,W.walkers.off+W.walkers.count*16)),heights:{d:new Uint8Array(F,W.heights.off,W.heights.len),w:W.heights.w,h:W.heights.h,cell:W.heights.cell,step:W.heights.step},info:()=>kn,trackline:new Float32Array(F,W.trackline.off,W.trackline.count*4),binBytes:G.length}}var Fr=n=>{for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return n},Oo=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Ya={pitch:1.5693,fov:20,yaw:0},en=34;function Ds(n,m,p){let[t,c,$,v]=m,x={tx:1150,tz:720,dist:1560,yaw:2.15,pitch:.3,fov:34},i={...x},u={on:!1,eye:[0,0,0],yaw:0,pitch:0,fov:62,gyaw:0,gpitch:0,gfov:62},C=null,S=-1e9,G=!0,F=0,W=!1,Z=()=>{i.pitch=ne(i.pitch,.14,W?Ya.pitch:1.5),i.dist=ne(i.dist,45,W?16e3:3600),i.tx=ne(i.tx,t+100,$-100),i.tz=ne(i.tz,c+100,v-100),u.gpitch=ne(u.gpitch,-.9,.7),u.gfov=ne(u.gfov,28,80)},I=()=>{S=F,C=null,p.onInput&&p.onInput()},M=new Map,Y=0,P=0,Q=null,b=0;n.addEventListener("contextmenu",q=>q.preventDefault()),n.addEventListener("pointerdown",q=>{n.setPointerCapture(q.pointerId),M.set(q.pointerId,{x:q.clientX,y:q.clientY,b:q.button,shift:q.shiftKey}),Y=0,P=performance.now(),Q=null,I()}),n.addEventListener("pointermove",q=>{let pt=M.get(q.pointerId);if(!pt)return;let Mt=q.clientX-pt.x,it=q.clientY-pt.y;pt.x=q.clientX,pt.y=q.clientY,Y+=Math.abs(Mt)+Math.abs(it);let gt=n.clientHeight||1;if(M.size===1)if(u.on){let St=u.fov/62*.0042;u.gyaw+=Mt*St,u.gpitch+=it*St}else pt.b===2||pt.b===1||pt.shift?z(Mt,it,gt):(i.yaw-=Mt*.0055,i.pitch+=it*.0045);else if(M.size===2){let[St,Ct]=[...M.values()],Pt=Math.hypot(St.x-Ct.x,St.y-Ct.y),Nt=(St.x+Ct.x)/2,he=(St.y+Ct.y)/2;if(Q){let me=Q.d/Math.max(Pt,1);u.on?u.gfov*=me:(i.dist*=me,z(Nt-Q.cx,he-Q.cy,gt))}Q={d:Pt,cx:Nt,cy:he}}Z(),I()});let U=q=>{let pt=M.get(q.pointerId);if(M.delete(q.pointerId),Q=null,!!pt&&Y<6&&performance.now()-P<350&&M.size===0){let Mt=performance.now(),it=Mt-b<320;b=Mt,p.onTap&&p.onTap(q.clientX,q.clientY,it)}};n.addEventListener("pointerup",U),n.addEventListener("pointercancel",U),n.addEventListener("wheel",q=>{q.preventDefault();let pt=Math.exp(ne(q.deltaY,-240,240)*(q.ctrlKey?.006:.0016));u.on?u.gfov*=pt:i.dist*=pt,Z(),I()},{passive:!1});function z(q,pt,Mt){let it=i.dist*2*Math.tan(x.fov*Math.PI/360)/Mt,gt=Math.sin(x.yaw),St=Math.cos(x.yaw),Ct=it/Math.max(Math.sin(x.pitch),.35);i.tx+=-q*it*St-pt*Ct*gt,i.tz+=q*it*gt-pt*Ct*St}function _(q,pt=1.5){u.on=!1;let Mt={...x},it={...i,...q};it.yaw=Mt.yaw+Fr(it.yaw-Mt.yaw),Object.assign(i,it),Z(),Object.assign(it,i),C={from:Mt,to:it,t:0,dur:pt},S=F}function at(q,pt,Mt=1.6){let it=pt[0]-q[0],gt=pt[1]-q[1],St=pt[2]-q[2],Ct=Math.atan2(-it,-St),Pt=Math.atan2(gt,Math.hypot(it,St)),Nt=Xt();u.tw={fromEye:Nt.eye.slice(),fromDir:Nt.dir.slice(),fromFov:Nt.fov,t:0,dur:Mt},u.on=!0,u.eye=q.slice(),u.yaw=u.gyaw=Ct,u.pitch=u.gpitch=Pt,u.fov=u.gfov=62,S=F}function rt(q){if(!u.on)return;let pt=Xt();u.on=!1,u.tw=null,tt={fromEye:pt.eye.slice(),fromDir:pt.dir.slice(),fromFov:pt.fov,t:0,dur:1.3},q&&(Object.assign(i,q),Z(),Object.assign(x,i))}let tt=null;function st(q){let pt=Math.cos(q.pitch),Mt=Math.sin(q.pitch),it=[q.tx+q.dist*pt*Math.sin(q.yaw),q.dist*Mt,q.tz+q.dist*pt*Math.cos(q.yaw)],gt=[q.tx-it[0],-it[1],q.tz-it[2]],St=Math.hypot(...gt);return{eye:it,dir:[gt[0]/St,gt[1]/St,gt[2]/St],fov:q.fov}}function Ft(){let q=Math.cos(u.pitch);return{eye:u.eye,dir:[-Math.sin(u.yaw)*q,Math.sin(u.pitch),-Math.cos(u.yaw)*q],fov:u.fov}}let Tt={eye:[0,1e3,1e3],dir:[0,-.7,-.7],fov:34};function Xt(){return Tt}let oe=(q,pt,Mt)=>{let it=[ue(q.dir[0],pt.dir[0],Mt),ue(q.dir[1],pt.dir[1],Mt),ue(q.dir[2],pt.dir[2],Mt)],gt=Math.hypot(...it)||1;return{eye:[ue(q.eye[0],pt.eye[0],Mt),ue(q.eye[1],pt.eye[1],Mt),ue(q.eye[2],pt.eye[2],Mt)],dir:[it[0]/gt,it[1]/gt,it[2]/gt],fov:ue(q.fov,pt.fov,Mt)}},dt={x:0,y:0};function xt(q,pt,Mt,it,gt){F=pt;let St=!1;if(C){C.t+=q/C.dur;let ft=Oo(ne(C.t,0,1));for(let At of["tx","tz","yaw","pitch","fov"])x[At]=ue(C.from[At],C.to[At],ft);x.dist=Math.exp(ue(Math.log(C.from.dist),Math.log(C.to.dist),ft)),C.t>=1&&(C=null),St=!0}else{!u.on&&!W&&G&&!it&&pt-S>6&&M.size===0&&(i.yaw+=q*.018);let ft=1-Math.exp(-q*9);for(let Zt of["tx","tz","pitch","fov"]){let ge=i[Zt]-x[Zt];Math.abs(ge)>1e-4&&(St=!0),x[Zt]+=ge*ft}let At=i.yaw-x.yaw;Math.abs(At)>1e-5&&(St=!0),x.yaw+=At*ft;let pe=Math.log(i.dist/x.dist);Math.abs(pe)>1e-4&&(St=!0),x.dist*=Math.exp(pe*ft)}let Ct;if(u.on){let ft=1-Math.exp(-q*12);if(u.yaw+=(u.gyaw-u.yaw)*ft,u.pitch+=(u.gpitch-u.pitch)*ft,u.fov+=(u.gfov-u.fov)*ft,Ct=Ft(),u.tw){u.tw.t+=q/u.tw.dur;let At=Oo(ne(u.tw.t,0,1));Ct=oe({eye:u.tw.fromEye,dir:u.tw.fromDir,fov:u.tw.fromFov},Ct,At),u.tw.t>=1&&(u.tw=null)}St=!0}else if(Ct=st(x),tt){tt.t+=q/tt.dur;let ft=Oo(ne(tt.t,0,1));Ct=oe({eye:tt.fromEye,dir:tt.fromDir,fov:tt.fromFov},Ct,ft),tt.t>=1&&(tt=null),St=!0}Tt=Ct;let Pt=Math.max(Ct.eye[1],1),Nt=u.on&&!u.tw?.45:ne(Pt*.04,.6,60),he=Math.max(14e3,Pt*2.4),me=na.lookAt(Ct.eye,[Ct.eye[0]+Ct.dir[0],Ct.eye[1]+Ct.dir[1],Ct.eye[2]+Ct.dir[2]],[0,1,0]),Fe=Cs(Ct.fov,Mt),_t=na.persp(Fe,Mt,Nt,he),He=gt||{x:0,y:0},Oe=1-Math.exp(-q*5);Math.abs(He.x-dt.x)+Math.abs(He.y-dt.y)>1e-4&&(dt.x+=(He.x-dt.x)*Oe,dt.y+=(He.y-dt.y)*Oe,St=!0),_t[8]=-dt.x,_t[9]=-dt.y;let X=na.mul(_t,me);return{eye:new Float32Array(Ct.eye),dir:Ct.dir,vp:X,invVp:na.invert(X),moving:St,fovy:Fe,aspect:Mt,seat:u.on,settled:u.on&&!u.tw,near:Nt,far:he,proj:_t}}return{cur:x,goal:i,seat:u,flatDist:(q,pt,Mt)=>pt/2/(Math.tan(Cs(Ya.fov,Mt)/2)*q),setFlat:q=>{W=!!q},isFlat:()=>W,flying:()=>!!C,flyTo:_,enterSeat:at,leaveSeat:rt,update:xt,snap:q=>{Object.assign(i,q),Z(),Object.assign(x,i),C=null},setAuto:q=>{G=q},poke:()=>{S=F}}}function Cs(n,m){let p=n*Math.PI/180;return m<1&&(p=2*Math.atan(Math.tan(p/2)/Math.max(m,.45)*.72)),p}function Os(n,m,p,t,c){let $=m/t*2-1,v=1-p/c*2,x=na.proj(n,$,v,-1),i=na.proj(n,$,v,1),u=[x[0]/x[3],x[1]/x[3],x[2]/x[3]],C=[i[0]/i[3],i[1]/i[3],i[2]/i[3]],S=[C[0]-u[0],C[1]-u[1],C[2]-u[2]],G=Math.hypot(...S);return{o:u,d:[S[0]/G,S[1]/G,S[2]/G]}}function Ps(n,m,p){"use strict";let t=n.root||document.getElementById("cm"),c=(e,a)=>(a||t).querySelector(e),$=(e,a)=>Array.from((a||t).querySelectorAll(e)),v=e=>String(e).replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),x=(e,a,o)=>Math.max(a,Math.min(o,e)),i=(e,a)=>`<svg class="ico ${a||""}" aria-hidden="true"><use href="#i-${e}"/></svg>`,u=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,C=window.matchMedia("(min-width:900px)"),S=n.store,G=[],F=(e,a,o,s)=>{e.addEventListener(a,o,s),G.push(()=>e.removeEventListener(a,o,s))},W=p.proj.lon0,Z=p.proj.lat0,I=Math.cos(p.proj.kxLat*Math.PI/180)*111320,M=110574,Y=(e,a)=>({x:(e-W)*I,y:(Z-a)*M}),P=m.track.pts,Q=m.track.L,b=[0];for(let e=1;e<P.length;e++)b.push(b[e-1]+Math.hypot(P[e][0]-P[e-1][0],P[e][1]-P[e-1][1]));let U=b[b.length-1];function z(e){e=(e%U+U)%U;let a=0,o=b.length-1;for(;o-a>1;){let d=a+o>>1;b[d]<=e?a=d:o=d}let s=(e-b[a])/(b[o]-b[a]||1);return{x:P[a][0]+(P[o][0]-P[a][0])*s,y:P[a][1]+(P[o][1]-P[a][1])*s}}function _(e,a){a=a||6;let o=z(e-a),s=z(e+a),d=Math.hypot(s.x-o.x,s.y-o.y)||1;return{x:(s.x-o.x)/d,y:(s.y-o.y)/d}}let at=4,rt=Math.floor(U/at),tt=[];for(let e=0;e<rt;e++){let a=z(e*at);tt.push([a.x,a.y,e*at])}let st=e=>"M"+e.map(a=>(a[0]!=null?a[0]:a.x).toFixed(1)+" "+(a[1]!=null?a[1]:a.y).toFixed(1)).join("L"),Ft=st(P)+"Z";function Tt(e,a){let o=[];a<e&&(a+=U);for(let s=e;s<=a;s+=at)o.push(z(s));return o.push(z(a)),o}let Xt=p.overtake,oe=Object.keys(m.track.turns).map(e=>{let a=+e,o=m.track.turns[e],s=z(o),d=_(o-22,8),h=_(o+22,8),l=d.x*h.y-d.y*h.x,w={x:d.x+h.x,y:d.y+h.y},O=Math.hypot(w.x,w.y)||1;w.x/=O,w.y/=O;let L=l>0?{x:w.y,y:-w.x}:{x:-w.y,y:w.x};return{n:a,s:o,x:s.x,y:s.y,nx:L.x,ny:L.y,ot:Xt.includes(a)}}),dt=m.bm||null,xt=m.evt||null,ie=dt&&dt.pit?st(dt.pit):(()=>{let e=p.pitFallback[0],a=U+p.pitFallback[1],o=[];for(let s=e;s<=a;s+=at){let d=s-e,h=a-s,l=24*Math.min(1,d/70,h/70),w=z(s),O=_(s);o.push({x:w.x+O.y*l,y:w.y-O.x*l})}return st(o)})(),q=p.spots.map(e=>Object.assign({},e)),pt=p.stages.map(e=>Object.assign({},e)),Mt=p.gates.map(e=>Object.assign({},e)),it=e=>/^\d/.test(e)?e+"\uBC88":e;Mt.forEach(e=>{e.n=e.n||"",e.name=e.name||"",e.gname=e.name||(e.n?it(e.n):e.st?e.st+" \uCABD":"\uC785\uC7A5"),e.short=e.n&&e.name?it(e.n)+" \xB7 "+e.name:e.gname});let gt=p.transit.items.map(e=>Object.assign({},e)),St=p.village.items.map(e=>Object.assign({},e)),Ct=p.landmarks.map(e=>Object.assign({},e)),Pt=p.transit,Nt=p.zones||null;[q,pt,Mt,gt,St,Ct].forEach(e=>e.forEach(a=>Object.assign(a,a.xy?{x:a.xy[0],y:a.xy[1]}:a.ll?Y(a.ll[0],a.ll[1]):{})));let he=p.standOf||{},me=p.extraStands||[],Fe=Pt.xy||{};if(xt){q.forEach(a=>{let o=xt.stands[he[a.id]];o&&(a.x=o.c[0],a.y=o.c[1],a.official=o)});let e=(a,o)=>(a||[]).find(s=>s.id===o);pt.forEach(a=>{let o=e(xt.stages,a.id);o&&(a.x=o.xy[0],a.y=o.xy[1])}),St.forEach(a=>{let o=e(xt.villages,a.id);o&&(a.x=o.xy[0],a.y=o.xy[1])}),Mt.forEach(a=>{let o=e(xt.gates,a.id);o&&(a.x=o.xy[0],a.y=o.xy[1])})}gt.forEach(e=>{let a=Fe[e.id];a&&(e.x=a[0],e.y=a[1])});let _t={};q.forEach(e=>_t["spot:"+e.id]=Object.assign(e,{type:"spot"})),pt.forEach(e=>_t["stage:"+e.id]=Object.assign(e,{type:"stage"})),Mt.forEach(e=>_t["gate:"+e.id]=Object.assign(e,{type:"gate"})),gt.forEach(e=>_t["mrt:"+e.id]=Object.assign(e,{type:"mrt"})),St.forEach(e=>_t["village:"+e.id]=Object.assign(e,{type:"village"})),oe.forEach(e=>_t["turn:"+e.n]=Object.assign(e,{type:"turn",id:String(e.n),name:e.n+"\uBC88 \uCF54\uB108"}));let He=e=>{let a=_t["stage:"+e];return a.short||a.name};q.forEach(e=>{if(e.official){e.standD=e.official.d,e.ends=e.official.ends.map(T=>({x:T[0],y:T[1]}));return}let a=0,o=1e12;tt.forEach((T,ht)=>{let yt=(T[0]-e.x)**2+(T[1]-e.y)**2;yt<o&&(o=yt,a=ht)});let s=_(tt[a][2],14),d=e.L,h=10,l=s.x,w=s.y,O=-s.y,L=s.x,H=(T,ht)=>(e.x+l*T+O*ht).toFixed(1)+" "+(e.y+w*T+L*ht).toFixed(1);e.standD=`M${H(-d/2,-h/2)}L${H(d/2,-h/2)}L${H(d/2,h/2)}L${H(-d/2,h/2)}Z`,e.ends=[{x:e.x-l*d/2,y:e.y-w*d/2},{x:e.x+l*d/2,y:e.y+w*d/2}]}),q.forEach(e=>{let a=tt.map(h=>Math.hypot(h[0]-e.x,h[1]-e.y)<=e.R),o=[],s=-1;for(let h=0;h<=a.length;h++){let l=h<a.length&&a[h];l&&s<0&&(s=h),!l&&s>=0&&(o.push([s*at,(h-1)*at]),s=-1)}if(o.length>1&&o[0][0]===0&&o[o.length-1][1]>=U-at*2){let h=o.pop();o[0]=[h[0],o[0][1]+U]}e.cov=o,e.covLen=Math.round(o.reduce((h,l)=>h+(l[1]-l[0]),0));let d=h=>o.some(l=>h>=l[0]&&h<=l[1]||h+U>=l[0]&&h+U<=l[1]);if(e.turns=oe.filter(h=>d(h.s)).map(h=>h.n),!e.turns.length){let h=0,l=1e12;tt.forEach((H,T)=>{let ht=(H[0]-e.x)**2+(H[1]-e.y)**2;ht<l&&(l=ht,h=T)});let w=tt[h][2],O=null,L=1e9;oe.forEach(H=>{let T=Math.abs(((H.s-w)%U+U*1.5)%U-U/2);T<L&&(L=T,O=H)}),e.turns=[O.n]}});let Oe=36e5,X=6e4,ft=p.tz.off,At="\uD604\uC9C0",pe=Date.UTC(p.day0[0],p.day0[1],p.day0[2])-ft*Oe,Zt=p.days,ge=Zt.length,g=Zt.map((e,a)=>a),D=(e,a)=>{let[o,s]=a.split(":").map(Number);return pe+e*864e5+(o*60+s)*X},K=e=>new Date(e+ft*Oe),J=e=>{let a=K(e);return String(a.getUTCHours()).padStart(2,"0")+":"+String(a.getUTCMinutes()).padStart(2,"0")},wt=e=>J(e)+":"+String(K(e).getUTCSeconds()).padStart(2,"0"),V=e=>J(e+(9-ft)*Oe),k=e=>Math.floor((e-pe)/864e5),nt=e=>Zt[e]?Zt[e].d+" "+Zt[e].w:"";function et(e){if(e=Math.max(0,Math.round(e)),e<60)return e+"\uBD84";let a=Math.floor(e/60),o=e%60;return a+"\uC2DC\uAC04"+(o?" "+o+"\uBD84":"")}function R(e,a){let o=(e-a)/X;if(o<1)return"1\uBD84 \uC548\uC5D0";if(o>=1440){let s=k(e)-k(a);return s===1?"\uB0B4\uC77C":s+"\uC77C \uB4A4"}return et(Math.ceil(o))+" \uB4A4"}let ct=e=>Zt[e]?Zt[e].w:"",bt=p.track,Rt=p.acts||[],Ht=[].concat(p.tba||[]),$t=e=>Ht.find(a=>a.stage===e)||null,Vt=[];bt.forEach((e,a)=>Vt.push({id:"t"+a,kind:"track",day:e[0],s:D(e[0],e[1]),e:D(e[0],e[2]),series:e[3],en:e[4],title:e[5],note:e[6],endMax:!!e[7]})),Rt.forEach((e,a)=>{let o=e[4]==null||e[4]==="";Vt.push({id:"a"+a,kind:"act",day:e[0],stage:e[1],title:e[2],s:D(e[0],e[3]),e:D(e[0],o?e[3]:e[4]),approx:!!e[5],open:o})}),Vt.sort((e,a)=>e.s-a.s||e.e-a.e);let ye={};Vt.forEach(e=>ye[e.id]=e);let re=e=>{let a=Vt.find(o=>o.kind==="act"&&o.stage===e.stage&&o.day===e.day&&o.s>e.s);return a?Math.max(20,Math.min(60,(a.s-e.s)/X)):45},Qt=Vt.filter(e=>e.kind==="track"),Le=D(0,"00:00"),je=D(ge-1,"23:59")+X,Te=p.quietTitles||[],we=e=>Te.includes(e.title),Ee=(e,a)=>a<e.s?"next":e.open?"open":a<e.e?"live":"past",Xe=e=>e.kind==="act"?_t["stage:"+e.stage]:f.seat?_t["spot:"+f.seat]:null,va=e=>e.kind==="act"?He(e.stage):f.seat?_t["spot:"+f.seat].name+" (\uB0B4 \uC790\uB9AC)":"\uD2B8\uB799",Ma=p.tickets,f={tab:"now",detail:null,stack:[],sel:null,ticket:S.get("ticket",null),seat:null,me:S.get("me",null),saved:new Set(S.get("saved",[])),layers:Object.assign({spot:1,stage:1,village:1,mrt:1,gate:1,turn:1,amen:1},S.get("layers",{})),schedDay:null,planDay:null,intent:"all",q:"",sheet:"peek",placing:!1},te=()=>Ma.find(e=>e.id===f.ticket)||null;f.seat=S.get("seat",void 0),f.seat===void 0&&(f.seat=te()?te().seat:null);function be(e){let a=te();return e==null||!a||!a.zones?null:a.zones.includes(e)}let ke=n.CK;function $e(){return n.now?n.now():Date.now()}function ia(e,a,o){n.setClock(e,a,o)}{let e=n.onClock(()=>{gn=null,po="",fo=-1,Hn(!0),n.active()&&y()});typeof e=="function"&&G.push(e)}function Be(e,a,o,s){let d=(a.x-e.x)*(o.y-e.y)-(a.y-e.y)*(o.x-e.x),h=(a.x-e.x)*(s.y-e.y)-(a.y-e.y)*(s.x-e.x),l=(s.x-o.x)*(e.y-o.y)-(s.y-o.y)*(e.x-o.x),w=(s.x-o.x)*(a.y-o.y)-(s.y-o.y)*(a.x-o.x);return d*h<0&&l*w<0}function We(e,a){let o=0;for(let s=1;s<P.length;s++)Be(e,a,{x:P[s-1][0],y:P[s-1][1]},{x:P[s][0],y:P[s][1]})&&o++;return Math.min(o,2)}function Jt(e,a){if(!e||!a)return null;let o=Math.hypot(e.x-a.x,e.y-a.y),s=We(e,a);return{m:Math.max(1,Math.round(o*1.35/72+s*3)),cr:s,d:o}}let Ce=(e,a,o)=>a.map(s=>({o:s,w:Jt(e,s)})).sort((s,d)=>s.w.d-d.w.d).slice(0,o||1),se=c("#mapwrap"),ln=c("#world"),qa=c("#ov-g"),qe=c("#pins"),cn="http://www.w3.org/2000/svg",Ra=(()=>{let e=c("#bmap");if(e)return e;let a=c("#map"),o=document.createElementNS(cn,"svg");o.id="mbg",o.setAttribute("aria-hidden","true");let s=a.querySelector("defs");s&&o.appendChild(s);let d=c("#m-dots");d&&o.appendChild(d);let h=a.querySelector(".m-land");h&&h.remove(),e=document.createElementNS(cn,"svg"),e.id="bmap",e.setAttribute("aria-hidden","true");let l=c("#base");return l&&e.appendChild(l),se.insertBefore(o,a),se.insertBefore(e,a),e})(),Ze={k0:0,x0:0,y0:0,t:0},N={k:.3,tx:0,ty:0,w:1,h:1,kMin:.1,kMax:3.2},Ae=(()=>{let e=1e9,a=1e9,o=-1e9,s=-1e9;return P.forEach(d=>{e=Math.min(e,d[0]),a=Math.min(a,d[1]),o=Math.max(o,d[0]),s=Math.max(s,d[1])}),{x0:e,y0:a,x1:o,y1:s}})(),Qe=(e,a)=>[e*N.k+N.tx,a*N.k+N.ty],wa=(e,a)=>[(e-N.tx)/N.k,(a-N.ty)/N.k];function Ea(){let e=m;if(dt&&!c("#cm-attr")){let o=document.createElement("div");o.id="cm-attr",o.setAttribute("aria-hidden","true"),o.textContent="\xA9 OpenStreetMap \uAE30\uC5EC\uC790",c("#mapui").appendChild(o)}let a="";if(dt){let o=dt.roads||{},s=dt.rbridge||{},d=(w,O,L)=>O[w]?`<path class="${L} r-${w}" d="${O[w]}"/>`:"",h=["path","step","svc","min","ter","sec","pri","hw"],l=xt&&xt.zones?Object.keys(xt.zones).map(w=>`<path class="m-zone" data-z="${It(w)}" d="${xt.zones[w]}"/>`).join(""):"";a+=`<defs><clipPath id="cm-land"><path clip-rule="evenodd" d="M-6000 -6000H9000V9000H-6000Z${dt.water}"/></clipPath><pattern id="cm-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect class="m-hatch" width="3" height="9"/></pattern></defs>`,a+=`<path class="m-green" d="${dt.green}"/>`,a+=`<g id="m-zones">${l}</g>`,a+=`<path class="m-water" d="${dt.water}"/><path class="m-shore" d="${dt.shore}"/>`,a+=`<path class="m-pier" d="${dt.pier}"/><path class="m-deck" d="${dt.deck}"/>`,a+=`<g class="m-rcase">${h.map(w=>d(w,o,"rc")).join("")}</g>`,a+=`<g class="m-roads">${h.map(w=>d(w,o,"rd")).join("")}</g>`,a+=`<path class="m-bldg b0" d="${dt.b0}"/><path class="m-bldg b1" d="${dt.b1}"/><path class="m-bldg b2" d="${dt.b2}"/>`,a+=`<g class="m-bridges">${h.map(w=>d(w,s,"bc")).join("")}${h.map(w=>d(w,s,"rd")).join("")}</g>`,a+=`<g class="m-exits">${(dt.exits||[]).map(w=>`<rect x="${w[0]-2.6}" y="${w[1]-2.6}" width="5.2" height="5.2" rx="1"/>`).join("")}</g>`,xt&&xt.zones&&(a+=`<g id="m-zline" clip-path="url(#cm-land)">${Object.keys(xt.zones).map(w=>`<path class="m-zline" d="${xt.zones[w]}"/>`).join("")}</g>`),xt&&(a+=`<g class="m-xstand">${me.map(w=>xt.stands[w]?`<path class="m-stand x" d="${xt.stands[w].d}"/>`:"").join("")}</g>`),xt&&(a+=`<g class="m-plat">${(xt.platforms||[]).map(w=>`<circle cx="${w.xy[0]}" cy="${w.xy[1]}" r="5"/>`).join("")}</g>`)}else a=`<path class="m-river" d="${e.river}"/><path class="m-water" d="${e.water}"/>`,e.parks.forEach(o=>a+=`<path class="m-park" d="${o}"/>`),e.bridges.forEach(o=>a+=`<path class="m-bridge" d="${o}"/>`),e.bld.forEach(o=>a+=o.t==="e"?`<ellipse class="m-bldg" cx="${o.cx}" cy="${o.cy}" rx="${o.rx}" ry="${o.ry}"/>`:`<rect class="m-bldg" x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" rx="3"/>`);c("#base").innerHTML=a,c("#stands").innerHTML=q.map(o=>`<path class="m-stand" data-k="spot:${o.id}" d="${o.standD}" rx="2"/>`).join(""),c("#t-case").setAttribute("d",Ft),c("#t-main").setAttribute("d",Ft),c("#t-live").setAttribute("d",Ft),c("#t-pit").setAttribute("d",ie)}function ce(){let a=N.k,o=N.w/a,s=N.h/a,d=-N.tx/a-o*.4,h=-N.ty/a-s*.4,l=o*(1+2*.4),w=s*(1+2*.4),O=4096;if(l*a>O){let H=(l-O/a)/2;d+=H,l=O/a}if(w*a>O){let H=(w-O/a)/2;h+=H,w=O/a}Ra.setAttribute("viewBox",`${d.toFixed(2)} ${h.toFixed(2)} ${l.toFixed(2)} ${w.toFixed(2)}`),Ra.setAttribute("width",(l*a).toFixed(0)),Ra.setAttribute("height",(w*a).toFixed(0)),Ra.style.setProperty("--px",(1/a).toFixed(4));let L=a<.42?0:a<1.05?1:2;se.dataset.lod!==String(L)&&(se.dataset.lod=L),Object.assign(Ze,{k0:a,x0:d,y0:h,w:l,h:w,t:performance.now()}),oa()}function oa(){if(!Ze.k0){ce();return}let e=N.k/Ze.k0;Ra.style.transform=`matrix(${e.toFixed(5)},0,0,${e.toFixed(5)},${(Ze.x0*N.k+N.tx).toFixed(2)},${(Ze.y0*N.k+N.ty).toFixed(2)})`;let a=-N.tx/N.k<Ze.x0||-N.ty/N.k<Ze.y0||(N.w-N.tx)/N.k>Ze.x0+Ze.w||(N.h-N.ty)/N.k>Ze.y0+Ze.h,o=Math.abs(e-1)>1e-4;clearTimeout(oa._t),(o||a)&&(oa._t=setTimeout(ce,a&&!o?60:140))}let Oa=(m.roadlab||[]).map(e=>({t:e[0],x:e[1],y:e[2],a:e[3],p:e[4],w:e[0].length*6.1+6})),ba=xt&&xt.trackmarks?xt.trackmarks:{start:0,finish:0},Ba=xt&&xt.overpass?xt.overpass:[];function la(){let e=se.getBoundingClientRect();if(C.matches)return{x0:24,y0:24,x1:e.width-84,y1:e.height-24};let a=la.fit,o=c("#cap").getBoundingClientRect().bottom-e.top+10,s=e.height-Ka(f.sheet)-14;return{x0:a?4:14,y0:o,x1:e.width-(a?4:66),y1:Math.max(o+120,s)}}function Ia(e){la.fit=!0;let a=la();la.fit=!1;let o=C.matches?28:10,s=Ae.x1-Ae.x0,d=Ae.y1-Ae.y0,h=Math.min((a.x1-a.x0-o*2)/s,(a.y1-a.y0-o*2)/d),l=(Ae.x0+Ae.x1)/2,w=(Ae.y0+Ae.y1)/2,O={k:h,tx:(a.x0+a.x1)/2-l*h,ty:(a.y0+a.y1)/2-w*h};N.kMin=h*.65,N.kMax=Math.max(3.2,h*9),Me(O,e)}function Et(e,a,o,s){let d=la();o=x(o||Math.max(N.k,.9),N.kMin,N.kMax),Me({k:o,tx:(d.x0+d.x1)/2-e*o,ty:(d.y0+d.y1)/2-a*o},s)}let fa=null;function mt(e){let a=0,o=1,s=e;for(let d=0;d<14;d++)s=(a+o)/2,3*(1-s)*(1-s)*s*.2+3*(1-s)*s*s*.25+s*s*s<e?a=s:o=s;return 3*(1-s)*(1-s)*s*.8+3*(1-s)*s*s+s*s*s}function Me(e,a){if(fa&&(cancelAnimationFrame(fa.raf),fa=null),!a||u){Object.assign(N,e),sa(),Je();return}let o={k:N.k,tx:N.tx,ty:N.ty},s=performance.now(),d=340,h=l=>{let w=Math.min(1,(l-s)/d),O=mt(w),L=la(),H=(L.x0+L.x1)/2,T=(L.y0+L.y1)/2,ht=[(H-o.tx)/o.k,(T-o.ty)/o.k],yt=[(H-e.tx)/e.k,(T-e.ty)/e.k],Pe=Math.exp(Math.log(o.k)+(Math.log(e.k)-Math.log(o.k))*O),da=ht[0]+(yt[0]-ht[0])*O,A=ht[1]+(yt[1]-ht[1])*O;N.k=Pe,N.tx=H-da*Pe,N.ty=T-A*Pe,Je(),w<1?fa={raf:requestAnimationFrame(h)}:(fa=null,Object.assign(N,e),sa(),Je())};fa={raf:requestAnimationFrame(h)}}function sa(){N.k=x(N.k,N.kMin,N.kMax);let e=260,[a,o]=wa(0,0),[s,d]=wa(N.w,N.h),h=(a+s)/2,l=(o+d)/2,w=x(h,Ae.x0-e,Ae.x1+e),O=x(l,Ae.y0-e-200,Ae.y1+e+200);N.tx-=(w-h)*N.k,N.ty-=(O-l)*N.k}function Fa(e,a,o,s){let d=x(N.k*e,N.kMin,N.kMax),[h,l]=wa(a,o),w={k:d,tx:a-h*d,ty:o-l*d};s?Me(w,!0):(Object.assign(N,w),sa(),ma())}let Ua=[];function Va(e){return e.type==="spot"||e.type==="stage"||e.type==="village"?be(e.zone)===!1:!1}function dn(e,a){return Vt.find(o=>o.kind==="act"&&o.stage===e&&Ee(o,a)==="live")}function wn(e,a,o){let s=Vt.find(d=>d.kind==="act"&&d.stage===e&&d.s>a&&d.day===k(a));return s&&(!o||s.s-a<=o)?s:null}function pn(e){return Qt.find(a=>Ee(a,e)==="live")}function no(e){return Qt.find(a=>a.s>e)}function Ke(){let e=$e(),a=[];qe.innerHTML="";let o=(l,w,O,L,H)=>{let T=document.createElement(l==="lm"||l==="sf"||l==="live"||l==="zn"||l==="stl"||l==="am"?"div":"button");T.tagName==="BUTTON"&&(T.type="button"),T.className="pin k-"+l+(H&&H.cls?" "+H.cls:""),T.innerHTML=O,H&&H.aria&&T.setAttribute("aria-label",H.aria),w&&w.type&&(T.dataset.key=w.type+":"+w.id),qe.appendChild(T);let ht={el:T,lb:T.querySelector(".lb"),x:w.x,y:w.y,kind:l,pri:L,minK:H&&H.minK||0,lw:0,lh:0,off:H&&H.off||null,o:w};return T.style.transform=`translate(${ht.x}px,${ht.y}px) scale(var(--inv))`+(ht.off?` translate(${ht.off.x*ht.off.px}px,${ht.off.y*ht.off.px}px)`:""),a.push(ht),ht},s=f.sel?f.sel.type+":"+f.sel.id:"",d=`<span class="lk">${i("lock")}</span>`;if(Ct.forEach(l=>o("lm",l,`<span class="lb">${v(l.w&&l.en||l.t)}</span>`,10-l.r,{cls:l.w?"water":"",minK:l.r===1?0:l.r===2?.4:.7})),ba.finish&&Math.abs(ba.finish-ba.start)>40){let l=z(ba.start),w=z(ba.finish);o("sf",{x:l.x+18,y:l.y},'<span class="lb">START</span>',30,{minK:.7}),o("sf",{x:w.x+18,y:w.y},'<span class="lb">FINISH</span>',30,{minK:.9})}else{let l=z(0);o("sf",{x:l.x+18,y:l.y},'<span class="lb">START \xB7 FINISH</span>',30,{minK:.7})}xt&&(Object.keys(xt.zlab||{}).forEach(l=>{let w=xt.zlab[l],O=It(l),L=be(O)===!1;o("zn",{x:w[0],y:w[1]},`<span class="lb">${L?i("lock"):""}${jt(O)}</span>`,12,{cls:L?"lock":"",minK:.22})}),me.forEach(l=>{let w=xt.stands[l];w&&o("stl",{x:w.c[0],y:w.c[1]},`<span class="lb">${v(w.name)}</span>`,8,{minK:.95})}),(xt.platforms||[]).forEach(l=>o("stl",{x:l.xy[0],y:l.xy[1]},`<span class="lb">${v(l.name)}</span>`,7,{minK:1.3})));let h=pn(e);if(h&&!we(h)){let l=z(U-150);o("live",{x:l.x,y:l.y},`<span class="lb">${ut(0,"live","s")}\uC9C0\uAE08 \uC9C4\uD589 \uC911 \xB7 ${v(h.title)}</span>`,95)}if(f.layers.turn&&oe.forEach(l=>{let w=f.sel&&f.sel.type==="spot"&&_t["spot:"+f.sel.id].turns.includes(l.n),O=s==="turn:"+l.n;o("turn",l,`<span class="b">${l.n}</span>`,20,{cls:(l.ot?"ot ":"")+(w?"vis ":"")+(O?"sel":""),minK:w||O?0:.5,off:{x:l.nx,y:l.ny,px:16},aria:l.n+"\uBC88 \uCF54\uB108"+(l.ot?", \uC8FC\uC694 \uCD94\uC6D4 \uC9C0\uC810":"")})}),f.layers.gate&&Mt.forEach(l=>{let w=s==="gate:"+l.id;o("gate",l,`<span class="b">${i("gate")}</span><span class="lb">${l.n?`<b class="gn">${l.n}</b>`:""}${v(l.name||(l.n?"":l.gname))}</span>`,30,{cls:w?"sel":"",minK:w?0:.5,aria:l.n&&l.name?it(l.n)+" \uAC8C\uC774\uD2B8 "+l.name:l.gname+" \uAC8C\uC774\uD2B8"})}),f.layers.mrt&&gt.forEach(l=>{let w=s==="mrt:"+l.id;o("mrt",l,`<span class="b">${i(Pt.icon||"train")}${l.codes.join(" \xB7 ")}</span><span class="lb">${v(l.name)}</span>`,40,{cls:w?"sel":"",minK:w?0:.34,aria:l.name+Pt.aria+l.codes.join(" ")})}),f.layers.village&&St.forEach(l=>{let w=s==="village:"+l.id,O=Va(l);o("village",l,`<span class="b">${i("village")}${O?d:""}</span><span class="lb">${v(l.label||p.village.label)}${l.zone!=null?`<small>${xe(l.zone)}</small>`:""}</span>`,50,{cls:(w?"sel ":"")+(O?"lock":""),aria:l.name,minK:.3})}),f.layers.spot&&q.forEach(l=>{let w=s==="spot:"+l.id,O=Va(l),L=f.seat===l.id;o("spot",l,`<span class="b"></span><span class="lb">${L?'<span class="me-tag">\uB0B4 \uC88C\uC11D</span>':""}${v(l.name)}</span>`,L?85:w?99:58,{cls:(w?"sel ":"")+(O?"lock ":"")+(L?"seat":""),minK:L||w?0:.45,aria:l.name+" "+(l.kind||"\uADF8\uB79C\uB4DC\uC2A4\uD0E0\uB4DC")+(l.zone!=null?", "+xe(l.zone):"")+(L?", \uB0B4 \uC790\uB9AC":"")})}),f.layers.stage&&pt.forEach(l=>{let w=s==="stage:"+l.id,O=Va(l),L=dn(l.id,e),H=!L&&wn(l.id,e,30*X),T;L?T=`<span class="tg tl">\uC9C4\uD589 \uC911</span><b>${v(L.title)}</b><small>${v(l.short||l.name)}</small>`:H?T=`<span class="tg tn">${J(H.s)}</span>${v(H.title)}<small>${v(l.short||l.name)}</small>`:T=`${v(l.short||l.name)}`,o("stage",l,`<span class="b">${i("music")}${O?d:""}</span><span class="lb">${T}</span>`,L?90:H?70:55,{cls:(w?"sel ":"")+(O?"lock ":"")+(L?"live":""),aria:l.name+(L?", \uC9C0\uAE08 "+L.title+" \uACF5\uC5F0 \uC911":H?", "+J(H.s)+" "+At+" "+H.title:"")})}),f.layers.amen&&xt&&xt.amen){let l=p.amen;Object.keys(l).forEach(w=>(xt.amen[w]||[]).forEach(O=>o("am",{x:O[0],y:O[1]},`<span class="b">${i(l[w][0])}</span>`,4,{cls:"am-"+w,minK:1.25})))}f.me&&o("me",f.me,'<span class="me"></span>',100,{aria:"\uB0B4 \uC704\uCE58"}).el.setAttribute("aria-label","\uB0B4 \uC704\uCE58"),$("#m-zones .m-zone").forEach(l=>l.classList.toggle("lock",be(It("z"+l.dataset.z))===!1)),$("#stands .m-stand").forEach(l=>{let w=l.dataset.k.split(":")[1],O=_t[l.dataset.k];l.setAttribute("class","m-stand"+(f.seat===w?" seat":"")+(s===l.dataset.k?" sel":"")+(Va(O)?" lock":""))}),a.forEach(l=>{l.lb&&(l.lw=l.lb.offsetWidth,l.lh=l.lb.offsetHeight)}),Ua=a,ma()}let le=!1;function ma(){le||(le=!0,requestAnimationFrame(()=>{le=!1,Je()}))}function Je(){ln.setAttribute("transform",`matrix(${N.k} 0 0 ${N.k} ${N.tx} ${N.ty})`),qe.style.transform=`matrix(${N.k},0,0,${N.k},${N.tx},${N.ty})`,qe.style.setProperty("--inv",1/N.k);let e=N.k<.42?0:N.k<1.05?1:2;oa();let a=c("#mbg");a&&(a.style.transform=`translate(${(N.tx%12).toFixed(1)}px,${(N.ty%12).toFixed(1)}px)`);let o=x(N.k*12,4.4,17)+Math.max(0,N.k-1.45)*10.5,s=N.k<.42;qe.classList.toggle("compact",s),c("#t-case").style.strokeWidth=o+3.5,c("#t-main").style.strokeWidth=o,c("#t-pit").style.strokeWidth=Math.max(1.6,o*.32),c("#t-live").style.strokeWidth=Math.max(2,o*.34),$("#t-hi path").forEach(A=>A.style.strokeWidth=o+2.5),c("#t-route").style.strokeWidth=2.5;let d="";if(o>=6){let A=o*.42;for(let Bt=120;Bt<U;Bt+=260){let zt=z(Bt),Dt=_(Bt,10),[Ot,ae]=Qe(zt.x,zt.y);if(Ot<-20||ae<-20||Ot>N.w+20||ae>N.h+20)continue;let ze=-Dt.y,Ut=Dt.x;d+=`<path class="ov-chev" d="M${(Ot-Dt.x*A+ze*A).toFixed(1)} ${(ae-Dt.y*A+Ut*A).toFixed(1)}L${(Ot+Dt.x*A*.4).toFixed(1)} ${(ae+Dt.y*A*.4).toFixed(1)}L${(Ot-Dt.x*A-ze*A).toFixed(1)} ${(ae-Dt.y*A-Ut*A).toFixed(1)}" style="stroke-width:${Math.max(1.4,o*.14)}"/>`}}if(o>=7&&Ba.forEach(A=>{let Bt=z(A),zt=_(A,8),[Dt,Ot]=Qe(Bt.x,Bt.y);if(Dt<-30||Ot<-30||Dt>N.w+30||Ot>N.h+30)return;let ae=o/2+5,ze=Math.max(2.2,o*.26),Ut=-zt.y,Yt=zt.x,qt=(Ye,$a)=>(Dt+Ut*Ye+zt.x*$a).toFixed(1)+" "+(Ot+Yt*Ye+zt.y*$a).toFixed(1);d+=`<path class="ov-op" d="M${qt(-ae,-ze)}L${qt(ae,-ze)}L${qt(ae,ze)}L${qt(-ae,ze)}Z"/>`}),[ba.start,ba.finish].filter((A,Bt,zt)=>zt.indexOf(A)===Bt).forEach(A=>{let Bt=z(A),zt=_(A,6),[Dt,Ot]=Qe(Bt.x,Bt.y),ae=(o+3)/2,ze=-zt.y*ae,Ut=zt.x*ae;d+=`<line class="ov-sf-a" x1="${Dt-ze}" y1="${Ot-Ut}" x2="${Dt+ze}" y2="${Ot+Ut}" style="stroke-width:${Math.max(3,o*.32)}"/><line class="ov-sf-b" x1="${Dt-ze}" y1="${Ot-Ut}" x2="${Dt+ze}" y2="${Ot+Ut}" style="stroke-width:${Math.max(3,o*.32)};stroke-dasharray:${Math.max(2,o*.18)} ${Math.max(2,o*.18)}"/>`}),e>=1&&Oa.length){let A=e===1?3:1,Bt=[];Oa.forEach(Dt=>{if(Dt.p<A)return;let[Ot,ae]=Qe(Dt.x,Dt.y);Ot<20||ae<20||Ot>N.w-20||ae>N.h-20||Bt.push({r:Dt,x:Ot,y:ae})}),Bt.sort((Dt,Ot)=>Ot.r.p-Dt.r.p);let zt=[];Bt.forEach(Dt=>{let Ot=Dt.r.w,ae=Dt.r.a*Math.PI/180,ze=Math.abs(Math.cos(ae))*Ot/2+6,Ut=Math.abs(Math.sin(ae))*Ot/2+6,Yt={x:Dt.x-ze,y:Dt.y-Ut,w:ze*2,h:Ut*2};zt.some(qt=>!(Yt.x+Yt.w<qt.x||qt.x+qt.w<Yt.x||Yt.y+Yt.h<qt.y||qt.y+qt.h<Yt.y))||(zt.push(Yt),Dt.ok=1)}),Je._rl=zt,Bt.forEach(Dt=>{Dt.ok&&(d+=`<text class="ov-rd" transform="translate(${Dt.x.toFixed(1)} ${Dt.y.toFixed(1)}) rotate(${Dt.r.a})">${v(Dt.r.t)}</text>`)})}qa.innerHTML=d;let h=se.getBoundingClientRect(),l=[],w=A=>{if(!A||A.offsetParent===null)return;let Bt=A.getBoundingClientRect();Bt.width&&Bt.height&&l.push({x:Bt.left-h.left-4,y:Bt.top-h.top-4,w:Bt.width+8,h:Bt.height+8})};$("#ctrl .cgrp").forEach(w),["#clock","#cap",".tbar"].forEach(A=>w(c(A))),c("#layerpop").classList.contains("on")&&w(c("#layerpop"));let O=-8;if(!C.matches){let A=c("#sheet").getBoundingClientRect();l.push({x:0,y:A.top-h.top,w:N.w,h:N.h})}let L=[],H=[];Ua.forEach(A=>{let[Bt,zt]=Qe(A.x,A.y);A.off&&(Bt+=A.off.x*A.off.px,zt+=A.off.y*A.off.px);let Dt=N.k>=A.minK&&Bt>4&&Bt<N.w-4&&zt>O&&zt<N.h+20&&(A.kind!=="live"||C.matches),Ot=null;if(Dt&&A.kind!=="lm"&&A.kind!=="sf"&&A.kind!=="live"&&A.kind!=="zn"&&A.kind!=="stl"){let ae=A.el.classList.contains("live")||A.el.classList.contains("sel")||A.el.classList.contains("seat"),ze=A.kind==="spot"?8:A.kind==="am"?11:s&&!ae&&A.kind!=="mrt"?6:A.kind==="turn"?9:A.kind==="gate"?10:15,Ut=A.kind==="mrt"?A._bw||(A._bw=A.el.querySelector(".b").offsetWidth)||40:ze*2;Ot={x:Bt-ze,y:zt-ze,w:Ut,h:ze*2,p:A},!A.el.classList.contains("sel")&&l.some(Yt=>!(Ot.x+Ot.w<Yt.x||Yt.x+Yt.w<Ot.x||Ot.y+Ot.h<Yt.y||Yt.y+Yt.h<Ot.y))&&(Dt=!1)}A._hid!==!Dt&&(A._hid=!Dt,A.el.hidden=!Dt),Dt&&(A.sx=Bt,A.sy=zt,H.push(A),Ot&&L.push(Ot))});{let A=zt=>{let Dt=zt.p.el.classList;return Dt.contains("sel")||zt.p.kind==="me"?200:Dt.contains("live")?95:Dt.contains("seat")?90:zt.p.kind==="turn"?45:zt.p.pri},Bt=[];L.filter(zt=>zt.p.kind!=="spot").sort((zt,Dt)=>A(Dt)-A(zt)).forEach(zt=>{if(Bt.some(Ot=>!(zt.p.kind==="turn"&&Ot.p.kind==="turn")&&!(zt.x+zt.w<Ot.x+2||Ot.x+Ot.w<zt.x+2||zt.y+zt.h<Ot.y+2||Ot.y+Ot.h<zt.y+2))&&A(zt)<200){zt.p.el.hidden=!0,zt.p._hid=!0;let Ot=H.indexOf(zt.p);Ot>=0&&H.splice(Ot,1),zt.dead=!0}else Bt.push(zt)});for(let zt=L.length-1;zt>=0;zt--)L[zt].dead&&L.splice(zt,1)}let T=[];for(let A=0;A<tt.length;A+=4)T.push(tt[A][0]*N.k+N.tx,tt[A][1]*N.k+N.ty);let ht=[],yt=(A,Bt)=>!(A.x+A.w<Bt.x||Bt.x+Bt.w<A.x||A.y+A.h<Bt.y||Bt.y+Bt.h<A.y);H.slice().sort((A,Bt)=>Bt.pri-A.pri).forEach(A=>{if(!A.lb)return;let Bt=A.el.classList,zt=Bt.contains("sel")||A.kind==="live",Dt=Bt.contains("live"),Ot;if(A.kind==="lm"||A.kind==="zn"||A.kind==="stl")Ot=[{x:A.sx-A.lw/2,y:A.sy-A.lh/2,w:A.lw,h:A.lh}];else if(A.kind==="live"){let Ut=x(A.sx-A.lw/2,8,N.w-A.lw-8);Ot=[{x:Ut,y:A.sy-A.lh*1.4,w:A.lw,h:A.lh}];let Yt=Math.round(Ut-(A.sx-A.lw/2));A._dx!==Yt&&(A._dx=Yt,A.lb.style.marginLeft=Yt+"px")}else if(A.kind==="sf")Ot=[{x:A.sx+10,y:A.sy-A.lh/2,w:A.lw,h:A.lh}];else if(A.kind==="mrt"){let Ut=A._bw||40,Yt=A.lb.offsetWidth||A.lw;Ot=[{x:A.sx-11+Ut+4,y:A.sy-9,w:Yt,h:A.lh,l:-11+Ut+4,t:-9},{x:A.sx-11-Yt-4,y:A.sy-9,w:Yt,h:A.lh,l:-11-Yt-4,t:-9}]}else if(A.kind==="spot"){let Ut=A.lb.offsetWidth||A.lw,Yt=A.lb.offsetHeight||A.lh,qt=A.o,Ye=Qe(qt.ends[0].x,qt.ends[0].y),$a=Qe(qt.ends[1].x,qt.ends[1].y),es=Math.min(Ye[0],$a[0])-4,as=Math.max(Ye[0],$a[0])+4,ns=Math.min(Ye[1],$a[1])-4,os=Math.max(Ye[1],$a[1])+4,ss=(es+as)/2,rs=(ns+os)/2,Wn=(is,ls)=>({x:is,y:ls,w:Ut,h:Yt,l:is-A.sx,t:ls-A.sy});Ot=[Wn(as+4,rs-Yt/2),Wn(es-4-Ut,rs-Yt/2),Wn(ss-Ut/2,ns-2-Yt),Wn(ss-Ut/2,os+2)]}else{let Ut=Dt||Bt.contains("sel")||Bt.contains("seat"),Yt=A.kind==="spot"?10:Bt.contains("sel")?24:s&&!Ut?10:A.kind==="gate"?13:18,qt=A.lb.offsetWidth||A.lw,Ye=A.lb.offsetHeight||A.lh;Ot=[{x:A.sx+Yt,y:A.sy-9,w:qt,h:Ye,l:Yt,t:-9},{x:A.sx-Yt-qt,y:A.sy-9,w:qt,h:Ye,l:-Yt-qt,t:-9},{x:A.sx-qt/2,y:A.sy-Yt-Ye-2,w:qt,h:Ye,l:-qt/2,t:-Yt-Ye-2},{x:A.sx-qt/2,y:A.sy+Yt+2,w:qt,h:Ye,l:-qt/2,t:Yt+2}]}let ae=null,ze=1e9;for(let Ut of Ot){if(Ut.x<2||Ut.x+Ut.w>N.w-2||ht.some(qt=>yt(Ut,qt))||l.some(qt=>yt(Ut,qt))||L.some(qt=>qt.p!==A&&(!Dt||qt.p.el.classList.contains("live"))&&yt(Ut,qt)))continue;let Yt=Dt?L.filter(qt=>qt.p!==A&&yt(Ut,qt)).length*100:0;for(let qt=0;qt<T.length;qt+=2){let Ye=T[qt],$a=T[qt+1];Ye>=Ut.x-2&&Ye<=Ut.x+Ut.w+2&&$a>=Ut.y-2&&$a<=Ut.y+Ut.h+2&&Yt++}if(Yt<ze&&(ze=Yt,ae=Ut,!Yt))break}if(!ae&&zt&&(ae=Ot[0]),A.lb.classList.toggle("off",!ae),ae){if(ht.push(ae),ae.l!=null){let Ut=ae.l+","+ae.t;A._lp!==Ut&&(A._lp=Ut,A.lb.style.left=ae.l+"px",A.lb.style.top=ae.t+"px")}else if(ae.dx!=null){let Ut="m"+ae.dx;A._lp!==Ut&&(A._lp=Ut,A.lb.style.transform=ae.dx?`translateX(${ae.dx}px)`:"")}}});let Pe=100*Math.pow(2,Math.round(Math.log2(90/(N.k*100)))),da=x(Pe,25,800);if(c("#scale-b").style.width=(da*N.k).toFixed(0)+"px",c("#scale-t").textContent=(da>=1e3?da/1e3+" km":da+" m")+" \xB7 \uB3C4\uBCF4 \uC57D "+Math.max(1,Math.round(da*1.35/72))+"\uBD84",Je._k!==void 0&&Math.abs(Je._k-N.k)>1e-6){let A=c("#scale");A.classList.add("on"),clearTimeout(Je._st),Je._st=setTimeout(()=>A.classList.remove("on"),1200)}Je._k=N.k,n.onView&&n.onView(N)}function ta(){let e=c("#t-hi"),a="",o="",s=f.sel&&_t[f.sel.type+":"+f.sel.id];s&&s.type==="spot"?s.cov.forEach(h=>{let l=Tt(h[0],h[1]);a+=`<path class="t-hi" d="${st(l)}"/>`;let w=l.filter((O,L)=>L%3===0);w.push(l[l.length-1]),o+="M"+s.x.toFixed(1)+" "+s.y.toFixed(1)+"L"+w.map(O=>O.x.toFixed(1)+" "+O.y.toFixed(1)).join("L")+"Z"}):s&&s.type==="turn"&&(a=`<path class="t-hi" d="${st(Tt(s.s-70,s.s+70))}"/>`),e.innerHTML=a,c("#t-wedge").setAttribute("d",o);let d=c("#t-route");f.me&&s&&s.type!=="turn"?d.setAttribute("d",`M${f.me.x} ${f.me.y}L${s.x} ${s.y}`):d.setAttribute("d",""),ma()}let ga=new Map,Re=null,Ha=!1,fe=0;se.addEventListener("pointerdown",e=>{e.button!==0&&e.pointerType==="mouse"||(ga.set(e.pointerId,{x:e.clientX,y:e.clientY}),Ha=!1,fe=performance.now(),fa&&(cancelAnimationFrame(fa.raf),fa=null),En())});function En(){let e=se.getBoundingClientRect(),a=[...ga.values()];if(a.length===1)Re={mode:"pan",x:a[0].x,y:a[0].y,tx:N.tx,ty:N.ty,r:e};else if(a.length>=2){let[o,s]=a;Re={mode:"pinch",d:Math.hypot(o.x-s.x,o.y-s.y),cx:(o.x+s.x)/2-e.left,cy:(o.y+s.y)/2-e.top,k:N.k,tx:N.tx,ty:N.ty,r:e}}}F(window,"pointermove",e=>{if(!ga.has(e.pointerId)||!Re)return;ga.set(e.pointerId,{x:e.clientX,y:e.clientY});let a=[...ga.values()];if(Re.mode==="pan"&&a.length===1){let o=a[0].x-Re.x,s=a[0].y-Re.y;if(!Ha&&Math.hypot(o,s)<6)return;Ha||(Ha=!0,se.classList.add("dragging")),N.tx=Re.tx+o,N.ty=Re.ty+s,sa(),ma()}else if(Re.mode==="pinch"&&a.length>=2){Ha=!0;let[o,s]=a,d=Math.hypot(o.x-s.x,o.y-s.y),h=(o.x+s.x)/2-Re.r.left,l=(o.y+s.y)/2-Re.r.top,w=x(Re.k*d/Re.d,N.kMin,N.kMax),O=(Re.cx-Re.tx)/Re.k,L=(Re.cy-Re.ty)/Re.k;N.k=w,N.tx=h-O*w,N.ty=l-L*w,sa(),ma()}},{passive:!0});function kn(e){ga.has(e.pointerId)&&(ga.delete(e.pointerId),se.classList.remove("dragging"),ga.size?En():Re=null,f.placing&&Wa())}F(window,"pointerup",kn),F(window,"pointercancel",kn),se.addEventListener("click",e=>{if(Ha){e.stopPropagation(),e.preventDefault();return}if(f.placing)return;let a=e.target.closest&&e.target.closest(".m-stand");if(a){let[s,d]=a.dataset.k.split(":");ka(s,d,{fly:!1});return}let o=e.target.closest(".pin[data-key]");if(o){let[s,d]=o.dataset.key.split(":");ka(s,d,{fly:!1});return}if(e.target.closest(".pin.k-me")){Ge();return}f.sel&&Mn()},!0),se.addEventListener("dblclick",e=>{let a=se.getBoundingClientRect();Fa(2,e.clientX-a.left,e.clientY-a.top,!0)}),se.addEventListener("wheel",e=>{e.preventDefault();let a=se.getBoundingClientRect(),o=Math.exp(-e.deltaY*(e.ctrlKey?.012:.0022));Fa(o,e.clientX-a.left,e.clientY-a.top,!1)},{passive:!1}),c("#b-zin").onclick=()=>{let e=la();Fa(1.8,(e.x0+e.x1)/2,(e.y0+e.y1)/2,!0)},c("#b-zout").onclick=()=>{let e=la();Fa(1/1.8,(e.x0+e.x1)/2,(e.y0+e.y1)/2,!0)},c("#b-fit").onclick=()=>Ia(!0),c("#b-me").onclick=()=>{f.me?(Et(f.me.x,f.me.y,Math.max(N.k,1.1),!0),Ge()):An()};function Ge(){La("locate","<b>\uB0B4 \uC704\uCE58</b><span>\uB3C4\uBCF4 \uC2DC\uAC04\uC744 \uC774 \uC704\uCE58 \uAE30\uC900\uC73C\uB85C \uACC4\uC0B0\uD574\uC694</span>",'<button class="btn sm ghost" data-act="place">\uB2E4\uC2DC \uC9C0\uC815</button>')}function Wa(){let e=la(),a=c("#cross");a.style.left=(e.x0+e.x1)/2+"px",a.style.top=(e.y0+e.y1)/2+"px"}function An(){f.placing=!0,c("#cmapp").classList.add("placing"),Ln(),f.sheet!=="peek"&&ra("peek"),setTimeout(()=>{Wa(),f.me&&Et(f.me.x,f.me.y,Math.max(N.k,1),!0)},30);try{navigator.geolocation&&navigator.geolocation.getCurrentPosition(e=>{if(!f.placing)return;let a=Y(e.coords.longitude,e.coords.latitude),o=p.geoBox;a.x>o[0]&&a.x<o[1]&&a.y>o[2]&&a.y<o[3]?(Tn(a),La("check","<b>\uD604\uC7AC \uC704\uCE58\uB97C \uCC3E\uC558\uC5B4\uC694</b>")):La("locate","<b>\uC9C0\uAE08\uC740 \uC11C\uD0B7 \uBC16\uC5D0 \uC788\uC5B4\uC694</b><span>\uC9C0\uB3C4\uB97C \uC6C0\uC9C1\uC5EC \uC704\uCE58\uB97C \uC9C1\uC811 \uC9C0\uC815\uD574 \uC8FC\uC138\uC694</span>")},()=>{},{timeout:5e3,maximumAge:6e4})}catch{}}function fn(){f.placing=!1,c("#cmapp").classList.remove("placing")}function Tn(e){f.me={x:Math.round(e.x),y:Math.round(e.y)},S.set("me",f.me),fn(),Ke(),ta(),y(),c("#b-me").setAttribute("aria-pressed","true")}c("#b-place-ok").onclick=()=>{let e=la(),[a,o]=wa((e.x0+e.x1)/2,(e.y0+e.y1)/2);Tn({x:a,y:o}),La("check","<b>\uB0B4 \uC704\uCE58\uB97C \uC9C0\uC815\uD588\uC5B4\uC694</b><span>\uC774\uC81C \uB3C4\uBCF4 \uC2DC\uAC04\uACFC \uCD9C\uBC1C \uC2DC\uAC01\uC744 \uD568\uAED8 \uBCF4\uC5EC\uB4DC\uB824\uC694</span>")},c("#b-place-cancel").onclick=()=>fn();function ka(e,a,o){o=o||{},f.sel={type:e,id:a};let s=_t[e+":"+a];if(mn({type:e,id:a},o.keepStack),Ke(),ta(),o.fly!==!1){let d=e==="turn"||e==="gate"?Math.max(N.k,1.05):Math.max(N.k,.7);Et(s.x,s.y,d,!0)}else{let[d,h]=Qe(s.x,s.y),l=la();(h>l.y1-10||h<l.y0||d<l.x0||d>l.x1)&&Et(s.x,s.y,N.k,!0)}}function Mn(){f.sel=null,f.detail&&f.detail.type!=="item"&&f.detail.type!=="search"&&(f.detail=null,f.stack=[]),Ke(),ta(),y()}let ea=c("#sheet"),ua=c("#body");function Ka(e){let a=ea.offsetHeight,o=parseFloat(getComputedStyle(ea).getPropertyValue("--peek"))||196;return e==="full"?a:e==="half"?a*.54:o}function ra(e){f.sheet=e,ea.classList.toggle("half",e==="half"),ea.classList.toggle("full",e==="full")}let Rn=0;(()=>{let e=null,a=d=>{C.matches||d.target.closest(".tab,.srch")&&d.pointerType==="mouse"||(e={y:d.clientY,t0:performance.now(),base:ea.getBoundingClientRect().top,moved:!1,id:d.pointerId,el:d.currentTarget})},o=d=>{if(!e||d.pointerId!==e.id)return;let h=d.clientY-e.y;if(!e.moved&&Math.abs(h)<8)return;e.moved||(e.moved=!0,ea.classList.add("nodrag"));let l=window.innerHeight,w=x(e.base+h,l-ea.offsetHeight,l-120);ea.style.transform=`translateY(${w-(l-ea.offsetHeight)}px)`},s=d=>{if(!(!e||d.pointerId!==e.id)){if(e.moved){let h=d.clientY-e.y,l=h/(performance.now()-e.t0);ea.classList.remove("nodrag"),ea.style.transform="";let w=window.innerHeight,O=e.base+h,L=["full","half","peek"],H={full:w-Ka("full"),half:w-Ka("half"),peek:w-Ka("peek")},T=L.reduce((ht,yt)=>Math.abs(H[ht]-O)<Math.abs(H[yt]-O)?ht:yt);l>.6?T=f.sheet==="full"?"half":"peek":l<-.6&&(T=f.sheet==="peek"?"half":"full"),ra(T),Rn=performance.now()}e=null}};[c("#grip"),c("#tabs")].forEach(d=>d.addEventListener("pointerdown",a)),F(window,"pointermove",o),F(window,"pointerup",s),F(window,"pointercancel",s),c("#grip").addEventListener("click",()=>performance.now()-Rn>350&&ra(f.sheet==="peek"?"half":f.sheet==="half"?"full":"peek")),c("#grip").addEventListener("keydown",d=>{(d.key==="Enter"||d.key===" ")&&(d.preventDefault(),c("#grip").click())})})(),c("#tabs").addEventListener("click",e=>{if(performance.now()-Rn<350)return;let a=e.target.closest(".tab");a&&(f.detail=null,f.stack=[],f.tab===a.dataset.tab&&f.sheet==="peek"&&ra("half"),f.tab=a.dataset.tab,f.sel&&(f.sel=null,Ke(),ta()),f.sheet==="peek"&&ra("half"),y(!0))}),c("#b-search").onclick=()=>{mn({type:"search"}),f.sheet!=="full"&&ra("full"),setTimeout(()=>{let e=c("#q");e&&e.focus()},60)};function mn(e,a){f.detail&&!a&&!(f.detail.type===e.type&&f.detail.id===e.id)&&f.stack.push(f.detail),!a&&!f.detail&&(f.stack=[]),f.detail=e,f.sheet==="peek"&&!C.matches&&ra("half"),y(!0)}function r(){f.detail=f.stack.pop()||null,f.detail&&f.detail.type!=="item"&&f.detail.type!=="search"?f.sel={type:f.detail.type,id:f.detail.id}:f.sel=null,Ke(),ta(),y(!0)}let E="",B={};ua.addEventListener("scroll",e=>{let a=e.target;a.dataset&&a.dataset.keep&&(B[E+"|"+a.dataset.keep]=a.scrollLeft)},!0);function y(e){let a=$e(),o,s;f.detail?(s="d:"+f.detail.type+":"+(f.detail.id||""),o=cr(f.detail,a)):(s="t:"+f.tab+":"+(f.tab==="sched"?f.schedDay:f.tab==="plan"?f.planDay:f.tab==="guide"?f.intent:""),o={now:nr,sched:sr,guide:ir,plan:lr}[f.tab](a));let d=s===E&&!e,h=ua.scrollTop,l=document.activeElement&&document.activeElement.id==="q",w=l?[document.activeElement.selectionStart,document.activeElement.selectionEnd]:null;ua.innerHTML=`<div class="view${d?"":" anim"}">${o}</div>`,E=s;let O=!1;if($("[data-keep]",ua).forEach(H=>{let T=B[s+"|"+H.dataset.keep];T!=null&&(H.scrollLeft=T,O=!0)}),d?ua.scrollTop=h:(ua.scrollTop=0,O||ot(a)),vt(),l){let H=c("#q");if(H){H.focus();try{H.setSelectionRange(w[0],w[1])}catch{}}}$(".tab").forEach(H=>H.setAttribute("aria-selected",String(!f.detail&&H.dataset.tab===f.tab)));let L=f.saved.size;c('.tab[data-tab="plan"]').innerHTML="\uB0B4 \uACC4\uD68D"+(L?`<span class="bdg">${L}</span>`:""),Wt()}function j(e){let a=e.scrollLeft+_n;$(".blk",e).forEach(o=>{let s=o.offsetLeft,d=o.offsetWidth,h=s<a&&s+d>a?Math.min(a-s,Math.max(0,d-64)):0;h!==(+o.dataset.sh||0)&&(o.dataset.sh=h,o.style.setProperty("--sh",h+"px")),o.classList.toggle("tiny",s<a&&s+d-a<60)})}function vt(){let e=c(".tl-sc",ua);e&&(j(e),e.addEventListener("scroll",()=>j(e),{passive:!0}))}function ot(e){let a=c(".tl-sc",ua);if(a){let o=c(".nowl",a),s=o?parseFloat(o.style.left)-_n-100:0;a.scrollLeft=Math.max(0,s)}}function Wt(){let e=c("#thumb"),a=c(`.tab[data-tab="${f.tab}"]`);!a||!e||(e.style.opacity=f.detail?"0":"1",e.style.width=a.offsetWidth+"px",e.style.transform=`translateX(${a.offsetLeft-3}px)`)}function ut(e,a,o){let s="";for(let d=0;d<5;d++)s+=`<i class="${d<e?"on":""}"></i>`;return`<span class="lr ${o||""} ${a||""}" aria-hidden="true">${s}</span>`}let kt=e=>`<svg class="sym ${e||""}" viewBox="0 0 1330 708" aria-hidden="true"><use href="#g-sym"/></svg>`,Kt=p.series,Gt=e=>{let a=Kt[e.series];return`<span class="stag ${a.cls}">${a.code}${a.noRound?"":` <span class="rd">${p.round}</span>`}</span>`},ee=(e,a)=>`<div class="sh"><h2>${e}</h2>${a?`<span class="aux">${a}</span>`:""}</div>`,It=e=>{let a=String(e).replace(/^z/,"");return/^\d+$/.test(a)?+a:a},jt=e=>Nt&&Nt[e]?Nt[e].badge:"ZONE "+e,Ue=e=>Nt&&Nt[e]?Nt[e].short:"Z"+e,xe=e=>Nt&&Nt[e]?Nt[e].name:"Zone "+e,de=e=>{if(e==null)return"";let a=be(e);return`<span class="zb ${a?"ok":a===!1?"no":""}">${a===!1?i("lock"):""}${jt(e)}</span>`},ve=e=>`<button class="star" data-act="save" data-id="${e}" aria-pressed="${f.saved.has(e)}" aria-label="${f.saved.has(e)?"\uB0B4 \uACC4\uD68D\uC5D0\uC11C \uBE7C\uAE30":"\uB0B4 \uACC4\uD68D\uC5D0 \uB2F4\uAE30"}">${i("star")}</button>`,Ie=(e,a)=>`<span class="tz">${J(e)}<small>${a||At}</small></span>`,ca=e=>e.kind==="act"&&be(_t["stage:"+e.stage].zone)===!1,Ga=e=>e.kind==="track"&&/스프린트$|결승/.test(e.title),un=e=>Zt[e]?`${Zt[e].d} (${Zt[e].w})`:"",Aa=`${(Ae.x0-60).toFixed(0)} ${(Ae.y0-60).toFixed(0)} ${(Ae.x1-Ae.x0+120).toFixed(0)} ${(Ae.y1-Ae.y0+120).toFixed(0)}`;function aa(e){e=e||{};let a=`<svg class="mt" viewBox="${Aa}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path class="a" d="${Ft}"/>`;if(e.live&&(a+=`<path class="lv" d="${Ft}"/>`),(e.arcs||[]).forEach(s=>a+=`<path class="h" d="${st(Tt(s[0],s[1]))}"/>`),e.turn){let s=_t["turn:"+e.turn];a+=`<path class="h" d="${st(Tt(s.s-70,s.s+70))}"/>`}let o=z(0);return a+=`<circle class="sf" cx="${o.x}" cy="${o.y}" r="34"/>`,e.dot&&(a+=`<circle class="d" cx="${e.dot.x}" cy="${e.dot.y}" r="46"/>`),a+"</svg>"}function Sa(e){let a=Qt.filter(h=>h.series==="f1"),o=a.find(h=>Ee(h,e)==="live");if(o)return{state:"live",it:o,on:0,mode:"live",text:`\uC9C0\uAE08 \uC9C4\uD589 \uC911 \xB7 ${o.title}`};let s=a.find(h=>h.s>e);if(!s)return{state:"done",it:null,on:0,mode:"",text:"\uB808\uC774\uC2F1 \uC704\uCF04\uB4DC \uC885\uB8CC"};if(s.s-e<=24*Oe){let h=k(s.s)===k(e);return{state:"soon",it:s,on:5,mode:"soon",text:`${h?"\uC624\uB298 ":""}${R(s.s,e)} \xB7 ${s.title}`}}let d=k(s.s)-k(e);return{state:"upcoming",it:s,on:x(5-d,0,5),mode:"",text:`\uCCAB \uC138\uC158\uAE4C\uC9C0 ${d}\uC77C`}}function hn(e,a,o){o=o||{};let s=Ee(e,a),d=ca(e),h=s==="live"?"live":s==="past"?"past":o.nextId===e.id?"next":"",l=Xe(e),w=f.me&&l&&!o.noWalk?Jt(f.me,l):null,O=o.meta!=null?o.meta:v(va(e));d&&!o.noLock?O=`${i("lock","s")} ${O} \xB7 ${xe(_t["stage:"+e.stage].zone)} \uD544\uC694`:w&&o.meta==null&&(O+=` \xB7 \uB3C4\uBCF4 ${w.m}\uBD84`);let L=s==="live"?'<span class="tlive">\uC9C4\uD589 \uC911</span>':e.open?`<small>${o.showDay?ct(e.day)+" \xB7 ":""}\uC2DC\uC791</small>`:`<small>${o.showDay?ct(e.day)+" \xB7 ":""}${e.approx?"\uC57D ":""}\u2013${e.endMax?"\uCD5C\uB300 ":""}${J(e.e)}</small>`,H=e.kind==="track"?e.series:"";return`<div class="row ${h}"><button class="main" data-act="item" data-id="${e.id}" aria-label="${v(e.title)}, ${J(e.s)} ${At}${s==="live"?", \uC9C4\uD589 \uC911":s==="past"?", \uC885\uB8CC":""}">
      <span class="bar ${H}"></span>
      <span class="tx"><b>${v(e.title)}</b><span class="m">${O}</span></span>
      <span class="tm">${J(e.s)}${L}</span></button>${ve(e.id)}</div>`}let Io=(e,a)=>{let o=e.find(s=>s.s>a);return o?o.id:null},za=(e,a,o)=>`<div><span class="k">${e}</span><span class="v">${a}${o?`<small>${o}</small>`:""}</span></div>`;function nr(e){if(e<Le){let H=Qt[0],T=k(H.s)-k(e);return`<div class="sec"><div class="hero">
        <div class="top">${ut(x(5-T,0,5),"","m")}<span style="font-size:13px;font-weight:600;color:var(--text2)">\uCCAB \uC138\uC158\uAE4C\uC9C0 ${T}\uC77C</span></div>
        <div class="ttl">${v(p.title)}</div>
        <div class="main"><div><span class="lbl">\uCCAB \uC138\uC158</span>${Ie(H.s)}</div>${aa({})}</div>
        <div class="stats" style="--n:2">${za("\uB0A0\uC9DC",nt(0))}${za("\uD55C\uAD6D \uC2DC\uAC04",V(H.s))}</div>
        <button class="hint" data-act="demo">${i("clock")}<span>\uB808\uC774\uC2F1 \uC704\uCF04\uB4DC\uAC00 \uC2DC\uC791\uB418\uBA74 \uD2B8\uB799\uACFC \uBB34\uB300 \uC0C1\uD669\uC744 \uC9C0\uB3C4\uC5D0 \uBC14\uB85C \uBCF4\uC5EC\uB4DC\uB824\uC694. <b>\uB370\uBAA8 \uC2DC\uACC4\uB85C \uBBF8\uB9AC \uBCF4\uAE30</b></span>${i("next")}</button>
      </div></div>`+Uo(e,!0)}if(e>=je)return`<div class="empty">${kt()}<b>\uB808\uC774\uC2F1 \uC704\uCF04\uB4DC\uAC00 \uB05D\uB0AC\uC5B4\uC694</b>\uB2E4\uC74C \uB808\uC774\uC2F1 \uC704\uCF04\uB4DC\uC5D0\uC11C \uB2E4\uC2DC \uBD88\uC744 \uCF24\uAC8C\uC694.<div class="acts"><button class="btn" data-act="demo">\uB370\uBAA8 \uC2DC\uACC4\uB85C \uB2E4\uC2DC \uBCF4\uAE30</button></div></div>`;let a="",o=pn(e),s=no(e),d=f.seat&&_t["spot:"+f.seat],h=d?d.cov:[],l=`<button class="hint" data-act="tab" data-id="guide">${i("seat")}<span><b>\uC5B4\uB514\uC11C \uBCFC\uC9C0 \uACE0\uB974\uAE30</b> \xB7 \uCD94\uC6D4, \uCD9C\uBC1C, \uBB34\uB300 \uADFC\uCC98 \uAD00\uB78C\uC11D</span>${i("next")}</button>`;if(o&&!we(o)){let H=(e-o.s)/(o.e-o.s)*100;a+=`<div class="sec"><div class="hero live">
      <div class="top">${Gt(o)}<span class="st live">\uC9C4\uD589 \uC911</span></div>
      <div class="ttl">${v(o.title)}</div>
      ${o.note?`<div class="en">${v(o.note)}</div>`:""}
      <div class="main"><div><span class="lbl">\uC885\uB8CC\uAE4C\uC9C0</span><span class="tz">${et((o.e-e)/X)}</span></div>${aa({live:!0,arcs:h,dot:d})}</div>
      <div class="prog" role="progressbar" aria-label="\uC138\uC158 \uC9C4\uD589" aria-valuenow="${Math.round(H)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${H.toFixed(1)}%"></i></div>
      <div class="stats" style="--n:2">${za("\uC9C4\uD589 \uC2DC\uAC04",`${J(o.s)}\u2013${J(o.e)}`,At)}${za("\uD55C\uAD6D \uC2DC\uAC04",`${V(o.s)}\u2013${V(o.e)}`)}</div>
      ${d?`<div class="hint">${i("eye")}<span>\uB0B4 \uC790\uB9AC <b>${v(d.name)}</b>\uC5D0\uC11C\uB294 ${d.turns.map(T=>T+"\uBC88").join("\xB7")} \uCF54\uB108\uAC00 \uBCF4\uC5EC\uC694</span></div>`:l}
    </div></div>`}else if(s){let H=s.day===k(e),T=d&&f.me?Jt(f.me,d):null,ht="";if(d&&H)if(T){let Pe=s.s-(T.m+5)*X;ht=Pe-e<=0?`<div class="hint">${i("walk")}<span><b>\uC9C0\uAE08 \uCD9C\uBC1C\uD558\uBA74 \uB9DE\uCDB0 \uB3C4\uCC29\uD574\uC694</b> \xB7 ${v(d.name)}\uAE4C\uC9C0 \uB3C4\uBCF4 \uC57D ${T.m}\uBD84</span></div>`:`<div class="hint">${i("walk")}<span><b>${J(Pe)} ${At}\uAE4C\uC9C0 \uCD9C\uBC1C</b>\uD558\uBA74 ${v(d.name)}\uC5D0 5\uBD84 \uC5EC\uC720 \uC788\uAC8C \uB3C4\uCC29\uD574\uC694</span></div>`}else ht=`<button class="hint" data-act="place">${i("locate")}<span><b>\uB0B4 \uC704\uCE58 \uC9C0\uC815\uD558\uAE30</b> \xB7 \uC5B8\uC81C \uCD9C\uBC1C\uD560\uC9C0 \uC54C\uB824\uB4DC\uB824\uC694</span>${i("next")}</button>`;else!d&&H&&(ht=l);let yt=f.saved.has(s.id);a+=`<div class="sec"><div class="hero">
      <div class="top">${Gt(s)}<span class="st next">\uB2E4\uC74C</span><span class="sp"></span>${H?"":`<span class="lbl" style="color:var(--text3)">${un(s.day)}</span>`}</div>
      <div class="ttl">${v(s.title)}</div>
      ${s.note?`<div class="en">${v(s.note)}</div>`:""}
      <div class="main"><div><span class="lbl">${Ga(s)?"\uB808\uC774\uC2A4 \uC2DC\uC791":"\uC138\uC158 \uC2DC\uC791"}</span>${Ie(s.s)}</div>${aa({arcs:h,dot:d})}</div>
      <div class="stats" style="--n:2">${za("\uC2DC\uC791\uAE4C\uC9C0",R(s.s,e).replace(" \uB4A4",""))}${za("\uD55C\uAD6D \uC2DC\uAC04",V(s.s))}</div>
      ${ht}
      <div class="acts"><button class="btn ${yt?"":"pri"} flex" data-act="save" data-id="${s.id}" aria-pressed="${yt}">${i(yt?"check":"bell")}${yt?"\uB2F4\uC558\uC5B4\uC694 \xB7 30\uBD84 \uC804 \uC54C\uB9BC":"\uB0B4 \uACC4\uD68D\uC5D0 \uB2F4\uAE30 \xB7 30\uBD84 \uC804 \uC54C\uB9BC"}</button><button class="link" data-act="item" data-id="${s.id}">\uC0C1\uC138</button></div>
    </div></div>`}else a+=`<div class="sec"><div class="empty" style="padding:26px 16px 20px">${kt()}<b>\uC624\uB298 \uD2B8\uB799 \uC77C\uC815\uC774 \uBAA8\uB450 \uB05D\uB0AC\uC5B4\uC694</b>\uBB34\uB300 \uACF5\uC5F0\uC740 \uC544\uB798\uC5D0\uC11C \uC774\uC5B4\uC838\uC694.</div></div>`;let w=Vt.find(H=>f.saved.has(H.id)&&H.e>e&&H.day===k(e)&&H.id!==(o||s||{}).id);if(w){let H=Xe(w),T=f.me&&H?Jt(f.me,H):null,ht=v(va(w));if(Ee(w,e)!=="live"&&T){let yt=w.s-(T.m+5)*X;ht+=yt-e<=0?" \xB7 \uC9C0\uAE08 \uCD9C\uBC1C\uD558\uC138\uC694":` \xB7 ${J(yt)}\uAE4C\uC9C0 \uCD9C\uBC1C`}a+=`<div class="sec">${ee("\uB0B4 \uB2E4\uC74C \uC77C\uC815",'<button data-act="tab" data-id="plan">\uC804\uCCB4 \uBCF4\uAE30</button>')}<div class="grp">${hn(w,e,{meta:ht,nextId:w.id})}</div></div>`}let O=Vt.filter(H=>H.kind==="act"&&Ee(H,e)==="live"),L=H=>f.me?Jt(f.me,_t["stage:"+H.stage]):null;if(O.sort((H,T)=>{let ht=ca(H),yt=ca(T);if(ht!==yt)return ht?1:-1;let Pe=L(H),da=L(T);return Pe&&da?Pe.m-da.m:0}),a+=`<div class="sec">${ee(O.length?"\uC9C0\uAE08 \uBB34\uB300":"\uBB34\uB300",O.length?`${O.length}\uACF3\uC5D0\uC11C \uACF5\uC5F0 \uC911`:"")}`,O.length)a+='<div class="hs" data-keep="live">'+O.map(H=>{let T=_t["stage:"+H.stage],ht=ca(H),yt=L(H),Pe=(e-H.s)/(H.e-H.s)*100;return`<button class="lv${ht?" lock":""}" data-act="sel" data-type="stage" data-id="${H.stage}">
        <div class="hd">${ht?`<span class="zb no">${i("lock")}${jt(T.zone)}</span>`:'<span class="st live">\uC9C4\uD589 \uC911</span>'}<span class="sp"></span><span>${v(T.short||T.name)}</span></div>
        <div class="ar">${v(H.title)}</div>
        <div class="prog"><i style="width:${Pe.toFixed(1)}%"></i></div>
        <div class="ft"><span>\uC885\uB8CC\uAE4C\uC9C0 ${et((H.e-e)/X)}</span><span class="sp"></span>${!ht&&yt?`${i("walk","s")} ${yt.m}\uBD84`:""}</div></button>`}).join("")+"</div>";else{let H=Vt.find(ht=>ht.kind==="act"&&ht.s>e&&ht.day===k(e)),T=H&&H.s<=e+2*Oe;a+=H?T?'<p class="note" style="margin-top:0">\uC9C0\uAE08 \uACF5\uC5F0 \uC911\uC778 \uBB34\uB300\uB294 \uC5C6\uC5B4\uC694.</p>':`<div class="grp">${hn(H,e,{nextId:H.id})}</div>`:'<p class="note" style="margin-top:0">\uC624\uB298 \uB0A8\uC740 \uACF5\uC5F0\uC774 \uC5C6\uC5B4\uC694.</p>'}return a+="</div>",a+Uo(e,!1,[(o||s||{}).id,w&&w.id])}function Uo(e,a,o){let s=a?Le:e,d=Vt.filter(h=>h.s>s&&h.s<=s+(a?864e5:2*Oe)&&!(o||[]).includes(h.id)).slice(0,6);return d.length?`<div class="sec">${ee(a?"\uCCAB\uB0A0 \uC77C\uC815":"2\uC2DC\uAC04 \uC548\uC5D0 \uC2DC\uC791","\uD604\uC9C0 \uC2DC\uAC01")}<div class="grp">${d.map(h=>hn(h,e,{nextId:d[0].id})).join("")}
    <button class="more" data-act="tab" data-id="sched">\uC804\uCCB4 \uC77C\uC815 \uBCF4\uAE30 ${i("next","s")}</button></div></div>`:""}let Fn=p.tl.from,xn=p.tl.to,oo=3.6,_n=104,or=p.tl.names;function Vo(){return x(k($e()),0,ge-1)}function Ho(e,a){let o=k($e());return`<div class="seg" role="tablist" aria-label="\uB0A0\uC9DC">${Zt.map((s,d)=>`<button role="tab" data-act="${a}" data-id="${d}" aria-selected="${d===e}"><span class="dt">${s.d}</span>${s.w}${d===o?'<span class="td" aria-label="\uC624\uB298"></span>':""}</button>`).join("")}</div>`}function sr(e){let a=f.schedDay==null?Vo():f.schedDay,o=[{id:"track"}].concat(p.tl.rows.map(L=>_t["stage:"+L])),s=(xn-Fn)*oo,d=L=>_n+(L-Fn)*oo,h=L=>{let H=K(L);return H.getUTCHours()*60+H.getUTCMinutes()},l=`<div class="tl-hd"><div class="tl-lab"><span class="lbl" style="color:var(--text3)">${At}</span></div>`;for(let L=Fn;L<=xn;L+=60)l+=`<span style="left:${d(L)}px">${String(L/60%24).padStart(2,"0")}:00</span>`;l+="</div>";let w="";o.forEach(L=>{let H=Vt.filter(yt=>yt.day===a&&(L.id==="track"?yt.kind==="track":yt.stage===L.id)),T=L.zone&&be(L.zone)===!1,ht=`<div class="tl-row"><div class="tl-lab" ${L.id!=="track"?`role="button" tabindex="0" data-act="sel" data-type="stage" data-id="${L.id}" aria-label="${v(L.name)} \uC9C0\uB3C4\uC5D0\uC11C \uBCF4\uAE30"`:""}><b>${L.id==="track"?"\uD2B8\uB799":v(or[L.id])}</b>${L.zone!=null?de(L.zone).replace(jt(L.zone),Ue(L.zone)):L.id==="track"?p.tl.trackTag:""}</div>`;for(let yt=Fn;yt<=xn;yt+=30)ht+=`<span class="tl-gl${yt%60?" h":""}" style="left:${d(yt)}px"></span>`;H.forEach(yt=>{let Pe=Ee(yt,e),da=h(yt.s),A=yt.open?Math.min(xn,da+re(yt)):yt.e>D(a,"23:59")?xn:h(yt.e),Bt=Math.max(6,(A-da)*oo-4),zt=f.saved.has(yt.id);ht+=`<button class="blk ${yt.kind==="track"?yt.series:""} ${zt?"saved":""} ${Pe} ${T?"lock":""}" style="left:${d(da)+2}px;width:${Bt}px" data-act="item" data-id="${yt.id}" aria-label="${v(yt.title)} ${yt.open?J(yt.s)+" \uC2DC\uC791, \uB05D\uB098\uB294 \uC2DC\uAC01 \uBBF8\uBC1C\uD45C":J(yt.s)+"\uBD80\uD130 "+J(yt.e)+"\uAE4C\uC9C0"} ${At}${Pe==="live"?", \uC9C4\uD589 \uC911":""}${zt?", \uB0B4 \uACC4\uD68D\uC5D0 \uB2F4\uC74C":""}">
        ${zt?'<svg class="sv" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-star"/></svg>':""}<span class="bi"><b>${v(yt.title)}</b><span class="m">${Pe==="live"?"\uC9C4\uD589 \uC911 \xB7 ":""}${yt.open?J(yt.s)+" \uC2DC\uC791":(yt.approx?"\uC57D ":"")+J(yt.s)+"\u2013"+J(yt.e)}</span></span></button>`}),w+=ht+"</div>"});let O="";if(k(e)===a){let L=h(e);L>=Fn&&L<=xn&&(O=`<span class="nowl" data-t="${J(e)}" style="left:${d(L)}px"></span>`)}return`${Ho(a,"sday")}
    <div class="tl"><div class="tl-sc" data-keep="tl"><div class="tl-in" style="width:${_n+s+24}px">${l}<div style="position:relative">${w}${O}</div></div></div></div>
    ${Ht.map(L=>`<p class="note"><b>${v(L.name)}</b> \xB7 ${L.acts.join(", ")} \xB7 ${L.days} \xB7 \uC2DC\uC791 \uC2DC\uAC01 \uBBF8\uC815, \uD655\uC815\uB418\uBA74 \uC54C\uB824 \uB4DC\uB9B4\uAC8C\uC694</p>`).join("")}
`}let so=[{id:"all",t:"\uC804\uCCB4"},{id:"overtake",t:"\uCD94\uC6D4 \uD3EC\uC778\uD2B8",f:e=>e.tags.includes("overtake")},{id:"start",t:"\uCD9C\uBC1C\xB7\uD53C\uD2B8",f:e=>e.tags.includes("start")},{id:"podium",t:"\uD3EC\uB514\uC6C0",f:e=>e.tags.includes("podium")},{id:"stage",t:"\uBB34\uB300\uC640 \uAC00\uAE4C\uC6B4",sort:e=>Ce(e,pt)[0].w.d},{id:"mrt",t:Pt.near,sort:e=>Ce(e,gt)[0].w.d}].filter(e=>!(e.id==="stage"&&!pt.length)&&!(e.id==="mrt"&&!gt.length));function rr(e){return`<button class="seat-card" data-act="sel" data-type="spot" data-id="${e.id}">${aa({arcs:e.cov,dot:e})}
    <span class="tx"><span class="lbl">\uB0B4 \uC88C\uC11D</span><b>${v(e.name)} ${de(e.zone)}</b><span class="m">${e.turns.map(a=>a+"\uBC88").join("\xB7")} \uCF54\uB108 \xB7 \uC57D ${e.covLen}m \uAD6C\uAC04\uC774 \uBCF4\uC5EC\uC694</span></span>${i("next")}</button>`}function ir(e){let a=so.find(h=>h.id===f.intent)||so[0],o=q.slice();a.f&&(o=o.filter(a.f)),a.sort?o.sort((h,l)=>a.sort(h)-a.sort(l)):o.sort((h,l)=>{let w=be(h.zone)===!1,O=be(l.zone)===!1;return w===O?0:w?1:-1});let s=f.seat&&_t["spot:"+f.seat],d="";return d+=`<div class="sec"><div class="intents" data-keep="intents" role="toolbar" aria-label="\uAD00\uB78C \uBAA9\uC801">${so.map(h=>`<button class="chip" data-act="intent" data-id="${h.id}" aria-pressed="${h.id===a.id}">${h.t}</button>`).join("")}</div></div>`,d+=`<div class="sec" style="margin-top:18px">${ee(a.id==="all"?"\uAD00\uB78C\uC11D":a.t,`${o.length}\uACF3`)}<div class="grp">`+o.map(h=>{let l=be(h.zone)===!1,w=f.me?Jt(f.me,h):null,O="";if(a.id==="stage"){let L=Ce(h,pt)[0];O=`<b>${v(L.o.short||L.o.name)} \uB3C4\uBCF4 ${L.w.m}\uBD84</b> \xB7 `}else if(a.id==="mrt"){let L=Ce(h,gt)[0];O=`<b>${v(L.o.name)}${Pt.suffix} \uB3C4\uBCF4 ${L.w.m}\uBD84</b> \xB7 `}return`<button class="spot${l?" lock":""}" data-act="sel" data-type="spot" data-id="${h.id}">${aa({arcs:h.cov,dot:h})}
      <span class="tx"><span class="nm">${v(h.name)} ${de(h.zone)}${f.seat===h.id?'<span class="st next">\uB0B4 \uC88C\uC11D</span>':""}</span><p>${O}${v(h.desc)}</p></span>
      ${w?`<span class="rt"><b>${w.m}\uBD84</b>\uB3C4\uBCF4</span>`:`<span class="rt tns" aria-label="${h.turns.map(L=>L+"\uBC88").join(", ")} \uCF54\uB108">${h.turns.map(L=>`<i>${L}</i>`).join("")}</span>`}</button>`}).join("")+"</div></div>",f.me||(d+=`<button class="hint" style="margin-top:12px" data-act="place">${i("locate")}<span><b>\uB0B4 \uC704\uCE58 \uC9C0\uC815\uD558\uAE30</b> \xB7 \uAD00\uB78C\uC11D\uAE4C\uC9C0 \uB3C4\uBCF4 \uC2DC\uAC04\uC744 \uD568\uAED8 \uBCF4\uC5EC\uB4DC\uB824\uC694</span>${i("next")}</button>`),d}function lr(e){let a=f.planDay==null?Vo():f.planDay,o=f.seat&&_t["spot:"+f.seat],s=`<div class="sec">${o?rr(o):`<div class="seat-card"><span class="ic">${i("ticket")}</span><span class="tx"><span class="lbl">\uB0B4 \uD2F0\uCF13</span><b>${te()?v(te().name):"\uD2F0\uCF13 \uBBF8\uC120\uD0DD"}</b><span class="m">${te()&&te().zones?"\uC9C0\uC815\uC11D \uC5C6\uC74C \xB7 "+(te().zones.every(l=>typeof l=="number")?"Zone "+te().zones.join("\xB7"):te().zones.map(xe).join("\xB7")):te()&&te().planSub?v(te().planSub):"\uD2F0\uCF13\uC744 \uACE0\uB974\uBA74 \uB4E4\uC5B4\uAC08 \uC218 \uC788\uB294 \uACF3\uC744 \uD45C\uC2DC\uD574\uC694"}</span></span><button class="btn sm ghost" data-act="ticket">\uBCC0\uACBD</button></div>`}</div>`;s+=`<div class="sec" style="margin-top:18px">${Ho(a,"pday")}</div>`;let d=Vt.filter(l=>l.day===a&&f.saved.has(l.id));if(!d.length){let l=Vt.some(w=>w.kind==="track"&&w.series==="f1"&&!f.saved.has(w.id));return s+`<div class="sec" style="margin-top:18px"><div class="empty">${kt()}<b>${nt(a)}\uC5D0 \uB2F4\uC740 \uC77C\uC815\uC774 \uC5C6\uC5B4\uC694</b>\u2606\uB97C \uB20C\uB7EC \uB2F4\uC73C\uBA74 \uC774\uB3D9 \uC2DC\uAC04\uACFC<br>\uACB9\uCE58\uB294 \uC77C\uC815\uC744 \uD568\uAED8 \uCC59\uACA8\uB4DC\uB824\uC694.
      <div class="acts">${l?'<button class="btn pri" data-act="saveF1">F1 \uC138\uC158 \uBAA8\uB450 \uB2F4\uAE30</button>':""}<button class="btn" data-act="tab" data-id="sched">\uC77C\uC815 \uBCF4\uAE30</button></div></div></div>`}s+=`<div class="sec" style="margin-top:22px">${ee(`${d.length}\uAC1C \uC77C\uC815`,"\uD604\uC9C0 \uC2DC\uAC01")}<div class="grp">`;let h=Io(d,e);return d.forEach((l,w)=>{if(w>0){let O=d[w-1],L=(l.s-O.e)/X,H=Xe(O),T=Xe(l),ht=H&&T&&H!==T?Jt(H,T):null,yt,Pe=!1;L<0?(yt=`${i("warn","s")} ${et(-L)} \uACB9\uCCD0\uC694 \xB7 \uD558\uB098\uB97C \uACE8\uB77C\uC57C \uD574\uC694`,Pe=!0):ht&&ht.m>L?(yt=`${i("warn","s")} \uC774\uB3D9 ${ht.m}\uBD84\uC774 \uD544\uC694\uD55C\uB370 ${et(L)}\uBFD0\uC774\uC5D0\uC694`,Pe=!0):ht?yt=`${i("walk","s")} \uC774\uB3D9 ${ht.m}\uBD84${ht.cr?" \xB7 \uD2B8\uB799 \uD6A1\uB2E8 \uD3EC\uD568":""} \xB7 \uC5EC\uC720 ${et(L-ht.m)}`:yt=`${i("clock","s")} ${L?et(L)+" \uC26C\uB294 \uC2DC\uAC04":"\uBC14\uB85C \uC774\uC5B4\uC11C"}`,s+=`<div class="pl-con${Pe?" warn":""}">${yt}</div>`}s+=hn(l,e,{nextId:h})}),s+='</div><p class="note">\uC774\uB3D9 \uC2DC\uAC04\uC740 \uC9C1\uC120 \uAC70\uB9AC \uAE30\uC900 \uC608\uC0C1\uCE58\uC608\uC694.</p></div>',s}function Wo(){return f.stack.length?`<div class="dt-nav"><button class="bk" data-act="back">${i("back")}\uB4A4\uB85C</button></div>`:""}let Za=`<button class="dt-x" data-act="close" aria-label="\uB2EB\uAE30">${i("x")}</button>`,Sn="";function ro(e,a){if(e==null)return"";let o=be(e);if(o===null){let s=p.zoneNote&&p.zoneNote[e];return s?`<div class="acc">${i("ticket")}<span>${s}</span></div>`:""}return o?"":`<div class="acc no">${i("lock")}<span>${xe(e)} \uC785\uC7A5 \uD2F0\uCF13\uC774 \uC788\uC5B4\uC57C \uB4E4\uC5B4\uAC08 \uC218 \uC788\uC5B4\uC694</span></div>`}function vn(e){if(f.me){let a=Jt(f.me,e);return`<button class="tile pri" data-act="route">${i("walk")}\uB3C4\uBCF4 ${a.m}\uBD84<small>${Math.round(a.d)}m \uC9C1\uC120${a.cr?" \xB7 \uD6A1\uB2E8 \uD3EC\uD568":""}</small></button>`}return`<button class="tile" data-act="place">${i("locate")}\uB0B4 \uC704\uCE58<small>\uC9C0\uC815\uD558\uBA74 \uB3C4\uBCF4 \uC2DC\uAC04</small></button>`}function zn(e,a,o,s){let d=Ce(e,a,1)[0];return`<button class="tile" data-act="sel" data-type="${o}" data-id="${d.o.id}">${i(o==="mrt"?Pt.icon||"train":o==="gate"?"gate":"music")}${v(d.o.short||d.o.name)}<small>${s} \xB7 ${d.w.m}\uBD84</small></button>`}function io(e,a,o,s){let d=Ce(e,a,1)[0];return`<button class="gi" data-act="sel" data-type="${s}" data-id="${d.o.id}"><span class="k">${o}</span><span class="v">${v(d.o.short||d.o.name)}${s==="gate"?" \uAC8C\uC774\uD2B8":""}${s==="mrt"?" "+d.o.codes.map(h=>`<span class="mrt-c">${h}</span>`).join(" "):""}<small>\uB3C4\uBCF4 \uC57D ${d.w.m}\uBD84</small></span>${i("next","go")}</button>`}function cr(e,a){if(e.type==="search")return vr(a);if(e.type==="item")return xr(ye[e.id],a);let o=_t[e.type+":"+e.id];return Wo()+{spot:dr,stage:pr,gate:fr,mrt:mr,village:ur,turn:hr}[e.type](o,a)}function dr(e,a){let o=f.seat===e.id,s=pn(a),d=`<div class="pc-hd"><div class="kicker">${i("seat","s")}${e.kind||"\uADF8\uB79C\uB4DC\uC2A4\uD0E0\uB4DC"}${e.zone!=null?" \xB7 "+de(e.zone):""}${o?'<span class="st next">\uB0B4 \uC88C\uC11D</span>':""}</div><h3>${v(e.name)}</h3>${Za}</div>`;return d+=`<div class="tiles" style="--n:2">${vn(e)}<button class="tile" data-act="${o?"unseat":"seat"}" data-id="${e.id}" aria-pressed="${o}">${i(o?"check":"seat")}${o?"\uB0B4 \uC790\uB9AC":"\uB0B4 \uC790\uB9AC\uB85C"}<small>${o?"\uB20C\uB7EC\uC11C \uD574\uC81C":"\uCD9C\uBC1C \uC2DC\uAC01 \uACC4\uC0B0"}</small></button></div>`,n.seatView&&he[e.id]&&(d+=`<button class="btn pri" style="width:100%;margin-top:10px" data-act="seatview" data-id="${e.id}">\uC790\uB9AC\uC5D0\uC11C \uBCF4\uAE30</button>`),d+=ro(e.zone,"\uC774 \uAD6C\uC5ED\uC5D0 \uC785\uC7A5"),d+=`<div class="pc-map">${aa({arcs:e.cov,dot:e,live:!!(s&&!we(s))})}<div class="tx"><span class="lbl">\uBCF4\uC774\uB294 \uAD6C\uAC04 \xB7 \uCD94\uC815</span><b>\uC57D ${e.covLen}m</b><div class="tcs">${e.turns.map(h=>`<button class="tchip" data-act="sel" data-type="turn" data-id="${h}" aria-label="${h}\uBC88 \uCF54\uB108 \uBCF4\uAE30">T${h}</button>`).join("")}</div></div></div>`,d+=`<p class="desc">${v(e.desc)}</p>`,d+=`<div class="sec" style="margin-top:22px">${ee("\uAC00\uB294 \uAE38")}<div class="grp kv">${Mt.length?io(e,Mt,"\uAC8C\uC774\uD2B8","gate"):""}${gt.length?io(e,gt,Pt.short,"mrt"):""}${pt.length?io(e,pt,"\uAC00\uAE4C\uC6B4 \uBB34\uB300","stage"):""}</div></div>`,d+=Sn,d}function pr(e,a){let o=dn(e.id,a),s=`<div class="pc-hd"><div class="kicker">${i("music","s")}\uBB34\uB300${e.zone!=null?" \xB7 "+de(e.zone):""}${o?'<span class="st live">\uC9C4\uD589 \uC911</span>':""}</div><h3>${v(e.name)}</h3>${Za}</div>`;s+=`<div class="tiles">${vn(e)}${Mt.length?zn(e,Mt,"gate","\uAC8C\uC774\uD2B8"):""}${gt.length?zn(e,gt,"mrt",Pt.short):""}</div>`,s+=ro(e.zone),e.desc&&(s+=`<p class="desc">${v(e.desc)}</p>`);let d=$t(e.id);if(d&&(s+=`<div class="sec" style="margin-top:22px">${ee("\uB77C\uC778\uC5C5",d.days)}<div class="grp">${d.acts.map(h=>`<div class="row"><div class="main" style="min-height:54px"><span class="bar"></span><span class="tx"><b>${v(h)}</b><span class="m">${v(d.name)}</span></span><span class="tm" style="font-size:12px;font-weight:600;color:var(--text3)">\uC2DC\uC791 \uC2DC\uAC01 \uBBF8\uC815</span></div></div>`).join("")}</div><p class="note">\uC2DC\uC791 \uC2DC\uAC01\uC774 \uD655\uC815\uB418\uBA74 \uC54C\uB824 \uB4DC\uB9B4\uAC8C\uC694.</p></div>`),!d||Vt.some(h=>h.kind==="act"&&h.stage===e.id)){let h=Vt.filter(L=>L.kind==="act"&&L.stage===e.id),l=Io(h,a),w=k(a);(w<0||w>ge-1?g:[w].concat(g.filter(L=>L>w),g.filter(L=>L<w))).forEach(L=>{let H=h.filter(T=>T.day===L);H.length&&(s+=`<div class="sec" style="margin-top:22px">${ee(nt(L),L===w?"\uC624\uB298, \uD604\uC9C0 \uC2DC\uAC01":L<w?"\uC9C0\uB09C \uACF5\uC5F0":"\uD604\uC9C0 \uC2DC\uAC01")}<div class="grp">${H.map(T=>hn(T,a,{meta:Ee(T,a)==="live"?`\uC885\uB8CC\uAE4C\uC9C0 ${et((T.e-a)/X)}`:T.open?"\uB05D\uB098\uB294 \uC2DC\uAC01 \uBBF8\uBC1C\uD45C":(T.approx?"\uC57D ":"")+et((T.e-T.s)/X),nextId:l,noWalk:!0,noLock:!0})).join("")}</div></div>`)})}return s+Sn}function fr(e,a){let o=`<div class="pc-hd"><div class="kicker">${i("gate","s")}\uC785\uC7A5 \uAC8C\uC774\uD2B8${e.side!=null?` \xB7 <span class="zb">${jt(e.side)} \uCABD</span>`:""}</div><h3>${v(e.gname)} \uAC8C\uC774\uD2B8</h3>${Za}</div>`;o+=`<div class="tiles" style="--n:${gt.length?2:1}">${vn(e)}${gt.length?zn(e,gt,"mrt",Pt.short):""}</div>`;{let d=p.gateDesc(e);d&&(o+=`<p class="desc">${d}</p>`)}let s=Ce(e,q,3);return o+=`<div class="sec" style="margin-top:22px">${ee("\uAC00\uAE4C\uC6B4 \uAD00\uB78C\uC11D")}<div class="grp">${s.map(d=>`<button class="spot${be(d.o.zone)===!1?" lock":""}" data-act="sel" data-type="spot" data-id="${d.o.id}">${aa({arcs:d.o.cov,dot:d.o})}<span class="tx"><span class="nm">${v(d.o.name)} ${de(d.o.zone)}</span><p>${d.o.turns.map(h=>h+"\uBC88").join("\xB7")} \uCF54\uB108</p></span><span class="rt"><b>${d.w.m}\uBD84</b>\uB3C4\uBCF4</span></button>`).join("")}</div></div>`+Sn,o}function mr(e,a){let o=`<div class="pc-hd"><div class="kicker">${i(Pt.icon||"train","s")}${Pt.kicker}${e.codes.length?" \xB7 ":""}${e.codes.map(d=>`<span class="mrt-c">${d}</span>`).join(" ")}</div><h3>${v(e.name)}</h3>${Za}</div>`,s=Ce(e,Mt,2);return o+=`<div class="tiles" style="--n:1">${vn(e)}</div>`,o+=`<div class="sec" style="margin-top:22px">${ee("\uAC00\uAE4C\uC6B4 \uAC8C\uC774\uD2B8")}<div class="grp kv">${s.map(d=>`<button class="gi" data-act="sel" data-type="gate" data-id="${d.o.id}"><span class="k">${d.o.side!=null?jt(d.o.side)+" \uCABD":d.o.n?it(d.o.n)+" \uAC8C\uC774\uD2B8":"\uAC8C\uC774\uD2B8"}</span><span class="v">${v(d.o.gname)} \uAC8C\uC774\uD2B8<small>\uB3C4\uBCF4 \uC57D ${d.w.m}\uBD84</small></span>${i("next","go")}</button>`).join("")}</div></div>`,(e.note||Pt.note)&&(o+=`<p class="note">${v(e.note||Pt.note)}</p>`),o+=Sn,o}function ur(e,a){let o=`<div class="pc-hd"><div class="kicker">${i("village","s")}${v(e.label||p.village.label)}${e.zone!=null?" \xB7 "+de(e.zone):""}</div><h3>${v(e.name)}</h3>${Za}</div>`;return o+=`<div class="tiles">${vn(e)}${pt.length?zn(e,pt,"stage","\uBB34\uB300"):""}${Mt.length?zn(e,Mt,"gate","\uAC8C\uC774\uD2B8"):""}</div>`,o+=ro(e.zone)+(e.desc||p.village.desc?`<p class="desc">${v(e.desc||p.village.desc)}</p>`:"")+Sn,o}function hr(e,a){let o=q.filter(d=>d.turns.includes(e.n)),s=`<div class="pc-hd"><div class="kicker">${i("flag","s")}\uCF54\uB108${e.ot?' \xB7 <span class="st next">\uCD94\uC6D4 \uD3EC\uC778\uD2B8</span>':""}</div><h3>${e.n}\uBC88 \uCF54\uB108</h3>${Za}</div>`;return s+=`<div class="pc-map">${aa({turn:e.n})}<div class="tx"><span class="lbl">\uCD9C\uBC1C\uC120\uC5D0\uC11C</span><b>${(e.s/1e3).toFixed(2)} km</b></div></div>`,s+=`<div class="sec" style="margin-top:22px">${ee("\uC774 \uCF54\uB108\uAC00 \uBCF4\uC774\uB294 \uAD00\uB78C\uC11D",`${o.length}\uACF3`)}`,s+=o.length?`<div class="grp">${o.map(d=>{let h=f.me?Jt(f.me,d):null;return`<button class="spot${be(d.zone)===!1?" lock":""}" data-act="sel" data-type="spot" data-id="${d.id}">${aa({arcs:d.cov,dot:d})}<span class="tx"><span class="nm">${v(d.name)} ${de(d.zone)}</span><p>${v(d.desc)}</p></span><span class="rt">${h?`<b>${h.m}\uBD84</b>\uB3C4\uBCF4`:""}</span></button>`}).join("")}</div>`:`<div class="empty" style="padding:22px 16px">${p.turnEmpty}</div>`,s+"</div>"}function xr(e,a){let o=Ee(e,a),s=Xe(e),d=ca(e),h=f.saved.has(e.id),l=e.kind==="act"?_t["stage:"+e.stage]:null,w=Wo();w+=`<div class="pc-hd"><div class="kicker">${e.kind==="track"?Gt(e):`${i("music","s")}${v(l.short||l.name)}`}${o==="live"?'<span class="st live">\uC9C4\uD589 \uC911</span>':o==="past"?'<span class="st done">\uC885\uB8CC</span>':""}</div><h3>${v(e.title)}</h3>${e.kind==="track"&&e.note?`<p>${v(e.note)}</p>`:""}${Za}</div>`,w+=`<div class="sec" style="margin-top:18px"><div class="hero ${o==="live"?"live":""}" style="padding:16px 18px">
    <div class="main" style="margin-top:0"><div><span class="lbl">${un(e.day)}</span>${e.approx?`<span class="tz"><span style="font-size:.42em;font-weight:600;color:var(--text2);margin:.6em .25em 0 0;letter-spacing:0">\uC57D</span>${J(e.s)}<small>${At}</small></span>`:Ie(e.s)}</div>
      ${e.kind==="track"?aa({live:o==="live",arcs:s?s.cov:[],dot:s}):""}</div>
    ${o==="live"?`<div class="prog"><i style="width:${((a-e.s)/(e.e-e.s)*100).toFixed(1)}%"></i></div>`:""}
    <div class="stats">${za(o==="live"?"\uC885\uB8CC\uAE4C\uC9C0":o==="past"||o==="open"?"\uC0C1\uD0DC":"\uC2DC\uC791\uAE4C\uC9C0",o==="live"?et((e.e-a)/X):o==="past"?"\uC885\uB8CC":o==="open"?"\uC2DC\uC791\uD568":R(e.s,a).replace(" \uB4A4",""))}${e.open?za("\uB05D\uB098\uB294 \uC2DC\uAC01","\uBBF8\uBC1C\uD45C"):za("\uB05D\uB098\uB294 \uC2DC\uAC01",(e.endMax?"\uCD5C\uB300 ":"")+J(e.e),At)}${za("\uD55C\uAD6D \uC2DC\uAC04",`${V(e.s)}`)}</div>
  </div></div>`;let O=e.kind==="act"?`<button class="tile" data-act="sel" data-type="stage" data-id="${l.id}">${i("music")}${v(l.short||l.name)}<small>\uC9C0\uB3C4\uC5D0\uC11C \uBCF4\uAE30</small></button>`:s?`<button class="tile" data-act="sel" data-type="spot" data-id="${s.id}">${i("seat")}${v(s.name)}<small>\uB0B4 \uC790\uB9AC</small></button>`:`<button class="tile" data-act="tab" data-id="guide">${i("seat")}\uC790\uB9AC \uACE0\uB974\uAE30<small>\uAD00\uB78C \uAC00\uC774\uB4DC</small></button>`,L=e.kind==="act"?l:s;w+=`<div class="tiles">${o!=="past"?`<button class="tile ${h?"":"pri"}" data-act="save" data-id="${e.id}" aria-pressed="${h}">${i(h?"check":"bell")}${h?"\uB2F4\uC558\uC5B4\uC694":"\uB0B4 \uACC4\uD68D\uC5D0 \uB2F4\uAE30"}<small>30\uBD84 \uC804 \uC54C\uB9BC</small></button>`:""}${O}${L?vn(L).replace("tile pri","tile"):""}</div>`,d&&(w+=`<div class="acc no">${i("lock")}<span>\uC774 \uBB34\uB300\uB294 ${xe(l.zone)} \uD2F0\uCF13\uC774 \uC788\uC5B4\uC57C \uB4E4\uC5B4\uAC08 \uC218 \uC788\uC5B4\uC694</span></div>`);let H=Vt.filter(T=>T.id!==e.id&&f.saved.has(T.id)&&T.s<e.e&&T.e>e.s);return H.length&&(w+=`<div class="acc warn">${i("warn")}<span>\uB2F4\uC544 \uB454 \uC77C\uC815\uACFC \uC2DC\uAC04\uC774 \uACB9\uCCD0\uC694 \xB7 ${H.map(T=>`<b>${v(T.title)}</b> ${J(T.s)}\u2013${J(T.e)}`).join(", ")}</span></div>`),w}function vr(e){let a=f.q.trim().toLowerCase(),o=`<div class="dt-nav"><button class="bk" data-act="close">${i("back")}\uB2EB\uAE30</button></div>
    <label class="sbox">${i("search")}<input id="q" type="search" placeholder="${v(p.searchPh)}" value="${v(f.q)}" autocomplete="off" enterkeyhint="search" aria-label="\uAC80\uC0C9">${f.q?`<button class="clr" data-act="q" data-id="" aria-label="\uC9C0\uC6B0\uAE30">${i("x","s")}</button>`:""}</label>`;if(!a)return o+`<div class="sgrp">${ee("\uBE60\uB978 \uCC3E\uAE30")}<div class="qchips">${p.quick.map(T=>`<button class="chip" data-act="q" data-id="${v(T)}">${v(T)}</button>`).join("")}</div></div>`;let s=T=>T.toLowerCase().includes(a),d=Vt.filter(T=>s(T.title)||T.en&&s(T.en)),h=[].concat(q.filter(T=>s(T.name)),pt.filter(T=>s(T.name)),Mt.filter(T=>s(T.gname)||s(T.gname+" \uAC8C\uC774\uD2B8")),gt.filter(T=>s(T.name)||T.codes.some(ht=>s(ht))),St.filter(T=>s(T.name)||s(String(T.label||p.village.label).toLowerCase())||s("\uBE4C\uB9AC\uC9C0"))),l=a.match(/^t?(\d{1,2})(번)?( ?코너)?$/),w=l&&_t["turn:"+ +l[1]]?[_t["turn:"+ +l[1]]]:[],O=Ht.map(T=>({b:T,a:T.acts.filter(ht=>s(ht))})).filter(T=>T.a.length);if(!d.length&&!h.length&&!w.length&&!O.length)return o+`<div class="sgrp"><div class="empty">${kt()}<b>\uCC3E\uB294 \uACB0\uACFC\uAC00 \uC5C6\uC5B4\uC694</b>\uC601\uBB38 \uC774\uB984\uC73C\uB85C\uB3C4 \uAC80\uC0C9\uD574 \uBCF4\uC138\uC694.</div></div>`;d.length&&(o+=`<div class="sgrp">${ee("\uC77C\uC815","\uD604\uC9C0 \uC2DC\uAC01")}<div class="grp">${d.slice(0,12).map(T=>hn(T,e,{showDay:!0})).join("")}</div></div>`),O.forEach(({b:T,a:ht})=>{o+=`<div class="sgrp">${ee(v(T.name))}<div class="grp"><button class="spot" data-act="sel" data-type="stage" data-id="${T.stage}"><span class="ic rd">${i("music")}</span><span class="tx"><span class="nm">${ht.map(v).join(", ")}</span><p>${v(T.name)} \xB7 ${T.days} \xB7 \uC2DC\uC791 \uC2DC\uAC01 \uBBF8\uC815</p></span></button></div></div>`});let L={spot:"seat",stage:"music",gate:"gate",mrt:Pt.icon||"train",village:"village"},H={spot:"\uADF8\uB79C\uB4DC\uC2A4\uD0E0\uB4DC",stage:"\uBB34\uB300",gate:"\uAC8C\uC774\uD2B8",mrt:Pt.layer,village:p.village.label,turn:"\uCF54\uB108"};return(h.length||w.length)&&(o+=`<div class="sgrp">${ee("\uC7A5\uC18C")}<div class="grp">${h.concat(w).map(T=>`<button class="spot" data-act="sel" data-type="${T.type}" data-id="${T.id}">${T.type==="spot"?aa({arcs:T.cov,dot:T}):T.type==="turn"?aa({turn:T.n}):`<span class="ic ${T.type==="stage"?"rd":""}">${i(L[T.type])}</span>`}<span class="tx"><span class="nm">${v(T.type==="gate"?T.gname:T.name)}${T.type==="gate"?" \uAC8C\uC774\uD2B8":""}${T.zone?" "+de(T.zone):""}</span><p>${T.type==="spot"&&T.kind?T.kind:H[T.type]}</p></span><span class="rt">${f.me?`<b>${Jt(f.me,T).m}\uBD84</b>\uB3C4\uBCF4`:""}</span></button>`).join("")}</div></div>`),o}ua.addEventListener("input",e=>{e.target.id==="q"&&(f.q=e.target.value,y())});function Ko(e){f.saved.has(e)?f.saved.delete(e):f.saved.add(e),S.set("saved",[...f.saved]);let a=ye[e];if(f.saved.has(e)){let o=Vt.find(s=>s.id!==e&&f.saved.has(s.id)&&s.s<a.e&&s.e>a.s);La(o?"warn":"bell",`<span class="lbl">\uB0B4 \uC77C\uC815</span><b>${v(a.title)} \xB7 \uB2F4\uC558\uC5B4\uC694</b><span>${o?`\uB2F4\uC544 \uB454 \uC77C\uC815\uACFC \uACB9\uCCD0\uC694 \xB7 ${v(o.title)} ${J(o.s)} ${At}`:`${nt(a.day)} ${J(a.s)} ${At} \xB7 30\uBD84 \uC804\uC5D0 \uC54C\uB824\uB4DC\uB824\uC694`}</span>`,`<button class="btn sm ghost" data-act="goplan" data-id="${a.day}">\uBCF4\uAE30</button>`)}mo(),y()}function Go(e){f.detail=null,f.stack=[],f.tab=e,f.sel&&(f.sel=null,Ke(),ta()),f.sheet==="peek"&&ra("half"),y(!0)}function jo(e){let a=e.target.closest("[data-act]");if(!a)return;let o=a.dataset.act,s=a.dataset.id;switch(e.stopPropagation(),o){case"sel":ka(a.dataset.type,s,{});break;case"item":f.sel=null,Ke(),ta(),mn({type:"item",id:s});break;case"save":Ko(s);break;case"tab":ya(),Go(s);break;case"goplan":f.planDay=+s,Ln(),Go("plan");break;case"back":r();break;case"close":f.detail=null,f.stack=[],f.sel=null,Ke(),ta(),y(!0);break;case"intent":f.intent=s,y(!0);break;case"sday":f.schedDay=+s,y(!0);break;case"pday":f.planDay=+s,y(!0);break;case"seat":f.seat=s,S.set("seat",s),Ke(),y(),$n(),La("check",`<span class="lbl">\uB0B4 \uC88C\uC11D</span><b>${v(_t["spot:"+s].name)} \xB7 \uB0B4 \uC790\uB9AC\uB85C \uC9C0\uC815\uD588\uC5B4\uC694</b><span>\uCD9C\uBC1C \uC2DC\uAC01\uACFC \uC774\uB3D9 \uC2DC\uAC04\uC744 \uC774 \uC790\uB9AC \uAE30\uC900\uC73C\uB85C \uACC4\uC0B0\uD574\uC694</span>`);break;case"unseat":f.seat=null,S.set("seat",null),Ke(),y(),$n();break;case"place":Ln(),ya(),An();break;case"route":if(f.sel){let d=_t[f.sel.type+":"+f.sel.id];br([f.me,d])}break;case"ticket":bn();break;case"demo":Un();break;case"seatview":n.seatView(he[s]);break;case"saveF1":{let d=Vt.filter(h=>h.kind==="track"&&h.series==="f1");d.forEach(h=>f.saved.add(h.id)),S.set("saved",[...f.saved]),mo(),y(!0),La("bell",`<span class="lbl">\uB0B4 \uC77C\uC815</span><b>F1 \uC138\uC158 ${d.length}\uAC1C\uB97C \uB2F4\uC558\uC5B4\uC694</b><span>\uC2DC\uC791 30\uBD84 \uC804\uC5D0 \uC54C\uB824\uB4DC\uB824\uC694</span>`);break}case"q":if(f.q=s,y(),!s){let d=c("#q");d&&d.focus()}break}}function br(e){let a=la(),o=1e9,s=1e9,d=-1e9,h=-1e9;e.forEach(O=>{o=Math.min(o,O.x),s=Math.min(s,O.y),d=Math.max(d,O.x),h=Math.max(h,O.y)});let l=70,w=x(Math.min((a.x1-a.x0-l*2)/Math.max(60,d-o),(a.y1-a.y0-l*2)/Math.max(60,h-s)),N.kMin,N.kMax);Me({k:w,tx:(a.x0+a.x1)/2-(o+d)/2*w,ty:(a.y0+a.y1)/2-(s+h)/2*w},!0)}ua.addEventListener("click",jo),c("#toast").addEventListener("click",jo),ua.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&e.target.matches('[role="button"][data-act]')&&(e.preventDefault(),e.target.click())});let lo=0;function La(e,a,o,s){let d=c("#toast");d.innerHTML=`<div class="tst glass"><span class="ti ${e==="clock"?"sg":""}">${i(e,"s")}</span><div class="tx">${a}</div>${o||""}<button class="x" data-x aria-label="\uC54C\uB9BC \uB2EB\uAE30">${i("x","s")}</button></div>`,d.classList.add("on"),clearTimeout(lo),lo=setTimeout(Ln,s||5200),d.querySelector("[data-x]").onclick=Ln}function Ln(){c("#toast").classList.remove("on")}let Qa=c("#modal"),Se=c("#dlg"),Bn=null;function co(e){Vn(),Bn=document.activeElement,Se.innerHTML='<div class="gp"><span></span></div>'+e,Qa.classList.add("on"),Qa.setAttribute("aria-hidden","false"),Se.setAttribute("tabindex","-1"),Se.scrollTop=0,setTimeout(()=>{(Se.querySelector("[autofocus]")||Se).focus({preventScroll:!0})},30)}function ya(){Qa.classList.contains("on")&&(Qa.classList.remove("on"),Qa.setAttribute("aria-hidden","true"),Bn&&Bn.focus&&Bn.focus())}Qa.addEventListener("click",e=>{e.target.matches("[data-close]")&&(f.ticket||In("none"),ya())}),F(document,"keydown",e=>{if(e.key!=="Escape"||!n.active())return;e.stopImmediatePropagation();let a=c("#splash");a&&!a.hidden||(c("#layerpop").classList.contains("on")?Vn():Qa.classList.contains("on")?(f.ticket||In("none"),ya()):f.placing?fn():f.detail?(f.detail=null,f.stack=[],f.sel=null,Ke(),ta(),y(!0)):n.exit())},!0);function bn(e){let a=f.ticket;co(`<h3>${e?"\uC5B4\uB5A4 \uD2F0\uCF13\uC73C\uB85C \uAC00\uC138\uC694?":"\uB0B4 \uD2F0\uCF13"}</h3><p class="sub">${v(p.ticketSub)}</p>
    <div class="grp opts" role="radiogroup" aria-label="\uD2F0\uCF13">${Ma.map(o=>`<button class="opt" role="radio" aria-checked="${a===o.id}" data-tk="${o.id}"><span class="tx"><b>${v(o.name)}${o.zl?` <span class="zb">${o.zl==="ALL"?"ALL ZONES":o.badge||(o.zones&&Nt&&Nt[o.zones[0]]?Nt[o.zones[0]].badge:o.zl.replace("Z","ZONE "))}</span>`:""}</b><span>${v(o.sub)}</span></span><span class="rd"></span></button>`).join("")}</div>
    ${p.ticketNote?`<p class="note">${v(p.ticketNote)}</p>`:""}`),$("[data-tk]",Se).forEach(o=>o.onclick=()=>{$("[data-tk]",Se).forEach(s=>s.setAttribute("aria-checked",String(s===o))),setTimeout(()=>{In(o.dataset.tk),ya()},160)})}function In(e){let a=f.ticket;f.ticket=e,S.set("ticket",e);let o=te();f.seat=o?o.seat:null,S.set("seat",f.seat),$n(),Ke(),y(!0),n.onTicket(o?{id:o.id,name:o.name,zl:o.zl}:null),a!==e&&o&&La("ticket",`<span class="lbl">\uD2F0\uCF13</span><b>${v(o.name)}</b><span>${o.zones?"\uC790\uBB3C\uC1E0\uAC00 \uBD99\uC740 \uACF3\uC740 \uC774 \uD2F0\uCF13\uC73C\uB85C \uB4E4\uC5B4\uAC08 \uC218 \uC5C6\uC5B4\uC694":o.toast||"\uBAA8\uB4E0 \uC7A5\uC18C\uB97C \uC81C\uD55C \uC5C6\uC774 \uBCF4\uC5EC\uC918\uC694"}</span>`)}c("#b-ticket").onclick=()=>bn(),c("#b-ticket-d").onclick=()=>bn();let Yo=p.presets;function Un(){let e=$e(),a=x(k(e),0,ge-1),o=Math.round((e-pe-a*864e5)/X);co(`<h3>\uB370\uBAA8 \uC2DC\uACC4</h3><p class="sub">\uB808\uC774\uC2F1 \uC704\uCF04\uB4DC\uC758 \uC6D0\uD558\uB294 \uC21C\uAC04\uC73C\uB85C \uC774\uB3D9\uD574 \uC9C0\uB3C4\uC640 \uC77C\uC815\uC774 \uC5B4\uB5BB\uAC8C \uBC14\uB00C\uB294\uC9C0 \uBCFC \uC218 \uC788\uC5B4\uC694.</p>
    <div class="big-t"><span class="tz" id="dm-t">${J(e)}<small>${At}</small></span><span class="d" id="dm-d">${nt(a)}</span></div>
    <div class="seg" style="margin-top:16px" role="tablist" aria-label="\uB0A0\uC9DC">${Zt.map((h,l)=>`<button role="tab" aria-selected="${l===a}" data-dd="${l}"><span class="dt">${h.d}</span>${h.w}</button>`).join("")}</div>
    <input class="rng" id="dm-r" type="range" min="${p.demoRange[0]}" max="${p.demoRange[1]}" step="5" value="${x(o,p.demoRange[0],p.demoRange[1])}" aria-label="\uC2DC\uAC01 (${At})">
    <div class="rng-l">${[0,1,2,3].map(h=>{let l=p.demoRange[0]+Math.round((p.demoRange[1]+1-p.demoRange[0])*h/3);return`<span>${String(Math.floor(l/60)).padStart(2,"0")}:${String(l%60).padStart(2,"0")}</span>`}).join("")}</div>
    <div class="sh"><h2>\uBC14\uB85C \uAC00\uAE30</h2></div>
    <div class="pre">${Yo.map((h,l)=>`<button data-pre="${l}"><b>${Zt[h.d].w} ${h.t} <span style="font-size:12px;font-weight:500;color:var(--text3)">${At}</span></b>${v(h.l)}</button>`).join("")}</div>
    <div class="sh"><h2>\uC2DC\uACC4 \uC18D\uB3C4</h2></div>
    <div class="seg" role="tablist" aria-label="\uC2DC\uACC4 \uC18D\uB3C4">${[[0,"\uC815\uC9C0"],[1,"\uC2E4\uC81C \uC18D\uB3C4"],[60,"60\uBC30"]].map(([h,l])=>`<button role="tab" aria-selected="${ke.demo&&ke.speed===h}" data-sp="${h}">${l}</button>`).join("")}</div>
    <div class="acts"><button class="btn flex" data-real>\uC2E4\uC81C \uC2DC\uAC01\uC73C\uB85C</button><button class="btn pri flex" data-close-dlg>\uC644\uB8CC</button></div>`);let s=a,d=()=>{let h=+c("#dm-r",Se).value,l=pe+s*864e5+h*X;ia(l,ke.demo?ke.speed:1,!0),c("#dm-t",Se).innerHTML=`${J(l)}<small>${At}</small>`,c("#dm-d",Se).textContent=nt(s)};c("#dm-r",Se).oninput=d,$("[data-dd]",Se).forEach(h=>h.onclick=()=>{s=+h.dataset.dd,$("[data-dd]",Se).forEach(l=>l.setAttribute("aria-selected",String(l===h))),d()}),$("[data-pre]",Se).forEach(h=>h.onclick=()=>{let l=Yo[+h.dataset.pre];ia(D(l.d,l.t),ke.demo&&ke.speed?ke.speed:1,!0),f.schedDay=null,f.planDay=null,ya(),y(!0)}),$("[data-sp]",Se).forEach(h=>h.onclick=()=>{ia($e(),+h.dataset.sp,!0),$("[data-sp]",Se).forEach(l=>l.setAttribute("aria-selected",String(l===h)))}),c("[data-real]",Se).onclick=()=>{f.schedDay=null,f.planDay=null,ya(),n.setReal()},c("[data-close-dlg]",Se).onclick=ya}c("#clock").onclick=Un,c("#clock-d").onclick=Un;let Xo=()=>{let e=Sa($e());e.it?(f.sel=null,Ke(),ta(),mn({type:"item",id:e.it.id}),!C.matches&&f.sheet!=="full"&&ra("half")):Un()};c("#cap").onclick=Xo,c("#hchip-d").onclick=Xo;function qo(){let e=(n.theme?n.theme():document.documentElement.dataset.theme)==="light"?"light":"dark";co(`<h3>${v(p.info.title)}</h3><p class="sub">${v(p.info.sub)}</p>
    <div class="sh"><h2>\uD654\uBA74 \uD14C\uB9C8</h2></div>
    <div class="seg" role="tablist" aria-label="\uD654\uBA74 \uD14C\uB9C8">${[["dark","\uB2E4\uD06C"],["light","\uB77C\uC774\uD2B8"]].map(([a,o])=>`<button role="tab" aria-selected="${e===a}" data-th="${a}">${o}</button>`).join("")}</div>
    <div class="sh"><h2>\uB370\uC774\uD130\uC640 \uC815\uD655\uB3C4</h2></div>
    <ul class="src grp">
      ${p.info.src.map(([a,o])=>`<li><b>${a}</b>${o}</li>`).join(`
      `)}
    </ul>
    <div class="acts"><button class="btn flex" data-act2="place">${i("locate")}\uB0B4 \uC704\uCE58 \uB2E4\uC2DC \uC9C0\uC815</button><button class="btn flex" data-act2="reset">\uCC98\uC74C \uC0C1\uD0DC\uB85C</button></div>
    <div class="acts" style="margin-top:8px"><button class="btn pri flex" data-close-dlg>\uB2EB\uAE30</button></div>`),$("[data-th]",Se).forEach(a=>a.onclick=()=>{let o=a.dataset.th;n.setTheme(o),$("[data-th]",Se).forEach(s=>s.setAttribute("aria-selected",String(s===a)))}),c('[data-act2="place"]',Se).onclick=()=>{ya(),An()},c('[data-act2="reset"]',Se).onclick=()=>{["ticket","seat","me","saved","layers","clock"].forEach(a=>S.del(a)),f.ticket=null,f.seat=null,f.me=null,f.saved=new Set,f.detail=null,f.stack=[],f.sel=null,f.tab="now",n.onTicket(null),ya(),Ke(),ta(),$n(),y(!0),setTimeout(()=>bn(!0),200)},c("[data-close-dlg]",Se).onclick=ya}c("#b-info").onclick=qo,c("#b-info-d").onclick=qo;function $n(){let e=te(),a=e&&e.zones?e.zl==="ALL"?"ALL":e.zl:"",o=a.length<=4?a:"";c("#b-ticket").innerHTML=`${i("ticket")}${o?`<span class="zt">${o}</span>`:""}`,c("#b-ticket").setAttribute("aria-label","\uB0B4 \uD2F0\uCF13: "+(e?e.name:"\uC120\uD0DD \uC548 \uD568")),c("#b-ticket-d").innerHTML=i("ticket","s"),c("#b-ticket-d").setAttribute("aria-label","\uB0B4 \uD2F0\uCF13: "+(e?e.name:"\uC120\uD0DD \uC548 \uD568"))}let gr=[["spot","\uAD00\uB78C\uC11D","seat"],["stage","\uBB34\uB300","music"],["village",p.village.label,"village"],["mrt",Pt.layer,Pt.icon||"train"],["gate","\uC785\uC7A5 \uAC8C\uC774\uD2B8","gate"],["turn","\uCF54\uB108 \uBC88\uD638","flag"],["amen","\uD3B8\uC758\uC2DC\uC124","wc"]].filter(([e])=>e==="spot"||e==="turn"||e==="amen"?!0:e==="stage"?pt.length:e==="village"?St.length:e==="mrt"?gt.length:Mt.length),yr=p.amenLegend;function Zo(){c("#layerpop").innerHTML='<div class="hd lbl">\uC9C0\uB3C4\uC5D0 \uD45C\uC2DC</div>'+gr.map(([e,a,o])=>`<button class="tg-row" role="switch" data-ly="${e}" aria-checked="${!!f.layers[e]}">${i(o)}${a}<span class="sw"></span></button>`).join("")+(f.layers.amen&&xt&&xt.amen?`<div class="am-lg"><p>\uAC70\uB9AC \uB2E8\uACC4\uB85C \uD655\uB300\uD558\uBA74 \uC9C0\uB3C4\uC5D0 \uBCF4\uC5EC\uC694</p>${yr.map(([e,a])=>`<span>${i(e)}${a}</span>`).join("")}</div>`:"")}c("#layerpop").addEventListener("click",e=>{let a=e.target.closest("[data-ly]");if(!a)return;let o=a.dataset.ly;if(f.layers[o]=f.layers[o]?0:1,S.set("layers",f.layers),a.setAttribute("aria-checked",String(!!f.layers[o])),o==="amen"){Zo(),uo();let s=c('#layerpop [data-ly="amen"]');s&&s.focus()}Ke()});function Vn(){c("#layerpop").classList.remove("on"),c("#b-layers").setAttribute("aria-expanded","false")}c("#b-layers").onclick=e=>{e.stopPropagation();let a=!c("#layerpop").classList.contains("on");c("#layerpop").classList.toggle("on",a),c("#b-layers").setAttribute("aria-expanded",String(a)),uo(),ma()},F(document,"pointerdown",e=>{let a=e.composedPath?e.composedPath()[0]:e.target;c("#layerpop").classList.contains("on")&&!(a.closest&&a.closest("#layerpop,#b-layers"))&&Vn()});let po="",fo=-1,gn=null,Qo="",Jo="",wr=30;function ts(e,a){return a<e.s-wr*X?0:a<e.s?1:a<e.e?2:3}function mo(){let e=$e();gn={},Vt.forEach(a=>gn[a.id]=ts(a,e))}function Hn(e){let a=$e(),o=`<span class="lamp"></span>${ke.demo&&!ke.speed?i("pause","s"):""}<span class="t">${J(a)}</span><span class="z">${At}</span>${ke.demo?'<span class="demo">\uB370\uBAA8</span>':""}`;(o!==Jo||e)&&(Jo=o,["#clock","#clock-d"].forEach(O=>{c(O).innerHTML=o,c(O).setAttribute("aria-label",`${p.tz.name} ${J(a)}, \uD55C\uAD6D \uC2DC\uAC04 ${V(a)}${ke.demo?", \uB370\uBAA8 \uC2DC\uACC4 \uC5F4\uAE30":""}`)}));let s=Sa(a),d=s.state+s.text+s.on;if(d!==Qo||e){Qo=d;let O=s.state==="soon"?"soon":s.state==="live"?"live":"",L=c("#cap");L.className="cap glass "+O,L.innerHTML=`<span class="r1"><b>${v(p.title)}</b></span><span class="r2">${ut(s.on,s.mode,"")}<span>${v(s.text)}</span></span>`,L.setAttribute("aria-label",p.title+", "+s.text);let H=c("#hchip-d");H.className="lchip "+O,H.innerHTML=`${ut(s.on,s.mode,"")}<span>${v(s.text)}</span>`,H.setAttribute("aria-label",s.text+(s.it?", \uC138\uC158 \uC0C1\uC138 \uBCF4\uAE30":""))}{let O=c("#cap"),L=c("#b-exit");O.offsetHeight&&(L.style.height=O.offsetHeight+"px")}let h=pn(a);c("#t-live").style.display=h&&!we(h)?"":"none";let l=Vt.filter(O=>Ee(O,a)==="live"||O.kind==="act"&&O.s>a&&O.s-a<=30*X).map(O=>O.id+Ee(O,a)).join(",");(l!==po||e)&&(po=l,Ke());let w=Math.floor(a/X);(w!==fo||e)&&(fo=w,f.detail&&f.detail.type==="search"||y()),gn?Vt.forEach(O=>{let L=ts(O,a),H=gn[O.id];if(L===H)return;gn[O.id]=L;let T=Xe(O),ht=f.me&&T?Jt(f.me,T):null;L===1&&f.saved.has(O.id)?La("bell",`<span class="lbl">${R(O.s,a)} \uC2DC\uC791</span><b>${v(O.title)}</b><span>${J(O.s)} ${At} \xB7 ${v(va(O))}${ht?" \xB7 \uB3C4\uBCF4 \uC57D "+ht.m+"\uBD84":""}</span>`,O.kind==="act"?`<button class="btn sm ghost" data-act="sel" data-type="stage" data-id="${O.stage}">\uC9C0\uB3C4</button>`:`<button class="btn sm ghost" data-act="item" data-id="${O.id}">\uBCF4\uAE30</button>`,9e3):L===2&&(f.saved.has(O.id)||O.kind==="track"&&O.series==="f1")&&La("clock",`<span class="lbl sg">\uC9C0\uAE08 \uC9C4\uD589 \uC911</span><b>${v(O.title)}</b><span>${v(va(O))}</span>`,`<button class="btn sm ghost" data-act="item" data-id="${O.id}">\uBCF4\uAE30</button>`,9e3)}):mo()}function uo(){let e=c("#layerpop");if(!e.classList.contains("on"))return;let a=se.getBoundingClientRect(),o=c("#ctrl .cgrp").getBoundingClientRect();C.matches?(e.style.bottom="",e.style.top=o.top-a.top+"px"):(e.style.top="",e.style.bottom=a.bottom-o.bottom+"px")}function Cn(){let e=se.getBoundingClientRect();if(N.w=e.width,N.h=e.height,C.matches)["#ctrl","#clock","#scale","#toast","#cm-attr"].forEach(a=>{let o=c(a);o&&(o.style.bottom="",o.style.top="",o.style.right="")});else{let a=window.innerHeight-Ka("peek");c("#ctrl").style.bottom=window.innerHeight-a+14+"px",c("#ctrl").style.top="",c("#clock").style.bottom=window.innerHeight-a+14+"px",c("#scale").style.bottom=window.innerHeight-a+60+"px",c("#scale").style.left="16px",c("#toast").style.top=c("#cap").getBoundingClientRect().bottom+10+"px";let o=c("#cm-attr");o&&(o.style.bottom=window.innerHeight-a+18+"px",o.style.right="74px")}uo(),Wt(),ma()}let ho=0;F(window,"resize",()=>{n.active()&&(clearTimeout(ho),ho=setTimeout(()=>{let[e,a]=wa(N.w/2,N.h/2);Cn(),N.tx=N.w/2-e*N.k,N.ty=N.h/2-a*N.k,sa(),ma()},60))}),C.addEventListener&&F(C,"change",()=>{n.active()&&(Cn(),Ia(!1),y(!0))}),ea.addEventListener("transitionend",e=>{e.target===ea&&ma()}),Ea(),Zo(),$n(),ra("peek"),Cn(),f.me&&c("#b-me").setAttribute("aria-pressed","true"),Ia(!1),Hn(!0),y(!0);let Er=setInterval(()=>Hn(!1),1e3);G.push(()=>clearInterval(Er)),c("#b-exit").onclick=()=>n.exit(),c("#b-exit-d").onclick=()=>n.exit();let xo=0;function kr(){c("#b-exit-d .t").textContent=n.exitLabel(),c("#b-exit").setAttribute("aria-label",n.exitAria()),c("#b-exit-d").setAttribute("aria-label",n.exitAria()),Cn(),xo?sa():Ia(!1),Hn(!0),y(),ma(),!xo&&!f.ticket&&setTimeout(()=>bn(!0),300),xo++}function Ar(){G.splice(0).forEach(e=>{try{e()}catch{}}),fa&&cancelAnimationFrame(fa.raf),clearTimeout(oa._t),clearTimeout(lo),clearTimeout(ho),clearTimeout(Je._st),window.__gantry&&window.__gantry.S===f&&delete window.__gantry}let Tr={enter:kr,closeOverlays(){Vn(),ya()},destroy:Ar,S:f,tk:te,id:p.id,V:N,go:Me,fit:Ia,select:ka,clearSel:Mn,layout:Cn,w2s:Qe,s2w:wa,setSheet:ra,STAND_OF:he};return window.__gantry={S:f,V:N,setClock:ia,tm:D,select:ka,fit:Ia,openTicket:bn,pickTicket:In,setSheet:ra,toggleSave:Ko,setMe:Tn,now:$e,renderSheet:y,heroState:Sa},Tr}var Sr=`<svg width="0" height="0" style="position:absolute" aria-hidden="true">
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
</div>`,On=n=>String(n).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[m]);function Ns(n){let m=n.markup;return Sr.replace('aria-label="\uC2F1\uAC00\uD3EC\uB974 \uB9C8\uB9AC\uB098 \uBCA0\uC774 \uC2A4\uD2B8\uB9AC\uD2B8 \uC11C\uD0B7 \uC9C0\uB3C4"',`aria-label="${On(m.aria)}"`).replace("<h1>\uC2F1\uAC00\uD3EC\uB974 \uADF8\uB791\uD504\uB9AC</h1>",`<h1>${On(n.title)}</h1>`).replace('<span class="rd">R17</span></span><span>\uB9C8\uB9AC\uB098 \uBCA0\uC774 \uC2A4\uD2B8\uB9AC\uD2B8 \uC11C\uD0B7</span>',`<span class="rd">${On(n.round)}</span></span><span>${On(m.circuit)}</span>`).replace('<span class="tnum">10.09\u201311</span>',`<span class="tnum">${On(m.dates)}</span>`)}var _s={track:{pts:[[1629.8,527.7],[1608.7,376.6],[1598.9,257.6],[1595.3,243.5],[1588.9,234.6],[1576.4,229.7],[1552.2,232],[1532.8,226.7],[1509.8,215.4],[1499.8,207],[1494.2,199.4],[1488.4,191.8],[1477.7,179.6],[1468,177],[1457.4,178],[1444.7,190.7],[1435.4,211.9],[1430.1,265.5],[1430.1,289.6],[1433.2,308.4],[1439,323.8],[1447.6,342.3],[1479.2,429.5],[1489.6,483.4],[1492.4,523.1],[1490,539.8],[1480.3,557.4],[1465.2,568],[1446.8,576.5],[1432.7,579.3],[1068.5,558],[1039.2,552.5],[997.1,536.5],[738.9,388.1],[730,382.9],[714.5,376.1],[705.9,379.2],[697,392.3],[648.5,473.9],[612.2,544.5],[605.9,556.4],[599.1,558.1],[590.8,553.9],[498.8,458],[476.4,442.5],[458.7,431.7],[438.7,435.7],[432.7,440.5],[418.1,453.9],[402.5,482.2],[314.7,638.9],[246.5,760.2],[229.6,788.8],[230.3,804],[233,821.2],[239.1,833.5],[255.7,848.1],[277.3,863.1],[294.9,874.3],[315.4,881.3],[326.5,885],[329.6,892.6],[323.6,904.5],[321.2,914.8],[320,928.3],[328.5,957.1],[337,969],[350.7,982.1],[372.6,1002.2],[416.7,1037.3],[426,1046.5],[434.7,1065.2],[446.4,1081.6],[458.1,1096.3],[462.8,1098.2],[472.9,1098.4],[481.1,1096.6],[488,1091.6],[491.7,1086.9],[494.5,1081.6],[544.4,828.4],[568.7,702.6],[578.4,661],[596.7,605.5],[603.1,599.3],[612.8,592.9],[625.7,590.6],[636,592.2],[643.3,598],[686.7,634.8],[788.2,723.4],[813.1,735.6],[837.4,742.2],[872,746.3],[1158.1,761.4],[1259.7,767.2],[1279.6,767.6],[1298.9,768.9],[1302.4,774.7],[1301.9,785.7],[1302.9,804.3],[1310.1,823.1],[1318.8,832.5],[1329.8,839.1],[1347.3,843.7],[1485.1,858.3],[1574.4,863.1],[1593.8,864.1],[1602.3,863.1],[1608.9,859.9],[1615.3,851.2],[1650.6,797.7],[1658.2,785.6],[1661,771.8],[1658.2,743.8],[1629.8,527.7]],L:4930.9,W:1948,H:1659,turns:{"1":288.9,"2":405.5,"3":476.9,"4":786.8,"5":862.2,"6":1325.5,"7":1669.2,"8":1879.4,"9":2101.8,"10":2511.2,"11":2668.8,"12":2765,"13":2935.9,"14":3488.5,"15":3714.9,"16":4224,"17":4288.5,"18":4580.7,"19":4663.6}},bm:{water:"M1697.2 25.2l-48 0 2.8-27.1-33.4-1.8-2.4-16 0-20.8 8.3-78.8 35.8-105.6 15.6-30.2 21.3-30zM-612.5 -494.9l0-45 16.7-21.2 1.2-16.1 9-21.9-0.6-6.5-7.8-13.1 4.8-11.2 29.2-20.2 3-14.8 6-3.6 10.7 0.6 3 1.8 1.2 4.7-11.3 33.2-46 89-2.4 13.6-13.1 7.2-3 4.1 0 19zM-576.1 -606.8l9.6-3 0-8.9-3.6-5.3 6.6-6.5-1.8-3-13.2 0-8.9 5.3-4.2 7.8 0.6 2.9 10.7 4.2 1.2 3.5zM610.8 -756.2l-7.8-17.8 74.1-26.7 22.6-11.3 40.6-35 13.8 11.9-35.8 32-20.9 12.5-24.5 10.6zM803.9 -884.9l-29.5 29.6-13.2-12.4 17.1-17.2zM1058.6 -275.9l2.9 7.7-0.6 8.3-8.3 14.2-6.6 4.2-8.3 1.2-7.8-1.2-8.4-4.8 32.3-36.1zM93.2 -42.8l15.5-19 50.2 40.9-15.6 18.4zM-577.9 -300.8l12 3.5 3.6 6-4.2 2.9-13.8-0.5-4.7-4.2 1.2-3.6zM1456.8 1531.6l-3 19 2.4 49.2 17.3 0 23.3-4.1 19.1-6.6 5.3 13.7-23.2 2.3-20.9 7.7-0.6 5.4-28.7 19-13.7 20.7-6 37.4 3 47.4-11.9-1.8-3.6-29.6-6-10.1-8.4-0.6-17.9 14.2-14.9 19-14.3 23.2-10.8 24.9-7.7 34.9 3.6 8.3 5.9 1.8 21.5 0 15.5-4.1 1.2 5.9-13.7 3-10.7 7.1-6.6 10.1-1.2 17.8 6 20.1-4.8 3-7.8-22.5-1.8-32.1-8.3-4.7-16.1 3.5-19.1 12.5-16.2 19.6-5.9 14.2-0.6 41.5-4.8 5.9-40.6 21.4-1.2 4.1-6 2.4-3 4.8-3.5 28.4-6 11.3-23.3 14.8-7.2 7.1-2.9 32.6-9.6 17.8 2.4 20.8 7.8 5.3-4.8 7.1-11.4-7.7-1.8-20.7-1.7-1.2-10.2 5.3-7.2-4.7 84.2-129.9 73.5-121.6 43.5-77.6 30.5-64.7 53.7-136.4 28.1-123.3 10.7-64.7 4.2-40.9 7.8 1.2 4.7-79.5 0-47.4 12.6 4.2 0 55.1-3.6 73 4.8 14.2 16.7 20.7 40 29.1 27.4 14.2-4.1 4.2 11.9 7.1-3.6 9.5 6.6 1.8 0 4.1-26.9 3 1.2 4.1-17.3 4.8-41.2 19-29.2 23.1-10.8 15.4-7.2 18.4zM1485.4 1449.2l18.5-16 0.6-6.6-8.9-13-6-3-6.6 3.6-4.7 9.5-4.8 17.8 0.6 4.7 4.2 3zM1419.7 1644.9l-6.5 2.3-1.2 5.4 6 7.7 2.9 0.6 3-0.6 4.2-5.9 1.8-6-3.6-4.1zM1037.1 1292l-19.7 13.7-29.9 24.3-7.8 10.1-13.7 24.9-6 18.4-1.1 21.3-4.2 17.8-46.6 69.4-9.5 9.5-26.9 18.3-10.2 10.1-16.1 23.7-6.5 6.6-9.6 7.1-7.8 1.8-7.7 0-3.6 5.3 4.2 3-14.9 23.1 2.9 1.8 6-6.5 4.2-1.8 4.8-0.6 4.7 1.8 4.8 5.3 1.2 4.1-0.6 8.9-1.2 4.8-9.5 15.4-10.2 11.3-11.3 10.1-35.8 53.3-0.6 7.7-3 7.7-10.2 16.6-8.9 10.1-3.6 0.6-2.4-1.8-1.8-5.3-1.2 0 3 14.8-4.2 0.6 1.8 10.7-1.2 3-9.5 13-8.4 7.7-11.3 7.1-128.4-82.4 31.6-48-20.3-12.5-16.7-75.3-75.8 14.8-19.7-12.4-31.6 48-53.2-32.6 5.4-8.3 3.6 0.6 3-1.2 6.5-11.3 4.8 2.4 0 6.5 4.8 1.2 0.6-28.4-1.2-7.2 68.1 3.6 2.9-58.7-25-1.2-1.8 30.8-26.9-1.2 1.8-35.5 51.9 2.3 3-49.2-37.6-1.8 2.4-37.3 31.6 1.2-0.6 6.5 11.4 0.6 2.4-48.1-49.6-3.5 0.6-10.1-1.8-0.6 0-2.4 6.6 0 0.6-11.8 4.8 0 1.2-20.2-4.8 0 0-4.7 11.9 0.6 1.8-16-11.3-0.6 0.6-9.5 4.1 0 0.6-7.7 34.7-4.2 55.5-155.4 1.8 0-0.6 4.2 3.6 0.6 16.1-32.6-8.4-6.5-3.5-32.1 10.1-2.9 15.5 13.6 7.8-7.7-17.3-15.4-61.5 21.9 37-224.7 17.9 4.7 43.6-3 80.6 3 5.4 7.1-3 4.2 8.3 6.5 13.8 5.9 8.3 0.6 7.8-0.6 7.1-1.8 7.2-3.5 4.8-3.6-1.8-4.1 7.2-7.1 111 5.3 17.3 11.9 6 13.6 16.1 29.7 20.9 32.6 13.1 15.4 37.6 23.1 52.6 3 156.4-7.7 3-103.8 3-3.6 116.4 7.7 115.8 3 170.8 10.1 43.5-2.4 53.8-35.6 1.6-2.2 0-344.5-36.9-270-4.7-44.5-10.2-51.6-5.9-17.2-3-18.9 8.9-58.2-20.9-13.6 3-3.6 20.3 12.5 1.4-13.5 48 0 0 1224.3-20.7-7.6-181.5-45-12.6-4.2-25-15.4-87.2-27.9-80-17.2-100.3-30.8 3-9.5-40-13.1-1.2 4.8-23.9-8.3-14.9-3-13.7 0.6-16.2 3-26.2 13-19.1 20.8-7.8 14.2-4.8 13.7-1.8 13.6 0.6 15.4 3 14.8 7.2 13.1 8.9 11.8 3.6 7.8 3.6 15.4-4.8 32.6-6.5 16zM-612.5 586.6l2.4 1.5 53.7 56.4 17.3 13-1.2 22.5 1.8 23.8 6 21.9 14.3 39.7 7.2 7.7 13.1 7.7 22.7 0 1.2-3.5 12-3.6 42.9-19.5 29.3-19.6 28.1-24.3 44.1-7.7 79.4 1.7 44.8 7.8 77 24.9 22.7 14.2-2.4 4.7 40 24.4 3-4.8 65.7 40.9 10.7 14.3 1.2 12.4 34.1 39.7 44.7 62.9-3 1.8 60.9 71.7 43 59.3 15 15.5 20.2 5.3 16.2 0.6 17.9-6.5 34.6-22 68.7-79.4 10.1-15.5 0-12.4 41.2-76.5 14.3-2.4-1.2-4.7 2.4-0.6-0.6-4.2 2.4-0.6-1.2-6.5 7.8-1.2-1.2-4.7 3-0.6-0.6-4.2 3-0.6-1.2-7.1 10.7-1.7-1.2-6 4.2-0.6-0.6-3.5 38.8-6.6 13.1 0.6 31.1 6.6-37 224.7-62.1-45.6 2.4-13.7 12.5-22.5-4.8-4.2-4.7 3-17.9 19.6-12.6 1.2-10.7 3.5 1.2 8.3-3.6 5.9 5.4 7.7-50.2 46.3-26.3 38 1.8 3.5-8.9 8.3-11.4 7.7 4.8 7.7-18.5 10.7 0.6 3-39.4 21.3-0.6-1.8-31.7 16.6-25.6 4.2 0 3-90.8-14.3-35.2-11.2-56.1-62.3-17.9-32.6-14.4-38-4.1-23.1-1.8-32 5.9-49.2-20.8-86-47.2-34.4-87.8-40.3-59.7-19-5.3 4.1-26.3-6.5-21.5-2.4-19.1 1.8-23.3 7.7-69.2 33.2-35.9 14.9-49.5 18.3-16.7 11.3-22.7-5.9-39.4-22.6-19.1-18.3-19.1-32.7-7.8-16-7.2-23.1-2.4-11.3 0.6-20.1 3-27.3-2.4-19-13.1-8zM583.3 412.6l4.2-7.1 8.4 5.3-5.4 8.3-6 0-4.8 3-21.4-13.7 0-5.3-3-4.7 5.9-8.9 8.4 5.3-4.8 6.5zM1047.2 215.1l-8.3-1.8-6-3.5-6.6-7.7-1.8-8.3 0.6-8.3 1.8-4.8 3.6-4.7 7.2-5.4 10.1-2.3 7.8 1.2 8.9 5.3 6 8.9 1.2 10.1-2.4 8.3-6.6 8.3-7.1 3.5zM569.6 376.4l6 0.6 4.7-3 20.9 12.5 0 5.9 2.4 5.4-4.7 8.9-8.4-5.4 4.2-7.1-17.9-10.7-4.2 6-8.4-4.8zM1429.3 2156.6l38.8-59.8 4.8 2.9-36 56.9zM1269.6 2156.6l-15.2 0-74.7-47.4 4.8-7.1zM1626.3 1868.4l-4.2-2.9 15.6-17.2-31.1-4.2 0-3.5 38.2 0.6 52.4-43.3 0 6.8-50 41.8zM1612.6 1874.4l4.8 3.5-38.8 56.4-100.3 156.5-4.8-2.9 103.9-161.9zM1514.7 1704.2l5.9 11.2-23.2 16.6-22.1 9.5-0.6-5.3 18.5-8.9 13.7-12.5zM1022.7 1379.2l8.4 3 3.6 7.7-2.4 7.7-7.2 4.1-7.7-2.3-4.8-7.2 2.4-8.8 3.6-2.4zM1135 1134.3l4.2-11.3 1.1-11.8 10.8 17.2zM1083.6 1101.1l12-3.6 10.7 0 10.8 1.8 9.5 3 1.2 3.5-10.7-1.8-6 1.8 0.6 2.4-4.8 4.1-8.3 4.8-10.2-4.8-9.5-2.3 2.9 4.7 0.6 4.2-1.2 2.3-2.9 14.9-7.8 1.2-16.7-15.5 9.5-9.5 9-6.5 8.9-4.1 1.2 1.2-1.8 5.9 1.8 0.6 2.4-6.5zM275.9 922.6l3-0.6 1.1 3.5-7.1 8.3-3 0-0.6-1.1 0.6-2.4zM603.6 667l3 1.8-4.8 9.5-1.2 13-5.3 0 2.4-12.5zM352.9 245.9l0 6-1.8 4.1-5.4 6-5.4 2.3zM1281.2 1994.8l6 3.5-0.6 4.8-6.6 1.1-2.3-5.9zM1063.3 1147.9l0.6 7.7 4.2 5.4 7.2 2.9 7.1-2.3 7.2-6.6 25.7-16 5.3 3.6 4.8 7.1-11.9 6.5-38.2 37.4-4.8 11.8-10.8-8.8-6.5-7.8-3.6-7.1 3-1.8-1.8-5.9-1.8 0.6 0.6 4.2-1.8 0.6-4.2-13.7 0-9.5 2.4-19.5 6.6-10.1 13.7 14.2zM1120 1118.9l3.6-1.8 7.8 1.2-1.2 14.2-1.8 5.3-7.2-0.5-4.7 2.3-1.2-0.6 1.8-2.3-5.4-8.3zM-401.1 1024l5.3 4.7-55.5 65.3-5.4-5.4zM-476.4 1125.4l-68.6 78.9-6-4.8 68.7-79.4zM1236.5 1790.2l4.7 1.7-3.5 6.6 0 10.6-7.2-1.7-6 7.1 0 2.9-5.3-0.6-0.6 3.6-5.4 0.6-1.2 5.3 2.4 6 3.6 1.7 13.1-7.1 3.6-6.5 2.4 0 1.2 3-2.4 4.1-2.4-0.6-0.6 4.8 2.4 1.2-7.8 8.3-2.4-0.6-7.1 5.9-7.2 0.6-1.2 3 3 0.5-5.4 2.4-0.6 3-4.2-4.2-4.7 1.8-1.8 1.8 1.2 2.4-4.2 0.6-3.6 5.9-2.4-1.2 7.8-16-0.6-3 5.9-5.3 9-19 7.2-8.3 7.1-0.6 3-5.9 3.6-0.6 1.2-4.2-2.4-0.6 3-2.3zM-205.3 1664.4l-6-1.1 1.2-5.4 6 0.6 0.6 4.2zM-56.7 1212l9.6 4.7-3 6.5-10.2-4.7zM533.2 206.2l-1.8 0.6-3-1.8 0.6-4.1 3.6-0.6 1.8 1.2 0.6 1.8zM1696.3 25.2l0-310.3 19-26.4 59.1-58.1 35.8-29.6 34-23.2 25.7-21.9 23.3-14.3 30.4-30.8 12.6 11.9 4.7-4.8-13.1-11.8 29.9-35 31-7.1 4.8 3.5 6.5-2.3 24.5-43.9-2.4-8.3-10.7-5.4-3.6-16.6 8.4-21.3 5.3-35.6-0.6-40.9-4.1-22 67.4-20.7 1.2 53.9 6-0.5-1.2-65.3-61.5-94.9-21.5-10.6-1.8 4.7 16.1 7.1-18.5 10.1-25-1.8-54.4-17.8-17.7-20.1 297.6 0 19.8 32.6 152.3-14.2 128.9 26.5 0 30.7-5.3 11 5.3 82.4 0 411.4-93.7-0.5 16.7 35 42.4 1.8 13.1 29.7-130.1 44.4-110.5 16.6-235.8 2.4 0-29-16.7-14.3-17.3-8.3-20.9-5.3-35.8 3.5-17.9 8.3-20.3 15.5-13.8 17.7-7.7 20.8-12 45.1-8.9 52.8-3 46.2 1.6 47.3zM2504.5 2156.6l-29.1 0 22.6-39.7 6.5-25.5 0-157.3-8.9-27.7-46-94.3-10.7 3.6-3.6-4.8 7.1-23.1-0.6-19.6 62.7-46.2zM1696.3 847.4l26.7-48.2 4.8-66.4-31.5-229.9 0-478.6 137.6 0 5 50.9 8.3 48.6 50.8 212.9 21.5 68.2 59.1 164.8 54.9 124 59.7 122.7 71 124.6 74.1 116.8 92.5 129.9 99.7 122.7 74 79.3 0 332.3-57.9 42.7-10.7-14.3-4.2 2.4-81.2-116.2-22.7 17.8-90.7-81.9-8.4 11.9-14.3-9.5 8.9-10.1-151.6-115.6-13.7-0.6-8.4-3-34.6-27.9-34.1-17.7-28-19-29.3-14.3-177.9-99.6-49.4-18.4zM2486 1325.2l18.5 15.9 0 11.3-17.9-18.9zM2331.4 1722.6l10.7 2.3 6.6 4.8 8.4 7.7 7.7 11.8 1.8 16.6-4.8 5.4-10.1 0-18.5-19-7.2-20.7 3-6zM1696.3 1797.7l36.9-30.1 10.1-1.2 34.7-25.5 26.8 1.2 8.4-2.9 0 4.7-10.8 3-26.8 1.8-4.8 2.9-3 6.5-22.7 11.9-9.5 1.8-39.3 32.9zM1848.4 1528l3.6-3.5 17.9 4.7 14.9-1.7 11.4-7.2 0-7.7 3 0 9.5 7.7 13.7 3.6 4.2-11.9 21.5 36.8-10.1 7.7-3-7.1-7.8-4.7-12.5 0.5-7.2 4.2-1.8 7.1-6.5 1.8 1.1-7.7-8.3-4.8-13.7 0-14.4 8.9-6.5-14.8zM2047.8 1569.6l7.2-11.9 11.3-10.1 11.4-2.9 7.7 4.1 6.6 8.9 0 5.9-3.6 4.2-10.7 2.4 4.1 13.6-2.3 7.1-4.8 5.3-15.5 7.2-0.6 6.5-21.5 24.3-9 6.5-7.2 1.8-6.5-8.3 3-10.7 14.3-21.3-0.6-6zM1856.8 1732l-0.6-4.1 70.4-8.9 9-3 8.3-13-0.6-24.9-7.1-45.7 1.2-9.5 12.5-17.2 28.7-19.5-5.4-19-7.8-7.1-15.5-5.4 2.4-4.1 19.1 4.7 6-3.5 34-34.4 18.5-24.3-20.9-24.4-32.2-4.7 0.6-11.9 17.9-17.2 34 22 1.2 5.3-9.6 12.5 4.8 7.1 8.4 5.9 23.9-39.1 13.7 0.6-17.3 27.3-7.2 17.2-1.8 14.2-16.1 10.1-6 7.1-3 14.8-5.3 10.1-25.1 10.1 1.8 10.1 10.7 14.8-1.2 3.5-54.3 29.7-3.6 10.1 5.4 57.5-3.6 33.2-5.3 4.2-54.4 4.1zM1821.5 1487.1l1.8-1.2 1.2 3 1.2 20.2 14.3 7.7 1.8-1.2-2.9-9.5 0-19.6 2.9 20.8 7.2 14.8-4.8 3.6-22.1-14.8zM1871.7 1491.3l7.2 2.9-0.6 4.8-6.6-1.2-1.8-5.3zM1814.4 1473.5l3.6-2.4 2.3 3.6 1.2 8.3-1.7 1.2zM2272.9 1641.3l9.5 7.7 3 7.1 3.6 19.6 7.2 8.3-3 8.3-17.9-27.3 0.6-16zM2146.9 751.2l8.4-0.6 1.2 3.6-9.6 9.5 1.2 10.6-10.1 4.2-0.6 5.3 7.7 13.7-1.2 4.7 3 5.9 6.6 6.6 0 2.9-6.6 3-3.6-2.4-1.2-8.9-7.7-10.7-0.6-7.7-6-5.3-0.6-7.7 6-7.1 3-10.7 7.1-0.6 1.2-4.7zM2220.3 416.7l3.6-6.5 9.6-4.1 23.9 0 7.1 3.5 4.2 5.4-0.6 77.1-5.4 6.5-11.3 2.3-12.5-2.3-8.4-9.5-7.8-15.4zM2358.3 514l9.5-1.2 57.3 29.7 6.6 5.9 7.2 16-2.4 13-6.6 4.8-13.1-3-20.3-14.8-28.7-2.4-13.1-8.3-5.4-10.1-1.2-12.4 4.2-11.9zM2504.5 473.8l-5.9-8.4 0-7.7 5.9-8.6zM2273.5 464.8l-1.8-3 22.7 0 13.1-5.9 18.5 0 6.6 5.3 23.9 52.2-5.4-3.6-20.3-45-16.1-6.6-19.7 6.6z",pit:[[1484.8,862.1],[1530.8,859.1],[1592.3,857.3],[1600,856.2],[1606,853.2],[1610.8,848.5],[1643,798],[1647.2,789.7],[1650.2,777.9],[1651.4,765.4],[1598.9,372.9],[1596.5,337.9],[1586.9,272],[1583.9,263.1],[1576.2,254.8],[1570.2,250.7],[1561.8,247.7],[1539.7,243.6],[1530.2,239.4],[1508.1,224],[1507.5,218.7]],exits:[[-492,-335],[-307,-223],[-447,-268],[-496,-390],[-434,-310],[-521,-343],[339,-775],[401,-852],[195,-29],[79,-46],[105,-112],[72,-113],[14,-184],[705,-415],[753,-467],[708,-512],[1626,-347],[1577,-392],[153,-302],[-6,-117],[835,-284],[889,-310],[837,-259],[-380,1056],[-405,965],[-276,821],[-252,804],[-243,768],[-302,777],[-309,803],[-570,1261],[-450,1353],[-549,1302],[-386,1409],[-213,1518],[-235,1983],[-265,2132],[-280,2077],[279,377],[392,365],[412,388],[109,46],[216,407],[213,1505],[228,1318],[213,1558],[164,1545],[187,1259],[233,1251],[185,1433],[241,1414],[356,1842],[222,1385],[-94,1614],[251,1523],[411,1877],[716,411],[758,372],[633,283],[669,390],[719,421],[746,398],[579,295],[1002,1669],[1059,1672],[1245,539],[1174,289],[1199,265],[1279,1613],[1110,1532],[1159,1526],[1094,1498],[-566,409],[-588,448],[-592,1714],[-524,1721],[-138,1519],[-73,1537],[437,1278],[328,1820],[250,1347],[196,1333],[190,1401],[-76,1574],[171,2084],[386,1852],[69,2078],[158,2153],[256,2118],[342,1891],[39,2055],[278,2151],[382,1917],[308,1875],[255,1945],[624,621],[583,526],[558,560],[642,576],[616,579],[568,2150],[1223,541],[2166,1737],[2136,1783],[2108,1870],[1962,2026]],shore:"",green:"",pier:"",deck:"",b0:"",b1:"",b2:"",roads:{},rbridge:{}},evt:{zones:{z1:"M1504.4 -384.2l-19.9 19.6-8.1 1.5-73.9 73.4 42.3 77.8 1.1 29.2-1.9 7.4-10.6 11.2-6.7-1.2-24.5-48.3-4.1-1.3-42.5 50.1-0.1 6.5 22.3 44.4 43.3-51.5 5.9 1.6 11.7 25.8 4.3 0.3 6.2-6.4 5.7-1.1 6.3 11.1-1.9 7.4-6.7 7.6-5.7 1.2-3.3-3.2-2 27.9-5.3 8.4-0.9 6.6 4.3 1.2 2.1 6.4-5.5 73-6.3 10.2-12.7 7.9 0.5 47-15.7 31.3 6.2 79-3 39.7 8.9 82.1-1.4 16.1-3.4 8.7-7.5 15-8.5 11.8 5.4 16-2.1-12.8 2.3-10.7 8.1-11.5 7.1-14.6 5.2-2 12.7 33.2 8.4 16.2 7.6 7.1 5 16.8 12-18.1 6.2 3.7 16.3 47.6 12.3 74.7 12.9-38.2-4.7-1.7-0.5-16.7-4.7-1.2-1.5-34.4 2.7-15.3 4.3 2.3 10.7-35.3 9.5-18.2-6.7-6.9-2.4-15.1 4.7-20.5 6.4 1.4 4.8 9.7 0.8 12.8-3.6 13.1 8.6-10.5 9.4-20.2 15.3 4.7 3.8 5-0.3 10.1-3.4 7.2 4 9.1-3.2 12.3-17.2 39.3-31.1 81.8-8.3 17.9-7.1 10.8-3.1 1.1 0.1 12.4 2.5 7.8-2.5 12.5 6.7-5.6 1.5-12 7.3-10.3 2.4-8.5 18.2-35.4 30.3-70.6 10.3-20.2 9.1-9.5 3.4 2.1 2.6 56.6 7.5-6.1-8.3-77.1 1.7-10.3-3.7-21.1 4.1-12 8.2-7.2 8.4-2 3.8 3-0.1 7.7 2.4-6.7 5-5.3 10-1.3 2.1 5.7-5.4 9.7-5.5 3.9-7.8-1.3 2.7 6.6-1.5 7.3 2.1 26.8 8.3-9.7 6.7-0.5 2.8 4.2-1.4 7.3-4.3 5.9-5.1 3.8-5.8 0.4 0.9 13.6 26.8-15.8 7.6 2.7 2.5 18.6-4.1 9-11.2 5.7-5.7 8.7-5.8 2-4-2.8 0.6-7.5 10.4-10.7-9.4 6.2-5.2 0.6 8.2 56.4-2.3 6.9-9 6.2-4.2 7.8 3.6 26.7 5.5-4.2 8.8-1.2 4.6 4 6 42.2-14.1-109.8 2.2-6.9 5.3-5.3 7.8 0.1 14.6-8 6.2 0.8 15.1 103 8.3 80.4 2.6 6.4-1.4 7 3.8 43.8-4.5 8.1-13.6 5.4 1.1 8.5-4.1 8.3-13.5 3.3 11.4 90.4-3.5 23.6-7.2 13.7-37 56-12.5 12.2-10 3.6-6.9-0.5 1.8 3.2-1.6 4.4-6.4 3.3-8.7-2-1.9-4.6 2.9-4.3-26.9-2.3 1.8 3.2-1.7 4.3-8.6 3-6-1.8-2.6-3.2 3.2-6.4-25.2-2.2-2.4 2.6-6.6 1.6-5.5-1.7-2-2.8-10.8-0.2-3.1 4.1-7 1.4-43.3-3.5-5.5-2.1-2.5-5.2-1.3 4.5-9.4 6.9 13.8 1.3 5.8-1.3 14 2.8 9.6-1.4 8.3 5 6.5-1.7 110.8 9.1 33-6.4 0.3-6.6 7.4-5.3 5.6 1.3 3.3 5.7 9.6-2.5 42-32.3 30.3-48.9 10.9-62.6-1.2-18.9-16.2-197-24.5-185.5 4.4-9 34.8-30.7-5-11.9 2.4-8 65.2-62.2 4.9-13.6-9.1-17.8-5.8-2-7.4 2.9-63.1 64.7-4.1 7.7-0.7 6.5 8 14-0.8 7-18.4 17.3-5.7 1.2-3.8-3.1-11-95.7-5.7-3.3-8.4-16.5 0.5-12 5.1-10-6.6-27.6-10.3 10.5-9 0.2-5.2-4.6-11.2-21.2 1-15.6 20.6-21-3.3-11.4 2.8-28.3 3.2-6.4-14-13.4 0.9-17.6-16.5-17.7-20.6-108.1-26.5 2.4-9.3-5.5-1.7-30.6-14.9-26.7 2-6.9 10.8-10.5-1.7-47-48.8 9.1 8.6 2.5 3.2 5.4-0.4 10.6-6.3 6.7-32.8 9.8-8-5 0.3-12.9 8.2-7.8 2-8.9 43.3-42.4-31.3-55 1.8-9 22.9-22.4zM1502.3 543.4l-9.2 3.7-0.5 2.6-7.4 4.3-22.5-0.1 2.2 0.6-11.5 5.5-6.8 1 1.4 4.7 10.4-5.2 12.6-3.3 14.5 2.2 6 4.3-1.8 7-6.9 1.4-36.5 17.1 7.6 9.4-4.3 9.7-8.2 0.2-6.7-7.3 0 5.6 5 6.6 40 18.3 4.4 9.8 0.5 18.5 6.1-4.1 6.2 3.6 6.7 12.7 1.5 15 6.3 11.3 14.5 5.2-4.1-78.8-11-39.5-11.9-26.9-3.5-2 3.1-2.6 2.8-8.5zM1481.6 532.6l-11.9 10.1-5 6.7-15.2 4.7 19.4-3.6-16.3 3.2 11.1-1.2-2 0.4-29.7 2.7-6.8 4.1-0.1 2.6-8.8 3-42.2-1.2-2.5 3.7 3.4 3.5-4.5 4.2 4.7 3.6 12.7 0.8-1.5-3 2.3-5.5 5-2.1 40.6 0.5-3.5-2.8 0.1-3.3 8.9-3.8 2.5-3.8 31.2-4.6 5.4-6.7 3.9-11.6z",z2:"M1237.4 575.8l0.3 37.9 7.1 123.4-7.5 4.5-72.9-3.5 2.1 11.3 41.6 1.1 50.3 5.8 10.1-1.8 21.3 2 15.2 4.4 6.6 6.2 2.9 10.8-1.9 16 4.7 19.2 5.6 8.5 8.5 3.9 4.6 4.7 0.5-9-2.7-6 2.6-4.7 1.4-25.5 18.7-6.7 6.1 3.3 2.9 4.3-2.7 37.5 9.6 4.5 0.9 9.5 22 2.8 6.6-22.4 4.4-1.6 7 0.8 7.3 5.4-3.5 11.7 7.4-0.6 7.8 5.3-2.2 4.3-3.6 1.5 11-0.2 5.9 2.8 28.7 3.6 2.5-3.6 8.3-1.1 14.9 1.6 3 2.4-0.7 2.6 92.6 2.3 6-43.9-0.7-11.4-3.9-9.5-14.9-9-10.5-11.8-6.8-3.2-16.2 4.8-20.9 15.2-6.5-4.5 4.3-25.4 3.2-50.2-21.8-6.3-3.7 40.3-4.8 26.2 1.9 6.4-5 12.5-5.3 1.3-6.8-3.1-15.2-20.4-8.7 18.5-15 4.6-22.2-4.9-67.4-24.5-37.8-9.2-5-13.1 1.5-4.3 5.5-3.6-6.8-1.4-4.6-5.8-9.5-1.2-5.1-9.6 2.1-5.6 10-5.4-7.4-3.6-4.7-7.5 0.5-7.9 8.6-5.3 13.7 1.4-2.9-18-6 1.2-6.8-3.5-12.9-20.2 1.6-7.1 16.7-9.5-16.1-1.5-4.9-5-2-33.1-35.1-1.7zM1284.8 778.6l-86.6-3.5-29.9 63 0.9 4.9 12.5 5.5 2.9 3.6 0.9 13.4 14.4 4 8.9 16 6.7 21.4 5.7 39.6-3.1 28.8 5.8-4.9 8.4 0-0.8-55.6-11.4-39.1 2.3-6.4 6.5-2.8 65.7-0.4 0.6-7.4 9-4.3 6.1 2 3.3 4.9-0.6 4.7 16-0.1-3.3-5.9 3.5-6.5-0.9-4.6-10.3-3.7-9.7-7.7-7 2.4-7.7-4.8-0.2-7.2 2.8-6.1-4.1-11.1-1.9-27.5zM1258.6 540.3l-5.1 9.4-13 4.1-1.3 7.1 130.2 7.7 3.1-5.4-30-0.1-29.2-3.7-3.7-1.9-7.6 0.5-8.2-3.3 1.6-1.9 15.5-0.1 3.3-4.4-48.5-7z",z3:"M810.8 721.1l19.4 6.7 20.1 3.5 102.6 6.9 19.4-10.6-115.5-7.3-7.1-3.7-20.4-20.9-3.1 10.4-10.3 10.1zM988.9 728.5l11.5 5.4 6 6.8 54.3 4.6 42.6-0.3 56.9 3.9 1.5-10.1-94.7-5.6-19.8-10.5-14.8 0.5-13.6 7-22.4-1.3z",z4:"M406.9 493.1l-49.8 90.4 10.4 7.1-0.8 8.1 12.8 8.2-2.4 9.9 4.1 2 2.2 5.3-4 12.2-8.4 10.3-9.5-0.8-7.1 6.9-14.9-5.3-12 18.9-4.3 1-10.7-3.8-47.7 85.3 11.6 6.8 6.5-1.6 24.1 12.6 2.4 7 20.1 10.8 41.9-21.5 5.9 1 5.5 6.8-0.3 6.7-32.9 18.9 19.6 14.4 14.6 4.6 10 11.6-0.2 10.2-15.8 23-6.7 5.3 2.1 8.7-3.4 7.8-10.2 10.6 6.4-1.8 4.8 2.4 2.7 6.1-1.8 7.1-11.1 5.3-6.1-3.4-2.9-7.9-18.3 19.9-1.6 18.3 6.7 16.8 9.9 14.6 38.4 32.1 8.3-8.9-0.7-9.3 5-11.9-7.5-10.1-0.1-6.3 30.3-19.5-6-1.5-4.5-6.3 2.2-8.4 9-4.1 5.5 1.8 3.1 4.4 4.6-9.7 12.2-4.3-1.8-5.6 2.8-5.5 8.2-4.2 7.4 1.9 22.3-32.2 40.6-8.3 2.9-14.4-9.7 0.5-4.7-8.2 1.7-5 5.5-3.8 9.5 3.1 1.8-9.2-6.8 3.8-5.7-0.6-5.7-7.3 0.5-6.7 9.8-6.1 6 2.6 3.4 5.6 1.6-13.4 2.7-2.8 8.9-49.9 1.7-35.8-2.2-5.3 7.4-33-4.6-4.7 0.5-7.7 16.4-47.2 3.8-3.8 8.2-1.8 2.1-3.4-1.6-4.8 18.1-26.1-13.3-4-34.3-31-26.9 13.7-20.9 20.8-7.3 1.9-10.9-4.5-34.9 20.5-7.9 0.2-5.5-6.3 0.8-7.1 27.3-17.4-69.2-29-2.3-5.2 6-12.6 6.5-4.2 5.5 0.8 4.7-8.6zM626 599.2l-7.1 0.2-5.3 3.5-5 4.3-7.1 10.8-15.6 50.5-22.4 110.6-5 47.7-6.9 40.2 9.1 1.7 3.9-6.4 5.1-1.6 11 1.9 3.8 7.2-19.4 42.7-4.5 3.7 0.9 4.2-2.9 7.6-6.2 3.8-13.1-1.3-1.3 6.5 5.4-2.3 6 1.2 3.6 4.4-0.1 5.4-4.9 8.8-6.8 1.3-6.1-3-1.7 9 7.5 3.1 2.4 7-4.5 8-9.1 1.3-6.5 35.1 7.5-3.4 5.9 2 2.6 4 0 9.9-2.5 6-5.1 2.5-7.4-2.1-3.9-4.7-7.1 36.2 7 1.9 4.4-21.4 5.3-3.9 5.6 0.7 3.8 4.9 0 30.7 2.9 3.9 7.3-4.5 4.1-7 0-54.6 4.2-33.1 9-36.1 8.2-23.4 27-59.1 8-8 34.9-1.9 24.9 2.5 9.1-1.9 12.2-8.3 5.2 2.6 9.1 17 15.2 2.6 16.4-2.5 9.2-8.9 40-6.5 7.6 3 5.7-1.8 45 7.5 2.4-1 3.1-59.3-47.7-7.6-6.5 8-19.1 1.7-8.1 12.2-16 2.1-7.3-3.1-8.1-15.1-6.7-2.8-1.8-5.7 4.3-19 18.2-25.2 4.8-1.8 22.6 2 15.3-7.8-10.8-7.8-4.9-0.6-28.2-25.4-2.5 3 2.8 5.6-1.8 6.8-37.2 50.7 0.4 21.2-4.9 3.9-10.6 0.1-2.4 14.7-8.1 10.3-15.2 4.1-10.9-5.4-6-7-23.9 15.2-15.1 1.1-5.3-2.5-3.9-7.2-6.3 3-8-5-5.2-17.4 3.3-21.6 10.1-14.9 17.8-14.2 3.4-18.9 21.9-36.1-4.4-11.4-27.8 18.7-5.9 1.4-8-4.2-7.4-12-1-5.1 2.7-8.1 32.8-20.9 10.4-23.8 9.8-16.2-13.3-10.6zM569.9 305.7l-10 14-7.3 16.3 5.1-1.7 6.7 2.5 3.6 5.8-0.9 6.1-9.1 4.8-6.7-2.6-4.3-5.7-9 15.6 1.1 8-8.5 4.3-4.4 14.6-7.5 4.2-11.9 21.8-9.1 7.9-8.7 1.2-7.3 10.2 23.7 18.2 16.1 15.4 0.4-6.4 4.3-4.7 4.3-1 7.6 3.6 3 5.8-0.7 6.6-4.1 4.6-6.9 0.6 14.9 14.9 0.1-8.2 3.5-4.2 5.7-1.5 7.2 3.2 3.1 5.6-0.7 7-4.5 4.3-7.3 0.5 38.4 39.7 5.5 5.1 4.5 0.4 18.5-34.9-5.4 1.9-7.8-3-2.2-10.8 9.5-5.7 11.1 7.3 25.4-49.1-7.2-0.9-4.9-5.4-17.5 31-5.1 1.5-5.6-2-11.4 7.2-6.5-1.9-4.9-8.8 2-5.6 9.6-5.5 0.7-7.6-5.7-8.5 7.8-16.9-8.2-10.9-13.4 5-23.8-12.2-5.8-11.4 8.6-20.5 3.4-3.3 10.4-2.1 16.1 6 9.5 6.9 3.9 11.2-5.1 11.6 6.4-2.2 7.3 4 8.1-15.3 17.9-8.7 7 1.1 11.7 7 3.1 4.9-0.4 5.6-13.4 27.3 7.6 2.2 4.2 7.1 36.6-67.5-39.8-26.6-24.9 15.3-11.7-0.2-4.9-3.8-8.8-16.3 2.8-8.3 12.4-7.9-10.6-6-4.8 3.4-6.1-0.6-19.2-10.5zM650.1 526.9l-5.6 12.9 9 3.1 2.4 5.2-0.8 6.3-7.6 5-8.4-6.1-7 14.3-2.4 11.6 16.1 6.9 31.5 27.4-1.2-5.3 3-6.1 6.1-3.5 6.1 1.9 2.1 4.5-1.7 6.8-5.7 4.4-5.4-0.2 28.1 25.3 1.4-4.8 3.9-3.7 8.8 0.1 2.6 7.4-1.9 5.2-5.1 3.7 16 13.4 4.8-7.6 9.2 0.2 2.6 5.5-1.6 6.7-6.6 4.4 20.6 16.5 4.1-7.7 8.4-1.1 3.9 8.4-2.5 6.1-5.1 2.9 20.9 16.3 13.8 6.2 6-7.9-4.4-9.4 1.2-6.5 7.1-4.5 5.3 1.2 2.7 3.4 1.9-3.1-47.3-47.9-5.1 3.3-5.1-1.5-3.7-7.1 0.6-5.6-33.6-29.9-13.1 12.9-9-0.4-6.3-3.2-6.6-10.9 6-18.8-3.3-4.3 0.5-5.7-45.6-42.1zM276.2 876.9l-3.3 4.4 4.3 16.9-14 23.3-0.6 5.2-5 3.8 4.3 7.7-0.2 6.8-7.7 5.1-7.4-2.7-6.5 3.9-10.1-4.8-5.1 11.2 10.3 11 75.8 54 10.4-3.1 7.3 1.5 5.7 7.6 4.6-1.6 4.5 1 11.5 8.3 13.3-12.7-5.8-1-3.7-5.2 1.7-6.4 4.3-3.3-28.4-26.1-8.9-4.1 0.4 5.9-6 2.5-6.3-2.1-6.8 1.9-5.1-1.4-6.4-6.6-0.3-6.8 6.8-4.1-9.3-23.6-2.2-8.4 0.7-6.7 7.4-4.2 4.7 4.2 3.3 12 4.1-1-1.2-19 4.1-19.5-5.6-8.6-16.1-4.4-11.6-7.1zM514.8 1085.3l-6.9-0.8-7.6 10.6-21.6 18.1-3 4.1 4.9 10.4-5.2 4.5-10.9 1.3-4.7 8.4 2.2 6-4.1 8.1 4.8 1.3 15.1-13.2 13.7-27.5 20.6-25.7z"},zlab:{z1:[1546.7,164.7],z2:[1398.7,758.8],z3:[880.5,725.1],z4:[436.8,726]},stands:{padangA:{name:"Padang A",d:"M410 493.4l-43.5 77.3 18.1 8.9 11.2-6.4 2.6-0.3 3.3 2.8-1.3-1.8 0.2-3.1 5.7-3.8 14.6-26.9-22.5-10.6 10.7-20.8-0.5-3.8 5.3-9.8z",c:[401.1,546.8],ends:[[414.3,494.4],[392.3,581.6]]},padangB:{name:"Padang B",d:"M311.6 669.5l-35.2 62.9 31.2 17 21.1-39.2-2.4-6.2 8.6-5.4 3.3-5.7-0.5-5.5 3.5-2.7-6.5 1.7-2.3-1.4-5-7.4z",c:[324.8,698.2],ends:[[293.3,744],[336.4,681.3]]},stamford:{name:"Stamford",d:"M635.2 381.1l-3.2 5.4-3.1-0.6-2.1 3.7-6.1-2.3-10.5 20.7 3.8 5.6 0.2 3.7-12.8 7.8-9.5 17.9 7.6 5.9-2.7 5.8 4.6 2.7 0.1 2.9 6 9 7.5 4.2 2.4-1.4 17.3-32.8 1.5-5.2 3-3.7 17.5-36.1z",c:[618.2,427.2],ends:[[635,381],[602.9,469.1]]},connaught:{name:"Connaught",d:"M572.5 603.3l-21.3 60 4.8 1.6 1.3 2.3-8.2 35.6 5.1 2.1 28.8-99.2z",c:[560.5,658.9],ends:[[575.8,603.7],[548.2,703.2]]},empress:{name:"Empress",d:"M291.9 926.4l12.5 39.8 4.2 1.4 10.5 11.8 0.1 2.6-2.3 1.3 9.3 14.1 10.7-3.4-11.3-15.6-21.6-52.6z",c:[315.3,970],ends:[[293.8,925.4],[328.8,998]]},turn2:{name:"Turn 2",d:"M1516.9 121.8l6.1 20.1 62.8 0.8 6 3.5 3.2 5.7 14.3-3.3-4.2-13.6-4.3-8.4-4.5-5-6.9-3.1-13-0.3z",c:[1580.9,133.9],ends:[[1516.4,127.8],[1610.4,136.7]]},chicane2:{name:"Chicane @ Turn 2",d:"M1467.6 234.6l8.7 111.1 8-1.4 1.6-12.4 8.6-0.1 0.6-2.3-1-20.1 8.8 1.8-1.1-17.6 1.4-4.6-1.6-42.9z",c:[1491.6,306.1],ends:[[1491.5,345.8],[1491.7,234.6]]},t1:{name:"Turn 1",d:"M1609.8 151.4l-14.1 3.4 17.1 96.4 3.7-2.2 1.9 1.2 1.2 13.5 8.2-7.9z",c:[1614.4,225.2],ends:[[1620.7,263.5],[1602.5,152.6]]},pitexit:{name:"Pit Exit",d:"M1578.9 283.4l-7.4 5.2 4 23.6 6.4-8.9z",c:[1577,296.9],ends:[[1576.2,283.6],[1577.9,312]]},republic:{name:"Republic",d:"M1451.7 554l-12.8 5.8 14.3 0.2 1.6-2.2 2-0.1 1-0.9 1.5-0.2-1-0.5 1.6-0.8 5.1-1.2-8-0.2z",c:[1456.7,556.1],ends:[[1439,560.1],[1465.1,554.3]]},raffles:{name:"Raffles",d:"M1484.3 601.7l0.2 13.5 12.5 7.1-0.2-5.8-2.1-5.4-3.9-2.4-0.8-4.2z",c:[1491.2,611.4],ends:[[1497.7,621.8],[1484.8,601.4]]},pit:{name:"Pit",d:"M1636.8 377.2l-10.9 7.7 19.9 138.5 9.5-8.2 2.8-0.6zM1647.7 538.2l4.5 40 9.2-6 3.6 1.1-4.4-39.3-8.8 6.4-2.9-0.4z",c:[1650.8,516],ends:[[1659.3,577.2],[1631.6,377.9]]},superpit:{name:"Super Pit",d:"M1666.6 589.7l-8.1 6.5-4.4 0.2 4.9 44.3 2.9 1.7 0.9 10.4 1.9 3.3 6 2.2-3.4 9.5 2 14.9 7.6-2.9z",c:[1664.7,642.1],ends:[[1657.9,590.8],[1670.1,682.6]]},bayfront:{name:"Bayfront",d:"M1296.4 824.2l-3.8 2.5 2.3 2.8-1.3 2.8 1.6 2.4-1.7 1.7 1.4 2-1.8 2.2 1.2 1.7 11.1-7.3zM1306.1 849.7l1.1 0.9 3-1.5 2 0.8 2.9-1.8 4.8 2.3 4.7-1.3-12.9-7.1-1.4 1.8 3 0.4 0.3 3.2z",c:[1304.7,841.2],ends:[[1290.1,829.9],[1321,853.7]]},promenade:{name:"Promenade",d:"M1426.6 864.8l51.6 4.2-5.1-6.3-44.7-4.2z",c:[1451.6,863.8],ends:[[1426.9,861.5],[1478.4,866.3]]},skyline:{name:"Skyline",d:"M1468.9 845.4l-1.6 3.2 31 2.7 1.5-3.1z",c:[1483.6,848.4],ends:[[1467.4,847],[1499.7,849.7]]},marinabay:{name:"Marina Bay",d:"M1660.1 835.6l-7.2 6 0.7 2-0.9 1.6-6.9 5.5 0.7 2.7-3 2.7 0.9 1.8-0.7 1.2 2.5 2.6 21.6-17.9z",c:[1650.6,849.9],ends:[[1662,837.3],[1642.8,858.6]]}},gates:[{id:"g1",n:"1",name:"Republic Blvd",pt:[1059.5,278.5],xy:[1494,-48]},{id:"g2",n:"2",name:"Temasek Ave",pt:[792.9,484.8],xy:[1291.6,547.7]},{id:"g3a",n:"3A",name:"Stamford",pt:[386.4,184.7],xy:[495.8,417.4]},{id:"g3b",n:"3B",name:"Stamford",pt:[425.3,169.6],xy:[535.4,367.1]},{id:"g4",n:"4",name:"Empress",pt:[64.3,388],xy:[232.1,957.6]},{id:"g5",n:"5",name:"Fullerton",pt:[141.6,578],xy:[467.7,1143]},{id:"g6",n:"6",name:"Jubilee",pt:[200.4,552.4],xy:[548,1084.5]},{id:"g7",n:"7",name:"Marina Square",pt:[445.9,356.8],xy:[720.3,608.5]},{id:"g8",n:"8",name:"Helix",pt:[593.2,741.6],xy:[1214,872]}],stages:[{id:"padang",pt:[240.5,249.5],xy:[359,631.4]},{id:"downtown",pt:[307.2,313.6],xy:[503.6,664.2]},{id:"garage",pt:[199.9,378.4],xy:[415.2,844.5]},{id:"waterside",pt:[151.2,412.2],xy:[363.9,934.9]},{id:"dbsot",pt:[372,489.3],xy:[725,843]},{id:"wharf",pt:[1125.3,221.6],xy:[1585,-270]},{id:"barge",pt:[1127.2,372.8],xy:[1642.5,4.7]}],villages:[{id:"v4",pt:[276,346],xy:[493.2,735.5]},{id:"v1",pt:[1106,252.8],xy:[1560,-160]}],platforms:[{id:"empressP",name:"Empress Platform",pt:[114.8,413],xy:[319.7,963.4]},{id:"t1P",name:"Turn 1 Platform",pt:[1042,458],xy:[1615.5,273.8]}],underpass:[{n:"A",pt:[374.4,284.8],xy:[575.4,575]},{n:"B",pt:[400.8,267.3],xy:[596.3,526.9]},{n:"C",pt:[411.6,304.7],xy:[643.4,571.1]},{n:"D",pt:[390,325.6],xy:[623.5,611.9]}],overpass:[1930,3698,1390,1280,4358,1050,812,210],trackmarks:{start:16,finish:4790,podium:4758},amen:{wc:[[1489.9,613],[1314.4,848],[1296.3,833],[1491.5,85.7],[1498.7,25.8],[1677.8,569.7],[1672.7,511.4],[1663.8,459],[1698.7,792],[1353.7,816.6],[1320,736],[1335.9,859],[1493.6,671.2],[1424.9,555.9],[662.2,566.5],[587.3,326.7],[417.6,591.8],[477.5,630.1],[337.5,675.8],[431.4,742.6],[1533.8,837.7],[274.3,982.5],[556.1,902.5],[542.4,652.7],[524.4,764.1],[422,925.6],[1512.5,279],[1521.1,-138.4],[1556.9,828.6],[667.1,803.5],[464.2,654.7],[406,789.3],[334.3,1007.6],[532.3,678.9],[1655.6,247.1],[1473.6,-91.5],[1572.9,-106.4]],fnb:[[457,902.5],[363.4,901.3],[271.8,962.1],[528,1024.5],[463.8,778],[797.8,682.4],[1303.4,862.6],[1623.8,874.7],[1681.5,590.5],[1666.7,491.8],[1634.1,315.1],[1528.1,316.8],[1444,598.5],[1300.8,709.9],[1416.9,561.4],[591.1,347.1]],bar:[[428,710.7],[294.6,994.3],[1698.4,530.2],[1528.8,-39.5],[1568,49.4],[1491.9,367.5],[1457.6,552.4],[1510,-114.1],[439.7,845.2],[430.2,890.5],[389.8,936.7],[542.2,945.4],[362,676.7],[338.4,707.6],[401.8,601],[411.9,574.1],[459.7,635.7],[523,654.7],[596.5,469.5],[602.6,413.2],[581.5,850.6]],water:[[1455.3,553.4],[645,370.7],[1473.5,-121.4],[1514.6,39.5],[1640.1,238.6],[1552.4,318.5],[1654.4,527.6],[1659.7,584.5],[1396,860.9],[1374.3,816.7],[545.4,921.6],[432.6,783.8],[256.2,969.6],[541.3,604.2],[513.1,791.9]],aid:[[395.8,583.6],[528.1,720.5],[558.2,343.9],[817.7,700.8],[1440.6,554.5],[1505.8,415.9],[1443.5,837.5],[583,826.8],[307,977],[1480,71.9],[1542.8,-106.3],[1518.6,-206.5]],info:[[537.4,433.4],[526.6,810.7],[445.4,758],[252.7,939.7],[470.5,1125.4],[740.6,626.7],[1444.6,825.6],[1304.4,554.8],[1663.9,275],[1488.7,-78.8]],merch:[[705.3,810],[760.1,648.4],[1266.2,550.4],[1654.1,303.5],[1457.4,-102.8],[1546.9,16.1],[553.5,450.1],[460.1,802.2],[283,947.4]],tix:[[1442.5,-77.7],[516.5,382.5],[1227.2,978.7],[452.1,1147.8],[213.4,962.2],[1300.2,545]],walk:[[685,607.7],[717.3,640.6],[742.9,662.9],[771.9,688],[1362.8,831.3],[1422.6,839.4],[1465.3,594.5],[1298.3,747.6],[1439.7,564.6],[1467.7,553.1],[1461,552.2],[1416,861.3],[1545.3,873.1],[1586.3,875.9],[1626,341.2],[1689.3,780.8],[1623.3,291.5],[1549.7,263.5],[534,972],[554.5,876.1],[588.2,714.4],[514.2,1076.6],[367.4,1015.8],[358.5,960.1],[531.4,465.4],[554.1,487.4],[612.7,499.8],[645.9,438.7],[669.9,374.4],[301.9,904]],screen:[[1520.6,-226.3],[1461.7,-209.8],[1511.9,868.1],[1361.3,854.9],[1612.3,839.8],[328.1,729.9],[421.6,554.7],[355,656.7],[270.4,693.7],[362.9,530.3],[383,605.3],[446.2,794.4]]}},roadlab:[["FORT CANNING LINK",-270,-81,35.4,4],["FORT CANNING LINK",-71,107,35.2,4],["KIRK TERRACE",-48,-438,-70.9,1],["TEMASEK BOULEVARD",950,348,-59.8,2],["TEMASEK BOULEVARD",1098,91,-58.2,2],["BUSSORAH STREET",1178,-492,54.8,1],["MUSCAT STREET",1087,-567,45.3,1],["HAJI LANE",1028,-523,51.6,1],["PERCIVAL ROAD",-293,-25,5.6,1],["BAIN STREET",481,-81,37.9,1],["LIANG SEAH STREET",766,-174,47.9,1],["TAN QUEE LAN STREET",804,-220,46.8,1],["WATERLOO STREET",265,-296,-50,1],["ROCHOR CANAL ROAD",720,-795,-36.6,1],["JAVA ROAD",1505,-534,59.5,1],["JALAN KLAPA",1157,-847,57.4,1],["SULTAN GATE",1238,-581,58.5,1],["KANDAHAR STREET",1139,-642,54.3,1],["SUNGEI ROAD",630,-794,-22.8,1],["ALIWAL STREET",1266,-674,58.1,1],["JALAN PINANG",994,-695,49.4,1],["VICTORIA LANE",927,-828,51.9,1],["OLDHAM LANE",-395,-340,-75.5,1],["PURVIS STREET",611,-16,38,1],["MOUNT SOPHIA",-318,-512,53.1,1],["NIVEN ROAD",3,-714,-77.9,1],["ADIS ROAD",-125,-470,-89.8,1],["PENANG LANE",-574,-101,86.2,1],["PRINSEP LINK",133,-394,40.5,1],["MANILA STREET",488,-301,38.6,1],["CHENG YAN PLACE",561,-388,43.2,1],["BENCOOLEN LINK",326,-452,39.6,1],["SHORT STREET",162,-705,-48.5,1],["MCNALLY STREET",194,-653,40.1,1],["UPPER WILKIE ROAD",-247,-826,32.7,1],["SOPHIA ROAD",-432,-785,57.8,1],["SOPHIA ROAD",-99,-583,11.2,1],["WILKIE ROAD",-274,-761,43.6,1],["FORT CANNING ROAD",-513,-42,-39.1,4],["REPUBLIC BOULEVARD",1414,-25,-45.8,5],["HANDY ROAD",-339,-348,36.9,1],["EAST COAST PARKWAY",1122,-22,42.2,5],["EAST COAST PARKWAY",1322,781,87.9,5],["EAST COAST PARKWAY",1307,361,81.2,5],["MAYO STREET",474,-842,38.1,1],["MINTO ROAD",1416,-706,-49.6,1],["REPUBLIC AVENUE",1502,-421,-36.1,5],["SEAH STREET",616,80,38.3,1],["BAGHDAD STREET",1168,-539,-28.2,1],["ARAB STREET",1030,-575,49.2,1],["PRINSEP STREET",322,-715,-50.4,1],["WILKIE TERRACE",-65,-667,-52.6,1],["PAHANG STREET",1298,-619,-34.6,1],["REPUBLIC AVENUE",1498,-227,-78.8,4],["REPUBLIC AVENUE",1966,-739,62.4,4],["REPUBLIC AVENUE",1752,-421,-25.1,4],["BEACH ROAD",1566,-633,-32.9,3],["BEACH ROAD",1202,-425,-35.4,3],["BEACH ROAD",891,-145,-44.9,3],["BEACH ROAD",559,314,-62.1,3],["BEACH ROAD",1784,-796,-40.2,3],["QUEEN STREET",780,-731,-49.5,2],["QUEEN STREET",509,-417,-51.6,2],["QUEEN STREET",241,-95,-49.8,2],["PENANG LANE",-537,-276,-73.1,2],["ARAB STREET",843,-764,44.8,2],["FORT CANNING ROAD",-220,-111,8.7,3],["JALAN SULTAN",1342,-684,59.1,3],["MIDDLE ROAD",190,-480,34,3],["MIDDLE ROAD",520,-221,41.3,3],["MIDDLE ROAD",832,68,36.8,3],["NORTH BRIDGE ROAD",1273,-855,-17,3],["NORTH BRIDGE ROAD",979,-574,-49.4,3],["NORTH BRIDGE ROAD",707,-254,-52.9,3],["NORTH BRIDGE ROAD",401,152,-53.8,3],["NORTH BRIDGE ROAD",174,504,-61.9,3],["PRINSEP STREET",-77,-245,-50.4,4],["BRAS BASAH ROAD",-71,-217,36.7,4],["BRAS BASAH ROAD",361,122,36.9,4],["BRAS BASAH ROAD",702,366,30.4,4],["SELEGIE ROAD",49,-504,-76.2,4],["REPUBLIC BOULEVARD",1479,-23,-81.4,4],["REPUBLIC BOULEVARD",1484,456,79,4],["JALAN BESAR",547,-827,-56.8,4],["ORCHARD ROAD",-460,-303,17.9,4],["ORCHARD ROAD",-145,-150,38.8,4],["PENANG ROAD",-284,-163,-32.5,4],["VICTORIA STREET",1010,-781,-43,4],["VICTORIA STREET",728,-471,-47.9,4],["VICTORIA STREET",458,-149,-51.1,4],["VICTORIA STREET",202,121,-46,4],["BENCOOLEN STREET",409,-644,-50.3,4],["BENCOOLEN STREET",144,-318,-49.4,4],["CLEMENCEAU AVENUE",-594,199,83,4],["STAMFORD ROAD",-25,-32,57,4],["STAMFORD ROAD",499,460,41,4],["STAMFORD ROAD",144,237,32.3,4],["SUNGEI ROAD",385,-831,23.3,5],["ROCHOR ROAD",960,-182,47.6,5],["ROCHOR ROAD",677,-492,51.4,5],["OPHIR ROAD",661,-730,21.2,5],["OPHIR ROAD",992,-478,39.6,5],["OPHIR ROAD",1221,-133,69.4,5],["OPHIR ROAD",1366,255,56.4,5],["ROCHOR CANAL ROAD",356,-822,13.5,5],["NICOLL HIGHWAY",1569,-481,-36.9,5],["NICOLL HIGHWAY",1229,-235,-36.1,5],["NICOLL HIGHWAY",673,418,-58.8,5],["NICOLL HIGHWAY",898,64,-51,5],["NICOLL HIGHWAY",1830,-685,-32.3,5],["CENTRAL EXPRESSWAY",-564,866,40.3,5],["CENTRAL EXPRESSWAY",-574,184,83.7,5],["RAFFLES LINK",729,514,-73,1],["RAFFLES BOULEVARD",859,457,29.8,4],["RAFFLES BOULEVARD",1254,571,3.7,4],["OLD PARLIAMENT LANE",206,880,-54.7,1],["EMPRESS PLACE",235,967,35.4,1],["COLEMAN STREET",-40,416,31.2,1],["TELOK AYER STREET",-76,1529,-59.2,1],["TELOK AYER STREET",-277,1897,-71.6,1],["WALLICH STREET",-432,2119,-14.2,1],["UPPER CIRCULAR ROAD",-139,859,39.1,1],["CARPENTER STREET",-187,926,34.2,1],["HONGKONG STREET",-234,991,30.9,1],["UPPER HOKIEN STREET",-404,1205,28.8,1],["LORONG TELOK",-95,1088,-62.6,1],["MOSQUE STREET",-509,1411,29.1,1],["TEMPLE STREET",-540,1537,29.2,1],["TAN TYE PLACE",-469,581,-55.2,1],["BOON TAT STREET",-78,1712,29.3,1],["MAXWELL LINK",-91,2067,-58.2,1],["STANLEY STREET",-157,1786,-58.5,1],["KADAYANALLUR STREET",-494,1824,-33.8,1],["ERSKINE ROAD",-476,1728,63.1,1],["CLUB STREET",-379,1642,45.4,1],["CIRCULAR ROAD",-57,1078,70.3,1],["MALACCA STREET",146,1409,5.3,1],["MARKET STREET",97,1608,88.5,1],["MARKET STREET",100,1331,-86,1],["PHILLIP STREET",31,1315,-74,1],["AMOY STREET",-276,1736,-62.1,1],["MARINA VIEW LINK",297,1728,-88.4,1],["PECK SEAH STREET",-505,2037,-80.4,1],["D\u2019ALMEIDA STREET",196,1473,-85.2,1],["BOON TAT LINK",20,1890,-58.4,1],["NEW MARKET ROAD",-532,1030,-46.1,1],["TEMASEK AVENUE",1061,268,-19.2,1],["MCCALLUM STREET",-207,1877,29.3,1],["SHEARES LINK",1168,1592,33.4,1],["MOHAMED ALI LANE",-385,1530,25,1],["LOKE YEW STREET",-15,283,37.2,1],["ANN SIANG ROAD",-408,1721,57.1,1],["TRAS STREET",-575,2058,-79.9,1],["CONNAUGHT DRIVE",332,887,50.3,1],["CLARKE QUAY",-567,610,37.1,1],["MARINA GROVE",1990,2110,32.4,1],["MARINA GROVE",1743,1957,33.9,1],["MARINA VIEW",398,1744,-56.5,1],["RIVER VALLEY ROAD",-484,493,34.6,4],["RIVER VALLEY ROAD",-124,698,8.3,4],["CANNING RISE",-104,335,60.8,1],["STANLEY ST",-149,1975,-59.1,1],["HIGH STREET",-11,645,36.8,2],["NORTH BOAT QUAY",-63,744,32,2],["PARLIAMENT PLACE",142,765,38.7,2],["COLEMAN STREET",198,543,28.8,2],["SUPREME COURT LANE",191,670,-60.2,2],["ST ANDREW\u2019S ROAD",309,648,-60.8,2],["TEMASEK AVENUE",1225,289,36.1,2],["SOUTH CANAL ROAD",-144,1141,28.2,2],["FULLERTON SQUARE",399,1253,63,2],["CHULIA STREET",98,1262,12.2,2],["MARINA VIEW",252,1977,-57.6,2],["FOUNTAIN OF WEALTH",1049,236,-2.5,2],["STRAITS VIEW",432,1873,-57.4,2],["MARINA WAY",563,2021,-57,2],["MERCHANT ROAD",-562,858,42.2,2],["NORTH CANAL ROAD",-231,1083,26.8,2],["COMMERCE STREET",253,1915,32.8,2],["SHENTON LANE",72,2021,-58.4,2],["BATTERY ROAD",270,1253,-27.3,2],["MARINA SOUTH AVENUE",1834,1932,-58.5,2],["SOUTH BRIDGE ROAD",-458,1562,-60.8,3],["SOUTH BRIDGE ROAD",-122,985,-59.1,3],["CECIL STREET",-224,2011,-57.8,3],["CECIL STREET",-5,1652,-58.5,3],["TANJONG PAGAR ROAD",-598,1791,89.6,3],["MERCHANT ROAD",-447,959,35.9,3],["MCCALLUM STREET",-73,1958,31.2,3],["TEMASEK AVENUE",1264,669,88.4,3],["MAXWELL ROAD",-536,1857,50.3,3],["MAXWELL ROAD",-317,2110,44.2,3],["BAYFRONT AVENUE",797,2023,-56.8,3],["BAYFRONT AVENUE",1024,1670,-56.6,3],["BAYFRONT AVENUE",1233,1307,-71.4,3],["BAYFRONT AVENUE",1265,889,-87.9,3],["MARINA GARDENS DRIVE",1599,1987,-56.6,3],["MARINA GARDENS DRIVE",1838,1766,-13.8,3],["MARINA GARDENS DRIVE",2235,1858,32.8,3],["PARK STREET",159,2096,32.3,3],["CHINA STREET",-182,1403,-57.5,3],["HILL STREET",49,366,-63.2,4],["NEW BRIDGE ROAD",-476,1132,-49.9,4],["NEW BRIDGE ROAD",-275,894,-49.8,4],["UPPER CROSS STREET",-496,1352,31.5,4],["COLLYER QUAY",197,1530,1.4,4],["CHURCH STREET",5,1385,46.9,4],["CENTRAL BOULEVARD",657,2072,31.6,4],["CENTRAL BOULEVARD",305,1844,30.3,4],["UPPER PICKERING STREET",-369,1161,28.8,4],["PICKERING STREET",-193,1259,29.4,4],["EU TONG SEN STREET",-508,1135,-49.7,4],["EU TONG SEN STREET",-235,816,-50.7,4],["SHEARES AVENUE",999,2022,-56.6,4],["SHEARES AVENUE",1218,1665,-62.4,4],["SHEARES AVENUE",1327,1262,-85.8,4],["MARINA BOULEVARD",411,1669,32.7,4],["MARINA BOULEVARD",764,1896,32.7,4],["MARINA BOULEVARD",1118,2122,32.8,4],["CROSS STREET",36,1659,29.3,4],["CROSS STREET",-329,1452,30.2,4],["RAFFLES AVENUE",1459,752,-55.9,4],["RAFFLES AVENUE",1049,755,3,4],["RAFFLES AVENUE",671,622,40.5,4],["HAVELOCK ROAD",-545,1059,31.5,4],["ESPLANADE DRIVE",504,937,-79.3,5],["SHENTON WAY",1,2022,-58.9,5],["RAFFLES QUAY",196,1706,-57.1,5],["FULLERTON ROAD",426,1239,-66.5,5],["COLLYER QUAY",314,1494,-49.5,5],["ROBINSON ROAD",-104,2e3,-58.1,5],["ROBINSON ROAD",126,1649,-52.7,5],["EAST COAST PARKWAY",1339,780,-86.8,5],["EAST COAST PARKWAY",1433,381,-46.4,5],["EAST COAST PARKWAY",1854,240,-11.6,5],["EAST COAST PARKWAY",2265,156,-11.6,5],["TANJONG RHU VIEW",2143,-151,-.3,1],["RHU CROSS",1978,-95,77.9,1],["RHU CROSS",2081,184,80.3,1],["TANJONG RHU ROAD",2345,-64,-2.4,2],["TANJONG RHU ROAD",2094,56,-42.8,2],["MARINA COASTAL EXPRESSWAY",2375,2055,-35.8,5],["MARINA SOUTH DRIVE",2386,2038,-49.2,1],["GARDENS BY THE BAY",1824,1630,-53.9,1]],src:{osm:"OpenFreeMap planet 20260927_080001_pt (OpenStreetMap contributors, ODbL)",cpm:"Formula 1 Singapore Airlines Singapore Grand Prix 2026 \xB7 Circuit Park Map (as of 10 Sep 2026)"}};var Ne={id:"sgp26",raceId:"f1-2026-17-singaporegrandprix",round:"R17",proj:{lon0:103.8495,lat0:1.2965,kxLat:1.29},tz:{off:8,abbr:"SGT",name:"\uC2F1\uAC00\uD3EC\uB974 \uC2DC\uAC04",utc:"UTC+8"},day0:[2026,9,9],days:[{d:"10.09",w:"\uAE08",en:"FRI"},{d:"10.10",w:"\uD1A0",en:"SAT"},{d:"10.11",w:"\uC77C",en:"SUN"}],title:"\uC2F1\uAC00\uD3EC\uB974 \uADF8\uB791\uD504\uB9AC",heroEn:"Singapore Grand Prix \xB7 \uCCAB \uC2A4\uD504\uB9B0\uD2B8 \uC704\uCF04\uB4DC",markup:{aria:"\uC2F1\uAC00\uD3EC\uB974 \uB9C8\uB9AC\uB098 \uBCA0\uC774 \uC2A4\uD2B8\uB9AC\uD2B8 \uC11C\uD0B7 \uC9C0\uB3C4",circuit:"\uB9C8\uB9AC\uB098 \uBCA0\uC774 \uC2A4\uD2B8\uB9AC\uD2B8 \uC11C\uD0B7",dates:"10.09\u201311"},overtake:[1,7,14,16],pitFallback:[4700,225],geoBox:[-400,2300,-500,2e3],zones:{1:{badge:"ZONE 1",short:"Z1",name:"Zone 1"},2:{badge:"ZONE 2",short:"Z2",name:"Zone 2"},3:{badge:"ZONE 3",short:"Z3",name:"Zone 3"},4:{badge:"ZONE 4",short:"Z4",name:"Zone 4"}},zoneNote:{1:"Zone 1 \uAD6C\uC5ED \xB7 Zone 1 \uD2F0\uCF13\uC774\uB098 Premier \uC6CC\uD06C\uC5B4\uBC14\uC6C3\uC774 \uC788\uC5B4\uC57C \uB4E4\uC5B4\uAC08 \uC218 \uC788\uC5B4\uC694"},spots:[{id:"pit",name:"Pit",zone:1,all:1,ll:[103.86478,1.29085],R:175,L:230,tags:["start","podium"],desc:"\uCD9C\uBC1C\xB7\uD53C\uB2C8\uC2DC \uC9C1\uC120. \uADF8\uB9AC\uB4DC, \uD53C\uD2B8 \uC2A4\uD1B1, \uD53C\uB2C8\uC2DC, \uD3EC\uB514\uC6C0\uC744 \uD55C \uC790\uB9AC\uC5D0\uC11C \uBD10\uC694."},{id:"superpit",name:"Super Pit",zone:1,all:1,ll:[103.8647,1.2924],R:170,L:120,tags:["start","podium"],desc:"\uCD9C\uBC1C\xB7\uD53C\uB2C8\uC2DC \uC9C1\uC120 \uBD81\uCABD\uC758 \uC0C1\uC704 \uC88C\uC11D. \uD53C\uD2B8\uB808\uC778\uACFC \uD3EC\uB514\uC6C0 \uCABD \uC2DC\uC57C."},{id:"pitexit",name:"Pit Exit",zone:1,all:1,ll:[103.86465,1.2935],R:160,L:90,tags:["start"],desc:"\uD53C\uD2B8 \uCD9C\uAD6C \uCABD. \uD53C\uD2B8 \uC2A4\uD1B1 \uB4A4 \uD2B8\uB799\uC73C\uB85C \uB3CC\uC544\uC624\uB294 \uCC28\uC640 \uC5B8\uB354\uCEF7 \uC2F8\uC6C0\uC744 \uBD10\uC694."},{id:"t1",name:"Turn 1",zone:1,all:1,ll:[103.86455,1.2945],R:190,L:110,tags:["overtake","start"],desc:"\uBA54\uC778 \uC9C1\uC120 \uB05D \uCCAB \uBE0C\uB808\uC774\uD0B9 \uC9C0\uC810. \uC624\uD504\uB2DD \uB7A9 \uACBD\uD569\uACFC \uCD94\uC6D4\uC774 \uC7A6\uC544\uC694."},{id:"chicane2",name:"Chicane @ Turn 2",zone:1,all:1,ll:[103.86295,1.29525],R:170,L:90,tags:["start"],desc:"1~3\uBC88 \uCF54\uB108\uB85C \uC774\uC5B4\uC9C0\uB294 \uC624\uD504\uB2DD \uC2DC\uD000\uC2A4\uB97C \uAC00\uAE4C\uC774\uC11C \uBD10\uC694."},{id:"republic",name:"Republic",zone:1,all:1,ll:[103.8633,1.2911],R:160,L:110,tags:["mrt"],desc:"4~5\uBC88 \uCF54\uB108. \uBAA8\uB4E0 \uAD6C\uC5ED\uC5D0 \uB4E4\uC5B4\uAC08 \uC218 \uC788\uB294 \uC88C\uC11D\uC774\uACE0, \uD30C\uB2F9 \uBB34\uB300\uAE4C\uC9C0\uB294 \uAC78\uC5B4\uC11C 20\uBD84\uCBE4 \uAC78\uB824\uC694."},{id:"bayfront",name:"Bayfront",zone:1,all:1,ll:[103.8606,1.2893],R:165,L:120,tags:["overtake"],desc:"16~17\uBC88 \uCF54\uB108. \uBCA4\uC800\uBBFC \uC2DC\uC5B4\uC2A4 \uBE0C\uB9AC\uC9C0 \uC544\uB798, \uAE34 \uC9C1\uC120 \uB05D \uBE0C\uB808\uC774\uD0B9 \uAD6C\uAC04\uC774\uC5D0\uC694."},{id:"marinabay",name:"Marina Bay",zone:1,all:1,ll:[103.86505,1.28915],R:160,L:110,tags:["landmark"],desc:"\uB9C8\uC9C0\uB9C9 18~19\uBC88 \uCF54\uB108. \uB4A4\uB85C \uC2F1\uAC00\uD3EC\uB974 \uD50C\uB77C\uC774\uC5B4\uAC00 \uBCF4\uC5EC\uC694."},{id:"stamford",name:"Stamford",zone:4,ll:[103.85625,1.2938],R:185,L:130,tags:["overtake"],desc:"7~8\uBC88 \uCF54\uB108. \uBE0C\uB808\uC774\uD0B9 \uAD6C\uAC04\uC774\uB77C \uCD94\uC6D4\uC774 \uC790\uC8FC \uB098\uC624\uB294 \uC790\uB9AC\uB85C \uAF3D\uD600\uC694."},{id:"padang",name:"Padang",zone:4,ll:[103.85255,1.2903],R:160,L:150,tags:["stage","landmark"],desc:"10\uBC88 \uCF54\uB108. \uD30C\uB2F9 \uBB34\uB300 \uD5E4\uB4DC\uB77C\uC774\uB108 \uACF5\uC5F0\uC7A5\uAE4C\uC9C0 \uBA87 \uBD84\uC774\uBA74 \uAC00\uC694."},{id:"connaught",name:"Connaught",zone:4,ll:[103.85415,1.28985],R:150,L:110,tags:["overtake"],desc:"14\uBC88 \uCF54\uB108. \uC5D0\uC2A4\uD50C\uB7EC\uB124\uC774\uB4DC \uB4DC\uB77C\uC774\uBE0C \uB05D \uD558\uB4DC \uBE0C\uB808\uC774\uD0B9 \uAD6C\uAC04."},{id:"empress",name:"Empress",zone:4,ll:[103.85175,1.28845],R:140,L:90,tags:[],desc:"11\uBC88 \uCF54\uB108. \uC564\uB354\uC2A8 \uBE0C\uB9AC\uC9C0 \uC55E \uC881\uC740 \uC9C4\uC785\uBD80."},{id:"orange",name:"Orange @ Empress",zone:4,ll:[103.85215,1.28795],R:130,L:70,tags:[],desc:"12\uBC88 \uCF54\uB108 \uCD9C\uAD6C\uB97C \uB2E4\uB978 \uAC01\uB3C4\uC5D0\uC11C \uBD10\uC694."}],standOf:{pit:"pit",superpit:"superpit",pitexit:"pitexit",t1:"t1",chicane2:"chicane2",republic:"republic",bayfront:"bayfront",marinabay:"marinabay",stamford:"stamford",padang:"padangB",connaught:"connaught",empress:"empress"},extraStands:["padangA","turn2","raffles","promenade","skyline"],stages:[{id:"padang",name:"Padang Stage",zone:4,ll:[103.8537,1.2903],desc:"\uD30C\uB2F9 \uC794\uB514 \uAD11\uC7A5\uC758 \uBA54\uC778 \uBB34\uB300. \uBAA8\uB4E0 \uD2F0\uCF13\uC5D0 \uC774 \uBB34\uB300 \uC785\uC7A5\uC774 \uD3EC\uD568\uB3FC\uC694."},{id:"wharf",name:"Wharf Stage",zone:1,ll:[103.8622,1.2881],desc:""},{id:"barge",name:"Barge Stage",zone:1,ll:[103.8611,1.2873],desc:"2026\uB144 \uC0C8\uB85C \uC0DD\uAE34 \uBB34\uB300. \uB9C8\uB9AC\uB098 \uBCA0\uC774\uB97C \uB0B4\uB824\uB2E4\uBCF4\uB294 \uC57D\xA03,000\u2060\u33A1 \uADDC\uBAA8\uC758 \uACC4\uB2E8\uC2DD \uBB34\uB300\uC608\uC694."},{id:"downtown",name:"Downtown",zone:4,ll:[103.8549,1.2884],desc:""},{id:"waterside",name:"Waterside",zone:4,ll:[103.8578,1.2886],desc:""},{id:"dbsot",name:"DBS Foundation Outdoor Theatre",short:"DBS Outdoor Theatre",zone:4,ll:[103.8563,1.2885],desc:""},{id:"garage",name:"The Garage",zone:4,ll:[103.8541,1.2893],desc:"\uB9E4\uC77C DJ \uACF5\uC5F0\uC774 \uC5F4\uB824\uC694. \uC2DC\uC791 \uC2DC\uAC01\uC740 \uC544\uC9C1 \uBC1C\uD45C\uB418\uC9C0 \uC54A\uC558\uC5B4\uC694."}],gates:[{id:"g1",n:"1",name:"Republic Blvd",side:1},{id:"g2",n:"2",name:"Temasek Ave",side:2},{id:"g3a",n:"3A",name:"Stamford",side:4},{id:"g3b",n:"3B",name:"Stamford",side:4},{id:"g4",n:"4",name:"Empress",side:4},{id:"g5",n:"5",name:"Fullerton",side:4},{id:"g6",n:"6",name:"Jubilee",side:4},{id:"g7",n:"7",name:"Marina Square",side:4},{id:"g8",n:"8",name:"Helix",side:2}],gateDesc:n=>`Zone ${n.side} \uCABD\uC73C\uB85C \uB4E4\uC5B4\uAC00\uB294 \uAC8C\uC774\uD2B8\uC608\uC694. \uC785\uC7A5\uD560 \uB54C \uAC00\uBC29 \uAC80\uC0AC\uAC00 \uC788\uC73C\uB2C8 \uC5EC\uC720 \uC788\uAC8C \uB3C4\uCC29\uD558\uC138\uC694.`,transit:{items:[{id:"cityhall",name:"City Hall",codes:["NS25","EW13"],ll:[103.8525,1.2931]},{id:"esplanade",name:"Esplanade",codes:["CC3"],ll:[103.8556,1.2935]},{id:"promenade",name:"Promenade",codes:["CC4","DT15"],ll:[103.8603,1.2934]},{id:"raffles",name:"Raffles Place",codes:["NS26","EW14"],ll:[103.8514,1.284]},{id:"bayfrontm",name:"Bayfront",codes:["CE1","DT16"],ll:[103.859,1.282]},{id:"nicoll",name:"Nicoll Highway",codes:["CC5"],ll:[103.8636,1.2999]}],xy:{cityhall:[350,384],esplanade:[656,333],promenade:[1282,423],raffles:[218,1433],bayfrontm:[1110,1538],nicoll:[1591,-368]},layer:"MRT\uC5ED",kicker:"MRT\uC5ED",short:"MRT",near:"MRT\uC640 \uAC00\uAE4C\uC6B4",suffix:"\uC5ED",aria:" MRT\uC5ED ",note:"\uACB0\uC2B9\uC774 \uB05D\uB09C \uB4A4\uC5D0\uB294 \uC5ED\uC774 \uD06C\uAC8C \uBD90\uBCBC\uC694. \uC5F0\uC7A5 \uC6B4\uD589\uC740 SMRT\xB7SBS Transit \uACF5\uC9C0\uB97C \uD655\uC778\uD558\uC138\uC694."},village:{items:[{id:"v1",name:"F1 Village @ Zone 1",zone:1,ll:[103.8621,1.2905]},{id:"v4",name:"F1 Village @ Zone 4",zone:4,ll:[103.8546,1.2912]}],label:"F1 \uBE4C\uB9AC\uC9C0",desc:"\uBA39\uAC70\uB9AC\uC640 \uC990\uAE38 \uAC70\uB9AC\uAC00 \uBAA8\uC778 \uAD6C\uC5ED\uC774\uC5D0\uC694."},landmarks:[{t:"\uB9C8\uB9AC\uB098 \uBCA0\uC774 \uC0CC\uC988",xy:[1249,1404],r:1},{t:"\uC2F1\uAC00\uD3EC\uB974 \uD50C\uB77C\uC774\uC5B4",xy:[1509,781],r:1},{t:"\uB9C8\uB9AC\uB098 \uBCA0\uC774",en:"Marina Bay",xy:[930,1075],r:1,w:1},{t:"\uC5D0\uC2A4\uD50C\uB7EC\uB124\uC774\uB4DC",xy:[700,742],r:2},{t:"\uD30C\uB2F9",xy:[393,646],r:2},{t:"\uC120\uD14D \uC2DC\uD2F0",xy:[1040,115],r:2},{t:"\uB0B4\uC154\uB110 \uAC24\uB7EC\uB9AC",xy:[219,700],r:2},{t:"\uC544\uD2B8\uC0AC\uC774\uC5B8\uC2A4 \uBBA4\uC9C0\uC5C4",xy:[1083,1158],r:2},{t:"\uB9C8\uB9AC\uB098 \uC2A4\uD018\uC5B4",xy:[868,640],r:3},{t:"\uD480\uB7EC\uD134 \uD638\uD154",xy:[398,1138],r:3},{t:"\uB798\uD50C\uC2A4 \uC2DC\uD2F0",xy:[428,300],r:3},{t:"\uBA40\uB77C\uC774\uC5B8",xy:[557,1088],r:3},{t:"\uC804\uC7C1\uAE30\uB150\uACF5\uC6D0",xy:[592,412],r:3},{t:"\uD5EC\uB9AD\uC2A4 \uBE0C\uB9AC\uC9C0",xy:[1252,975],r:3},{t:"\uBE45\uD1A0\uB9AC\uC544 \uADF9\uC7A5",xy:[213,900],r:3},{t:"\uC544\uC2DC\uC544 \uBB38\uBA85 \uBC15\uBB3C\uAD00",xy:[221,1001],r:3},{t:"\uC2F1\uAC00\uD3EC\uB974\uAC15",en:"Singapore River",xy:[-60,1e3],r:3,w:1}],track:[[0,"14:05","14:50","pcca","Porsche Carrera Cup Asia \xB7 Practice","\uD3EC\uB974\uC250 \uCE74\uB808\uB77C\uCEF5 \uC544\uC2DC\uC544 \uC5F0\uC2B5",""],[0,"16:30","17:30","f1","Formula 1 \xB7 Practice 1","F1 \uC5F0\uC2B5 \uC8FC\uD589 1",""],[0,"20:30","21:14","f1","Formula 1 \xB7 Sprint Qualifying","F1 \uC2A4\uD504\uB9B0\uD2B8 \uC608\uC120",""],[1,"15:00","15:30","pcca","Porsche Carrera Cup Asia \xB7 Qualifying","\uD3EC\uB974\uC250 \uCE74\uB808\uB77C\uCEF5 \uC544\uC2DC\uC544 \uC608\uC120",""],[1,"17:00","17:30","f1","Formula 1 \xB7 Sprint","F1 \uC2A4\uD504\uB9B0\uD2B8","21\uB7A9 \uB610\uB294 60\uBD84"],[1,"19:45","20:20","pcca","Porsche Carrera Cup Asia \xB7 First Race","\uD3EC\uB974\uC250 \uCE74\uB808\uB77C\uCEF5 \uC544\uC2DC\uC544 \uB808\uC774\uC2A4 1","12\uB7A9 \uB610\uB294 30\uBD84"],[1,"21:00","22:00","f1","Formula 1 \xB7 Qualifying","F1 \uC608\uC120",""],[2,"15:40","16:15","pcca","Porsche Carrera Cup Asia \xB7 Second Race","\uD3EC\uB974\uC250 \uCE74\uB808\uB77C\uCEF5 \uC544\uC2DC\uC544 \uB808\uC774\uC2A4 2",""],[2,"18:00","18:30","cer","Formula 1 \xB7 Drivers\u2019 Parade","F1 \uB4DC\uB77C\uC774\uBC84 \uD37C\uB808\uC774\uB4DC",""],[2,"19:44","19:46","cer","National Anthem","\uAD6D\uAC00 \uC5F0\uC8FC",""],[2,"20:00","22:00","f1","Formula 1 \xB7 Grand Prix","F1 \uADF8\uB791\uD504\uB9AC \uACB0\uC2B9","62\uB7A9 \uB610\uB294 120\uBD84"]],acts:[[0,"wharf","F1 Drivers\u2019 Fan Forum","14:30","15:10"],[0,"barge","TOKiMONSTA","15:15","16:15"],[0,"downtown","Borderline","15:30","16:15"],[0,"dbsot","Momocurly","17:45","18:30"],[0,"waterside","Shingo Nakamura","17:45","18:45"],[0,"barge","Major Lazer Soundsystem","18:00","19:00"],[0,"downtown","Spacey Jane","18:30","19:15"],[0,"wharf","Split Enz","19:15","20:15"],[0,"padang","CORTIS","19:30","20:20"],[0,"barge","DJ Snake","21:25","22:30"],[0,"padang","JJ Lin","22:30","23:45"],[1,"wharf","F1 Drivers\u2019 Fan Forum","15:10","15:40"],[1,"waterside","Tinzo + Jojo","15:30","16:45"],[1,"downtown","Ezra Collective","15:45","16:30"],[1,"barge","Flight Facilities DJ Set","15:50","16:45"],[1,"dbsot","Pleasantry","16:00","16:45"],[1,"waterside","Ape Drums","17:45","18:45"],[1,"downtown","Ocean Alley","17:45","18:30"],[1,"barge","Rev Run","18:00","19:00"],[1,"padang","Zara Larsson","18:45","19:45"],[1,"wharf","Goo Goo Dolls","19:30","20:30"],[1,"waterside","HYO","19:50","20:50"],[1,"padang","The Killers","22:30","23:45"],[2,"barge","ZHU","15:45","16:30"],[2,"downtown","The Rubens","15:45","16:30"],[2,"waterside","Monochrome","15:45","16:45"],[2,"dbsot","Lola Amour","16:30","17:15"],[2,"barge","Mark Ronson","17:00","18:00"],[2,"downtown","PREP","17:15","18:00"],[2,"wharf","Janet Jackson","18:15","19:15"],[2,"padang","James Arthur","18:15","19:15"],[2,"padang","Lana Del Rey","22:25","23:55",1]],tba:{stage:"garage",name:"The Garage",days:"\uAE08\xB7\uD1A0\xB7\uC77C",acts:["DJ Admin","SHANE 2SWEET","TeenagePop"]},quietTitles:["\uAD6D\uAC00 \uC5F0\uC8FC"],series:{f1:{code:"F1",cls:"f1"},pcca:{code:"PCCA",cls:"",noRound:!0},cer:{code:"F1",cls:"f1"}},tickets:[{id:"pit",name:"Pit \uADF8\uB79C\uB4DC\uC2A4\uD0E0\uB4DC",zl:"Z1",zones:[1,2,3,4],seat:"pit",sub:"\uBAA8\uB4E0 \uAD6C\uC5ED \uC785\uC7A5 \xB7 \uCD9C\uBC1C\xB7\uD53C\uB2C8\uC2DC \uC9C1\uC120 \uC9C0\uC815\uC11D"},{id:"stamford",name:"Stamford \uADF8\uB79C\uB4DC\uC2A4\uD0E0\uB4DC",zl:"Z4",zones:[4],seat:"stamford",sub:"Zone 4 \uC785\uC7A5 \xB7 7~8\uBC88 \uCF54\uB108 \uC9C0\uC815\uC11D"},{id:"premier",name:"Premier \uC6CC\uD06C\uC5B4\uBC14\uC6C3",zl:"ALL",zones:[1,2,3,4],seat:null,sub:"\uBAA8\uB4E0 \uAD6C\uC5ED \uC790\uC720 \uAD00\uB78C \xB7 \uC9C0\uC815\uC11D \uC5C6\uC74C"},{id:"walk4",name:"Zone 4 \uC6CC\uD06C\uC5B4\uBC14\uC6C3",zl:"Z4",zones:[4],seat:null,sub:"Zone 4 \uC790\uC720 \uAD00\uB78C \xB7 \uC9C0\uC815\uC11D \uC5C6\uC74C"},{id:"none",name:"\uD2F0\uCF13 \uC5C6\uC74C \xB7 \uB458\uB7EC\uBCF4\uAE30",zl:"",zones:null,seat:null,sub:"\uC785\uC7A5 \uC81C\uD55C \uC5C6\uC774 \uBAA8\uB4E0 \uC7A5\uC18C\uB97C \uAC19\uC740 \uBC29\uC2DD\uC73C\uB85C \uBCF4\uC5EC\uC918\uC694"}],ticketSub:"\uB4E4\uC5B4\uAC08 \uC218 \uC788\uB294 \uAD6C\uC5ED\uACFC \uB0B4 \uC790\uB9AC\uB97C \uC9C0\uB3C4\uC5D0 \uD45C\uC2DC\uD574\uC694. \uC5B8\uC81C\uB4E0 \uBC14\uAFC0 \uC218 \uC788\uC5B4\uC694.",ticketNote:"\uAD6C\uC5ED\uBCC4 \uC785\uC7A5 \uBC94\uC704\uB294 2026 \uD2F0\uCF13 \uC548\uB0B4\uB97C \uBC14\uD0D5\uC73C\uB85C \uD55C \uB300\uD45C \uC608\uC2DC\uC608\uC694. \uC2E4\uC81C \uC785\uC7A5 \uBC94\uC704\uB294 \uD2F0\uCF13\uC5D0 \uC801\uD78C \uB0B4\uC6A9\uC744 \uB530\uB77C\uC694.",tl:{from:840,to:1440,rows:["padang","wharf","barge","downtown","waterside","dbsot"],names:{padang:"Padang",wharf:"Wharf",barge:"Barge",downtown:"Downtown",waterside:"Waterside",dbsot:"DBS Outdoor Theatre"},trackTag:'<span class="stag f1">F1 <span class="rd">PCCA</span></span>'},turnEmpty:"\uC774 \uCF54\uB108 \uAC00\uAE4C\uC774\uC5D0 \uD45C\uC2DC\uB41C \uADF8\uB79C\uB4DC\uC2A4\uD0E0\uB4DC\uAC00 \uC5C6\uC5B4\uC694.<br>\uC6CC\uD06C\uC5B4\uBC14\uC6C3 \uAD6C\uC5ED\uC5D0\uC11C \uBCFC \uC218 \uC788\uB294\uC9C0 \uD604\uC7A5 \uC548\uB0B4\uB97C \uD655\uC778\uD558\uC138\uC694.",searchPh:"\uC544\uD2F0\uC2A4\uD2B8, \uBB34\uB300, \uAD00\uB78C\uC11D, \uAC8C\uC774\uD2B8, \uC5ED",quick:["Lana Del Rey","The Killers","CORTIS","Stamford","Padang","City Hall","7\uBC88 \uCF54\uB108"],presets:[{d:0,t:"16:20",l:"\uC5F0\uC2B5 \uC8FC\uD589 1 \xB7 10\uBD84 \uC804"},{d:0,t:"19:40",l:"CORTIS \uACF5\uC5F0 \uC911"},{d:1,t:"16:40",l:"\uC2A4\uD504\uB9B0\uD2B8 \xB7 20\uBD84 \uC804"},{d:1,t:"17:12",l:"\uC2A4\uD504\uB9B0\uD2B8 \uC9C4\uD589 \uC911"},{d:2,t:"19:30",l:"\uACB0\uC2B9 \xB7 30\uBD84 \uC804"},{d:2,t:"20:50",l:"\uACB0\uC2B9 \uC9C4\uD589 \uC911"}],demoRange:[720,1439],amen:{wc:["wc","\uD654\uC7A5\uC2E4"],fnb:["food","\uC2DD\uC74C\uB8CC"],bar:["bar","\uBC14"],water:["drop","\uBB3C \uBCF4\uAE09"],aid:["aid","\uC751\uAE09 \uCC98\uCE58"],info:["info","\uC548\uB0B4 \xB7 \uBD84\uC2E4\uBB3C"],merch:["shirt","\uAD7F\uC988"],tix:["ticket","\uD2F0\uCF13 \uBD80\uC2A4"],walk:["eye","\uC6CC\uD06C\uC5B4\uBC14\uC6C3 \uAD00\uB78C \uC9C0\uC810"],screen:["screen","\uB300\uD615 \uC2A4\uD06C\uB9B0"]},amenLegend:[["wc","\uD654\uC7A5\uC2E4"],["food","\uC2DD\uC74C\uB8CC"],["bar","\uBC14"],["drop","\uBB3C \uBCF4\uAE09"],["aid","\uC751\uAE09 \uCC98\uCE58"],["info","\uC548\uB0B4"],["shirt","\uAD7F\uC988"],["ticket","\uD2F0\uCF13 \uBD80\uC2A4"],["eye","\uAD00\uB78C \uC9C0\uC810"],["screen","\uB300\uD615 \uC2A4\uD06C\uB9B0"]],info:{title:"\uC2F1\uAC00\uD3EC\uB974 \uADF8\uB791\uD504\uB9AC \uC11C\uD0B7 \uB9F5",sub:"\uB9C8\uB9AC\uB098 \uBCA0\uC774 \uC2A4\uD2B8\uB9AC\uD2B8 \uC11C\uD0B7 \xB7 4.927km \xB7 19\uAC1C \uCF54\uB108 \xB7 \uACB0\uC2B9 62\uB7A9 \xB7 \uBC18\uC2DC\uACC4 \uBC29\uD5A5",src:[["\uD2B8\uB799 \uD615\uC0C1","bacinger/f1-circuits (MIT) \uC88C\uD45C\uB97C \uC2E4\uCE21 \uBE44\uC728 \uADF8\uB300\uB85C \uC0AC\uC6A9\uD574\uC694"],["\uBC14\uD0D5 \uC9C0\uB3C4","\xA9 OpenStreetMap \uAE30\uC5EC\uC790 (ODbL) \xB7 OpenFreeMap 2026-09-27\uD310\uC5D0\uC11C \uAC74\uBB3C\xB7\uB3C4\uB85C\xB7\uBB3C\uAC00\xB7\uACF5\uC6D0\xB7MRT \uCD9C\uAD6C\uB97C \uADF8\uB300\uB85C \uADF8\uB838\uC5B4\uC694"],["\uD2B8\uB799 \uC138\uC158 \uC2DC\uAC04","Formula 1 \uACF5\uC2DD \uD0C0\uC784\uD14C\uC774\uBE14 \xB7 \uC2F1\uAC00\uD3EC\uB974 \uC2DC\uAC04(SGT \xB7 UTC+8) \xB7 \uBC14\uB014 \uC218 \uC788\uC5B4\uC694"],["\uBB34\uB300 \uACF5\uC5F0","\uC2F1\uAC00\uD3EC\uB974 GP \uC8FC\uCD5C\uCE21 2026 \uB77C\uC778\uC5C5 \uBC1C\uD45C \xB7 \uBC14\uB014 \uC218 \uC788\uC5B4\uC694"],["\uAD00\uB78C\uC11D\xB7\uAC8C\uC774\uD2B8\xB7\uAD6C\uC5ED","\uC2F1\uAC00\uD3EC\uB974 GP \uACF5\uC2DD \uC11C\uD0B7 \uD30C\uD06C \uB9F5(2026-09-10 \uAE30\uC900)\uC744 \uD2B8\uB799\uC5D0 \uB9DE\uCDB0 \uC2E4\uCE21 \uC9C0\uB3C4 \uC704\uB85C \uC62E\uACBC\uC5B4\uC694. \uACF5\uC2DD \uB9F5\uC740 \uCD95\uCC99\uC774 \uC5C6\uB294 \uC548\uB0B4\uB3C4\uB77C \uD2B8\uB799\uC5D0\uC11C \uBA3C \uACF3\uC77C\uC218\uB85D \uC624\uCC28\uAC00 \uCEE4\uC694. \uAD00\uB78C\uC11D\uC5D0\uC11C \uBCF4\uC774\uB294 \uAD6C\uAC04\uC740 \uCD94\uC815\uCE58\uC608\uC694"],["\uB3C4\uBCF4 \uC2DC\uAC04","\uC9C1\uC120 \uAC70\uB9AC \xD7 1.35, \uBD84\uB2F9 72m, \uD2B8\uB799 \uD6A1\uB2E8 1\uD68C\uB2F9 3\uBD84\uC744 \uB354\uD55C \uC608\uC0C1\uCE58\uC608\uC694"],["\uC54C\uB9BC","\uC774 \uD654\uBA74\uC744 \uC5F4\uC5B4 \uB450\uC5C8\uC744 \uB54C \uB2F4\uC740 \uC77C\uC815 \uC2DC\uC791 30\uBD84 \uC804\uC5D0 \uB5A0\uC694"]]}};var Bs=`/* \uB9CC\uB4E0 \uD30C\uC77C: src/styles/tokens.css\uB97C \uC9C0\uB3C4 \uD638\uC2A4\uD2B8 \uBC94\uC704\uB85C */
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
`;var Is=`/* Live circuit map \u2014 generated by tools/map-css.py from the prototype, re-based on the product DS.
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
`;var Us=`/* \uC11C\uD0B7 \uB9F5 \uBC14\uD0D5 \uC9C0\uB3C4 \u2014 \uC2E4\uCE21(OpenStreetMap) \uBC14\uD0D5 + \uACF5\uC2DD \uC11C\uD0B7 \uD30C\uD06C \uB9F5\uC758 \uD589\uC0AC \uBC30\uCE58.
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
`;var Vs=`/* the product's 2D map chrome, laid over the 3D picture seen from above */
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
`;var Hs=`/* \uB9CC\uB4E0 \uD30C\uC77C: \uC9C0\uB3C4 \uC704 \uAE00\uC790\uC640 \uD540\uC740 \uC571 \uD14C\uB9C8\uAC00 \uC544\uB2C8\uB77C 3D \uC7A5\uBA74\uC758 \uB0AE/\uBC24\uC744 \uB530\uB978\uB2E4 */
#cm #mapwrap[data-scene="night"]{--bg:#07080B;--surface:#0E1015;--surface2:#14171E;--surface3:#1C2029;--line:rgba(255,255,255,.07);--line2:rgba(255,255,255,.13);--text:#F4F5F7;--text2:#A5A9B4;--text3:#7C818E;--brand:#F2F4F7;--onbrand:#0B0C10;--signal:#FFD400;--signal-ink:#FFD400;--signal-line:rgba(255,212,0,.28);--signal-wash:rgba(255,212,0,.07);--f1:#E10600;--wec:#2E7DFF;--imsa:#14D19B;--wrc:#FF8A00;--gtwc:#A77BFF;--scrim:rgba(0,0,0,.6);--grid:rgba(255,255,255,.04);--fill:#1C2029;--seg-on:#2C313C;--seg-on-shadow:none;--tab-on:#2A2E38;--glass:rgba(14,16,21,.74);--glass-hi:rgba(255,255,255,.07);--glass-line:rgba(255,255,255,.09);--elev:0 12px 32px rgba(0,0,0,.5),0 2px 6px rgba(0,0,0,.35);--elev-s:0 4px 14px rgba(0,0,0,.4);--land:#07080B;--dots:rgba(242,244,247,.06);--grid-dot:rgba(242,244,247,.06);--water:#11141A;--shore:rgba(255,255,255,.06);--park:rgba(244,245,247,.025);--bldg:#171A21;--bldg-line:rgba(255,255,255,.06);--stand:#4B505B;--stand-lock:#262A32;--trk-case:#000;--trk:#8E939E;--trk-hi:#F4F5F7;--pitlane:#3C414B;--halo:rgba(7,8,11,.92);--seg-bg:rgba(255,255,255,.04);--bm-green:#0E1310;--bm-water:#0C1219;--bm-shore:rgba(150,175,205,.14);--bm-b0:#13161C;--bm-b1:#171A21;--bm-b2:#1B1F27;--bm-bline:rgba(255,255,255,.055);--bm-hw:#2A2F38;--bm-pri:#252931;--bm-sec:#21252C;--bm-ter:#1E2128;--bm-min:#1A1D23;--bm-svc:#16181E;--bm-path:rgba(244,245,247,.16);--bm-case:transparent;--bm-bcase:#07080B;--bm-deck:#1B1E25;--bm-pier:#101318;--bm-zone:rgba(244,245,247,.035);--bm-zline:rgba(244,245,247,.30);--bm-hatch:rgba(244,245,247,.07);--bm-xstand:#2E323B;--bm-plat:#7C818E;--bm-exit:#7C818E;--bm-rdlab:#6C717D;--bm-op:#C9CCD3;--bm-opline:#07080B}
#cm #mapwrap[data-scene="day"]{--bg:#07080B;--surface:#0E1015;--surface2:#14171E;--surface3:#1C2029;--line:rgba(255,255,255,.07);--line2:rgba(255,255,255,.13);--text:#F4F5F7;--text2:#A5A9B4;--text3:#7C818E;--brand:#F2F4F7;--onbrand:#0B0C10;--signal:#FFD400;--signal-ink:#FFD400;--signal-line:rgba(255,212,0,.28);--signal-wash:rgba(255,212,0,.07);--f1:#E10600;--wec:#2E7DFF;--imsa:#14D19B;--wrc:#FF8A00;--gtwc:#A77BFF;--scrim:rgba(0,0,0,.6);--grid:rgba(255,255,255,.04);--fill:#1C2029;--seg-on:#2C313C;--seg-on-shadow:none;--tab-on:#2A2E38;--glass:rgba(14,16,21,.74);--glass-hi:rgba(255,255,255,.07);--glass-line:rgba(255,255,255,.09);--elev:0 12px 32px rgba(0,0,0,.5),0 2px 6px rgba(0,0,0,.35);--elev-s:0 4px 14px rgba(0,0,0,.4);--land:#07080B;--dots:rgba(242,244,247,.06);--grid-dot:rgba(242,244,247,.06);--water:#11141A;--shore:rgba(255,255,255,.06);--park:rgba(244,245,247,.025);--bldg:#171A21;--bldg-line:rgba(255,255,255,.06);--stand:#4B505B;--stand-lock:#262A32;--trk-case:#000;--trk:#8E939E;--trk-hi:#F4F5F7;--pitlane:#3C414B;--halo:rgba(7,8,11,.92);--seg-bg:rgba(255,255,255,.04);--bm-green:#0E1310;--bm-water:#0C1219;--bm-shore:rgba(150,175,205,.14);--bm-b0:#13161C;--bm-b1:#171A21;--bm-b2:#1B1F27;--bm-bline:rgba(255,255,255,.055);--bm-hw:#2A2F38;--bm-pri:#252931;--bm-sec:#21252C;--bm-ter:#1E2128;--bm-min:#1A1D23;--bm-svc:#16181E;--bm-path:rgba(244,245,247,.16);--bm-case:transparent;--bm-bcase:#07080B;--bm-deck:#1B1E25;--bm-pier:#101318;--bm-zone:rgba(244,245,247,.035);--bm-zline:rgba(244,245,247,.30);--bm-hatch:rgba(244,245,247,.07);--bm-xstand:#2E323B;--bm-plat:#7C818E;--bm-exit:#7C818E;--bm-rdlab:#6C717D;--bm-op:#C9CCD3;--bm-opline:#07080B;--bg:#F2F3F5;--surface:#FFFFFF;--surface2:#F7F8FA;--surface3:#EBEDF1;--line:rgba(16,18,24,.09);--line2:rgba(16,18,24,.16);--text:#14161C;--text2:#565B67;--text3:#6A6E78;--brand:#14161C;--onbrand:#FFFFFF;--signal:#FFD400;--signal-ink:#8C6800;--signal-line:rgba(145,108,0,.30);--signal-wash:rgba(255,212,0,.14);--f1:#C10500;--wec:#1C5FD1;--imsa:#00926A;--wrc:#C06400;--gtwc:#6F45CC;--scrim:rgba(20,22,28,.35);--grid:rgba(0,0,0,.04);--fill:#E6E8EC;--seg-on:#FFFFFF;--seg-on-shadow:0 1px 2px rgba(16,18,24,.12);--tab-on:#ECEEF1;--glass:rgba(255,255,255,.8);--glass-hi:rgba(255,255,255,.6);--glass-line:rgba(16,18,24,.08);--elev:0 12px 32px rgba(16,18,24,.14),0 2px 6px rgba(16,18,24,.08);--elev-s:0 4px 14px rgba(16,18,24,.12);--land:#F2F3F5;--dots:rgba(20,22,28,.07);--grid-dot:rgba(20,22,28,.07);--water:#E2E5EA;--shore:rgba(16,18,24,.08);--park:rgba(20,22,28,.03);--bldg:#E6E8EC;--bldg-line:rgba(16,18,24,.1);--stand:#9DA1AA;--stand-lock:#D7DAE0;--trk-case:#FFFFFF;--trk:#6A6E78;--trk-hi:#14161C;--pitlane:#B3B7BF;--halo:rgba(242,243,245,.95);--seg-bg:rgba(0,0,0,.04);--bm-green:#E2E8E1;--bm-water:#D2DBE5;--bm-shore:rgba(40,70,110,.18);--bm-b0:#E4E6EA;--bm-b1:#DEE1E6;--bm-b2:#D6DAE0;--bm-bline:rgba(16,18,24,.08);--bm-hw:#FFFFFF;--bm-pri:#FFFFFF;--bm-sec:#FFFFFF;--bm-ter:#FDFDFD;--bm-min:#FAFAFB;--bm-svc:#F6F7F8;--bm-path:rgba(20,22,28,.22);--bm-case:#D3D6DC;--bm-bcase:#BFC3CA;--bm-deck:#EDEFF2;--bm-pier:#E9EBEE;--bm-zone:rgba(20,22,28,.035);--bm-zline:rgba(20,22,28,.34);--bm-hatch:rgba(20,22,28,.07);--bm-xstand:#BFC3CA;--bm-plat:#6A6E78;--bm-exit:#6A6E78;--bm-rdlab:#7A7E88;--bm-op:#FFFFFF;--bm-opline:#8E929B}
`;function Ws({cam:n,state:m,ui:p,setTime:t,canvas:c,embed:$,ownBack:v,backLabel:x,post:i,autoOrbit:u,hostInit:C,appClock:S,themeUi:G=!0}){let F=document.getElementById("cmroot"),W=document.getElementById("app"),Z=F.attachShadow({mode:"open"});Z.innerHTML='<style></style><div id="cmhost"><div id="cm"></div></div>',Z.firstChild.textContent=Bs+Is+Us+Vs+Hs;let I=Z.getElementById("cmhost"),M=Z.getElementById("cm"),Y=Date.UTC(Ne.day0[0],Ne.day0[1],Ne.day0[2])-Ne.tz.off*36e5,P=null,Q=!1,b=!1,U=null,z=0,_=0,at=-1,rt={ms:0,speed:0,demo:!0},tt=new Set,st=()=>Y+m.day*864e5+m.min*6e4,Ft=()=>tt.forEach(X=>{try{X()}catch(ft){console.error(ft)}});function Tt(X){let ft=Math.floor((X-Y)/864e5),At=(X-Y-ft*864e5)/6e4;ft<0?t(0,720):ft>2?t(2,1439):t(ft,At<360?1439:At)}let Xt={},oe={get:(X,ft)=>Object.prototype.hasOwnProperty.call(Xt,X)?Xt[X]:ft,set:(X,ft)=>{Xt[X]=ft,i("store",{op:"set",key:X,value:ft})},del:X=>{delete Xt[X],i("store",{op:"del",key:X})}},dt=()=>{let X=document.documentElement.dataset.theme;return X==="light"||X==="dark"?X:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"},xt=()=>{I.dataset.theme=dt()};new MutationObserver(xt).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),matchMedia("(prefers-color-scheme: dark)").addEventListener("change",xt);let ie={base:0,at:0,speed:1,demo:!1},q=()=>{let X=C&&C.clock;X&&isFinite(X.now)?(ie.base=X.now,ie.at=Date.now(),ie.speed=X.speed==null?1:X.speed,ie.demo=!!X.demo):(ie.base=Date.now(),ie.at=ie.base,ie.speed=1,ie.demo=!1)},pt=()=>ie.base+(Date.now()-ie.at)*ie.speed,Mt=X=>X>=Y+12*36e5&&X<Y+3*864e5,it=()=>{let X=pt();Mt(X)&&Tt(X)};S&&(q(),it(),C.onClock=()=>{q(),Q&&it(),Ft()});let gt={store:oe,root:M,CK:S?{get demo(){return ie.demo},get speed(){return ie.speed}}:{get demo(){return rt.demo},get speed(){return rt.speed}},now:()=>S?pt():rt.ms,setClock:(X,ft)=>{if(S){i("clock",{t:X,speed:ft??1});return}rt.ms=X,rt.speed=ft??1,rt.demo=!0,Tt(X),Ft()},setReal:()=>{if(S){i("clock",{real:!0});return}rt.ms=Date.now(),rt.speed=1,rt.demo=!1,Tt(rt.ms),Ft()},onClock:X=>(tt.add(X),()=>tt.delete(X)),active:()=>Q,exit:()=>{$?i("close",{}):_t()},exitLabel:()=>x||"3D\uB85C \uBCF4\uAE30",exitAria:()=>x?x+"\uB85C \uB3CC\uC544\uAC00\uAE30":"3D\uB85C \uBCF4\uAE30",theme:dt,setTheme:X=>{X==="light"||X==="dark"?document.documentElement.dataset.theme=X:delete document.documentElement.dataset.theme,xt(),i("theme",{theme:X})},onTicket:X=>i("ticket",X||{}),seatView:X=>{X&&(_t(!0),p.enterSeat(X,"mid"))},onView:X=>{b&&Nt(X)}},St={x:0,y:0};function Ct(){let X=M.querySelector("#map");if(!X)return;let ft=X.getBoundingClientRect(),At=c.getBoundingClientRect();ft.width>0&&ft.height>0&&(St.x=ft.left-At.left,St.y=ft.top-At.top)}addEventListener("resize",()=>{Q&&(Ct(),b&&Nt(P.V))});function Pt(X){let ft=c.clientWidth||1,At=c.clientHeight||1;return{tx:(ft/2-St.x-X.tx)/X.k,tz:(At/2-St.y-X.ty)/X.k,dist:n.flatDist(X.k,At,ft/At),yaw:Ya.yaw,pitch:Ya.pitch,fov:Ya.fov}}function Nt(X){n.snap(Pt(X))}function he(){C&&C.store&&Object.assign(Xt,C.store),M.innerHTML=Ns(Ne),xt(),P=Ps(gt,_s,Ne);let X=document.createElement("div");X.className="cgrp glass g3d",X.innerHTML='<button type="button" id="b-3d" aria-label="3D\uB85C \uBCF4\uAE30">3D</button>',M.querySelector("#ctrl").appendChild(X),X.firstChild.addEventListener("click",()=>_t());let ft=document.createElement("button");ft.type="button",ft.className="rbtn glass",ft.id="b-3d-m",ft.setAttribute("aria-label","3D\uB85C \uBCF4\uAE30"),ft.textContent="3D";let At=M.querySelector(".tbar");At.insertBefore(ft,At.firstChild),ft.addEventListener("click",()=>_t()),v||I.classList.add("noexit"),G||new MutationObserver(()=>{for(let pe of M.querySelectorAll("[data-th]")){let Zt=pe.parentElement,ge=Zt&&Zt.previousElementSibling;Zt&&Zt.style.display!=="none"&&(Zt.style.display="none",ge&&ge.classList.contains("sh")&&(ge.style.display="none"))}}).observe(M,{childList:!0,subtree:!0}),setInterval(()=>{Q&&(S?Math.floor(pt()/6e4)!==at&&(at=Math.floor(pt()/6e4),it()):rt.speed>0&&(rt.ms+=1e3*rt.speed,Tt(rt.ms),Ft()))},1e3)}function me(){if(Q||m.seat)return;Q=!0,b=!1,clearTimeout(z),U={yaw:n.cur.yaw,pitch:n.cur.pitch},S?it():(rt.ms=st(),rt.speed=0,rt.demo=!0),F.hidden=!1,F.classList.remove("show"),P||he(),P.enter(),Ft();let X=P.V,ft=c.clientWidth||1,At=c.clientHeight||1,pe=ne(At/2/(Math.tan(Fe(ft/At)/2)*n.cur.dist)*1.15,X.kMin,X.kMax);Ct();let Zt=M.querySelector("#map"),ge=Zt&&Zt.clientWidth||ft,g=Zt&&Zt.clientHeight||At;P.go({k:pe,tx:ge/2-n.cur.tx*pe,ty:g/2-n.cur.tz*pe},!1);let D=m.sel&&Object.keys(P.STAND_OF).find(V=>P.STAND_OF[V]===m.sel);D&&P.select("spot",D,{fly:!1}),n.setFlat(!0),n.setAuto(!1);let K=m.reduce?.01:1;n.flyTo(Pt(P.V),K),W.classList.add("flat");let J=++_,wt=()=>{if(!(!Q||J!==_)){if(n.flying()){requestAnimationFrame(wt);return}b=!0,Ct(),Nt(P.V),F.classList.add("show"),P.layout(),Ct(),Nt(P.V)}};requestAnimationFrame(wt),i("mode",{mode:"top"})}let Fe=X=>{let ft=en*Math.PI/180;return X<1&&(ft=2*Math.atan(Math.tan(ft/2)/Math.max(X,.45)*.72)),ft};function _t(X){if(!Q)return;Q=!1,b=!1,clearTimeout(z),_++,P.closeOverlays(),F.classList.remove("show"),z=setTimeout(()=>{Q||(F.hidden=!0)},260),W.classList.remove("flat");let ft=P.S.sel&&P.S.sel.type==="spot"?P.STAND_OF[P.S.sel.id]:null;ft&&!X&&p.select(ft,!1),n.setFlat(!1);let At=n.cur,pe=c.clientWidth||1,Zt=c.clientHeight||1,ge=Zt/2/Math.tan(Fe(pe/Zt)/2),g=ne(ge/(P.V.k*1.15),160,3e3);X?n.goal.fov=n.cur.fov=en:n.flyTo({tx:At.tx,tz:At.tz,dist:g,yaw:U?U.yaw:2.15,pitch:U?ne(U.pitch,.3,.9):.6,fov:en},m.reduce?.01:1),u(),i("mode",{mode:"3d"})}let He=null;function Oe(X){!P||X===He||(He=X,M.querySelector("#mapwrap").dataset.scene=X?"night":"day")}return{enter:me,leave:_t,scene:Oe,toggle:()=>Q?_t():me(),isOn:()=>Q,api:()=>P,clock:rt}}var Zn=[[-90,[.006,.009,.028],[.05,.044,.066],[1,.4,.2],0,[.034,.04,.066],1,15e-5],[-14,[.006,.009,.028],[.05,.044,.066],[1,.4,.2],0,[.034,.04,.066],1,15e-5],[-8,[.018,.028,.085],[.15,.11,.16],[1,.4,.2],0,[.052,.06,.105],.9,15e-5],[-4,[.045,.07,.19],[.48,.27,.25],[1,.4,.2],0,[.105,.115,.19],.68,15e-5],[0,[.09,.13,.3],[.86,.44,.26],[1,.36,.14],.28,[.185,.185,.265],.4,14e-5],[4,[.12,.19,.4],[.92,.56,.32],[1,.52,.24],.8,[.19,.205,.29],.22,12e-5],[10,[.13,.24,.5],[.8,.66,.5],[1,.74,.48],1.02,[.225,.255,.35],.11,1e-4],[25,[.11,.25,.58],[.6,.7,.86],[1,.9,.76],1.15,[.255,.315,.44],.05,8e-5],[60,[.1,.24,.6],[.52,.68,.9],[1,.95,.86],1.2,[.26,.335,.47],.03,7e-5],[90,[.1,.24,.6],[.52,.68,.9],[1,.95,.86],1.2,[.26,.335,.47],.03,7e-5]],Ks=[[-90,null],[-14,null],[-8,[.06,.062,.115]],[-4,[.15,.15,.26]],[0,[.33,.3,.4]],[4,[.52,.48,.52]],[10,[.64,.64,.68]],[25,null],[60,null],[90,null]],Xa=(n,m,p)=>[ue(n[0],m[0],p),ue(n[1],m[1],p),ue(n[2],m[2],p)];function Qn(n,m){let p=0;for(;p<Zn.length-2&&n>Zn[p+1][0];)p++;let t=Zn[p],c=Zn[p+1],$=ne((n-t[0])/(c[0]-t[0]),0,1),v=Xa(t[1],c[1],$),x=Xa(t[2],c[2],$),i=Xa(t[3],c[3],$),u=ue(t[4],c[4],$),C=Xa(t[5],c[5],$),S=ue(t[6],c[6],$),G=ue(t[7],c[7],$),F=Ks[p][1]||t[2],W=Ks[p+1][1]||c[2],Z=Xa(F,W,$),I=Math.PI/180,M=Math.cos(n*I),Y=[Math.sin(m*I)*M,Math.sin(n*I),-Math.cos(m*I)*M],P=[i[0]*u,i[1]*u,i[2]*u],Q=[.47,.46,.44],b=Math.max(Y[1],0),U=[Q[0]*(P[0]*b+C[0]),Q[1]*(P[1]*b+C[1]),Q[2]*(P[2]*b+C[2])],z=Xa(Xa(Z,x,.3),v,.2);return{alt:n,az:m,sunDir:new Float32Array(Y),sunCol:new Float32Array(P),sunK:u,ambSky:new Float32Array(C),ambGnd:new Float32Array([C[0]*.55+.02*u,C[1]*.52+.02*u,C[2]*.48+.02*u]),skyZen:new Float32Array(v),skyHor:new Float32Array(x),skyHor2:new Float32Array(Z),sunGlow:new Float32Array([i[0]*u*.9,i[1]*u*.8,i[2]*u*.7]),fogCol:new Float32Array(z),fogDen:G,night:S,flood:S,exposure:1,land:new Float32Array(Q),outCol:new Float32Array(Xa(U,z,.6)),bloomK:ue(.05,.55,S)}}var Ve=Math.PI/180;function Pn(n,m,p){let t=n/864e5+24405875e-1,c=(t-2451545)/36525,$=(280.46646+c*(36000.76983+c*3032e-7))%360,v=357.52911+c*(35999.05029-1537e-7*c),x=.016708634-c*(42037e-9+1267e-10*c),i=Math.sin(v*Ve)*(1.914602-c*(.004817+14e-6*c))+Math.sin(2*v*Ve)*(.019993-101e-6*c)+Math.sin(3*v*Ve)*289e-6,u=125.04-1934.136*c,C=$+i-.00569-.00478*Math.sin(u*Ve),S=23+(26+(21.448-c*(46.815+c*(59e-5-c*.001813)))/60)/60+.00256*Math.cos(u*Ve),G=Math.asin(Math.sin(S*Ve)*Math.sin(C*Ve)),F=Math.tan(S*Ve/2)**2,W=4/Ve*(F*Math.sin(2*$*Ve)-2*x*Math.sin(v*Ve)+4*x*F*Math.sin(v*Ve)*Math.cos(2*$*Ve)-.5*F*F*Math.sin(4*$*Ve)-1.25*x*x*Math.sin(2*v*Ve)),M=((((n/6e4%1440+1440)%1440+W+4*p)%1440+1440)%1440/4-180)*Ve,Y=m*Ve,P=Math.sin(Y)*Math.sin(G)+Math.cos(Y)*Math.cos(G)*Math.cos(M),Q=90-Math.acos(Math.max(-1,Math.min(1,P)))/Ve,b=(Math.atan2(Math.sin(M),Math.cos(M)*Math.sin(Y)-Math.tan(G)*Math.cos(Y))/Ve+180+360)%360;return{alt:Q,az:b}}function Gs(n,m,p,t,c,$){let v=Date.UTC(n,m-1,p,0,0)-t*36e5,x=900,i=1260;for(let u=0;u<30;u++){let C=(x+i)/2;Pn(v+C*6e4,c,$).alt>-.833?x=C:i=C}return(x+i)/2}var js={};for(let[n,m]of Object.entries(Ne.standOf))js[m]=Ne.spots.find(p=>p.id===n);var an={raw:Ne,day0:Ne.day0,tz:Ne.tz.off,tzAbbr:Ne.tz.abbr,days:Ne.days,sessions:Ne.track,spotOfStand:js,landmarks:Ne.landmarks,stages:Ne.stages,gates:Ne.gates,transit:Ne.transit,range:[720,1439],info:Ne.info};var Lt=n=>document.getElementById(n),_e=(n,m,p)=>{let t=document.createElement(n);return m&&(t.className=m),p!=null&&(t.textContent=p),t},Jn=n=>String(Math.floor(n/60)).padStart(2,"0")+":"+String(Math.round(n)%60).padStart(2,"0"),Ys=n=>{let[m,p]=n.split(":").map(Number);return m*60+p},Xs=1.2914,qs=103.864;function Zs(n){let{meta:m,cam:p,state:t,VENUE:c,R:$}=n,x=Object.keys(m.stands).map((g,D)=>{let K=m.stands[g],J=c.spotOfStand[g];return{id:g,i:D,...K,zone:J?J.zone:null,desc:J?J.desc:"",turnsNear:null}}),i=m.turns.map(g=>[g.n,g.s]);for(let g of x){let D=null,K=1e9;for(let[k,nt]of i){let et=Math.abs(nt-g.ts);et=Math.min(et,m.trackLen-et),et<K&&(K=et,D=k)}g.turn=K<160?D:null;let J=i.slice().sort((k,nt)=>k[1]-nt[1]),wt=J.find(k=>k[1]>g.ts)||J[0],V=J.slice().reverse().find(k=>k[1]<=g.ts)||J[J.length-1];g.where=g.turn?`${g.turn}\uBC88 \uCF54\uB108 \uADFC\uCC98`:`${V[0]}\uBC88\uACFC ${wt[0]}\uBC88 \uCF54\uB108 \uC0AC\uC774`}let u=c.sessions.map(g=>({day:g[0],a:Ys(g[1]),b:Ys(g[2]),series:g[3],ko:g[5],note:g[6]})),[C,S,G]=c.day0,F=[0,1,2].map(g=>Gs(C,S+1,G+g,c.tz,Xs,qs)),W=Lt("standlist"),Z={};Lt("standcount").textContent=String(x.length);let I=x.slice().sort((g,D)=>(g.zone||9)-(D.zone||9)||g.ts-D.ts);for(let g of I){let D=_e("li");D.dataset.id=g.id;let K=_e("button","srow");K.type="button",K.setAttribute("aria-expanded","false");let J=_e("span");J.append(_e("b",null,g.name),_e("small",null,g.where)),K.append(J),g.zone&&K.append(_e("span","zb","Zone "+g.zone));let wt=_e("div","sbody");g.desc&&wt.append(_e("p",null,g.desc));let V=_e("div","sfacts");V.innerHTML=`<span>\uAE38\uC774 <b>${Math.round(g.len)}m</b></span><span>\uD2B8\uB799\uAE4C\uC9C0 <b>${Math.round(g.td)}m</b></span>`,wt.append(V);let k=_e("button","btn","\uC790\uB9AC\uC5D0\uC11C \uBCF4\uAE30");k.type="button",k.addEventListener("click",()=>Q(g.id)),wt.append(k),K.addEventListener("click",()=>Y(t.sel===g.id?null:g.id,!0)),D.append(K,wt),W.append(D),Z[g.id]={li:D,b:K}}function M(){for(let g of x){let D=Z[g.id],K=t.sel===g.id;D.li.classList.toggle("on",K),D.b.setAttribute("aria-expanded",K?"true":"false"),D.li.hidden=!!(t.zone&&g.zone!==t.zone)}}function Y(g,D){if(t.sel=g,M(),Pt(),!g)return;let K=m.stands[g];if(Z[g].li.scrollIntoView({block:"nearest",behavior:t.reduce?"auto":"smooth"}),D){let J=K.look[0]-K.c[0],wt=K.look[1]-K.c[1],V=Math.max(K.len,60);p.flyTo({tx:(K.c[0]+K.look[0])/2,tz:(K.c[1]+K.look[1])/2,dist:ne(V*3,220,520),yaw:Math.atan2(J,wt)+.5,pitch:.52},1.5)}}Lt("zoneseg").addEventListener("click",g=>{let D=g.target.closest("button");if(D){t.zone=D.dataset.z?+D.dataset.z:null;for(let K of Lt("zoneseg").children)K.setAttribute("aria-pressed",K===D?"true":"false");t.sel&&t.zone&&x.find(K=>K.id===t.sel).zone!==t.zone&&(t.sel=null),M(),Pt()}});function P(g,D){let K=m.stands[g],J=K.rows[D],wt=n.crowd.seatNear(g,J[0],J[2]);if(!wt)return J;let V=wt.eye,k=Math.atan2(-K.dn[0],-K.dn[1]),nt=Math.atan2(J[3]-V[0],J[4]-V[2])-k;nt=Math.atan2(Math.sin(nt),Math.cos(nt)),nt=ne(nt,-.45,.45);let et=Math.max(18,Math.hypot(J[3]-V[0],J[4]-V[2]));return[V[0],V[1],V[2],V[0]+Math.sin(k+nt)*et,V[2]+Math.cos(k+nt)*et]}function Q(g,D){let K=m.stands[g];t.sel=g,t.seat=g,D&&(t.row=D);let J=P(g,t.row);p.enterSeat(J.slice(0,3),[J[3],.9,J[4]],t.reduce?.01:1.6),Lt("seatname").textContent=K.name+" \uAD00\uB78C\uC11D";let wt=x.find(V=>V.id===g);Lt("seatsub").textContent=wt.where+` \xB7 \uB208\uB192\uC774 ${J[1].toFixed(1)}m`;for(let V of Lt("rowseg").children)V.setAttribute("aria-pressed",V.dataset.r===t.row?"true":"false");Lt("seathud").hidden=!1,Lt("top").hidden=!0,Lt("panel").classList.remove("open"),pt(!0,matchMedia("(pointer: coarse)").matches?"\uB04C\uC5B4\uC11C \uB458\uB7EC\uBCF4\uACE0, \uB450 \uC190\uAC00\uB77D\uC73C\uB85C \uB2F9\uACA8 \uBCF4\uC138\uC694":"\uB04C\uC5B4\uC11C \uB458\uB7EC\uBCF4\uACE0, \uD720\uB85C \uB2F9\uACA8 \uBCF4\uC138\uC694"),M(),Pt()}function b(){if(!t.seat)return;let g=t.seat,D=m.stands[g];t.seat=null;let K=D.look[0]-D.c[0],J=D.look[1]-D.c[1];p.leaveSeat({tx:(D.c[0]+D.look[0])/2,tz:(D.c[1]+D.look[1])/2,dist:ne(Math.max(D.len,60)*3,220,520),yaw:Math.atan2(K,J)+.5,pitch:.52}),Lt("seathud").hidden=!0,Lt("top").hidden=!1,pt(!1),Pt()}Lt("seatback").addEventListener("click",b),Lt("rowseg").addEventListener("click",g=>{let D=g.target.closest("button");D&&t.seat&&(t.row=D.dataset.r,U())});function U(){let g=P(t.seat,t.row),D={yaw:p.seat.gyaw,pitch:p.seat.gpitch,fov:p.seat.gfov};p.enterSeat(g.slice(0,3),[g[3],.9,g[4]],t.reduce?.01:.6),p.seat.yaw=p.seat.gyaw=D.yaw,p.seat.pitch=p.seat.gpitch=D.pitch,p.seat.fov=p.seat.gfov=D.fov;let K=x.find(J=>J.id===t.seat);Lt("seatsub").textContent=K.where+` \xB7 \uB208\uB192\uC774 ${g[1].toFixed(1)}m`;for(let J of Lt("rowseg").children)J.setAttribute("aria-pressed",J.dataset.r===t.row?"true":"false")}let z=Lt("dayseg");c.days.forEach((g,D)=>{let K=_e("button",null,g.w);K.type="button",K.dataset.d=D,K.setAttribute("aria-label",`${g.d.replace(".","\uC6D4 ")}\uC77C ${g.w}\uC694\uC77C`),z.append(K)}),z.addEventListener("click",g=>{let D=g.target.closest("button");D&&n.setTime(+D.dataset.d,t.min)});let _=Lt("tslider"),[at,rt]=c.range;_.min=at,_.max=rt,_.addEventListener("input",()=>n.setTime(t.day,+_.value));let tt=g=>(g-at)/(rt-at)*100,st=null,Ft=.12,Tt=[0,0];function Xt(){let g=[],D=V=>Math.round(255*Math.pow(ne(V*(2.51*V+.03)/(V*(2.43*V+.59)+.14),0,1),.45454545454545453));for(let V=at;V<=rt;V+=15){let k=Date.UTC(C,S,G+t.day,0,0)-c.tz*36e5+V*6e4,nt=Pn(k,Xs,qs),et=Qn(nt.alt,nt.az),R=[0,1,2].map(ct=>D(et.skyHor[ct]*.55+et.skyZen[ct]*.45));g.push(`rgb(${R[0]},${R[1]},${R[2]}) ${tt(V).toFixed(1)}%`)}Lt("tbsky").style.background=`linear-gradient(90deg, ${g.join(",")})`;let K=Lt("tbsess");K.textContent="";for(let V of u)if(V.day===t.day){let k=_e("span",V.series==="f1"?"":"o");k.style.left=tt(V.a)+"%",k.style.width=Math.max(.6,tt(V.b)-tt(V.a))+"%",K.append(k)}let J=F[t.day];Lt("tbsun").style.left=tt(J)+"%",Lt("tbsun").firstElementChild.textContent="\uD574\uB118\uC774 "+Jn(J);let wt=Lt("tbchips");wt.textContent="";for(let V of u)if(V.day===t.day){let k=_e("button","chip",`${V.ko} ${Jn(V.a)}`);k.type="button",k.dataset.a=V.a,k.dataset.b=V.b,k.addEventListener("click",()=>n.setTime(t.day,Math.min(V.a+Math.min(10,(V.b-V.a)/2),V.b-1))),wt.append(k)}for(let V of z.children)V.setAttribute("aria-pressed",+V.dataset.d===t.day?"true":"false")}let oe=-1;function dt(){oe!==t.day&&(Xt(),oe=t.day),_.value=Math.round(t.min),_.setAttribute("aria-valuetext",`${c.days[t.day].w}\uC694\uC77C ${Jn(t.min)}`),Lt("tbtime").textContent=Jn(t.min);let g=u.filter(V=>V.day===t.day),D=g.find(V=>t.min>=V.a&&t.min<V.b),K=g.filter(V=>V.a>t.min).sort((V,k)=>V.a-k.a)[0],J=Lt("tbstate"),wt;if(D)wt=`${D.ko} \uC9C4\uD589 \uC911`;else if(K){let V=Math.round(K.a-t.min);wt=`${K.ko} ${V>=60?Math.floor(V/60)+"\uC2DC\uAC04"+(V%60?" "+V%60+"\uBD84":""):V+"\uBD84"} \uB4A4`}else wt="\uC624\uB298 \uD2B8\uB799 \uC77C\uC815\uC774 \uB05D\uB0AC\uC5B4\uC694";J.classList.toggle("live",!!D),J.lastElementChild.textContent=wt,st=D&&D.series==="f1"?{...D,cars:22}:null,Tt[0]=K&&K.series==="f1"&&!D&&K.a-t.min<=5?1:0,Tt[1]=D?1:0,Ft=D?D.series==="f1"?1:.55:K&&K.a-t.min<60?.5:.12;for(let V of Lt("tbchips").children)V.setAttribute("aria-pressed",t.min>=+V.dataset.a&&t.min<+V.dataset.b?"true":"false");Pt()}let xt={btnset:Lt("popset"),btninfo:Lt("popinfo")};for(let[g,D]of Object.entries(xt))Lt(g).addEventListener("click",()=>{let K=D.hidden;for(let[J,wt]of Object.entries(xt))wt.hidden=!0,Lt(J).setAttribute("aria-pressed","false");D.hidden=!K,Lt(g).setAttribute("aria-pressed",K?"true":"false"),Pt()});Lt("popset").addEventListener("click",g=>{let D=g.target.closest(".opt");if(D){let J=D.dataset.layer;t.layers[J]=!t.layers[J],D.setAttribute("aria-pressed",t.layers[J]?"true":"false"),Pt();return}let K=g.target.closest("#qseg button");if(K){t.quality=K.dataset.q,t.scale=1,t.degrade=0;for(let J of Lt("qseg").children)J.setAttribute("aria-pressed",J===K?"true":"false")}});let ie=[["\uAC74\uBB3C",`OpenStreetMap\uC5D0 \uC62C\uB77C\uC628 \uAC74\uBB3C\uACFC \uAC74\uBB3C \uBD80\uBD84 ${m.counts.buildings.toLocaleString("ko-KR")}\uAC1C\uC758 \uC724\uACFD\uACFC \uB192\uC774\uB97C \uADF8\uB300\uB85C \uC138\uC6E0\uC5B4\uC694. \uCC3D\uBB38 \uBD88\uBE5B\uACFC 1\uCE35 \uC0C1\uC810\uC740 \uADF8\uB9BC\uC774\uC5D0\uC694.`],["\uD2B8\uB799","\uC571\uC758 \uC11C\uD0B7 \uB9F5\uACFC \uAC19\uC740 \uC2E4\uCE21 \uC88C\uD45C\uC608\uC694. \uD3ED\uC740 \uACF5\uC2DD \uBC94\uC704 10~15m \uC548\uC5D0\uC11C 11m\uB85C \uADF8\uB838\uC5B4\uC694."],["\uAD00\uB78C\uC11D","\uACF5\uC2DD \uC11C\uD0B7 \uD30C\uD06C \uB9F5 2026\uB144 9\uC6D4 10\uC77C\uD310\uC758 \uC790\uB9AC\uB97C \uC62E\uACBC\uC5B4\uC694. \uC548\uB0B4\uB3C4\uC5D0 \uCD95\uCC99\uC774 \uC5C6\uC5B4 \uC704\uCE58\uC5D0 \uC624\uCC28\uAC00 \uC788\uACE0, \uB192\uC774\uC640 \uAE30\uC6B8\uAE30\uB294 \uCD94\uC815\uC774\uC5D0\uC694."],["\uC870\uBA85","2008\uB144 \uACF5\uC2DD \uACC4\uD68D\uC758 \uB192\uC774 10m, \uAE30\uB465 \uAC04\uACA9 32m, \uD22C\uAD11\uAE30 \uAC04\uACA9 4m\uB97C \uB530\uB790\uC5B4\uC694. \uD2B8\uB799\uC758 \uC5B4\uB290 \uCABD\uC5D0 \uC11C \uC788\uB294\uC9C0\uB294 \uCD94\uC815\uC774\uC5D0\uC694."],["\uACE0\uAC00\uB3C4\uB85C\uC640 \uB300\uAD00\uB78C\uCC28","\uC9C0\uB3C4\uC5D0 \uB192\uC774\uAC00 \uC5C6\uB294 \uACE0\uAC00\uB3C4\uB85C\uB294 20m\uAE4C\uC9C0 \uC62C\uB838\uC5B4\uC694. \uC2F1\uAC00\uD3EC\uB974 \uD50C\uB77C\uC774\uC5B4\uB294 \uC9C0\uB3C4\uC5D0 \uC788\uB294 \uC790\uB9AC\uC640 \uD06C\uAE30 \uADF8\uB300\uB85C, \uC9C0\uB984 150m\uC5D0 \uAF2D\uB300\uAE30 165m\uC778 \uACE0\uB9AC\uB85C \uADF8\uB838\uC5B4\uC694."],["\uD574\uC640 \uD558\uB298","\uC2F1\uAC00\uD3EC\uB974\uC758 \uADF8 \uB0A0\uC9DC\uC640 \uC2DC\uAC01\uC73C\uB85C \uD574\uC758 \uC704\uCE58\uB97C \uACC4\uC0B0\uD588\uC5B4\uC694. \uAD6C\uB984\uC740 \uADF8\uB9BC\uC774\uACE0, \uB0A0\uC528\uC640 \uB2EC\uC740 \uB123\uC9C0 \uC54A\uC558\uC5B4\uC694."],["\uC138\uC158 \uC2DC\uAC01","Formula 1 \uACF5\uC2DD \uD0C0\uC784\uD14C\uC774\uBE14\uC758 \uC2F1\uAC00\uD3EC\uB974 \uC2DC\uAC04\uC774\uC5D0\uC694. \uBC14\uB014 \uC218 \uC788\uC5B4\uC694."],["\uC2A4\uD06C\uB9B0, \uB9E4\uC810, \uBB34\uB300, \uAC8C\uC774\uD2B8","\uACF5\uC2DD \uC11C\uD0B7 \uD30C\uD06C \uB9F5\uC5D0 \uD45C\uC2DC\uB41C \uC790\uB9AC\uC5D0 \uC138\uC6E0\uC5B4\uC694. \uBAA8\uC591\uACFC \uD06C\uAE30, \uD5A5\uD558\uB294 \uCABD\uC740 \uADF8\uB9BC\uC774\uC5D0\uC694. \uBB34\uB300 \uC870\uBA85\uC740 \uACF5\uC2DD \uB77C\uC778\uC5C5\uC758 \uACF5\uC5F0 \uC2DC\uAC04\uC5D0 \uCF1C\uC838\uC694."],["\uCC28 \uBAA8\uD615","F1 2026 concept \xB7 polygon model \xB7 \uB9CC\uB4E0 \uC774 Qvist_designs \xB7 CC BY 4.0 \xB7 sketchfab.com/3d-models/ea3bde709b1e4dc9b0ec8557d106ed42 \xB7 \uBD80\uD488 \uB098\uB204\uAE30 filan214 \xB7 \uC904\uC774\uAE30 BadCodes \xB7 Gantry\uC5D0\uC11C \uC88C\uD45C\uC640 \uB3C4\uC0C9\uC744 \uBC14\uAFB8\uACE0 \uBA3C \uCC28\uC6A9\uC73C\uB85C \uB354 \uC904\uC600\uC5B4\uC694."],["\uCC28, \uAD00\uC911, \uB098\uBB34","\uB2EC\uB9AC\uB294 \uCC28\uC758 \uC6C0\uC9C1\uC784\uACFC \uAD00\uC911, \uAC78\uC5B4 \uB2E4\uB2C8\uB294 \uC0AC\uB78C, \uB098\uBB34\uC640 \uAC00\uB85C\uB4F1, \uD2B8\uB799 \uC606 \uAD11\uACE0\uD310\uACFC \uAE43\uBC1C\uC740 \uADF8\uB9BC\uC774\uC5D0\uC694. \uC2E4\uC81C \uAE30\uB85D\uC774\uB098 \uC704\uCE58\uAC00 \uC544\uB2C8\uC5D0\uC694. \uAD11\uACE0\uD310\uACFC \uC804\uAD11\uD310\uC5D0\uB294 Gantry \uB85C\uACE0\uC640 \uBB38\uAD6C\uB97C \uB123\uC5C8\uC5B4\uC694."],["\uC9C0\uB3C4 \uC790\uB8CC","\xA9 OpenStreetMap \uAE30\uC5EC\uC790 \xB7 OpenFreeMap 2026\uB144 9\uC6D4 27\uC77C\uD310"]];for(let[g,D]of ie){let K=_e("li");K.append(_e("b",null,g),document.createTextNode(D)),Lt("srclist").append(K)}Lt("mtoggle").addEventListener("click",()=>{Lt("panel").classList.toggle("open"),setTimeout(Pt,300)}),Lt("pclose").addEventListener("click",()=>{Lt("panel").classList.remove("open"),setTimeout(Pt,300)}),addEventListener("keydown",g=>{if(g.key==="Escape"){t.seat&&b();for(let[D,K]of Object.entries(xt))K.hidden=!0,Lt(D).setAttribute("aria-pressed","false");Lt("panel").classList.remove("open")}}),Lt("gl").addEventListener("keydown",g=>{let D=g.key,K=!0;t.seat?D==="ArrowLeft"?p.seat.gyaw+=.12:D==="ArrowRight"?p.seat.gyaw-=.12:D==="ArrowUp"?p.seat.gpitch+=.08:D==="ArrowDown"?p.seat.gpitch-=.08:K=!1:D==="ArrowLeft"?p.goal.yaw+=.15:D==="ArrowRight"?p.goal.yaw-=.15:D==="ArrowUp"?p.goal.pitch+=.08:D==="ArrowDown"?p.goal.pitch-=.08:D==="+"||D==="="?p.goal.dist*=.85:D==="-"?p.goal.dist*=1.18:K=!1,K&&(g.preventDefault(),p.goal.pitch=ne(p.goal.pitch,.14,1.5),p.goal.dist=ne(p.goal.dist,45,3600),p.poke())});let q=0;function pt(g,D){let K=Lt("hint");g?(K.textContent=D,K.classList.remove("off"),clearTimeout(q),q=setTimeout(()=>K.classList.add("off"),5200)):K.classList.add("off")}let Mt=Lt("labels"),it=[],gt=(g,D,K,J,wt,V,k,nt={})=>{wt.classList.add("lb",g),wt.hidden=!0,Mt.append(wt),it.push({kind:g,x:D,y:K,z:J,node:wt,pri:V,w:k,h:g==="stand"?28:22,shown:!1,...nt})};for(let g of x){let D=_e("div"),K=_e("button");K.type="button",K.tabIndex=-1,K.append(_e("i"),document.createTextNode(g.name)),K.addEventListener("click",()=>{Lt("panel").classList.contains("open")===!1&&innerWidth<860&&Lt("panel").classList.add("open"),Y(g.id,!0)}),D.append(K),gt("stand",g.c[0],g.top+5,g.c[1],D,20+(g.len>80?5:0),g.name.length*7.4+34,{id:g.id,zone:g.zone})}for(let g of m.turns)gt("turn",g.x,2.5,g.z,_e("div",null,String(g.n)),10,22,{cx:g.cx,cz:g.cz});for(let g of c.landmarks){let D=_e("div",g.w?"w":null,g.t);gt("place",g.xy[0],m.placeH&&m.placeH[g.t]||4,g.xy[1],D,g.r===1?30:g.r===2?8:4,g.t.length*13+4,{r:g.r})}for(let g of m.gates)gt("gate",g.xy[0],6,g.xy[1],_e("div",null,"\uAC8C\uC774\uD2B8 "+g.n),6,52);let St=!0,Ct=null,Pt=()=>{St=!0,Ct=null},Nt=$.heights,[he,me]=m.bbox;function Fe(g,D,K,J){let wt=D-g[0],V=K-g[1],k=J-g[2],nt=Math.hypot(wt,k),et=Math.min(900,Math.ceil(nt/5));for(let R=2;R<et;R++){let ct=R/et;if(nt*(1-ct)<40)break;let bt=Math.floor((g[0]+wt*ct-he)/Nt.cell),Rt=Math.floor((g[2]+k*ct-me)/Nt.cell);if(!(bt<0||Rt<0||bt>=Nt.w||Rt>=Nt.h)&&Nt.d[Rt*Nt.w+bt]*Nt.step>g[1]+V*ct+1.5)return!0}return!1}function _t(g,D,K){let J=[],wt=g.vp,V=t.layers;if(!Ct){Ct=[];let R=ft();for(let ct of[Lt("top"),Lt("timebar"),Lt("seathud"),Lt("popset"),Lt("popinfo"),document.querySelector(".tools"),Lt("panel")]){if(!ct||ct.hidden)continue;let bt=ct.getBoundingClientRect();bt.width&&bt.top<R.bottom&&Ct.push([bt.left-R.left,bt.top-R.top,bt.right-R.left,bt.bottom-R.top])}}for(let R of Ct)J.push(R);let k=p.cur.dist>1500&&!g.seat,nt=Math.hypot(g.eye[0]-p.cur.tx,g.eye[1],g.eye[2]-p.cur.tz),et=[];for(let R of it){let ct=!0;if(R.kind==="stand"?ct=V.stands&&!g.seat:R.kind==="turn"?ct=V.turns:R.kind==="place"?ct=V.places:R.kind==="gate"&&(ct=V.gates&&!g.seat),ct&&!g.seat&&R.kind==="turn"&&nt>2600&&(ct=!1),ct&&!g.seat&&R.kind==="place"&&R.r===3&&nt>1700&&(ct=!1),ct&&!g.seat&&R.kind==="place"&&R.r===2&&nt>3600&&(ct=!1),ct){let bt=na.proj(wt,R.x,R.y,R.z);bt[3]<=.5?ct=!1:(R.sx=(bt[0]/bt[3]*.5+.5)*D,R.sy=(.5-bt[1]/bt[3]*.5)*K,R.d=bt[3],(R.sx<-40||R.sx>D+40||R.sy<-20||R.sy>K+20)&&(ct=!1),g.seat&&R.kind==="turn"&&R.d>420&&(ct=!1),g.seat&&R.kind==="place"&&R.d>2600&&(ct=!1),ct&&!g.seat&&R.kind==="turn"&&R.d>Math.max(700,p.cur.dist*2.4)&&(ct=!1),ct&&(g.seat||g.eye[1]<420)&&(R.kind==="place"||R.kind==="turn")&&Fe(g.eye,R.x,R.y,R.z)&&(ct=!1))}ct?et.push(R):R.shown&&(R.node.hidden=!0,R.shown=!1)}et.sort((R,ct)=>ct.pri+(ct.id===t.sel?100:0)-(R.pri+(R.id===t.sel?100:0))||R.d-ct.d);for(let R of et){let ct=R.kind==="stand"&&k&&R.id!==t.sel,bt=ct?16:R.w,Rt=ct?16:R.h,Ht=R.sx-bt/2,$t=R.sy-Rt,Vt=Ht+bt,ye=R.sy,re=Ht<4||Vt>D-4||$t<4;if(!re){for(let Qt of J)if(Ht<Qt[2]+4&&Vt>Qt[0]-4&&$t<Qt[3]+3&&ye>Qt[1]-3){re=!0;break}}if(re){R.shown&&(R.node.hidden=!0,R.shown=!1);continue}J.push([Ht,$t,Vt,ye]),R.node.style.transform=`translate3d(${Math.round(Ht)}px,${Math.round($t)}px,0)`,R.shown||(R.node.hidden=!1,R.shown=!0),R.kind==="stand"&&(R.node.classList.toggle("mini",ct),R.node.classList.toggle("sel",R.id===t.sel),R.node.classList.toggle("dim",!!(t.zone&&R.zone!==t.zone)))}}function He(g,D,K){if(t.seat)return;let J=n.frame;if(!J)return;let wt=ft(),V=Os(J.invVp,g-wt.left,D-wt.top,wt.width,wt.height);if(V.d[1]>=-1e-4)return;let k=null;for(let nt of x){if(t.zone&&nt.zone!==t.zone)continue;let et=(nt.top*.5-V.o[1])/V.d[1];if(et<=0)continue;let R=V.o[0]+V.d[0]*et,ct=V.o[2]+V.d[2]*et;Oe(R,ct,nt.ring,4)&&(!k||et<k.t)&&(k={id:nt.id,t:et})}if(k){Y(k.id,!0),innerWidth<860&&Lt("panel").classList.add("open");return}if(K){let nt=-V.o[1]/V.d[1];p.flyTo({tx:V.o[0]+V.d[0]*nt,tz:V.o[2]+V.d[2]*nt,dist:Math.max(p.cur.dist*.55,120)},.9)}}function Oe(g,D,K,J){let wt=!1;for(let V=0,k=K.length-1;V<K.length;k=V++){let[nt,et]=K[V],[R,ct]=K[k];et>D!=ct>D&&g<(R-nt)*(D-et)/(ct-et)+nt&&(wt=!wt)}if(wt||!J)return wt;for(let V=0,k=K.length-1;V<K.length;k=V++){let[nt,et]=K[V],[R,ct]=K[k],bt=R-nt,Rt=ct-et,Ht=ne(((g-nt)*bt+(D-et)*Rt)/(bt*bt+Rt*Rt||1),0,1);if(Math.hypot(g-nt-bt*Ht,D-et-Rt*Ht)<J)return!0}return!1}let X=null,ft=()=>X||(X=Lt("gl").getBoundingClientRect());addEventListener("resize",()=>{X=null,Pt()});let At=0;function pe(g,D,K){(g.moving||St)&&(_t(g,D,K),St=!1);let J=performance.now();if(!Lt("popset").hidden&&J-At>500){At=J;let wt=$.info(),V=t.tier==="high"?"PC":"\uBAA8\uBC14\uC77C \xB7 \uD1A0\uC2A4";Lt("meter").textContent=`\uC9C0\uAE08 ${V} \uD488\uC9C8 \xB7 ${wt.w}\xD7${wt.h}`+(t.ms?` \xB7 \uD504\uB808\uC784 ${t.ms.toFixed(0)}ms`:"")+` \xB7 \uC0BC\uAC01\uD615 ${Math.round(wt.tris/1e4)}\uB9CC \uAC1C`}}function Zt(g,D){if(t.seat)return{x:0,y:0};if(g>=860)return{x:Math.min(.3,372/g),y:Math.min(.2,110/D)};let K=Lt("timebar").offsetHeight||190;return{x:0,y:Math.min(.3,(K-60)/D)}}function ge(){dt(),M(),pt(!0,matchMedia("(pointer: coarse)").matches?"\uB04C\uC5B4\uC11C \uB3CC\uB9AC\uACE0, \uB450 \uC190\uAC00\uB77D\uC73C\uB85C \uC62E\uAE30\uAC70\uB098 \uB2F9\uACA8 \uBCF4\uC138\uC694":"\uB04C\uC5B4\uC11C \uB3CC\uB9AC\uACE0, \uD720\uB85C \uB2F9\uACA8 \uBCF4\uC138\uC694")}return{tap:He,hint:pt,time:dt,frame:pe,ready:ge,offset:Zt,dirtyKey:()=>(t.sel||"")+"|"+(t.zone||"")+"|"+(t.seat||"")+"|"+t.row+"|"+JSON.stringify(t.layers),crowd:()=>Ft,sig:g=>(g[0]=Tt[0],g[1]=Tt[1],g),liveSession:()=>st,standState:g=>{let D=x[g];return t.seat?0:t.zone&&D.zone!==t.zone?2:D.id===t.sel?1:0},select:Y,enterSeat:Q,leaveSeat:b}}var Qs=n=>((n+9)%18+18)%18<2,Pr=(n,m,p)=>{let t=Math.sin(n*127.1+m*311.7+p*74.7)*43758.5453;return t-Math.floor(t)};function to(n,m,p){let t=!1;for(let c=0,$=p.length-1;c<p.length;$=c++){let v=p[c][0],x=p[c][1],i=p[$][0],u=p[$][1];x>m!=u>m&&n<(i-v)*(m-x)/(u-x)+v&&(t=!t)}return t}function Js(n,m){let p=Object.keys(m.stands).map((b,U)=>{let z=m.stands[b],_=0;for(let[at,rt]of z.ring)_=Math.max(_,Math.hypot(at-z.cc[0],rt-z.cc[1]));return{id:b,i:U,cc:z.cc,ax:z.ax,dn:z.dn,d0:z.d0,dr:z.dr,rr:z.rr,frontH:z.frontH,rowsN:z.rowsN,ring:z.ring,rad:_,yaw:Math.atan2(-z.dn[0],-z.dn[1])}}),t=Object.fromEntries(p.map(b=>[b.id,b])),c=(b,U,z,_)=>{let at=b.d0+(U+.66)*b.dr,rt=(z+.5)*.52;return _[0]=b.cc[0]+b.dn[0]*at+b.ax[0]*rt,_[1]=b.frontH+U*b.rr,_[2]=b.cc[1]+b.dn[1]*at+b.ax[1]*rt,_},$=(b,U,z)=>{if(U<0||U>=b.rowsN||Qs(z))return!1;let _=c(b,U,z,[0,0,0]);return to(_[0]+b.ax[0]*.24,_[2]+b.ax[1]*.24,b.ring)&&to(_[0]-b.ax[0]*.24,_[2]-b.ax[1]*.24,b.ring)&&to(_[0]-b.dn[0]*.3,_[2]-b.dn[1]*.3,b.ring)&&to(_[0]+b.dn[0]*.1,_[2]+b.dn[1]*.1,b.ring)};function v(b,U,z){let _=t[b],at=Math.round(((U-_.cc[0])*_.dn[0]+(z-_.cc[1])*_.dn[1]-_.d0)/_.dr-.66),rt=Math.floor(((U-_.cc[0])*_.ax[0]+(z-_.cc[1])*_.ax[1])/.52);for(let tt=0;tt<40;tt++)for(let st=-Math.min(tt,3);st<=Math.min(tt,3);st++)for(let Ft of tt?[-tt,tt]:[0]){let Tt=Math.min(_.rowsN-1,Math.max(0,at+st)),Xt=rt+Ft;if($(_,Tt,Xt)){let oe=c(_,Tt,Xt,[0,0,0]);return{s:_,k:Tt,j:Xt,eye:[oe[0]+_.dn[0]*.03,oe[1]+1.16,oe[2]+_.dn[1]*.03]}}}return null}let x=new Float32Array(n.MAXSEAT*6),i=new Float32Array(n.MAXWALK*6),u=n.walkers,C=u.length/4,S=72,G=new Float32Array(Math.max(n.MAXSEAT,n.MAXWALK)*6);function F(b,U,z,_){let at=[];for(let rt=0;rt<U.length-1;rt++){let tt=U[rt],st=U[rt+1],Ft=new Uint32Array(14),Tt=new Uint8Array(Math.max(0,st-tt));for(let dt=tt;dt<st;dt++){let xt=b[dt*6]-z,ie=b[dt*6+2]-_,q=xt*xt+ie*ie<2.6?0:1+Math.min(11,Math.max(0,Math.floor((Math.atan2(xt,ie)+Math.PI)/(Math.PI/6))));Tt[dt-tt]=q,Ft[q+1]++}for(let dt=1;dt<14;dt++)Ft[dt]+=Ft[dt-1];let Xt=Array.from(Ft,dt=>dt+tt),oe=Ft.slice(0,13);G.set(b.subarray(tt*6,st*6));for(let dt=0;dt<st-tt;dt++)b.set(G.subarray(dt*6,dt*6+6),(tt+oe[Tt[dt]]++)*6);at.push(Xt)}return at}function W(b,U,z,_,at,rt,tt){let st=[],Ft=[],Tt=[],Xt=[];for(let it of p){if(Math.hypot(b-it.cc[0],z-it.cc[1])>it.rad+S)continue;let gt=(b-it.cc[0])*it.ax[0]+(z-it.cc[1])*it.ax[1],St=(b-it.cc[0])*it.dn[0]+(z-it.cc[1])*it.dn[1]-it.d0,Ct=Math.max(0,Math.floor((St-S)/it.dr)),Pt=Math.min(it.rowsN-1,Math.ceil((St+S)/it.dr)),Nt=Math.floor((gt-S)/.52),he=Math.ceil((gt+S)/.52);for(let me=Ct;me<=Pt;me++){let Fe=it.frontH+me*it.rr,_t=it.d0+(me+.66)*it.dr,He=it.cc[0]+it.dn[0]*_t,Oe=it.cc[1]+it.dn[1]*_t,X=(Fe-U)*(Fe-U);for(let ft=Nt;ft<=he;ft++){if(Qs(ft))continue;let At=(ft+.5)*.52,pe=He+it.ax[0]*At,Zt=Oe+it.ax[1]*At,ge=(pe-b)*(pe-b)+X+(Zt-z)*(Zt-z);ge>S*S||(st.push(ge),Ft.push(it.i),Tt.push(me),Xt.push(ft))}}}let oe=Uint32Array.from(st.keys()).sort((it,gt)=>st[it]-st[gt]),dt=0,xt=S,ie=[0,0,0];for(let it of oe){if(dt>=_){xt=Math.sqrt(st[it]);break}let gt=p[Ft[it]],St=Tt[it],Ct=Xt[it];if(!$(gt,St,Ct))continue;c(gt,St,Ct,ie);let Pt=0;if(at&&at.s===gt){if(Ct===at.j&&St===at.k)Pt=3;else if(St===at.k&&Math.abs(Ct-at.j)===1)Pt=1;else if(St<at.k&&St>=at.k-3){let he=ie[0]-b,me=ie[2]-z,Fe=Math.hypot(he,me)||1;Fe<3.4&&(he*at.dir[0]+me*at.dir[1])/Fe>.93&&(Pt=1)}}let Nt=dt*6;x[Nt]=ie[0],x[Nt+1]=ie[1],x[Nt+2]=ie[2],x[Nt+3]=gt.yaw,x[Nt+4]=Pr(Ct,St,gt.i),x[Nt+5]=Pt,dt++}let q=Math.min(rt,dt),pt=Math.min(tt,dt-q),Mt=at&&dt?F(x,[0,q,q+pt,dt],b,z):null;return n.setSeats(x,dt,[b,U,z,dt?xt:0],rt,tt,Mt),dt}let Z=new Float32Array(C),I=new Uint32Array(C);function M(b,U,z,_,at,rt){let tt=0;for(let Xt=0;Xt<C;Xt++){let oe=u[Xt*4]-b,dt=u[Xt*4+1]-U,xt=oe*oe+dt*dt;xt<_*_&&(Z[Xt]=xt,I[tt++]=Xt)}let st=I.subarray(0,tt).slice().sort((Xt,oe)=>Z[Xt]-Z[oe]),Ft=Math.min(z,tt);for(let Xt=0;Xt<Ft;Xt++){let oe=st[Xt],dt=Xt*6;i[dt]=u[oe*4],i[dt+1]=0,i[dt+2]=u[oe*4+1],i[dt+3]=u[oe*4+2],i[dt+4]=u[oe*4+3],i[dt+5]=2}let Tt=Math.min(at,Ft);return n.setWalkers(i,Ft,at,rt&&Ft?F(i,[0,Tt,Ft],b,U):null),Ft}let Y={key:"",x:1e9,y:0,z:1e9},P={seats:0,walkers:0};function Q(b,U,z){let _=U.seat?t[U.seat]:null,at,rt,tt,st,Ft=null;_?([at,rt,tt]=b.seat.eye,st="s"+U.seat):(st=b.cur.dist<(Y.key==="o"?600:520)?"o":"f",at=b.cur.tx,rt=0,tt=b.cur.tz),st+="|"+z.seats+"|"+z.walkers+"|"+z.seatHi;let Tt=Math.hypot(at-Y.x,rt-Y.y,tt-Y.z);if(st===Y.fullKey&&(st[0]==="f"||Tt<(_?.05:12)))return P;if(Y={key:st[0],fullKey:st,x:at,y:rt,z:tt},st[0]==="f")return n.setSeats(x,0,[0,0,0,0]),n.setWalkers(i,0),P={seats:0,walkers:0},P;if(_){let Xt=v(U.seat,at,tt);Xt&&(Ft={...Xt,dir:[-Math.sin(b.seat.gyaw),-Math.cos(b.seat.gyaw)]})}return P={seats:W(at,rt,tt,_?z.seats:0,Ft,_?z.seatHi:0,z.seatMid),walkers:M(at,tt,z.walkers,_?420:700,_?z.walkNear:Math.round(z.walkNear*.5),!!_)},P}return{update:Q,seatNear:v,counts:()=>P}}var Nr="M200,0h300c154.5,0 197.1,37.3 199.9,184h-144.9c-4.7,-48.9 -26.1,-62 -86.9,-62h-236c-70.4,0 -88,17.6 -88,88v280c0,70.4 17.6,88 88,88h236c70.4,0 88,-17.6 88,-88v-39h-206v-122h350v171c0,160 -40,200 -200,200h-300c-160,0 -200,-40 -200,-200v-300c0,-160 40,-200 200,-200zM764,700l235,-700h300l235,700h-146.9l-53,-158h-370.2l-53,158zM1004.9,420h288.2l-100,-298h-88.2zM1618,700v-700h187.2l339,481.6l17.4,33.3l-7.6,-36.4v-478.5h144v700h-187.2l-339,-481.6l-17.4,-33.3l7.6,36.4v478.5zM2451,0h528c48.8,0 61,12.2 61,61c0,48.8 -12.2,61 -61,61l-192,0v578h-144v-578h-192c-48.8,0 -61,-12.2 -61,-61c0,-48.8 12.2,-61 61,-61zM3128,700v-700h470c147.2,0 184,36.8 184,184v74.5c0,113.4 -27.9,143.1 -138.8,144l164.8,297.5h-175.7l-164.8,-297.5h-195.6v297.5zM3585.2,280.5c42.2,0 52.8,-10.6 52.8,-52.8v-26.5c0,-63.4 -15.8,-79.2 -79.2,-79.2h-286.8v158.5zM3816,0h181.4l187.7,227.1l9.2,33.5l12.5,-33.5l187.7,-227.1h181.4l-308,372.6v327.4h-144v-327.4z";var Da="#0b0c0e",Na="#F2F4F7",_r=/(?:^#?|&)site=0(?:&|$)/.test(location.hash)?"":"gantryracing.com",on=["Know when it\u2019s lights out.","F1 \xB7 WEC \xB7 WRC \xB7 IMSA \uACBD\uAE30 \uC77C\uC815, \uD55C\uAD6D \uC2DC\uAC04\uC73C\uB85C","\uC138\uC158 \uC2DC\uAC01, \uCE74\uC6B4\uD2B8\uB2E4\uC6B4, \uC911\uACC4 \uC815\uBCF4\uAE4C\uC9C0 \uD55C\uACF3\uC5D0\uC11C",_r],Po='"Pretendard Variable", "Pretendard", system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',ha=2048,Br=1024,eo=128,_a=1.2;function tr(n,m,p,t,c){let $=t/700;n.save(),n.translate(m,p),n.scale($*_a,$),n.fillStyle=c,n.beginPath();let v=61;n.moveTo(v,0),n.lineTo(1330-v,0),n.arc(1330-v,v,v,-Math.PI/2,Math.PI/2),n.lineTo(v,122),n.arc(v,v,v,Math.PI/2,Math.PI*1.5),n.fill();for(let x=0;x<5;x++)for(let i of[330,610])n.beginPath(),n.arc(105+x*280,i,98,0,Math.PI*2),n.fill();return n.restore(),1330*$*_a}function Ir(n,m,p,t,c){let $=t/700;return n.save(),n.translate(m,p),n.scale($*_a,$),n.fillStyle=c,n.fill(new Path2D(Nr)),n.restore(),4576*$*_a}function nn(n,m,p,t,c){let $=t/700*_a,v=6326*$,x=m-v/2,i=p-t/2;tr(n,x,i,t,c),Ir(n,x+1750*$,i,t,c)}function ao(n,m,p,t,c,$,v=700,x=0){n.save(),n.font=`${v} ${c}px ${Po}`,n.textBaseline="middle",n.fillStyle=$;let i=n.measureText(t).width*_a,u=x?1330*x/700*_a+x*.7*_a:0,C=m-(i+u)/2;x&&(tr(n,C,p-x/2,x,$),C+=u),n.translate(C,p+c*.04),n.scale(_a,1),n.fillText(t,0,0),n.restore()}function er(n){n.width=ha,n.height=Br;let m=n.getContext("2d"),p=(c,$)=>(m.fillStyle=$,m.fillRect(0,c*eo,ha,eo),c*eo+eo/2),t;return t=p(0,Da),nn(m,ha/2,t,74,Na),t=p(1,Na),nn(m,ha/2,t,74,Da),t=p(2,Da),ao(m,ha/2,t,on[0],64,Na,700,56),t=p(3,Da),ao(m,ha/2,t,on[1],56,Na,700),t=p(4,Na),on[3]?ao(m,ha/2,t,on[3],62,Da,700,56):nn(m,ha/2,t,74,Da),t=p(5,Da),ao(m,ha/2,t,on[2],56,Na,600),t=p(6,Da),nn(m,ha*.25,t,60,Na),nn(m,ha*.75,t,60,Na),t=p(7,Na),nn(m,ha*.25,t,60,Da),nn(m,ha*.75,t,60,Da),n}async function ar(){try{document.fonts&&document.fonts.load&&await Promise.race([Promise.all([document.fonts.load(`700 56px ${Po}`,on.join("")),document.fonts.load(`600 56px ${Po}`,on[2])]),new Promise(n=>setTimeout(n,2500))])}catch{}}var Ur={x:0,y:0},Vr=1.2914,Hr=103.864,xa=document.getElementById("gl"),Ki=new URLSearchParams(location.search),De=new URLSearchParams(location.hash.replace(/^#/,"")),rn=De.get("embed")==="1";(De.get("theme")==="light"||De.get("theme")==="dark")&&(document.documentElement.dataset.theme=De.get("theme"));var Bo=De.get("strict")==="1",Ta=(n,m)=>{if(!(!rn||parent===window))try{parent.postMessage({type:"gantry3d",ev:n,...m},Bo?location.origin:"*")}catch{}},sn={store:null,clock:null,waiters:[]};rn&&addEventListener("message",n=>{let m=n.data;n.source!==parent||Bo&&n.origin!==location.origin||!m||m.type!=="gantry3d"||(m.cmd==="init"?(sn.store=m.store||{},sn.clock=m.clock||null,sn.waiters.splice(0).forEach(p=>p())):m.cmd==="clock"&&(sn.clock=m.clock||null,sn.onClock&&sn.onClock()))});Ta("hello",{});var Wr=performance.now(),Nn=!rn||De.get("back")!=="0",lt={day:2,min:1250,quality:"auto",tier:"high",scale:1,sel:null,seat:null,row:"mid",ticket:"none",layers:{stands:!0,turns:!0,places:!0,gates:!1},live:null,reduce:matchMedia("(prefers-reduced-motion: reduce)").matches},No={high:{dpr:2,maxPx:28e5,dprOut:2,maxOut:62e5,msaa:4,shadow:4096,hq:!0,refl:!0,bloom:6,trees:1,fence:!0,ao:!0,seats:2800,seatHi:220,seatMid:900,walkers:2e3,walkNear:420,treeHi:260,carNear:8,carReach:140},lite:{dpr:1.6,maxPx:11e5,dprOut:3,maxOut:33e5,msaa:4,shadow:2048,hq:!1,refl:!1,bloom:4,trees:.5,fence:!0,seats:900,seatHi:60,seatMid:240,walkers:500,walkNear:100,treeHi:80,carNear:3,carReach:70}};function _o(){if(lt.quality!=="auto")return lt.quality;if(lt.forceLite)return"lite";let n=matchMedia("(pointer: coarse)").matches,m=Math.min(innerWidth,innerHeight)<700,p=navigator.deviceMemory||8,t=navigator.hardwareConcurrency||8;return n||m||p<=4||t<=4?"lite":"high"}async function Kr(){let n=document.getElementById("load"),m=document.getElementById("loadbar"),p=document.getElementById("loadmsg"),t,c=ar();try{t=await $s(xa,"",(k,nt)=>{let et=(k/1048576).toFixed(1);Ta("progress",{n:k,total:nt||0}),m.style.transform=`scaleX(${nt?k/nt:Math.min(.95,k/25e5)})`,p.textContent=`\uC9C0\uB3C4\uB97C \uBC1B\uB294 \uC911\uC774\uC5D0\uC694 \xB7 ${et}MB`})}catch(k){p.textContent=k.message==="nowebgl2"?"\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 3D \uC9C0\uB3C4\uB97C \uADF8\uB9B4 \uC218 \uC5C6\uC5B4\uC694. \uCD5C\uC2E0 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694.":"\uC9C0\uB3C4\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uD398\uC774\uC9C0\uB97C \uC0C8\uB85C \uACE0\uCCD0 \uC8FC\uC138\uC694.",m.parentElement.hidden=!0,console.error(k),Ta("fail",{reason:k.message==="nowebgl2"?"nowebgl2":"load"});return}let $=document.createElement("canvas");c.then(()=>t.setAds(er($)));let v=t.meta,x=v.trackLen,i=v.trackStep,u=t.trackline,C=u.length/4,S=Ds(xa,v.bbox,{onTap:(k,nt,et)=>st.tap(k,nt,et),onInput:()=>st.hint(!1)}),G=86,F=36,W=10,Z=34,I=new Float32Array(C);for(let k=0;k<C;k++){let nt=(k+C-3)%C,et=(k+3)%C,R=u[nt*4+2]*u[et*4+3]-u[nt*4+3]*u[et*4+2];I[k]=Math.abs(Math.asin(ne(R,-1,1)))/(6*i)}let M=new Float32Array(C);for(let k=0;k<C;k++)M[k]=Math.min(G,Math.sqrt(F/Math.max(I[k],1e-4)));for(let k=0;k<2;k++){for(let nt=0;nt<C*2;nt++){let et=nt%C,R=(nt+1)%C;M[R]=Math.min(M[R],Math.sqrt(M[et]*M[et]+2*W*i))}for(let nt=C*2;nt>0;nt--){let et=nt%C,R=(nt-1+C)%C;M[R]=Math.min(M[R],Math.sqrt(M[et]*M[et]+2*Z*i))}}let Y=0;for(let k=0;k<C;k++)Y+=i/M[k];let P=22,Q=[];for(let k=0;k<P;k++)Q.push({s:x*(k*.6180339)%x,pace:.955+.045*(k*7%P)/P,lat:(k*5%7-3)*.35,tint:Ls[k>>1]});let b=new Float32Array(168),U=t.TR_N,z=new Float32Array(24*(U+1)*8),_=(k,nt,et,R,ct,bt)=>{let Rt=(k%x+x)%x/i,Ht=Math.floor(Rt)%C,$t=(Ht+1)%C,Vt=Rt-Math.floor(Rt),ye=ue(u[Ht*4],u[$t*4],Vt),re=ue(u[Ht*4+1],u[$t*4+1],Vt),Qt=ue(u[Ht*4+2],u[$t*4+2],Vt),Le=ue(u[Ht*4+3],u[$t*4+3],Vt),je=Math.hypot(Qt,Le)||1;Qt/=je,Le/=je,et[R]=ye-Le*(nt+bt),et[R+1]=.42,et[R+2]=re+Qt*(nt+bt),et[R+3]=ct,et[R+4]=ye-Le*(nt-bt),et[R+5]=.42,et[R+6]=re+Qt*(nt-bt),et[R+7]=ct};function at(k,nt){for(let et=0;et<nt;et++){let R=Q[et],ct=Math.floor(R.s/i)%C;R.s=((R.s+M[ct]*R.pace*k)%x+x)%x;let bt=R.s/i,Rt=Math.floor(bt)%C,Ht=(Rt+1)%C,$t=bt-Math.floor(bt),Vt=ue(u[Rt*4],u[Ht*4],$t),ye=ue(u[Rt*4+1],u[Ht*4+1],$t),re=ue(u[Rt*4+2],u[Ht*4+2],$t),Qt=ue(u[Rt*4+3],u[Ht*4+3],$t),Le=Math.hypot(re,Qt)||1;re/=Le,Qt/=Le;let je=M[ct]*R.pace*.34;for(let we=0;we<=U;we++)_(R.s-2.6-je*we/U,R.lat,z,(et*(U+1)+we)*8,1-we/U,.42);let Te=et*7;b[Te]=Vt-Qt*R.lat,b[Te+1]=ye+re*R.lat,b[Te+2]=re,b[Te+3]=Qt,b[Te+4]=R.tint[0],b[Te+5]=R.tint[1],b[Te+6]=R.tint[2]}}let rt=Js(t,v),tt={R:t,meta:v,cam:S,state:lt,lapSec:Y,project:null,frame:null,setTime:gt,VENUE:an,crowd:rt},st=Zs(tt),Ft=v.stageMeta||[],Tt=new Float32Array(7),Xt=new Float32Array(2),oe=k=>{let[nt,et]=k.split(":").map(Number);return nt*60+et},dt=(an.raw.acts||[]).map(k=>({day:k[0],stage:k[1],a:oe(k[3]),b:oe(k[4])})),xt=new Float32Array(t.MAXBEAM*6*8),ie=k=>[0,2/3,1/3].map(nt=>ne(Math.abs(((k+nt)%1+1)%1*6-3)-1,0,1));function q(){for(let k=0;k<7;k++){let nt=Ft[k];Tt[k]=nt&&dt.some(et=>et.day===lt.day&&et.stage===nt.id&&lt.min>=et.a&&lt.min<et.b)?1:0}}function pt(k,nt,et){if(nt.night<.3)return 0;let R=0,ct=(bt,Rt,Ht,$t,Vt,ye)=>{let re=R*8;xt[re]=bt,xt[re+1]=Rt,xt[re+2]=Ht,xt[re+3]=$t[0],xt[re+4]=$t[1],xt[re+5]=$t[2],xt[re+6]=Vt,xt[re+7]=ye,R++};for(let bt=0;bt<Ft.length&&bt<7;bt++){if(!Tt[bt])continue;let Rt=Ft[bt];if(Math.hypot(Rt.x-k.eye[0],Rt.z-k.eye[2])>2200)continue;let Ht=Rt.w>20?8:5;for(let $t=0;$t<Ht&&R+6<=t.MAXBEAM*6;$t++){let Vt=($t+.5)/Ht-.5,ye=Rt.x-Rt.fz*Vt*(Rt.w-2)+Rt.fx*(Rt.d/2-.4),re=Rt.z+Rt.fx*Vt*(Rt.w-2)+Rt.fz*(Rt.d/2-.4),Qt=Rt.h-.2,Le=Math.sin(et*.8+$t*1.3+bt)*.6+Vt*1.2,je=.62+.34*Math.sin(et*.55+$t*2.1+bt*.7),Te=Rt.fx*Math.cos(je)-Rt.fz*Le*.6,we=Rt.fz*Math.cos(je)+Rt.fx*Le*.6,Ee=Math.sin(je),Xe=Math.hypot(Te,Ee,we);Te/=Xe,Ee/=Xe,we/=Xe;let va=k.eye[0]-ye,Ma=k.eye[1]-Qt,f=k.eye[2]-re,te=Ee*f-we*Ma,be=we*va-Te*f,ke=Te*Ma-Ee*va,$e=Math.hypot(te,be,ke)||1;te/=$e,be/=$e,ke/=$e;let ia=34+Rt.h*2.2,Be=.3,We=3.4,Jt=ie(et*.045+bt*.31+$t%2*.45),Ce=.2*nt.night,se=[.25*Ce+Jt[0]*Ce,.25*Ce+Jt[1]*Ce,.25*Ce+Jt[2]*Ce],ln=ye-te*Be,qa=Qt-be*Be,qe=re-ke*Be,cn=ye+te*Be,Ra=Qt+be*Be,Ze=re+ke*Be,N=ye+Te*ia,Ae=Qt+Ee*ia,Qe=re+we*ia,wa=N+te*We,Ea=Ae+be*We,ce=Qe+ke*We,oa=N-te*We,Oa=Ae-be*We,ba=Qe-ke*We;ct(ln,qa,qe,se,-1,0),ct(cn,Ra,Ze,se,1,0),ct(wa,Ea,ce,se,1,1),ct(ln,qa,qe,se,-1,0),ct(wa,Ea,ce,se,1,1),ct(oa,Oa,ba,se,-1,1)}}return R}let Mt=null,it="";function gt(k,nt){lt.day=k,lt.min=ne(nt,an.range[0],an.range[1]),st.time()}function St(){let k=lt.day+":"+lt.min.toFixed(2);if(k!==it){it=k;let[nt,et,R]=an.day0,ct=Date.UTC(nt,et,R+lt.day,0,0)-an.tz*36e5+lt.min*6e4,bt=Pn(ct,Vr,Hr);Mt=Qn(bt.alt,bt.az)}return Mt}function Ct(k){if(!k.settled)return null;let nt=Math.atan(Math.tan(k.fovy/2)*Math.max(k.aspect,.3)),et=Math.hypot(k.dir[0],k.dir[2]);return et<.5?null:{az:Math.atan2(k.dir[0],k.dir[2]),half:nt/et+.35}}let Pt=performance.now(),Nt=0,he=0,me=0,Fe=0,_t=0,He=0,Oe=-1,X="",ft=0,At=!1,pe=[],Zt=0,ge=-1e9,g=2e4,D=!1;function K(k){if(requestAnimationFrame(K),document.hidden){Pt=k;return}let nt=(k-Pt)/1e3;Pt=k;let et=Math.max(0,Math.min(nt,.1));Nt+=et,lt.tier=_o();let R=No[lt.tier],ct=xa.clientWidth,bt=xa.clientHeight,Rt=Math.max(ct*bt,1),$t=Math.min(devicePixelRatio||1,R.dprOut,Math.sqrt(R.maxOut/Rt)),Vt=Math.min($t,R.dpr,Math.sqrt(R.maxPx/Rt)),ye=Math.max(2,Math.round(ct*$t)),re=Math.max(2,Math.round(bt*$t));(xa.width!==ye||xa.height!==re)&&(xa.width=ye,xa.height=re),S.setAuto(lt.tier==="high"&&!lt.noAuto);let Qt=S.update(et,Nt,ct/Math.max(bt,1),lt.reduce,V.isOn()?Ur:st.offset(ct,bt)),Le=St(),je=st.liveSession(),Te=je?je.cars||P:0;Te&&at(lt.reduce?0:et,Te);for(let Be=0;Be<17;Be++)t.standState[Be]=st.standState(Be);let we=No[lt.tier],Ee=lt.degrade>=4?.35:lt.degrade>=3?.6:1;rt.update(S,lt,{seats:Math.round(we.seats*Ee),walkers:Math.round(we.walkers*Ee),seatHi:Math.round(we.seatHi*Ee),seatMid:Math.round(we.seatMid*Ee),walkNear:Math.round(we.walkNear*Ee)});let Xe=lt.day*1e4+lt.min;Xe!==Oe&&q();let Ma=Qt.moving||Te>0||Xe!==Oe||ye!==_t||re!==He||lt.tier!==X||lt.selKey!==st.dirtyKey();if(Oe=Xe,_t=ye,He=re,X=lt.tier,lt.selKey=st.dirtyKey(),Ma?ft=0:ft+=et,lt.tier==="lite"&&lt.reduce&&ft>1.2&&he%4!==0&&!lt.noRest){he++,At=!1;return}let te={...R,scale:lt.scale*Vt/$t};Vt*lt.scale>=1.5&&(te.msaa=Math.min(te.msaa,2));let be=lt.degrade||0;be>=1&&(te.msaa=Math.min(te.msaa,2)),be>=2&&(te.ao=!1,te.refl=!1),be>=3&&(te.bloom=Math.min(te.bloom,3),te.treeHi*=.5),be>=4&&(te.trees*=.5,te.shadow=Math.min(te.shadow,2048)),lt.qOver&&Object.assign(te,lt.qOver),V.isOn()&&V.scene(Le.night>.5);let ke=Qt.seat?0:ne((en-S.cur.fov)/(en-Ya.fov),0,1),$e=ke>.001?{...Le,fogDen:Le.fogDen*ue(1,ne(1500/S.cur.dist,.06,1),ke),fogFar:ue(1,Math.max(1,S.cur.dist/2500),ke)}:Le;t.render({width:ye,height:re,vp:Qt.vp,invVp:Qt.invVp,eye:Qt.eye,near:Qt.near,far:Qt.far,proj:Qt.proj,dof:Qt.seat?1:0,sector:lt.noCull?null:Ct(Qt),noCull:!!lt.noCull,env:$e,time:(lt.reduce?0:Nt)+(lt.tOff||0),crowd:st.crowd(),cars:{n:Te,data:b,trail:z},vignette:Qt.seat?.5:.38,stage:Tt,sig:st.sig(Xt),beams:{data:xt,n:pt(Qt,Le,(lt.reduce?0:Nt)+(lt.tOff||0))}},te),tt.frame=Qt,st.frame(Qt,ct,bt,Le);let ia=At;if(At=!0,lt.adapt!==!1&&he>45&&nt<.25&&ia&&(pe.push(nt*1e3),pe.length>24&&pe.shift(),pe.length===24&&he%12===0)){let Be=pe.slice().sort((Jt,Ce)=>Jt-Ce),We=Be[12];if(lt.ms=We,We>19){if(Fe=0,++me>=(We>28?1:2)){me=0,pe.length=0,g=k-ge<8e3?Math.min(g*2,16e4):2e4,Zt=k+g;let Jt=ne(Math.sqrt(16.5/We),.7,.92);for(let Ce=We>34?2:1;Ce>0;Ce--){let se=lt.degrade||0;se<3?lt.degrade=se+1:lt.scale>.81?lt.scale=Math.max(.8,lt.scale*Jt):se<4?lt.degrade=4:lt.scale>.63?lt.scale=Math.max(.62,lt.scale*Jt):lt.tier==="high"&&lt.quality==="auto"?(lt.forceLite=!0,lt.scale=1,lt.degrade=0):D||(D=!0,Ta("slow",{ms:Math.round(We)}))}}}else We<18.2?(me=0,++Fe>=10&&k>Zt&&(lt.degrade||lt.scale<1)&&(Fe=0,ge=k,pe.length=0,lt.scale<1?lt.scale=Math.min(1,lt.scale/.9):lt.degrade--)):(me=0,Fe=0)}he++}let wt=xa.clientWidth<xa.clientHeight?{tx:960,tz:660,dist:2350,yaw:1.72,pitch:.66}:{tx:1150,tz:720,dist:1560,yaw:2.15,pitch:.3};tt.hero=wt,lt.reduce?S.snap(wt):(S.snap({...wt,dist:wt.dist*1.8,yaw:wt.yaw-.5,pitch:.74}),S.flyTo(wt,2.8)),st.ready();try{t.warm(No[_o()].hq)}catch(k){console.error(k)}n.classList.add("done"),setTimeout(()=>{n.hidden=!0},600),requestAnimationFrame(K),xa.addEventListener("webglcontextlost",k=>{k.preventDefault(),n.hidden=!1,n.classList.remove("done"),p.textContent="\uD654\uBA74\uC744 \uB2E4\uC2DC \uC900\uBE44\uD558\uB294 \uC911\uC774\uC5D0\uC694"}),xa.addEventListener("webglcontextrestored",()=>location.reload());let V=Ws({cam:S,state:lt,ui:st,setTime:gt,canvas:xa,embed:rn,ownBack:Nn,backLabel:rn&&Nn&&De.get("back")||"",post:Ta,hostInit:sn,appClock:rn&&De.get("clock")==="app",themeUi:De.get("themeui")!=="0",autoOrbit:()=>S.setAuto(lt.tier==="high"&&!lt.noAuto)});document.getElementById("btn2d").addEventListener("click",()=>V.enter());{let k=["front","mid","back"],nt=(ct,bt)=>{v.stands[ct]&&st.enterSeat(ct,k.includes(bt)?bt:"mid")},et=De.get("day"),R=De.get("t");if((et!==null||R!==null)&&gt(et!==null?ne(+et|0,0,2):lt.day,R!==null&&isFinite(+R)?+R:lt.min),De.get("seat")?nt(De.get("seat"),De.get("row")):De.get("sel")&&v.stands[De.get("sel")]&&st.select(De.get("sel"),!0),rn){let ct=document.getElementById("embedback"),bt=document.getElementById("seatshare");Nn&&De.get("back")&&(document.getElementById("embedbackt").textContent=De.get("back")),De.get("eb")&&(document.querySelector(".eyebrow span:last-child").textContent=De.get("eb")),ct.hidden=!Nn,document.getElementById("seatback").hidden=!Nn,bt.hidden=De.get("share")==="0",ct.addEventListener("click",()=>Ta("close",{})),addEventListener("keydown",Ht=>{Ht.key!=="Escape"||V.isOn()||lt.seat||document.querySelector(".pop:not([hidden])")||document.getElementById("panel").classList.contains("open")||Ta("close",{})},!0),bt.addEventListener("click",()=>Ta("share",{seat:lt.seat,row:lt.row,day:lt.day,min:Math.round(lt.min)}));let Rt="";setInterval(()=>{let Ht=(lt.seat||"")+"|"+lt.row;Ht!==Rt&&(Rt=Ht,Ta("seat",{seat:lt.seat,row:lt.row}))},250),addEventListener("message",Ht=>{let $t=Ht.data;Ht.source!==parent||Bo&&Ht.origin!==location.origin||!$t||$t.type!=="gantry3d"||($t.cmd==="seat"?nt($t.seat,$t.row):$t.cmd==="leave"?st.leaveSeat():$t.cmd==="flat"?$t.on?V.enter():V.leave():$t.cmd==="back"?V.isOn()?document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0})):lt.seat?st.leaveSeat():Ta("close",{}):$t.cmd==="time"?gt(ne(+$t.day|0,0,2),+$t.min):$t.cmd==="theme"&&($t.theme==="light"||$t.theme==="dark")&&(document.documentElement.dataset.theme=$t.theme))}),Ta("ready",{ms:Math.round(performance.now()-Wr),tier:_o()})}}window.__gantry3d={api:tt,ui:st,cam:S,state:lt,setTime:gt,crowd:rt,stageOn:Tt,carData:b,flat:V,render:()=>new Promise(k=>requestAnimationFrame(()=>requestAnimationFrame(k)))}}Kr();})();
