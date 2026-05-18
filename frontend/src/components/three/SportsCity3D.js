import React, { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function CityBuilding({ position, height, color = "#0066FF" }) {
  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[1.2, height, 1.2]} />
        <meshStandardMaterial color="#0a0c12" metalness={0.5} roughness={0.6} emissive={color} emissiveIntensity={0.08} />
      </mesh>
      {/* glowing top edge */}
      <mesh position={[0, height + 0.02, 0]}>
        <boxGeometry args={[1.22, 0.04, 1.22]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      {/* vertical accent line */}
      <mesh position={[0.62, height / 2, 0]}>
        <boxGeometry args={[0.02, height * 0.9, 0.02]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
    </group>
  );
}

function City() {
  const buildings = useMemo(() => {
    const arr = [];
    const grid = 7;
    for (let i = -grid; i <= grid; i++) {
      for (let j = -grid; j <= grid; j++) {
        if (Math.abs(i) < 2 && Math.abs(j) < 2) continue; // central plaza
        const h = 0.6 + Math.random() * 3.6;
        const c = Math.random() > 0.85 ? "#FA6400" : "#0066FF";
        arr.push({ pos: [i * 1.6, 0, j * 1.6], h, c });
      }
    }
    return arr;
  }, []);

  return (
    <>
      {buildings.map((b, i) => (
        <CityBuilding key={i} position={b.pos} height={b.h} color={b.c} />
      ))}
      {/* central stadium ring */}
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.4, 1.5, 64]} />
        <meshBasicMaterial color="#0066FF" toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.9, 1.94, 64]} />
        <meshBasicMaterial color="#FA6400" toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[1.3, 1.3, 1.2, 32, 1, true]} />
        <meshStandardMaterial color="#101218" emissive="#0066FF" emissiveIntensity={0.4} side={THREE.DoubleSide} />
      </mesh>
    </>
  );
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.001, 0]}>
      <planeGeometry args={[80, 80, 60, 60]} />
      <meshStandardMaterial color="#06070A" metalness={0.7} roughness={0.7} wireframe={false} />
    </mesh>
  );
}

function GridLines() {
  return (
    <gridHelper args={[80, 40, "#0a2350", "#0a2350"]} position={[0, 0.002, 0]} />
  );
}

function FlyingParticle() {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.position.x = Math.cos(t * 0.4) * 8;
    ref.current.position.z = Math.sin(t * 0.4) * 8;
    ref.current.position.y = 4 + Math.sin(t) * 0.4;
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.08, 16, 16]} />
      <meshBasicMaterial color="#FA6400" toneMapped={false} />
    </mesh>
  );
}

function Rig() {
  const { camera } = useThree();
  useEffect(() => { camera.position.set(10, 8, 14); camera.lookAt(0, 0, 0); }, [camera]);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 0.05;
    camera.position.x = Math.sin(t) * 16;
    camera.position.z = Math.cos(t) * 16;
    camera.position.y = 8 + Math.sin(t * 2) * 1;
    camera.lookAt(0, 0.6, 0);
  });
  return null;
}

export default function SportsCity3D() {
  return (
    <Canvas dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }} camera={{ fov: 55 }}>
      <color attach="background" args={["#05060A"]} />
      <fogExp2 attach="fog" args={["#05060A", 0.045]} />
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 5, 0]} intensity={5} color="#0066FF" distance={20} />
      <pointLight position={[8, 3, -8]} intensity={4} color="#FA6400" distance={16} />
      <directionalLight position={[10, 12, 8]} intensity={0.6} color="#dfe9ff" />
      <Rig />
      <Ground />
      <GridLines />
      <City />
      <FlyingParticle />
    </Canvas>
  );
}
