"use client";
import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

const CAM_Z = 10;
const FOV = 30;

// Serrilhado em losango (knurl) desenhado num canvas e usado como bump.
function useKnurl(rx: number, ry: number) {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d")!;
    g.fillStyle = "#808080";
    g.fillRect(0, 0, 128, 128);
    g.lineWidth = 7;
    for (let i = -128; i <= 256; i += 32) {
      g.strokeStyle = "#fff";
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 128, 128); g.stroke();
      g.strokeStyle = "#000";
      g.beginPath(); g.moveTo(i + 16, 0); g.lineTo(i - 112, 128); g.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx, ry);
    t.anisotropy = 8;
    return t;
  }, [rx, ry]);
}

// Preto vítreo do vídeo: metal escuro com verniz, reflexos só nas bordas.
function Dark({ knurl, flat }: { knurl?: THREE.Texture; flat?: boolean }) {
  return (
    <meshPhysicalMaterial
      color={flat ? "#1d1d1d" : "#4d4e52"}
      metalness={1}
      roughness={flat ? 0.22 : 0.4}
      clearcoat={1}
      clearcoatRoughness={0.08}
      envMapIntensity={2.8}
      bumpMap={knurl}
      bumpScale={knurl ? 3.2 : 0}
      side={THREE.DoubleSide}
    />
  );
}
const Silver = () => <meshStandardMaterial color="#cfcfcf" metalness={1} roughness={0.16} envMapIntensity={1.8} />;

const lathe = (pts: [number, number][], seg = 96) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);

// Anilha: aro chanfrado, faixa serrilhada com 5 vazados e cubo central com furo.
function Plate() {
  const knurl = useKnurl(4, 4);
  const rimKnurl = useKnurl(46, 2);
  const rim = useMemo(() => lathe([[1.28, -0.15], [1.4, -0.15], [1.52, -0.1], [1.54, -0.04], [1.54, 0.04], [1.52, 0.1], [1.4, 0.15], [1.28, 0.15], [1.24, 0.11], [1.24, -0.11], [1.28, -0.15]]), []);
  const hub = useMemo(() => lathe([[0.16, -0.17], [0.16, 0.2], [0.24, 0.2], [0.27, 0.15], [0.46, 0.15], [0.52, 0.11], [0.52, -0.11], [0.46, -0.15], [0.27, -0.15], [0.24, -0.17], [0.16, -0.17]], 64), []);
  const face = useMemo(() => {
    const s = new THREE.Shape();
    s.absarc(0, 0, 1.27, 0, Math.PI * 2, false);
    const hole = new THREE.Path();
    hole.absarc(0, 0, 0.5, 0, Math.PI * 2, true);
    s.holes.push(hole);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const slot = new THREE.Path();
      slot.absarc(0, 0, 0.98, a - 0.3, a + 0.3, false);
      slot.absarc(0, 0, 0.74, a + 0.3, a - 0.3, true);
      slot.closePath();
      s.holes.push(slot);
    }
    return new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3, curveSegments: 48 });
  }, []);
  return (
    <group>
      <mesh geometry={face} position={[0, 0, -0.06]}><Dark knurl={knurl} /></mesh>
      <mesh geometry={rim} rotation={[Math.PI / 2, 0, 0]}><Dark knurl={rimKnurl} flat /></mesh>
      <mesh geometry={hub} rotation={[Math.PI / 2, 0, 0]}><Dark flat /></mesh>
    </group>
  );
}

// Halter: cabeças quadradas arredondadas, empunhadura serrilhada e anéis cromados.
function Dumbbell() {
  const grip = useKnurl(2, 9);
  return (
    <group rotation={[0, 0, Math.PI / 2]}>
      <mesh><cylinderGeometry args={[0.17, 0.17, 2.6, 48]} /><Dark knurl={grip} flat /></mesh>
      {[-1, 1].map((s) => (
        <group key={s} position={[0, s * 1.5, 0]}>
          <RoundedBox args={[1.5, 1.05, 1.5]} radius={0.16} smoothness={5}><Dark /></RoundedBox>
          <mesh position={[0, -s * 0.62, 0]}><cylinderGeometry args={[0.3, 0.3, 0.16, 48]} /><Silver /></mesh>
          <mesh position={[0, s * 0.54, 0]} rotation={[s > 0 ? -Math.PI / 2 : Math.PI / 2, 0, 0]}><torusGeometry args={[0.3, 0.035, 12, 48]} /><Silver /></mesh>
        </group>
      ))}
    </group>
  );
}

// Kettlebell: corpo de revolução com base plana, alça tubular e disco cromado na base.
function Kettlebell() {
  const body = useMemo(() => lathe([[0, -1.0], [0.55, -1.0], [0.62, -0.97], [0.98, -0.5], [1.06, 0], [0.95, 0.5], [0.6, 0.85], [0.42, 0.95], [0.36, 1.0], [0, 1.0]], 72), []);
  const handle = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([[-0.46, 0.8, 0], [-0.62, 1.4, 0], [-0.34, 1.85, 0], [0.34, 1.85, 0], [0.62, 1.4, 0], [0.46, 0.8, 0]].map(([x, y, z]) => new THREE.Vector3(x, y, z)));
    return new THREE.TubeGeometry(c, 64, 0.15, 20, false);
  }, []);
  const knurl = useKnurl(6, 6);
  return (
    <group position={[0, -0.5, 0]}>
      <mesh geometry={body}><Dark knurl={knurl} /></mesh>
      <mesh geometry={handle}><Dark flat /></mesh>
      <mesh position={[0, -0.99, 0]}><cylinderGeometry args={[0.5, 0.5, 0.03, 48]} /><Silver /></mesh>
    </group>
  );
}

const SHAPES = [Dumbbell, Kettlebell, Plate, Dumbbell];

// Objeto preso a um elemento do DOM: acompanha a posição do slot enquanto a página rola.
function Pinned({ slotId, shape, scale = 1 }: { slotId: string; shape: (k: number) => number; scale?: number }) {
  const ref = useRef<THREE.Group>(null!);
  const idx = useRef(-1);
  const [, set] = useState(0);
  useFrame((s) => {
    const el = document.getElementById(slotId);
    const g = ref.current;
    if (!el) { g.visible = false; return; }
    const r = el.getBoundingClientRect();
    const on = r.bottom > -200 && r.top < innerHeight + 200;
    g.visible = on;
    if (!on) return;
    const k = shape(Number(el.dataset.k ?? 0));
    if (k !== idx.current) { idx.current = k; set((v) => v + 1); }
    const u = (2 * CAM_Z * Math.tan((FOV * Math.PI) / 360)) / innerHeight;
    const x = (r.left + r.width / 2 - innerWidth / 2) * u;
    const y = -(r.top + r.height / 2 - innerHeight / 2) * u;
    g.position.lerp(new THREE.Vector3(x, y, 0), 0.18);
    const p = scrollY * 0.0035;
    g.rotation.set(0.5 + Math.sin(p) * 0.35, p + s.clock.elapsedTime * 0.22, 0.12);
    g.scale.setScalar(Math.min(r.width, r.height) * u * 0.3 * scale);
  });
  const Shape = SHAPES[Math.max(idx.current, 0)];
  return <group ref={ref}><Shape /></group>;
}

export default function Scene3D() {
  return (
    <div id="bg3d">
      <Canvas camera={{ position: [0, 0, CAM_Z], fov: FOV }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
        {/* estúdio escuro: poucas luzes de recorte, só as bordas refletem */}
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={5} position={[0, 6, 2]} scale={[12, 1.2, 1]} />
          <Lightformer form="rect" intensity={3.5} color="#ffffff" position={[-7, 0, 3]} scale={[1.2, 9, 1]} />
          <Lightformer form="rect" intensity={3} color="#ffd9d6" position={[7, -1, 3]} scale={[1.2, 9, 1]} />
          <Lightformer form="rect" intensity={1.1} position={[0, 0, 9]} scale={[16, 10, 1]} />
          <Lightformer form="ring" intensity={0.8} color="#e10600" position={[0, -5, 3]} scale={5} />
        </Environment>
        <directionalLight position={[3, 4, 6]} intensity={1.8} />
        <directionalLight position={[-5, -2, 4]} intensity={0.3} color="#ff8a80" />
        <Pinned slotId="slot-hero" shape={() => 2} scale={1.05} />
        <Pinned slotId="slot-mod" shape={(k) => k} />
        <Pinned slotId="slot-foot" shape={() => 2} scale={1.1} />
        <Pinned slotId="slot-planos" shape={() => 1} scale={0.9} />
      </Canvas>
    </div>
  );
}
