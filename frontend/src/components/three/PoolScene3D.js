import React, { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/* Stylised water plane with animated caustics via vertex displacement + emissive grid */
function WaterPlane() {
  const ref = useRef();
  const geo = useMemo(() => new THREE.PlaneGeometry(40, 24, 80, 50), []);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = Math.sin(x * 0.5 + t * 1.2) * 0.08 + Math.cos(y * 0.6 + t * 1.4) * 0.08;
      pos.setZ(i, z);
    }
    pos.needsUpdate = true;
    if (ref.current) ref.current.material.uniforms && (ref.current.material.uniforms.uTime.value = t);
  });

  return (
    <mesh ref={ref} geometry={geo} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <meshPhysicalMaterial
        color="#001a44"
        emissive="#0066FF"
        emissiveIntensity={0.35}
        roughness={0.15}
        metalness={0.4}
        transmission={0.6}
        thickness={2}
        transparent
        opacity={0.95}
      />
    </mesh>
  );
}

function Caustics() {
  // Grid of glowing lines under water surface to mimic caustics
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.material.opacity = 0.3 + Math.sin(clock.getElapsedTime() * 0.8) * 0.08;
    }
  });
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.4, 0]}>
      <planeGeometry args={[40, 24, 1, 1]} />
      <meshBasicMaterial color="#0066FF" toneMapped={false} transparent opacity={0.32} wireframe />
    </mesh>
  );
}

function PoolEdges() {
  return (
    <>
      {/* Edges */}
      <mesh position={[0, 0.05, 12.2]}>
        <boxGeometry args={[40, 0.3, 0.4]} />
        <meshStandardMaterial color="#0c0d11" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.05, -12.2]}>
        <boxGeometry args={[40, 0.3, 0.4]} />
        <meshStandardMaterial color="#0c0d11" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Glowing strip */}
      <mesh position={[0, 0.16, 12.05]}>
        <boxGeometry args={[40, 0.04, 0.05]} />
        <meshBasicMaterial color="#0066FF" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.16, -12.05]}>
        <boxGeometry args={[40, 0.04, 0.05]} />
        <meshBasicMaterial color="#0066FF" toneMapped={false} />
      </mesh>
    </>
  );
}

function RainParticles({ count = 400 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 40;
      arr[i * 3 + 1] = Math.random() * 12 + 1;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 22;
    }
    return arr;
  }, [count]);
  useFrame(() => {
    if (!ref.current) return;
    const pos = ref.current.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let y = pos.getY(i) - 0.08;
      if (y < 0.1) y = 12 + Math.random() * 4;
      pos.setY(i, y);
    }
    pos.needsUpdate = true;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#9fb9ff" size={0.04} transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function Rig() {
  const { camera } = useThree();
  useEffect(() => { camera.position.set(0, 4, 12); camera.lookAt(0, 0, 0); }, [camera]);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 0.08;
    camera.position.x = Math.sin(t) * 4;
    camera.position.y = 4 + Math.sin(t * 2) * 0.3;
    camera.position.z = 10 + Math.cos(t) * 1.2;
    camera.lookAt(0, 0.2, 0);
  });
  return null;
}

export default function PoolScene3D() {
  return (
    <Canvas dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }} camera={{ fov: 55 }}>
      <color attach="background" args={["#04050A"]} />
      <fogExp2 attach="fog" args={["#04050A", 0.05]} />
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 3, 5]} intensity={6} color="#0066FF" distance={12} />
      <pointLight position={[8, 2, -4]} intensity={4} color="#FA6400" distance={10} />
      <directionalLight position={[5, 10, 5]} intensity={0.4} color="#9fb9ff" />
      <Rig />
      <Caustics />
      <WaterPlane />
      <PoolEdges />
      <RainParticles />
    </Canvas>
  );
}
