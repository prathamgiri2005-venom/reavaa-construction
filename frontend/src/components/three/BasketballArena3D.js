import React, { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MeshReflectorMaterial, Float } from "@react-three/drei";
import * as THREE from "three";

function Court() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[30, 18]} />
        <MeshReflectorMaterial
          blur={[200, 80]}
          resolution={1024}
          mixStrength={45}
          roughness={0.8}
          depthScale={1.2}
          color="#070809"
          metalness={0.7}
          mirror={0.5}
        />
      </mesh>
      {/* Boundary lines (neon) */}
      {[
        [[-7, 0.011, -4], [7, 0.011, -4]],
        [[-7, 0.011, 4], [7, 0.011, 4]],
        [[-7, 0.011, -4], [-7, 0.011, 4]],
        [[7, 0.011, -4], [7, 0.011, 4]],
      ].map((seg, i) => {
        const [a, b] = seg;
        const mid = [(a[0] + b[0]) / 2, 0.011, (a[2] + b[2]) / 2];
        const len = Math.hypot(b[0] - a[0], b[2] - a[2]);
        const isHoriz = Math.abs(b[0] - a[0]) > Math.abs(b[2] - a[2]);
        return (
          <mesh key={i} position={mid} rotation={[-Math.PI / 2, 0, isHoriz ? 0 : Math.PI / 2]}>
            <planeGeometry args={[len, 0.05]} />
            <meshBasicMaterial color="#0066FF" toneMapped={false} />
          </mesh>
        );
      })}
      <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.2, 1.24, 64]} />
        <meshBasicMaterial color="#0066FF" toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
    </>
  );
}

function Stadium() {
  const seats = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const r = 11;
    seats.push([Math.cos(a) * r, 1.5 + (i % 3) * 0.3, Math.sin(a) * r]);
  }
  return (
    <>
      {seats.map((p, i) => (
        <mesh key={i} position={p}>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshStandardMaterial color="#0e1015" emissive={i % 4 === 0 ? "#0066FF" : "#000"} emissiveIntensity={0.6} />
        </mesh>
      ))}
    </>
  );
}

function LEDScreens() {
  return (
    <>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 9, 4, -7.5]} rotation={[0, s > 0 ? -0.5 : 0.5, 0]}>
          <planeGeometry args={[4, 2.2]} />
          <meshBasicMaterial color="#021238" toneMapped={false} />
        </mesh>
      ))}
      {/* Big center screen */}
      <mesh position={[0, 5.2, -7.6]}>
        <planeGeometry args={[6, 2.6]} />
        <meshBasicMaterial color="#001a52" toneMapped={false} />
      </mesh>
      <mesh position={[0, 5.2, -7.55]}>
        <planeGeometry args={[5.6, 2.2]} />
        <meshBasicMaterial color="#FA6400" toneMapped={false} opacity={0.3} transparent />
      </mesh>
    </>
  );
}

function Ball() {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    // simulate dunk-style arc
    const cycle = (t % 4) / 4;
    const x = -3 + cycle * 6;
    const y = 0.45 + Math.sin(cycle * Math.PI) * 3.2;
    ref.current.position.set(x, y, 0);
    ref.current.rotation.x = t * 4;
    ref.current.rotation.y = t * 3;
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.35, 40, 40]} />
      <meshStandardMaterial color="#FA6400" emissive="#3a1500" emissiveIntensity={0.4} roughness={0.5} />
    </mesh>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.18} />
      <spotLight position={[-5, 8, 4]} angle={0.4} penumbra={0.5} intensity={40} color="#cfe0ff" />
      <spotLight position={[5, 8, -4]} angle={0.4} penumbra={0.5} intensity={40} color="#cfe0ff" />
      <pointLight position={[0, 3, 5]} intensity={4} color="#0066FF" distance={10} />
      <pointLight position={[0, 3, -5]} intensity={5} color="#FA6400" distance={10} />
    </>
  );
}

function Rig() {
  const { camera } = useThree();
  useEffect(() => { camera.position.set(8, 3, 6); camera.lookAt(0, 1.6, 0); }, [camera]);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 0.18;
    camera.position.x = Math.sin(t) * 9;
    camera.position.z = Math.cos(t) * 9;
    camera.position.y = 3 + Math.sin(t * 1.4) * 0.6;
    camera.lookAt(0, 1.6, 0);
  });
  return null;
}

export default function BasketballArena3D() {
  return (
    <Canvas dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }} camera={{ fov: 55 }}>
      <color attach="background" args={["#06070A"]} />
      <fogExp2 attach="fog" args={["#06070A", 0.05]} />
      <Lights />
      <Rig />
      <Court />
      <Stadium />
      <LEDScreens />
      <Ball />
      <Float speed={1.2} floatIntensity={0.6}>
        <mesh position={[0, 3.4, -2]}>
          <torusGeometry args={[0.7, 0.014, 8, 64]} />
          <meshBasicMaterial color="#0066FF" toneMapped={false} />
        </mesh>
      </Float>
    </Canvas>
  );
}
