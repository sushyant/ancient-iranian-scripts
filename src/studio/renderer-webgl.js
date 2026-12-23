// Ancient Iranian Scripts | Sushyant John Watkinson | https://sushyant.com
// Raises the letters in metal or enamel and lights them, on the graphics chip (WebGL 2).
// tools/processor.cpp holds the same formulas. Change both.
const VS = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;
/* distance to the edge of the letters, by jump flooding */
const FS_SEED = `#version 300 es
precision highp float;precision highp int;uniform sampler2D uA;uniform ivec2 uN;layout(location=0) out uvec4 o0;
float M(ivec2 q){return texelFetch(uA,clamp(q,ivec2(0),uN-1),0).r;}
void main(){ivec2 q=ivec2(gl_FragCoord.xy);float c=M(q),l=M(q-ivec2(1,0)),r=M(q+ivec2(1,0)),u=M(q-ivec2(0,1)),d=M(q+ivec2(0,1));uvec2 s=uvec2(65535u);bool k=c>.5;
if((l>.5)!=k||(r>.5)!=k||(u>.5)!=k||(d>.5)!=k){vec2 g=vec2(r-l,d-u)*.5;float n=length(g);vec2 f=n>.02?g/n*clamp((.5-c)/n,-1.,1.):vec2(0);s=uvec2(clamp((vec2(q)+.5+f+4.)*7.,vec2(0),vec2(65000)));}o0=uvec4(s,0u,0u);}`;
const FS_JFA = `#version 300 es
precision highp float;precision highp int;precision highp usampler2D;uniform usampler2D uS0;uniform ivec2 uN;uniform int uK;layout(location=0) out uvec4 o0;
void main(){ivec2 q=ivec2(gl_FragCoord.xy);vec2 p=(vec2(q)+4.5)*7.;float best=1e12;uvec2 s=uvec2(65535u);
for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ivec2 t=q+ivec2(x,y)*uK;if(any(lessThan(t,ivec2(0)))||any(greaterThanEqual(t,uN)))continue;uvec2 v=texelFetch(uS0,t,0).xy;if(v.x!=65535u){vec2 e=vec2(v)-p;float d=dot(e,e);if(d<best){best=d;s=v;}}}o0=uvec4(s,0u,0u);}`;
const NOISE = `
uniform int uZ;
float h21(vec2 p){uvec2 q=uvec2(ivec2(p))*uvec2(1597334673u,3812015801u);uint n=(q.x^q.y)*1597334673u;n^=n>>15;n*=2246822519u;n^=n>>13;return float(n>>8)/16777215.;}
float vn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float gn(vec2 p){vec2 i=floor(p),f=p-i,u=f*f*f*(f*(f*6.-15.)+10.);float a=6.2832;
#define G(o) dot(vec2(cos(a*h21(i+o)),sin(a*h21(i+o))),f-o)
return 1.5*mix(mix(G(vec2(0,0)),G(vec2(1,0)),u.x),mix(G(vec2(0,1)),G(vec2(1,1)),u.x),u.y);}
const mat2 R2=mat2(.8,.6,-.6,.8);
float fbm(vec2 p,float f,int n){float s=0.,a=.5;p=p*f+17.;for(int i=0;i<n+uZ;i++){if(f*uPx>.45)break;s+=a*gn(p);p=R2*p*2.03+11.3;f*=2.03;a*=.5;}return s;}
`;
const FS_SURF = `#version 300 es
precision highp float;precision highp int;precision highp usampler2D;
uniform sampler2D uA;uniform usampler2D uS0;uniform vec2 uRes;uniform float uM,uPx,uDepth,uUnit;uniform int uFx;uniform vec3 uC0;
layout(location=0) out vec4 oH;layout(location=1) out vec4 oC;layout(location=2) out vec4 oX;
${NOISE}
float sdf(uvec2 s,float a,vec2 px){float d=s.x==65535u?1e4:length(vec2(s)/7.-4.-px);return (a>.5?d:-d)*uPx;}
struct S{float h;vec3 c;float r,m,k,s;};
vec4 pack(float h){float v=clamp((h+.08)/.16,0.,.9999999);vec3 e=fract(v*vec3(1.,255.,65025.));e.xy-=e.yz/255.;return vec4(e,1.);}
float dome(float d,float w){float t=clamp(d/w,0.,1.);return sqrt(max(0.,1.-(1.-t)*(1.-t)));}
void main(){ivec2 q=ivec2(gl_FragCoord.xy);vec2 px=gl_FragCoord.xy,p=px*uPx;float L=sdf(texelFetch(uS0,q,0).xy,texelFetch(uA,q,0).r,px);float aa=uPx*.75;S o;
float w=max(uUnit*.045,uPx*2.),in1=max(L,0.);o.s=.4;
if(uFx==2){o.h=uUnit*.05*uDepth*dome(in1,w)+.00045*fbm(p,16.,3)+.00002*fbm(R2*p*vec2(.05,1.),700.,2);o.c=uC0*(.94+.1*vn(p*40.));o.m=1.;o.r=.17+.1*vn(p*60.);o.k=0.;}
else{o.h=uUnit*.03*uDepth*dome(in1,w*1.3)+.0004*fbm(p,12.,3);o.c=uC0*(.85+.2*smoothstep(0.,w,L));o.m=0.;o.r=.08;o.k=1.;}
oH=pack(o.h);oC=vec4(sqrt(clamp(o.c,0.,1.)),clamp(o.r,.04,1.));oX=vec4(clamp(o.m,0.,1.),clamp(o.k,0.,1.),o.s,smoothstep(-aa,aa,L));}`;
const FS_LIGHT = `#version 300 es
precision highp float;uniform sampler2D uH,uC,uX;uniform int uZ;uniform vec2 uRes;uniform float uM,uPx,uAng,uElev,uExp,uWarm,uVig,uSh;out vec4 o;
float H(ivec2 q){q=clamp(q,ivec2(0),ivec2(uRes)-1);vec3 e=texelFetch(uH,q,0).rgb;return dot(e,vec3(1.,1./255.,1./65025.))*.16-.08;}
float HB(vec2 p){vec2 f=p-.5,i=floor(f);f-=i;ivec2 q=ivec2(i);return mix(mix(H(q),H(q+ivec2(1,0)),f.x),mix(H(q+ivec2(0,1)),H(q+ivec2(1,1)),f.x),f.y);}
float rnd(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float box(vec2 d,vec2 c,vec2 s,float b){vec2 q=smoothstep(s+b,s-b,abs(d-c));return q.x*q.y;}
vec3 env(vec3 r,float ro){vec2 l=vec2(cos(uAng),sin(uAng));vec2 d=r.xy/(.35+max(r.z,0.));vec2 e=vec2(dot(d,l),dot(d,vec2(-l.y,l.x)));float b=.06+ro*1.1;vec3 k=mix(vec3(.10,.095,.095),vec3(.62,.62,.64),smoothstep(-1.,.9,e.x+.3*r.z));
k+=vec3(2.5,2.36,2.15)*box(e,vec2(.95,.12),vec2(.42,.75),b)/(1.+b*1.2);k+=vec3(.75,.85,1.05)*box(e,vec2(-1.15,-.35),vec2(.16,1.),b)/(1.+b);k+=vec3(.55,.5,.44)*box(e,vec2(.12,-1.1),vec2(.8,.13),b);k*=1.-.62*box(e,vec2(.28,0.),vec2(.1,1.6),b*.8)*(1.-ro);return k;}
float ggx(float n,float a){float d=n*n*(a*a-1.)+1.;return a*a/(3.1416*d*d);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 px=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);ivec2 q=ivec2(px);float h=H(q);vec4 C=texelFetch(uC,q,0),X=texelFetch(uX,q,0);float ro=C.a,me=X.r,co=X.g;vec3 alb=C.rgb*C.rgb;alb=mix(alb,pow(alb,vec3(.62)),me);
int k=clamp(int(uM/850.+.35),1,4);float fk=float(k)*uPx;vec2 g=vec2(H(q+ivec2(k,0))-H(q-ivec2(k,0)),H(q+ivec2(0,k))-H(q-ivec2(0,k)))*.5/fk;vec2 g2=vec2(H(q+ivec2(k,k))-H(q-ivec2(k,k)),H(q+ivec2(-k,k))-H(q-ivec2(-k,k)))*.25/fk;g=mix(g,vec2(g2.x-g2.y,g2.x+g2.y),.5);vec3 N=normalize(vec3(-g,1.));
vec2 ctr=uRes*.5*uPx;vec3 P=vec3(px*uPx,h);vec2 ld=vec2(cos(uAng),sin(uAng));vec3 lp=vec3(ctr+ld*cos(uElev)*2.1,sin(uElev)*2.1),Lv=lp-P;float d2=dot(Lv,Lv);vec3 L=Lv/sqrt(d2);vec3 V=normalize(vec3((ctr-P.xy)*.55,1.6));
float j=rnd(px),sh=1.;vec2 sd=normalize(L.xy);float sl=L.z/length(L.xy);float mx=.085/sl;for(int i=0;i<34+uZ;i++){float t=(float(i)+j)/34.;t=t*t*mx+uPx*1.2;float e=HB(px+sd*t/uPx)-(h+t*sl);sh=min(sh,1.-smoothstep(-.012*t-.00012,.05*t+.0003,e));if(sh<.01)break;}sh=mix(1.,sh,uSh);
float ao=0.;for(int i=0;i<10+uZ;i++){float a=(float(i)+j)*.62832,m=0.;vec2 dr=vec2(cos(a),sin(a));for(int k=1;k<=5+uZ;k++){float t=.0016*pow(1.9,float(k)-j*.6);float e=HB(px+dr*t/uPx)-h;m=max(m,e/sqrt(e*e+t*t));}ao+=m;}ao=clamp(1.-ao/10.*1.15,0.,1.);
vec3 warm=mix(vec3(1.,.97,.93),mix(vec3(.78,.88,1.),vec3(1.,.82,.6),uWarm),.75);float NL=max(dot(N,L),0.);vec3 Hv=normalize(L+V);float NH=max(dot(N,Hv),0.),NV=max(dot(N,V),.05),VH=max(dot(V,Hv),0.);vec3 F0=mix(vec3(.04),alb,me);vec3 F=F0+(1.-F0)*pow(1.-VH,5.);float a=max(ro*ro,.02)+.035;float vis=.25/(mix(NL,1.,a*.5)*mix(NV,1.,a*.5)+.02);vec3 key=warm*7.4*uExp/d2*1.35;
vec3 dif=alb*(1.-me)/3.1416;float cav=mix(1.,ao,.85);vec3 col=(dif*(1.-F)+F*ggx(NH,a)*vis*.62)*NL*sh*key;
vec3 amb=mix(vec3(.3,.335,.4),vec3(.42,.38,.33),.5+.5*dot(N.xy,ld))*uExp*.92;col+=dif*3.1416*amb*cav*cav*.62;
vec3 R=reflect(-V,N);float fr=pow(1.-NV,5.);vec3 Fe=F0+(max(vec3(1.-ro),F0)-F0)*fr;col+=env(R,ro)*Fe*mix(.18+.82*sh,1.,.45)*cav*uExp*mix(.55,1.,me)*mix(vec3(1.),warm,.6);
if(co>.01){vec3 N2=normalize(mix(vec3(0,0,1),N,.8));float f=.04+.96*pow(1.-max(dot(N2,V),0.),5.);vec3 h2=normalize(L+V);col=col*(1.-f*co)+co*f*(env(reflect(-V,N2),.05)*1.15*cav*uExp+key*ggx(max(dot(N2,h2),0.),.035)*.05*sh);}
col*=mix(vec3(1.),vec3(.72,.62,.52),(1.-ao)*.45*X.b);vec2 u=(px/uRes-.5)*2.;col*=1.-uVig*smoothstep(.35,1.75,dot(u,u));vec3 t=aces(col*1.02);t=pow(t,vec3(1./2.2));t=mix(vec3(dot(t,vec3(.3,.59,.11))),t,1.08);t+=(rnd(px*1.7+9.)-.5)*.014;o=vec4(clamp(t,0.,1.)*X.a,X.a);}`;
const Glass = (() => {
  let gl, cv, prog = {}, tex = {}, fbo = {}, size = "";
  const boot = () => {
    cv = document.createElement("canvas");
    gl = cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false, powerPreference: "high-performance" });
    if (!gl) return false;
    const mk = (n, f) => {
      const p = gl.createProgram();
      for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, f]]) {
        const o = gl.createShader(t);
        gl.shaderSource(o, s);
        gl.compileShader(o);
        if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(n + ": " + gl.getShaderInfoLog(o));
        gl.attachShader(p, o);
      }
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      p.u = {};
      for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
        const a = gl.getActiveUniform(p, i);
        p.u[a.name] = gl.getUniformLocation(p, a.name);
      }
      prog[n] = p;
    };
    mk("seed", FS_SEED);
    mk("jfa", FS_JFA);
    mk("surf", FS_SURF);
    mk("light", FS_LIGHT);
    gl.bindVertexArray(gl.createVertexArray());
    cv.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      prog = {};
      tex = {};
      fbo = {};
      size = "";
      gl = null;
    });
    return true;
  };
  const alloc = (W, H) => {
    if (size === W + "x" + H) return;
    size = W + "x" + H;
    for (const k in tex) gl.deleteTexture(tex[k]);
    for (const k in fbo) gl.deleteFramebuffer(fbo[k]);
    const T = (n, i, f, t) => {
      const x = tex[n] = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, x);
      gl.texImage2D(gl.TEXTURE_2D, 0, i, W, H, 0, f, t, null);
      for (const [k, v] of [["MIN_FILTER", "NEAREST"], ["MAG_FILTER", "NEAREST"], ["WRAP_S", "CLAMP_TO_EDGE"], ["WRAP_T", "CLAMP_TO_EDGE"]]) gl.texParameteri(gl.TEXTURE_2D, gl["TEXTURE_" + k], gl[v]);
    };
    for (const n of ["A", "h", "c", "x"]) T(n, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE);
    for (const n of ["a0", "b0"]) T(n, gl.RGBA16UI, gl.RGBA_INTEGER, gl.UNSIGNED_SHORT);
    const F = (n, l) => {
      fbo[n] = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo[n]);
      l.forEach((k, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, tex[k], 0));
      gl.drawBuffers(l.map((_, i) => gl.COLOR_ATTACHMENT0 + i));
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
        size = "";
        throw new Error("memory");
      }
    };
    F("a", ["a0"]);
    F("b", ["b0"]);
    F("g", ["h", "c", "x"]);
  };
  const pass = (n, target, W, H, bind, set) => {
    const p = prog[n];
    gl.useProgram(p);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target);
    gl.viewport(0, 0, W, H);
    Object.entries(bind).forEach(([u, t], i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, tex[t]);
      gl.uniform1i(p.u[u], i);
    });
    if (p.u.uZ) gl.uniform1i(p.u.uZ, 0);
    set(p.u);
    const step = W * H > 3e6 ? Math.max(64, Math.ceil(12e5 / W)) : H;
    gl.enable(gl.SCISSOR_TEST);
    for (let y = 0; y < H; y += step) {
      gl.scissor(0, y, W, Math.min(step, H - y));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (step < H) gl.flush();
    }
    gl.disable(gl.SCISSOR_TEST);
  };
  let keepKey = "";
  /* mask: the letters in red on black; q: numbers and the colour */
  function draw(W, H, mask, q, onlyLight) {
    if (!gl && !boot()) throw new Error("webgl");
    if (cv.width !== W || cv.height !== H) {
      cv.width = W;
      cv.height = H;
    }
    alloc(W, H);
    gl.disable(gl.BLEND);
    const m = Math.min(W, H);
    if (!onlyLight || keepKey !== size) {
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex.A);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, mask);
      pass("seed", fbo.a, W, H, { uA: "A" }, (u) => gl.uniform2i(u.uN, W, H));
      let s = "a";
      const steps = [1];
      for (let k = 2 ** Math.ceil(Math.log2(Math.max(W, H) / 2)); k >= 1; k >>= 1) steps.push(k);
      steps.push(1);
      for (const k of steps) {
        const d = s === "a" ? "b" : "a";
        pass("jfa", fbo[d], W, H, { uS0: s + "0" }, (u) => {
          gl.uniform2i(u.uN, W, H);
          gl.uniform1i(u.uK, k);
        });
        s = d;
      }
      pass("surf", fbo.g, W, H, { uA: "A", uS0: s + "0" }, (u) => {
        gl.uniform2f(u.uRes, W, H);
        const f = { uM: m, uPx: 1 / m, uDepth: q.depth, uUnit: q.unit };
        for (const k in f) gl.uniform1f(u[k], f[k]);
        gl.uniform1i(u.uFx, q.fx);
        gl.uniform3fv(u.uC0, q.c);
      });
      keepKey = size;
    }
    pass("light", null, W, H, { uH: "h", uC: "c", uX: "x" }, (u) => {
      gl.uniform2f(u.uRes, W, H);
      const f = { uM: m, uPx: 1 / m, uAng: q.angle, uElev: q.elev, uExp: q.exposure, uWarm: q.warm, uVig: 0, uSh: 0 };
      for (const k in f) gl.uniform1f(u[k], f[k]);
    });
    if (gl.isContextLost() || gl.getError()) throw new Error("webgl");
    if (!proved && !onlyLight) {
      const px = new Uint8Array(4), [x, y] = q.probe;
      gl.readPixels(x, H - 1 - y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
      if (!px[3]) throw new Error("webgl");
      proved = true;
    }
    return cv;
  }
  let proved = false;
  return { draw, max: () => {
    if (!gl && !boot()) return 0;
    return Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), 8192);
  } };
})();

export { Glass };
