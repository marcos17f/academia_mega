"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

const CAM_Z = 10;
const FOV = 30;

const Chrome = () => <meshStandardMaterial color="#d8d8d8" metalness={1} roughness={0.14} envMapIntensity={1.6} />;

function Plate() {
  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      <mesh><cylinderGeometry args={[1.5, 1.5, 0.28, 64]} /><Chrome /></mesh>
      <mesh position={[0, 0.15, 0]}><torusGeometry args={[1.1, 0.07, 16, 64]} /><Chrome /></mesh>
      <mesh position={[0, 0.15, 0]}><cylinderGeometry args={[0.32, 0.32, 0.1, 32]} /><meshStandardMaterial color="#e10600" metalness={0.6} roughness={0.3} /></mesh>
    </group>
  );
}

function Dumbbell() {
  return (
    <group rotation={[0, 0, Math.PI / 2]}>
      <mesh><cylinderGeometry args={[0.16, 0.16, 2.2, 24]} /><Chrome /></mesh>
      {[-1.25, 1.25].map((y) => (
        <mesh key={y} position={[0, y, 0]}><cylinderGeometry args={[0.78, 0.78, 0.9, 6]} /><Chrome /></mesh>
      ))}
    </group>
  );
}

function Kettlebell() {
  return (
    <group>
      <mesh position={[0, -0.25, 0]}><sphereGeometry args={[1.05, 48, 48]} /><Chrome /></mesh>
      <mesh position={[0, 0.95, 0]}><torusGeometry args={[0.55, 0.14, 20, 48]} /><Chrome /></mesh>
    </group>
  );
}

const SHAPES = [Dumbbell, Kettlebell, Plate, Dumbbell];

// Objeto preso a um elemento do DOM: acompanha a posição do slot enquanto a página rola.
function Pinned({ slotId, shape, scale = 1 }: { slotId: string; shape: (k: number) => number; scale?: number }) {
  const ref = useRef<THREE.Group>(null!);
  const idx = useRef(-1);
  const [, force] = useStateTick();
  useFrame((s) => {
    const el = document.getElementById(slotId);
    const g = ref.current;
    if (!el) { g.visible = false; return; }
    const r = el.getBoundingClientRect();
    const on = r.bottom > -200 && r.top < innerHeight + 200;
    g.visible = on;
    if (!on) return;
    const k = shape(Number(el.dataset.k ?? 0));
    if (k !== idx.current) { idx.current = k; force(); }
    const u = (2 * CAM_Z * Math.tan((FOV * Math.PI) / 360)) / innerHeight;
    const x = (r.left + r.width / 2 - innerWidth / 2) * u;
    const y = -(r.top + r.height / 2 - innerHeight / 2) * u;
    g.position.lerp(new THREE.Vector3(x, y, 0), 0.18);
    const p = scrollY * 0.0035;
    g.rotation.set(0.9 + Math.sin(p) * 0.3, p + s.clock.elapsedTime * 0.25, 0.15);
    g.scale.setScalar(Math.min(r.width, r.height) * u * 0.34 * scale);
  });
  const Shape = SHAPES[Math.max(idx.current, 0)];
  return <group ref={ref}><Shape /></group>;
}

import { useState } from "react";
function useStateTick() {
  const [n, set] = useState(0);
  return [n, () => set((v) => v + 1)] as const;
}

export default function Scene3D() {
  return (
    <div id="bg3d"><Canvas camera={{ position: [0, 0, CAM_Z], fov: FOV }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={6} position={[0, 5, 3]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={4} color="#e10600" position={[-6, 0, 2]} scale={[2, 8, 1]} />
        <Lightformer form="rect" intensity={3} color="#8aa4ff" position={[6, -1, 2]} scale={[2, 8, 1]} />
        <Lightformer form="rect" intensity={2.2} position={[0, 1, 9]} scale={[14, 9, 1]} />
        <Lightformer form="ring" intensity={2} position={[0, -4, 4]} scale={4} />
      </Environment>
      <Pinned slotId="slot-hero" shape={() => 2} scale={0.85} />
      <Pinned slotId="slot-mod" shape={(k) => k} />
      <Pinned slotId="slot-foot" shape={() => 2} scale={1.1} />
      <Pinned slotId="slot-planos" shape={() => 1} scale={0.9} />
    </Canvas></div>
  );
}
