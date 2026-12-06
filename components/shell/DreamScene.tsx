"use client";

import { useEffect, useRef } from "react";

/* A soft, surreal 3D set for the auth screens: a blush plaster wall with arches open to a
   lavender sky, steps rising out of rippling water, an iridescent pearl on a ledge and a
   sandstone boulder. Built procedurally with three.js (loaded only on these pages).
   Pauses when the tab is hidden; renders a still frame for prefers-reduced-motion. */

export function DreamScene() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    (async () => {
      const THREE = await import("three");
      const { Reflector } = await import("three/examples/jsm/objects/Reflector.js");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      const el = host.current;
      if (disposed || !el) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
      } catch {
        return; // no WebGL: CSS gradient behind stays
      }
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.92;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.domElement.className = "absolute inset-0 h-full w-full opacity-0 transition-opacity duration-[1400ms]";
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.fog = new THREE.Fog(0xe9cbd6, 24, 75);
      const pmrem = new THREE.PMREMGenerator(renderer);
      const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = env;
      scene.environmentIntensity = 0.25;

      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);

      /* sky dome: vertical pastel gradient */
      const sky = new THREE.Mesh(
        new THREE.SphereGeometry(90, 32, 16),
        new THREE.ShaderMaterial({
          side: THREE.BackSide, depthWrite: false, fog: false,
          uniforms: { top: { value: new THREE.Color(0xcdc8f0) }, mid: { value: new THREE.Color(0xf2c9de) }, low: { value: new THREE.Color(0xfff0f3) } },
          vertexShader: "varying vec3 w; void main(){ w = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
          fragmentShader: "uniform vec3 top; uniform vec3 mid; uniform vec3 low; varying vec3 w; void main(){ float y = w.y; vec3 c = mix(low, mid, smoothstep(-0.02, 0.12, y)); c = mix(c, top, smoothstep(0.12, 0.45, y)); gl_FragColor = vec4(c, 1.0); }",
        }),
      );
      scene.add(sky);

      /* distant lavender hills seen through the arches */
      const hillMat = new THREE.MeshStandardMaterial({ color: 0xc7a6d6, roughness: 1 });
      for (const [x, z, sx, sy] of [[-9, -16, 11, 3.6], [-1, -22, 14, 2.6], [8, -19, 9, 2.2]] as const) {
        const h = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), hillMat);
        h.scale.set(sx, sy, 6);
        h.position.set(x, -0.4, z);
        scene.add(h);
      }

      /* plaster wall with two arches and a tall window */
      const plaster = new THREE.MeshStandardMaterial({ color: 0xdcaaa6, roughness: 0.93 });
      const stone = new THREE.MeshStandardMaterial({ color: 0xe9c1b9, roughness: 0.88 });
      const wallShape = new THREE.Shape();
      wallShape.moveTo(-16, -1); wallShape.lineTo(16, -1); wallShape.lineTo(16, 12); wallShape.lineTo(-16, 12); wallShape.closePath();
      const arch = (cx: number, w: number, spring: number) => {
        const r = w / 2, p = new THREE.Path();
        p.moveTo(cx - r, -0.9); p.lineTo(cx + r, -0.9); p.lineTo(cx + r, spring);
        p.absarc(cx, spring, r, 0, Math.PI, false);
        p.lineTo(cx - r, -0.9);
        return p;
      };
      wallShape.holes.push(arch(-6.2, 2.4, 4.1), arch(-2.9, 2.4, 4.1));
      const win = new THREE.Path();
      win.moveTo(3.4, 4.6); win.lineTo(4.9, 4.6); win.lineTo(4.9, 8.6); win.lineTo(3.4, 8.6); win.closePath();
      wallShape.holes.push(win);
      const wall = new THREE.Mesh(new THREE.ExtrudeGeometry(wallShape, { depth: 0.8, bevelEnabled: false, curveSegments: 40 }), plaster);
      wall.position.z = -2.8;
      wall.castShadow = wall.receiveShadow = true;
      scene.add(wall);

      /* steps rising from the water */
      for (let i = 0; i < 8; i++) {
        const h = 0.28 * (i + 1);
        const s = new THREE.Mesh(new THREE.BoxGeometry(4.4, h + 0.5, 0.55), stone);
        s.position.set(-0.3, h / 2 - 0.25, 1.7 - i * 0.52);
        s.castShadow = s.receiveShadow = true;
        scene.add(s);
      }

      /* ledge on the right with the pearl */
      const ledge = new THREE.Mesh(new THREE.BoxGeometry(14, 2.8, 2.6), stone);
      ledge.position.set(8.4, 1.1, -1.4);
      ledge.castShadow = ledge.receiveShadow = true;
      scene.add(ledge);

      /* colourful studio for the pearl's reflections so its thin-film sheen shows */
      const pearlEnvScene = new THREE.Scene();
      pearlEnvScene.add(new THREE.Mesh(new THREE.SphereGeometry(10, 64, 32), new THREE.ShaderMaterial({
        side: THREE.BackSide,
        vertexShader: "varying vec3 w; void main(){ w = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
        fragmentShader: "varying vec3 w; void main(){ float a = atan(w.z, w.x); vec3 c = 0.5 + 0.5 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + w.y * 0.7 + a * 0.32)); c = mix(vec3(1.0, 0.94, 0.97), c, 0.85); c *= 0.6 + 0.8 * smoothstep(0.1, 0.9, w.y); gl_FragColor = vec4(c, 1.0); }",
      })));
      const pearlEnv = pmrem.fromScene(pearlEnvScene, 0.02).texture;

      const pearl = new THREE.Mesh(
        new THREE.SphereGeometry(0.85, 96, 64),
        new THREE.MeshPhysicalMaterial({
          color: 0xeee6ee, roughness: 0.1, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.06,
          iridescence: 1, iridescenceIOR: 1.7, iridescenceThicknessRange: [200, 900], envMap: pearlEnv, envMapIntensity: 2.2,
          sheen: 0.6, sheenColor: new THREE.Color(0xffd9ec),
        }),
      );
      pearl.position.set(2.45, 3.35, -0.9);
      pearl.castShadow = true;
      scene.add(pearl);
      /* rainbow fresnel film on top of the pearl */
      const film = new THREE.ShaderMaterial({
        transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
        uniforms: { time: { value: 0 } },
        vertexShader: "varying vec3 n; varying vec3 v; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); n = normalize(normalMatrix * normal); v = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",
        fragmentShader: "uniform float time; varying vec3 n; varying vec3 v; void main(){ float f = pow(1.0 - max(dot(n, v), 0.0), 1.6); vec3 c = 0.5 + 0.5 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + f * 1.6 + n.y * 0.35 + n.x * 0.2 + time * 0.04)); gl_FragColor = vec4(c * f * 0.55, 1.0); }",
      });
      const filmMesh = new THREE.Mesh(new THREE.SphereGeometry(0.852, 64, 48), film);
      pearl.add(filmMesh);

      /* sandstone boulder: displaced icosphere */
      const rockGeo = new THREE.IcosahedronGeometry(1.4, 5);
      const pos = rockGeo.attributes.position as import("three").BufferAttribute;
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        const n = Math.sin(v.x * 2.1 + 1.3) * Math.sin(v.y * 2.7) * Math.cos(v.z * 1.9) * 0.16 + Math.sin(v.x * 7 + v.z * 5) * 0.025 + Math.cos(v.y * 9 - v.x * 4) * 0.02;
        v.multiplyScalar(1 + n);
        pos.setXYZ(i, v.x, v.y, v.z);
      }
      rockGeo.computeVertexNormals();
      const rock = new THREE.Mesh(rockGeo, new THREE.MeshStandardMaterial({ color: 0xd9bfae, roughness: 1, flatShading: false }));
      rock.scale.set(1.35, 0.8, 1.1);
      rock.position.set(6.4, 0.25, 2.6);
      rock.rotation.set(0.2, 0.6, 0.1);
      rock.castShadow = rock.receiveShadow = true;
      scene.add(rock);

      /* rippling reflective water */
      const waterShader = {
        name: "DreamWater",
        uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, time: { value: 0 } },
        vertexShader: `uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 wp;
          void main(){ vUv = textureMatrix * vec4(position,1.0); wp = (modelMatrix * vec4(position,1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: `uniform vec3 color; uniform sampler2D tDiffuse; uniform float time; varying vec4 vUv; varying vec3 wp;
          void main(){
            vec2 d = vec2(sin(wp.z * 2.3 + time * 0.9) + sin(wp.x * 1.1 - time * 0.6), cos(wp.x * 1.7 + time * 0.7) + sin(wp.z * 3.1 + time)) * 0.014;
            vec4 uv = vUv; uv.xy += d * uv.w;
            vec3 refl = texture2DProj(tDiffuse, uv).rgb;
            vec3 tint = vec3(0.80, 0.72, 0.88);
            float far = smoothstep(2.0, 30.0, length(wp.xz - cameraPosition.xz));
            vec3 c = mix(refl * tint * 1.05, vec3(0.93, 0.86, 0.92), 0.18 + far * 0.35);
            gl_FragColor = vec4(c, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`,
      };
      const water = new Reflector(new THREE.PlaneGeometry(120, 80), {
        textureWidth: Math.min(1024, window.innerWidth), textureHeight: Math.min(1024, window.innerHeight), clipBias: 0.003,
        shader: waterShader as never, multisample: 0,
      });
      water.rotation.x = -Math.PI / 2;
      water.position.y = 0;
      scene.add(water);
      const waterUniforms = (water.material as import("three").ShaderMaterial).uniforms;

      /* floating dust */
      const N = 140;
      const dustPos = new Float32Array(N * 3), seeds = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        dustPos.set([(Math.random() - 0.5) * 22, Math.random() * 9, Math.random() * 9 - 2.5], i * 3);
        seeds[i] = Math.random() * 100;
      }
      const dustGeo = new THREE.BufferGeometry();
      dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
      const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.045, transparent: true, opacity: 0.8, depthWrite: false }));
      scene.add(dust);

      /* light */
      scene.add(new THREE.HemisphereLight(0xf6dce8, 0xa98fbf, 0.75));
      const sun = new THREE.DirectionalLight(0xffe6d6, 2.8);
      sun.position.set(-7, 11, 9);
      sun.target.position.set(1, 0, -2);
      sun.castShadow = true;
      sun.shadow.mapSize.set(2048, 2048);
      Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 14, bottom: -6, near: 1, far: 50 });
      sun.shadow.radius = 6;
      sun.shadow.bias = -0.0004;
      scene.add(sun, sun.target);

      /* camera framing */
      const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
      const onMove = (e: PointerEvent) => { mouse.tx = e.clientX / window.innerWidth - 0.5; mouse.ty = e.clientY / window.innerHeight - 0.5; };
      const resize = () => {
        const w = el.clientWidth, h = el.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      window.addEventListener("resize", resize);
      window.addEventListener("pointermove", onMove);

      let raf = 0, shown = false;
      const t0 = performance.now();
      const frame = (now: number) => {
        const t = reduce ? 3 : (now - t0) / 1000;
        mouse.x += (mouse.tx - mouse.x) * 0.04;
        mouse.y += (mouse.ty - mouse.y) * 0.04;
        const narrow = camera.aspect < 1;
        camera.position.set((narrow ? 0.6 : 0) + mouse.x * 0.9 + Math.sin(t * 0.12) * 0.25, 2.0 - mouse.y * 0.5 + Math.sin(t * 0.17) * 0.08, narrow ? 17 : 11.5);
        camera.lookAt(narrow ? 0.4 : 1.6, 2.6, -2.5);
        pearl.position.y = 3.35 + Math.sin(t * 0.8) * 0.06;
        pearl.rotation.y = t * 0.15;
        waterUniforms.time.value = t;
        film.uniforms.time.value = t;
        const p = dustGeo.attributes.position as import("three").BufferAttribute;
        for (let i = 0; i < N; i++) {
          const y = (dustPos[i * 3 + 1] + 0.004) % 9;
          dustPos[i * 3 + 1] = y;
          dustPos[i * 3] += Math.sin(t * 0.3 + seeds[i]) * 0.002;
        }
        p.needsUpdate = true;
        renderer.render(scene, camera);
        if (!shown) { shown = true; renderer.domElement.style.opacity = "1"; }
        if (!reduce && !document.hidden) raf = requestAnimationFrame(frame);
      };
      const onVis = () => { if (!document.hidden && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); } };
      document.addEventListener("visibilitychange", onVis);
      raf = requestAnimationFrame(frame);

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("visibilitychange", onVis);
        scene.traverse((o) => {
          const m = o as import("three").Mesh;
          m.geometry?.dispose();
          const mat = m.material as import("three").Material | import("three").Material[] | undefined;
          (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
        });
        env.dispose();
        pearlEnv.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();
    return () => { disposed = true; cleanup(); };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#c9c3ee_0%,#f3cfe0_45%,#e9c3bd_70%,#d9c3dc_100%)]">
      <div ref={host} className="absolute inset-0" />
      {/* film grain */}
      <div className="dream-grain absolute -inset-[50%] opacity-[0.22] mix-blend-multiply" />
      {/* gentle vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_45%,transparent_55%,rgba(80,40,70,0.28))]" />
    </div>
  );
}
