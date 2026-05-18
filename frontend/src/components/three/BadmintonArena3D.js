import React, { useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Trail } from "@react-three/drei";
import * as THREE from "three";

function Shuttle() {
  const ref = useRef();
  const tail = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const cycle = (t % 6) / 6;
    // smash arc
    const x = -4 + cycle * 8;
    const y = 3 - Math.abs(cycle - 0.5) * 5;
    const z = Math.sin(cycle * Math.PI * 2) * 1.2;
    ref.current.position.set(x, Math.max(0.4, y), z);
    ref.current.rotation.x = cycle * Math.PI * 4;
    ref.current.rotation.z = cycle * Math.PI * 2;
  });
  return (
    <Trail width={2.4} length={6} color={new THREE.Color("#0066FF")} attenuation={(w) => w * w}>
      <group ref={ref}>
        {/* cork */}
        <mesh>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#FA6400" emissive="#FA6400" emissiveIntensity={0.7} />
        </mesh>
        {/* feathers (cone) */}
        <mesh position={[0, -0.15, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.14, 0.3, 12, 1, true]} />
          <meshStandardMaterial color="#ffffff" emissive="#a9c7ff" emissiveIntensity={0.2} transparent opacity={0.85} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </Trail>
  );
}

function Court() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[30, 18]} />
        <meshStandardMaterial color="#08090c" metalness={0.6} roughness={0.8} />
      </mesh>
      {/* outline */}
      {[
        [[-6, 0.011, -3], [6, 0.011, -3]],
        [[-6, 0.011, 3], [6, 0.011, 3]],
        [[-6, 0.011, -3], [-6, 0.011, 3]],
        [[6, 0.011, -3], [6, 0.011, 3]],
        [[0, 0.011, -3], [0, 0.011, 3]],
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
      {/* Net */}
      <group position={[0, 1.2, 0]}>
        <mesh>
          <boxGeometry args={[6, 0.04, 0.04]} />
          <meshStandardMaterial color="#fff" />
        </mesh>
        <mesh position={[0, -0.4, 0]}>
          <planeGeometry args={[6, 0.8]} />
          <meshStandardMaterial color="#ffffff" transparent opacity={0.18} side={THREE.DoubleSide} wireframe />
        </mesh>
      </group>
    </>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <spotLight position={[0, 8, 0]} angle={0.6} penumbra={0.6} intensity={40} color="#dfe9ff" />
      <pointLight position={[-4, 3, 2]} intensity={3} color="#0066FF" distance={8} />
      <pointLight position={[4, 3, -2]} intensity={3} color="#FA6400" distance={8} />
    </>
  );
}

function Rig() {
  const { camera } = useThree();
  useEffect(() => { camera.position.set(0, 2.5, 7); camera.lookAt(0, 1, 0); }, [camera]);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 0.12;
    camera.position.x = Math.sin(t) * 3.5;
    camera.position.y = 2.4 + Math.sin(t * 2) * 0.3;
    camera.position.z = 7 + Math.cos(t) * 0.8;
    camera.lookAt(0, 1.2, 0);
  });
  return null;
}

export default function BadmintonArena3D() {
  return (
    <Canvas dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }} camera={{ fov: 55 }}>
      <color attach="background" args={["#05060A"]} />
      <fogExp2 attach="fog" args={["#05060A", 0.07]} />
      <Lights />
      <Rig />
      <Court />
      <Shuttle />
      <Float speed={1.4} floatIntensity={0.5}>
        <mesh position={[-3, 2.6, -1]}>
          <ringGeometry args={[0.3, 0.32, 32]} />
          <meshBasicMaterial color="#0066FF" toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
      </Float>
    </Canvas>
  );
}
