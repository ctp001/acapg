"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* Animated iridescent "liquid pearl" surface rendered with a small WebGL shader.
   No dependencies. Falls back to the CSS gradient underneath if WebGL is missing,
   renders one still frame for prefers-reduced-motion, and pauses when the tab is hidden. */

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 res; uniform float t; uniform vec2 mouse;

float h(vec2 p){
  p += 0.35 * vec2(sin(p.y * 1.7 + t * 0.30), cos(p.x * 1.3 - t * 0.25));
  return sin(p.x * 1.6 + t * 0.40) * 0.50
       + sin(p.y * 2.1 - t * 0.35) * 0.40
       + sin((p.x + p.y) * 1.2 + t * 0.20) * 0.35
       + sin(length(p - vec2(1.0, 0.5)) * 3.0 - t * 0.50) * 0.25;
}

void main(){
  vec2 uv = gl_FragCoord.xy / res;
  vec2 p = (uv - 0.5) * vec2(res.x / res.y, 1.0) * 2.4;
  p += (mouse - 0.5) * 0.25;

  float e = 0.01;
  float c = h(p);
  float hx = (h(p + vec2(e, 0.0)) - h(p - vec2(e, 0.0))) / (2.0 * e);
  float hy = (h(p + vec2(0.0, e)) - h(p - vec2(0.0, e))) / (2.0 * e);
  vec3 n = normalize(vec3(-hx * 0.32, -hy * 0.32, 1.0));
  vec3 V = vec3(0.0, 0.0, 1.0);
  float fres = pow(1.0 - max(n.z, 0.0), 1.2);

  // thin-film interference colours
  vec3 film = 0.5 + 0.5 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + fres * 2.2 + c * 0.22 + t * 0.025));

  // pearl base tinted with the brand red
  vec3 pearl = vec3(0.985, 0.955, 0.965);
  vec3 ruby = vec3(0.86, 0.11, 0.24);
  vec3 base = mix(pearl, ruby, smoothstep(-0.3, 1.3, c) * 0.55);

  vec3 col = mix(base, film, clamp(0.18 + fres * 1.4, 0.0, 0.85));

  // glossy highlight that follows the pointer
  vec3 L = normalize(vec3((mouse - 0.5) * vec2(1.2, -1.2) + vec2(0.3, 0.4), 0.9));
  float spec = pow(max(dot(reflect(-L, n), V), 0.0), 60.0);
  col += spec * 0.4;

  // soft vignette towards white so the card stays readable
  float v = smoothstep(1.25, 0.2, length(uv - 0.5));
  col = mix(vec3(0.97, 0.95, 0.96), col, 0.55 + 0.45 * v);

  gl_FragColor = vec4(col, 1.0);
}`;

export function IridescentBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) return;
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "res"), uT = gl.getUniformLocation(prog, "t"), uM = gl.getUniformLocation(prog, "mouse");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const onMove = (e: PointerEvent) => { mouse.tx = e.clientX / window.innerWidth; mouse.ty = e.clientY / window.innerHeight; };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * dpr * 0.75);
      canvas.height = Math.round(canvas.clientHeight * dpr * 0.75);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);

    let raf = 0;
    const start = performance.now();
    const draw = (now: number) => {
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uT, reduce ? 4 : (now - start) / 1000);
      gl.uniform2f(uM, mouse.x, 1 - mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.style.opacity = "1";
      if (!reduce && !document.hidden) raf = requestAnimationFrame(draw);
    };
    const onVis = () => { if (!document.hidden && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); } };
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000" />;
}

/** Wraps the card: gentle 3D tilt toward the pointer plus a moving glare. */
export function TiltCard({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<{ rx: number; ry: number; gx: number; gy: number }>({ rx: 0, ry: 0, gx: 50, gy: 0 });
  const [reduce, setReduce] = useState(true);
  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(pointer: coarse)").matches);
  }, []);
  const move = (e: React.PointerEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    setStyle({ rx: (0.5 - y) * 5, ry: (x - 0.5) * 7, gx: x * 100, gy: y * 100 });
  };
  return (
    <div style={{ perspective: 1200 }}>
      <div
        ref={ref}
        onPointerMove={move}
        onPointerLeave={() => setStyle({ rx: 0, ry: 0, gx: 50, gy: 0 })}
        className="iri-border relative rounded-[30px] p-[1.5px] transition-transform duration-300 ease-out will-change-transform"
        style={{ transform: `rotateX(${style.rx}deg) rotateY(${style.ry}deg)` }}
      >
        {children}
        <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[30px] mix-blend-soft-light" style={{ background: `radial-gradient(600px circle at ${style.gx}% ${style.gy}%, rgba(255,255,255,0.55), transparent 45%)` }} />
      </div>
    </div>
  );
}
