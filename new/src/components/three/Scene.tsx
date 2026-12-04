"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { Installation, type Layout, type Quality } from "./Installation";
import { sceneState } from "@/lib/sceneState";

const { damp, lerp } = THREE.MathUtils;
const target = new THREE.Vector3();

function useLayout(): Layout {
  const { size } = useThree();
  return useMemo(() => {
    const aspect = size.width / Math.max(size.height, 1);
    if (aspect > 1.15) return { pos: [1.6, -0.05], scale: 1 };
    if (aspect > 0.8) return { pos: [0.9, 0.35], scale: 0.82 };
    return { pos: [0, 1.3], scale: 0.52 };
  }, [size.width, size.height]);
}

/** Camera flight: drifts in on scroll, follows the pointer slightly. */
function Rig({ layout }: { layout: Layout }) {
  useFrame((state, dt) => {
    const s = sceneState.scroll;
    const e = s * s * (3 - 2 * s);
    const cam = state.camera as THREE.PerspectiveCamera;
    const px = sceneState.reduced ? 0 : sceneState.px;
    const py = sceneState.reduced ? 0 : sceneState.py;
    const tx = lerp(0, layout.pos[0], e) + px * 0.35;
    const ty = lerp(0, layout.pos[1], e) + py * 0.2;
    cam.position.x = damp(cam.position.x, tx, 2.5, dt);
    cam.position.y = damp(cam.position.y, ty + 0.15, 2.5, dt);
    cam.position.z = damp(cam.position.z, lerp(7.6, 4.8, e), 2.5, dt);
    target.set(lerp(0, layout.pos[0], e), lerp(0, layout.pos[1], e), 0);
    cam.lookAt(target);
    if (!sceneState.ready) sceneState.ready = true;
  });
  return null;
}

function World({ quality }: { quality: Quality }) {
  const layout = useLayout();
  return (
    <>
      <color attach="background" args={["#0a0a0b"]} />
      <fog attach="fog" args={["#0a0a0b", 7, 15]} />
      <Environment resolution={quality === "high" ? 512 : 256} frames={1}>
        {/* studio light strips: long soft boxes give chrome its banded reflections */}
        <Lightformer form="rect" intensity={2.4} position={[0, 5, -3]} rotation-x={Math.PI / 2} scale={[12, 1.2, 1]} />
        <Lightformer form="rect" intensity={1.6} position={[-6, 1, 1]} rotation-y={Math.PI / 2} scale={[8, 0.6, 1]} />
        <Lightformer form="rect" intensity={1.2} position={[6, -1, 0]} rotation-y={-Math.PI / 2} scale={[8, 0.8, 1]} />
        <Lightformer form="ring" intensity={1.4} position={[2, 2, 6]} scale={3} />
        <Lightformer form="rect" intensity={0.5} position={[0, -5, 0]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} color="#8a8a86" />
      </Environment>
      <directionalLight position={[3, 4, 5]} intensity={0.6} />
      <Rig layout={layout} />
      <Installation quality={quality} layout={layout} />
    </>
  );
}

export default function Scene({ active }: { active: boolean }) {
  const [quality, setQuality] = useState<Quality>("low");
  useEffect(() => {
    const strong = (navigator.hardwareConcurrency ?? 4) >= 6 && window.innerWidth >= 900;
    setQuality(strong ? "high" : "low");
  }, []);

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={quality === "high" ? [1, 1.75] : [1, 1.25]}
      camera={{ position: [0, 0.15, 7.6], fov: 38, near: 0.1, far: 40 }}
      gl={{ antialias: true, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping }}
      aria-hidden
    >
      <World quality={quality} />
    </Canvas>
  );
}
