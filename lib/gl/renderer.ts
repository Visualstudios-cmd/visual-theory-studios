import { shapes, type Batch } from "./build";
import { hex, lookAt, mul, norm, ortho, perspective, rad, type V3 } from "./math";

export type View = { eye: V3; at: V3; lens?: number; ortho?: number };
export type Scene = {
  batches: Batch[];
  /** Sky from horizon to top. Also the colour distant things fade into. */
  sky: [string, string];
  sun: { tilt: number; turn: number; color: string; power: number };
  ambient: [string, string, number];
  /** Half-width of the area that receives shadows, and its centre. */
  reach: number;
  center?: V3;
  fog?: [number, number];
  water?: string;
  lamps?: { at: V3; color: string; power: number }[];
  views: View[];
  /** Called before drawing when the scene changes over time. */
  update?: (t: number) => void;
};
export type Shot = {
  width: number; height: number;
  view?: number; time?: number;
  /** Orbit away from the view, in degrees. */
  yaw?: number; pitch?: number;
  transparent?: boolean;
  /** Exact frustum for layouts that position the subject themselves. */
  frame?: { tx: number; ty: number; sx: number; sy: number };
};

const VS = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec3 n;
layout(location=2) in vec3 a; layout(location=3) in vec3 b; layout(location=4) in vec3 c;
layout(location=5) in vec3 o; layout(location=6) in vec3 col; layout(location=7) in vec2 kind;
uniform mat4 vp, sp; uniform float flip;
out vec3 W, N, C, L; out vec4 S; flat out vec2 K;
void main(){
  vec3 w = a*p.x + b*p.y + c*p.z + o;
  vec3 s = vec3(length(a),length(b),length(c));
  N = normalize(a/s.x*n.x/s.x + b/s.y*n.y/s.y + c/s.z*n.z/s.z);
  vec3 l = p*s; L = s.x>=s.y&&s.x>=s.z ? l : s.y>=s.z ? l.yxz : l.zxy;
  L += o*.37; W = w; C = col; K = kind; S = sp*vec4(w + N*.05,1.);
  gl_Position = vp*vec4(w.xy, w.z*flip, 1.);
}`;
const NOISE = `
float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return vn(p)*.5+vn(p*2.1)*.3+vn(p*4.3)*.2;}
vec3 tone(vec3 c){c*=.74;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}`;
const FS = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 W,N,C,L; in vec4 S; flat in vec2 K; out vec4 O;
uniform sampler2DShadow sm; uniform vec3 sun,sunC,ambA,ambB,eye,fogC; uniform vec2 fog; uniform float flip;
uniform vec3 lp[6], lc[6]; uniform int ln;
${NOISE}
void main(){
  if(flip<0. && W.z<-.02) discard;
  vec3 n=normalize(N), v=normalize(eye-W), c=C;
  if(K.x>2.5){ O=vec4(tone(c*K.y),1.); return; }
  if(K.x>1.5) c*=.55+.75*fbm(L*vec3(.7,7.,7.))*K.y;
  else if(K.x>.5) c*=1.-K.y*.45*fbm(W*.9)-.06*vn(W*9.);
  float d=max(dot(n,sun),0.), sh=0.;
  vec3 q=S.xyz*.5+.5; float r=fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)*6.283;
  for(int i=0;i<12;i++){ float k=sqrt((float(i)+.5)/12.), t=float(i)*2.4+r; sh+=texture(sm,vec3(q.xy+vec2(cos(t),sin(t))*k*.0016,q.z-.0012)); }
  sh/=12.; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) sh=1.;
  vec3 l=mix(ambB,ambA,n.z*.5+.5)*(1.-.25*smoothstep(.4,1.,abs(n.y)))+sunC*d*sh;
  for(int i=0;i<ln;i++){ vec3 e=lp[i]-W; float m=dot(e,e); l+=lc[i]*max(dot(n,normalize(e)),0.)/(1.+m*.18); }
  vec3 hv=normalize(v+sun); c=c*l+sunC*sh*pow(max(dot(n,hv),0.),40.)*.05;
  c=mix(c,fogC,smoothstep(fog.x,fog.y,distance(eye,W)));
  O=vec4(tone(c),1.);
}`;
const SKY_VS = `#version 300 es
out vec2 u; void main(){u=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;gl_Position=vec4(u*2.-1.,.9999,1.);}`;
const SKY_FS = `#version 300 es
precision highp float; in vec2 u; out vec4 O; uniform vec3 lo,hi; uniform vec2 hz; ${NOISE}
void main(){float y=(u.y-hz.x)*hz.y; O=vec4(tone(mix(lo,hi,smoothstep(0.,.75,abs(y))))+(h(vec3(gl_FragCoord.xy,1.))-.5)*.012,1.);}`;
const WATER_VS = `#version 300 es
uniform mat4 vp; uniform vec3 eye; out vec3 W; void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;W=vec3(q*700.,0.);gl_Position=vp*vec4(W,1.);}`;
const WATER_FS = `#version 300 es
precision highp float; in vec3 W; out vec4 O; uniform sampler2D refl; uniform vec2 res; uniform vec3 eye,deep,fogC; uniform vec2 fog; uniform float time; ${NOISE}
void main(){ float D=distance(eye,W); vec3 v=normalize(eye-W);
 vec2 k=vec2(fbm(vec3(W.x*.5,W.y*1.4,time*.5)),fbm(vec3(W.x*.5+40.,W.y*1.4,time*.5)))-.5; k*=smoothstep(160.,10.,D);
 vec3 r=texture(refl,clamp(gl_FragCoord.xy/res+k*vec2(.018,.05),.001,.999)).rgb;
 float f=.06+.94*pow(1.-max(v.z,0.),3.); vec3 c=tone(deep*(.85+k.x*.9));
 c=mix(c,r,clamp(f*.95,0.,.92)); O=vec4(mix(c,tone(fogC),smoothstep(fog.x,fog.y,D)),1.); }`;

type Prog = { p: WebGLProgram; u: (n: string) => WebGLUniformLocation | null };

/**
 * One WebGL2 context shared by every picture on the site. Each picture asks for a
 * shot, then copies the pixels into its own 2D canvas, so no page can run out of contexts.
 */
class Renderer {
  canvas = document.createElement("canvas");
  private gl: WebGL2RenderingContext;
  private main: Prog; private skyP: Prog; private waterP: Prog;
  private shadow: { fb: WebGLFramebuffer; tex: WebGLTexture };
  private mirror: { fb: WebGLFramebuffer; tex: WebGLTexture; depth: WebGLRenderbuffer; w: number; h: number };
  private geo = new Map<object, WebGLBuffer>();
  private inst = new WeakMap<Batch, WebGLBuffer>();
  private empty: WebGLVertexArrayObject;
  private vao: WebGLVertexArrayObject;
  static SM = 2048;

  constructor() {
    const gl = this.canvas.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true });
    if (!gl) throw new Error("WebGL2 unavailable");
    this.gl = gl;
    this.main = this.program(VS, FS); this.skyP = this.program(SKY_VS, SKY_FS); this.waterP = this.program(WATER_VS, WATER_FS);
    this.vao = gl.createVertexArray()!; this.empty = gl.createVertexArray()!;
    const st = gl.createTexture()!, sf = gl.createFramebuffer()!;
    gl.bindTexture(gl.TEXTURE_2D, st);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, Renderer.SM, Renderer.SM, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.bindFramebuffer(gl.FRAMEBUFFER, sf);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, st, 0);
    gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
    this.shadow = { fb: sf, tex: st };
    this.mirror = { fb: gl.createFramebuffer()!, tex: gl.createTexture()!, depth: gl.createRenderbuffer()!, w: 0, h: 0 };
    gl.enable(gl.DEPTH_TEST);
  }
  get lost() { return this.gl.isContextLost(); }

  private program(vs: string, fs: string): Prog {
    const gl = this.gl, p = gl.createProgram()!;
    for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const o = gl.createShader(t)!;
      gl.shaderSource(o, s); gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o) ?? "shader");
      gl.attachShader(p, o);
    }
    gl.linkProgram(p);
    const cache = new Map<string, WebGLUniformLocation | null>();
    return { p, u: (n) => { if (!cache.has(n)) cache.set(n, gl.getUniformLocation(p, n)); return cache.get(n)!; } };
  }
  private buffer(b: Batch) {
    const gl = this.gl;
    const verts = typeof b.shape === "string" ? shapes[b.shape] : b.shape;
    let g = this.geo.get(verts);
    if (!g) { g = gl.createBuffer()!; gl.bindBuffer(gl.ARRAY_BUFFER, g); gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW); this.geo.set(verts, g); }
    let i = this.inst.get(b);
    if (!i) { i = gl.createBuffer()!; this.inst.set(b, i); gl.bindBuffer(gl.ARRAY_BUFFER, i); gl.bufferData(gl.ARRAY_BUFFER, b.array, gl.DYNAMIC_DRAW); }
    return { g, i, n: verts.length / 6 };
  }
  private batches(s: Scene) {
    const gl = this.gl;
    gl.bindVertexArray(this.vao);
    for (const b of s.batches) {
      const { g, i, n } = this.buffer(b);
      gl.bindBuffer(gl.ARRAY_BUFFER, g);
      for (const k of [0, 1]) { gl.enableVertexAttribArray(k); gl.vertexAttribPointer(k, 3, gl.FLOAT, false, 24, k * 12); }
      gl.bindBuffer(gl.ARRAY_BUFFER, i);
      for (let k = 0; k < 6; k++) { gl.enableVertexAttribArray(k + 2); gl.vertexAttribPointer(k + 2, k === 5 ? 2 : 3, gl.FLOAT, false, 68, k * 12); gl.vertexAttribDivisor(k + 2, 1); }
      gl.drawArraysInstanced(gl.TRIANGLES, 0, n, b.count);
    }
  }

  draw(s: Scene, o: Shot) {
    const gl = this.gl, { width: w, height: h } = o;
    if (this.canvas.width < w) this.canvas.width = w;
    if (this.canvas.height < h) this.canvas.height = h;
    if (s.update) {
      s.update(o.time ?? 0);
      for (const b of s.batches) { const i = this.inst.get(b); if (i) { gl.bindBuffer(gl.ARRAY_BUFFER, i); gl.bufferSubData(gl.ARRAY_BUFFER, 0, b.array); } }
    }
    // Camera
    const v = s.views[o.view ?? 0];
    const d: V3 = [v.eye[0] - v.at[0], v.eye[1] - v.at[1], v.eye[2] - v.at[2]];
    const R = Math.hypot(...d), flat = Math.hypot(d[0], d[1]);
    const ya = Math.atan2(d[1], d[0]) + rad(o.yaw ?? 0);
    const pi = Math.max(-1.5, Math.min(1.5707, Math.atan2(d[2], flat) + rad(o.pitch ?? 0)));
    const eye: V3 = [v.at[0] + R * Math.cos(pi) * Math.cos(ya), v.at[1] + R * Math.cos(pi) * Math.sin(ya), v.at[2] + R * Math.sin(pi)];
    // Compositions are framed at 16:10. Other shapes crop them, like object-fit: cover.
    const ar = w / h, base = v.ortho ? v.ortho / 2 : 18 / (v.lens ?? 50);
    const tx = ar > 1.6 ? base : (base / 1.6) * ar, ty = tx / ar;
    const f = o.frame;
    const proj = v.ortho ? ortho(tx, ty, 1, 400) : f ? perspective(f.tx, f.ty, 1, 900, f.sx, f.sy) : perspective(tx, ty, 0.5, 900);
    const look = lookAt(eye, v.at), vp = mul(proj, look);
    // Sun
    const t = rad(s.sun.tilt), z = rad(s.sun.turn), c = s.center ?? [0, 0, 0];
    const sun = norm([Math.sin(t) * Math.sin(z), -Math.sin(t) * Math.cos(z), Math.cos(t)]);
    const sp = mul(ortho(s.reach, s.reach, 1, s.reach * 6), lookAt([c[0] + sun[0] * s.reach * 3, c[1] + sun[1] * s.reach * 3, c[2] + sun[2] * s.reach * 3], c));
    const m = this.main;
    const set = (mvp: Float32Array, flip: number) => {
      gl.useProgram(m.p);
      gl.uniformMatrix4fv(m.u("vp"), false, mvp); gl.uniformMatrix4fv(m.u("sp"), false, sp); gl.uniform1f(m.u("flip"), flip);
    };
    // 1. Shadows
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.shadow.fb);
    gl.viewport(0, 0, Renderer.SM, Renderer.SM); gl.clear(gl.DEPTH_BUFFER_BIT);
    set(sp, 1);
    this.batches(s);
    gl.bindTexture(gl.TEXTURE_2D, this.shadow.tex);
    // 2. Shared light settings
    const [lo, hi] = [hex(s.sky[0]), hex(s.sky[1])], [a, b, k] = s.ambient, fog = s.fog ?? [1e4, 2e4];
    const scale = (x: V3, q: number) => x.map((e) => e * q);
    gl.uniform1i(m.u("sm"), 0);
    gl.uniform3fv(m.u("sun"), sun); gl.uniform3fv(m.u("sunC"), scale(hex(s.sun.color), s.sun.power));
    gl.uniform3fv(m.u("ambA"), scale(hex(a), k)); gl.uniform3fv(m.u("ambB"), scale(hex(b), k));
    gl.uniform3fv(m.u("eye"), eye); gl.uniform3fv(m.u("fogC"), lo); gl.uniform2fv(m.u("fog"), fog);
    const lamps = s.lamps ?? [];
    gl.uniform1i(m.u("ln"), lamps.length);
    if (lamps.length) {
      gl.uniform3fv(m.u("lp"), lamps.flatMap((l) => l.at));
      gl.uniform3fv(m.u("lc"), lamps.flatMap((l) => scale(hex(l.color), l.power)));
    }
    const fy = eye[2] - v.at[2], fwd = Math.hypot(eye[0] - v.at[0], eye[1] - v.at[1]);
    const horizon = 0.5 + (fy / Math.max(fwd, 0.01)) / ty / 2;
    const sky = (y: number) => {
      gl.useProgram(this.skyP.p); gl.bindVertexArray(this.empty);
      gl.uniform3fv(this.skyP.u("lo"), lo); gl.uniform3fv(this.skyP.u("hi"), hi); gl.uniform2f(this.skyP.u("hz"), y, ty * 1.6);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    // 3. Reflection
    if (s.water) {
      const r = this.mirror, rw = Math.ceil(w / 2), rh = Math.ceil(h / 2);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, r.tex);
      gl.bindFramebuffer(gl.FRAMEBUFFER, r.fb);
      if (r.w !== rw || r.h !== rh) {
        r.w = rw; r.h = rh;
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, rw, rh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        for (const [q, e] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, q, e);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, r.tex, 0);
        gl.bindRenderbuffer(gl.RENDERBUFFER, r.depth); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, rw, rh);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, r.depth);
      }
      gl.bindTexture(gl.TEXTURE_2D, null); gl.activeTexture(gl.TEXTURE0);
      gl.viewport(0, 0, rw, rh); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      sky(horizon); set(vp, -1); this.batches(s);
    }
    // 4. Picture
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    if (!o.transparent) sky(horizon);
    set(vp, 1); this.batches(s);
    if (s.water) {
      const q = this.waterP;
      gl.useProgram(q.p); gl.bindVertexArray(this.empty);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.mirror.tex); gl.activeTexture(gl.TEXTURE0);
      gl.uniform1i(q.u("refl"), 1); gl.uniformMatrix4fv(q.u("vp"), false, vp); gl.uniform2f(q.u("res"), w, h);
      gl.uniform3fv(q.u("eye"), eye); gl.uniform3fv(q.u("deep"), hex(s.water)); gl.uniform3fv(q.u("fogC"), lo);
      gl.uniform2fv(q.u("fog"), fog); gl.uniform1f(q.u("time"), o.time ?? 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    return this.canvas;
  }
}

let shared: Renderer | null | undefined;
/** The shared renderer, or null where WebGL2 is not available. */
export function renderer() {
  if (shared?.lost) shared = undefined;
  if (shared === undefined) { try { shared = new Renderer(); } catch (e) { console.info("3D artwork is off:", e); shared = null; } }
  return shared;
}
/** Copy a shot into a visible canvas. */
export function paint(target: HTMLCanvasElement, scene: Scene, shot: Omit<Shot, "width" | "height">) {
  const r = renderer();
  if (!r || !target.clientWidth) return false;
  const dpr = Math.min(window.devicePixelRatio || 1, 2, 2200 / target.clientWidth);
  const w = Math.round(target.clientWidth * dpr), h = Math.round(target.clientHeight * dpr);
  if (target.width !== w || target.height !== h) { target.width = w; target.height = h; }
  const frame = r.draw(scene, { ...shot, width: w, height: h });
  const ctx = target.getContext("2d")!;
  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(frame, 0, frame.height - h, w, h, 0, 0, w, h); // WebGL's origin is the bottom left
  return true;
}
