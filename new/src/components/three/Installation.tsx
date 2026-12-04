"use client";

/**
 * THE CREATIVE DIMENSION — central installation.
 *
 * Hierarchy (front → back):
 *   1. Chrome core sphere + primary chrome ring ("the brand")
 *   2. Brushed secondary ring, slowly precessing ("the market around it")
 *   3. Orbit track carrying timeline frames ("video / media in motion")
 *   4. Layered glass panels, back-left ("graphic design layers, ad surfaces")
 *   5. Graphite portal frame, back-right ("web / architectural frame")
 *   6. Connected node structure, upper-right ("SEO / strategy network")
 *   7. Suspended metallic fragments (texture + depth cues)
 */

import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { sceneState } from "@/lib/sceneState";

export type Quality = "high" | "low";
export type Layout = { pos: [number, number]; scale: number };

const { damp, smoothstep, lerp } = THREE.MathUtils;

/* Deterministic PRNG so the composition is identical on every load. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function frameGeometry(w: number, h: number, t: number, depth: number) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2, -h / 2);
  s.lineTo(w / 2, -h / 2);
  s.lineTo(w / 2, h / 2);
  s.lineTo(-w / 2, h / 2);
  s.closePath();
  const hole = new THREE.Path();
  hole.moveTo(-w / 2 + t, -h / 2 + t);
  hole.lineTo(-w / 2 + t, h / 2 - t);
  hole.lineTo(w / 2 - t, h / 2 - t);
  hole.lineTo(w / 2 - t, -h / 2 + t);
  hole.closePath();
  s.holes.push(hole);
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 1 });
  g.translate(0, 0, -depth / 2);
  return g;
}

function useMaterials(quality: Quality) {
  return useMemo(() => {
    const chrome = new THREE.MeshStandardMaterial({ color: "#ffffff", metalness: 1, roughness: 0.07 });
    const mirror = new THREE.MeshStandardMaterial({ color: "#f2f2f2", metalness: 1, roughness: 0.015 });
    const brushed = new THREE.MeshStandardMaterial({ color: "#c9c9c9", metalness: 1, roughness: 0.3 });
    const silver = new THREE.MeshStandardMaterial({ color: "#d5d5d5", metalness: 1, roughness: 0.18 });
    const graphite = new THREE.MeshStandardMaterial({ color: "#1c1c1c", metalness: 0.9, roughness: 0.38 });
    const glass =
      quality === "high"
        ? new THREE.MeshPhysicalMaterial({
            color: "#ffffff",
            metalness: 0,
            roughness: 0.14,
            transmission: 1,
            thickness: 0.4,
            ior: 1.45,
            clearcoat: 1,
            clearcoatRoughness: 0.08,
            specularIntensity: 1,
            envMapIntensity: 1.2,
          })
        : new THREE.MeshPhysicalMaterial({
            color: "#ffffff",
            metalness: 0.1,
            roughness: 0.08,
            transparent: true,
            opacity: 0.06,
            clearcoat: 1,
            envMapIntensity: 1.4,
            depthWrite: false,
          });
    const veil = new THREE.MeshBasicMaterial({
      color: "#ffffff",
      transparent: true,
      opacity: 0.045,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const line = new THREE.LineBasicMaterial({ color: "#7a7a7a", transparent: true, opacity: 0.35 });
    const track = new THREE.LineBasicMaterial({ color: "#5a5a5a", transparent: true, opacity: 0.45 });
    return { chrome, mirror, brushed, silver, graphite, glass, veil, line, track };
  }, [quality]);
}

/* ---------- Timeline frames riding an orbital track ---------- */

const ORBIT = { rx: 2.75, rz: 2.35 };

function TimelineOrbit({ mats, count }: { mats: ReturnType<typeof useMaterials>; count: number }) {
  const group = useRef<THREE.Group>(null);
  const frames = useRef<(THREE.Group | null)[]>([]);
  const geo = useMemo(() => frameGeometry(0.64, 0.38, 0.016, 0.014), []);
  const trackGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 160; i++) {
      const a = (i / 160) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * ORBIT.rx, 0, Math.sin(a) * ORBIT.rz));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  useFrame((state) => {
    const t = sceneState.reduced ? 0 : state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const f = frames.current[i];
      if (!f) continue;
      // frames cluster in "clips" with small gaps, like an edit timeline
      const a = (i / count) * Math.PI * 2 + Math.floor(i / 3) * 0.12 + t * 0.035;
      f.position.set(Math.cos(a) * ORBIT.rx, 0, Math.sin(a) * ORBIT.rz);
      f.rotation.set(0, -a + Math.PI / 2, 0);
    }
  });

  return (
    <group ref={group} rotation={[0.3, 0, -0.14]}>
      <lineLoop geometry={trackGeo} material={mats.track} />
      {Array.from({ length: count }).map((_, i) => (
        <group key={i} ref={(el) => { frames.current[i] = el; }}>
          <mesh geometry={geo} material={mats.silver} />
          {i % 3 === 1 && (
            <mesh material={mats.veil}>
              <planeGeometry args={[0.6, 0.35]} />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}

/* ---------- Layered glass panels ---------- */

function GlassLayers({ mats }: { mats: ReturnType<typeof useMaterials> }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current || sceneState.reduced) return;
    const t = state.clock.elapsedTime;
    ref.current.children.forEach((c, i) => {
      c.position.y = c.userData.y + Math.sin(t * 0.4 + i * 1.3) * 0.04;
    });
  });
  const panels = [
    { p: [-1.85, 0.55, -1.9], s: [1.25, 1.75] },
    { p: [-1.45, 0.25, -1.5], s: [1.25, 1.75] },
    { p: [-1.05, -0.05, -1.1], s: [1.25, 1.75] },
  ] as const;
  return (
    <group ref={ref} rotation={[0, 0.42, 0]}>
      {panels.map((pl, i) => (
        <RoundedBox
          key={i}
          args={[pl.s[0], pl.s[1], 0.035]}
          radius={0.017}
          smoothness={3}
          position={pl.p as unknown as [number, number, number]}
          userData={{ y: pl.p[1] }}
          material={mats.glass}
        />
      ))}
    </group>
  );
}

/* ---------- Graphite portal (architectural frame) ---------- */

function Portal({ mats }: { mats: ReturnType<typeof useMaterials> }) {
  const geo = useMemo(() => frameGeometry(2.1, 3.5, 0.07, 0.12), []);
  return (
    <group position={[1.05, 0.15, -2.3]}>
      <mesh geometry={geo} material={mats.graphite} />
      {/* inner hairline — a second, finer frame for architectural rhythm */}
      <mesh geometry={useMemo(() => frameGeometry(1.86, 3.26, 0.012, 0.02), [])} material={mats.silver} position={[0, 0, 0.08]} />
    </group>
  );
}

/* ---------- Connected node structure (SEO / strategy) ---------- */

function Network({ mats }: { mats: ReturnType<typeof useMaterials> }) {
  const { points, lineGeo } = useMemo(() => {
    const r = rng(7);
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 15; i++) {
      pts.push(new THREE.Vector3(1.7 + r() * 2.0, 0.8 + r() * 1.5, -3.4 + r() * 1.6));
    }
    const segs: THREE.Vector3[] = [];
    pts.forEach((p, i) => {
      const near = pts
        .map((q, j) => ({ j, d: p.distanceTo(q) }))
        .filter((o) => o.j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2);
      near.forEach((n) => segs.push(p, pts[n.j]));
    });
    return { points: pts, lineGeo: new THREE.BufferGeometry().setFromPoints(segs) };
  }, []);
  const sphere = useMemo(() => new THREE.SphereGeometry(1, 16, 12), []);
  return (
    <group>
      <lineSegments geometry={lineGeo} material={mats.line} />
      {points.map((p, i) => (
        <mesh key={i} position={p} scale={i % 4 === 0 ? 0.045 : 0.024} geometry={sphere} material={mats.chrome} />
      ))}
    </group>
  );
}

/* ---------- Suspended fragments ---------- */

function Fragments({ mats, count }: { mats: ReturnType<typeof useMaterials>; count: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const data = useMemo(() => {
    const r = rng(42);
    return Array.from({ length: count }, () => {
      const a = r() * Math.PI * 2;
      const rad = 2.3 + r() * 1.5;
      return {
        p: new THREE.Vector3(Math.cos(a) * rad, (r() - 0.5) * 2.6, Math.sin(a) * rad * 0.8 - 0.4),
        rot: new THREE.Euler(r() * 6, r() * 6, r() * 6),
        spin: 0.1 + r() * 0.25,
        s: 0.035 + r() * 0.06,
        phase: r() * 10,
      };
    });
  }, [count]);
  const m = useMemo(() => new THREE.Matrix4(), []);
  const q = useMemo(() => new THREE.Quaternion(), []);
  const v = useMemo(() => new THREE.Vector3(), []);
  const sc = useMemo(() => new THREE.Vector3(), []);
  const e = useMemo(() => new THREE.Euler(), []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = sceneState.reduced ? 0 : state.clock.elapsedTime;
    data.forEach((d, i) => {
      e.set(d.rot.x + t * d.spin, d.rot.y + t * d.spin * 0.7, d.rot.z);
      q.setFromEuler(e);
      v.copy(d.p);
      v.y += Math.sin(t * 0.3 + d.phase) * 0.06;
      sc.set(d.s, d.s * 1.6, d.s * 0.18);
      m.compose(v, q, sc);
      ref.current!.setMatrixAt(i, m);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} material={mats.chrome}>
      <octahedronGeometry args={[1, 0]} />
    </instancedMesh>
  );
}

/* ---------- The installation ---------- */

export function Installation({ quality, layout }: { quality: Quality; layout: Layout }) {
  const mats = useMaterials(quality);
  const root = useRef<THREE.Group>(null);
  const tilt = useRef<THREE.Group>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);
  const hi = quality === "high";

  useFrame((state, dt) => {
    const t = sceneState.reduced ? 0 : state.clock.elapsedTime;
    const e = sceneState.intro;
    const s = sceneState.scroll;
    const ease = 1 - Math.pow(1 - e, 3);
    const r = root.current!;
    // emergence: scale up + unwind into its resting angle
    const sc = layout.scale * lerp(0.82, 1, ease);
    r.scale.setScalar(sc);
    r.position.x = layout.pos[0];
    r.position.y = layout.pos[1] + (1 - ease) * -0.35;
    const px = sceneState.reduced ? 0 : sceneState.px;
    const py = sceneState.reduced ? 0 : sceneState.py;
    r.rotation.y = damp(r.rotation.y, (1 - ease) * -0.9 + px * 0.16, 3, dt);
    r.rotation.x = damp(r.rotation.x, -py * 0.08, 3, dt);

    // primary ring turns to face the camera as the flight begins
    const face = smoothstep(s, 0.05, 0.5);
    tilt.current!.rotation.x = lerp(0.32, 0.0, face);
    tilt.current!.rotation.y = lerp(-0.62, 0.0, face) - (1 - ease) * 0.4;

    if (ring2.current) {
      ring2.current.rotation.x = 1.2 + Math.sin(t * 0.12) * 0.12;
      ring2.current.rotation.y = t * 0.05 + 0.4;
    }
    if (core.current) core.current.position.y = Math.sin(t * 0.5) * 0.05;
  });

  return (
    <group ref={root}>
      <group ref={tilt}>
        {/* primary chrome ring */}
        <mesh material={mats.chrome}>
          <torusGeometry args={[1.55, 0.075, hi ? 64 : 32, hi ? 220 : 120]} />
        </mesh>
        {/* hairline inner ring — reads as precision engineering */}
        <mesh material={mats.silver}>
          <torusGeometry args={[1.38, 0.008, 12, hi ? 180 : 96]} />
        </mesh>
      </group>

      {/* core sphere */}
      <mesh ref={core} material={mats.mirror}>
        <sphereGeometry args={[0.62, hi ? 96 : 48, hi ? 64 : 32]} />
      </mesh>

      {/* precessing brushed ring */}
      <mesh ref={ring2} material={mats.brushed}>
        <torusGeometry args={[2.02, 0.018, 12, hi ? 200 : 110]} />
      </mesh>

      <TimelineOrbit mats={mats} count={hi ? 15 : 9} />
      <GlassLayers mats={mats} />
      <Portal mats={mats} />
      {hi && <Network mats={mats} />}
      <Fragments mats={mats} count={hi ? 44 : 16} />
    </group>
  );
}
