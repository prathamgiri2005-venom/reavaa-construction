import React, { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshReflectorMaterial, Environment, Sparkles } from "@react-three/drei";
import * as THREE from "three";

/* ============================================================
   Hero 3D Scene
   - Dark futuristic basketball arena
   - Glowing neon court lines
   - Bouncing basketball
   - Particle build-up sphere ring
   - Stadium light beams
   - Floating holograms
============================================================ */

function Basketball({ position = [0, 0.6, 0] }) {
  const ref = useRef();
  const startY = position[1];
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    // Slow rolling bounce
    const bounce = Math.abs(Math.sin(t * 1.4)) * 0.55;
    const compress = Math.sin(t * 1.4) > 0 ? 1 : 0.92;
    ref.current.position.y = startY + bounce;
    ref.current.scale.set(1, compress, 1);
    ref.current.rotation.y = t * 0.6;
    ref.current.rotation.x = t * 0.4;
  });
  return (
    <mesh ref={ref} position={position} castShadow>
      <sphereGeometry args={[0.42, 48, 48]} />
      <meshStandardMaterial color="#FA6400" roughness={0.55} metalness={0.15} emissive="#3a1500" emissiveIntensity={0.4} />
    </mesh>
  );
}

function CourtLines() {
  // Glowing neon outline rectangles around a court
  const lines = useMemo(() => {
    const w = 8, h = 4.6;
    const data = [
      [[-w, 0.011, -h], [w, 0.011, -h]],
      [[-w, 0.011, h], [w, 0.011, h]],
      [[-w, 0.011, -h], [-w, 0.011, h]],
      [[w, 0.011, -h], [w, 0.011, h]],
      [[0, 0.011, -h], [0, 0.011, h]],
    ];
    return data;
  }, []);
  return (
    <>
      {lines.map((seg, i) => {
        const [a, b] = seg;
        const mid = [(a[0] + b[0]) / 2, 0.011, (a[2] + b[2]) / 2];
        const len = Math.hypot(b[0] - a[0], b[2] - a[2]);
        const isHoriz = Math.abs(b[0] - a[0]) > Math.abs(b[2] - a[2]);
        return (
          <mesh key={i} position={mid} rotation={[-Math.PI / 2, 0, isHoriz ? 0 : Math.PI / 2]}>
            <planeGeometry args={[len, 0.06]} />
            <meshBasicMaterial color="#0066FF" toneMapped={false} />
          </mesh>
        );
      })}
      {/* Center circle */}
      <mesh position={[0, 0.011, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.45, 1.5, 64]} />
        <meshBasicMaterial color="#0066FF" toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
      {/* Ember accent dots */}
      {[[-6, 0.02, -3], [6, 0.02, 3], [-6, 0.02, 3], [6, 0.02, -3]].map((p, i) => (
        <mesh key={`d${i}`} position={p} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.08, 24]} />
          <meshBasicMaterial color="#FA6400" toneMapped={false} />
        </mesh>
      ))}
    </>
  );
}

function ParticleRing({ count = 800, radius = 9 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = radius + (Math.random() - 0.5) * 1.5;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = Math.random() * 4 + 0.3;
      arr[i * 3 + 2] = Math.sin(a) * r;
    }
    return arr;
  }, [count, radius]);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.08;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#0066FF" size={0.045} transparent opacity={0.9} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function LightBeams() {
  return (
    <>
      {[-1, 1].map((s) =>
        [-1, 1].map((t) => (
          <spotLight
            key={`${s}${t}`}
            position={[s * 6, 7, t * 4]}
            angle={0.45}
            penumbra={0.5}
            intensity={45}
            color="#cfe0ff"
            distance={22}
            castShadow={false}
            target-position={[0, 0, 0]}
          />
        ))
      )}
      <pointLight position={[0, 4, 0]} intensity={6} color="#FA6400" distance={10} />
      <pointLight position={[0, 1.8, -3]} intensity={4} color="#0066FF" distance={8} />
    </>
  );
}

function Hoop({ position = [0, 0, -4.4] }) {
  return (
    <group position={position}>
      {/* Pole */}
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 2.4, 12]} />
        <meshStandardMaterial color="#202229" metalness={0.7} roughness={0.4} />
      </mesh>
      {/* Backboard */}
      <mesh position={[0, 2.6, 0.05]}>
        <boxGeometry args={[1.6, 0.9, 0.06]} />
        <meshStandardMaterial color="#0e0f13" emissive="#001b4a" emissiveIntensity={0.6} metalness={0.7} roughness={0.2} />
      </mesh>
      {/* Rim */}
      <mesh position={[0, 2.2, 0.34]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.3, 0.03, 12, 36]} />
        <meshStandardMaterial color="#FA6400" emissive="#FA6400" emissiveIntensity={1.4} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Holograms() {
  return (
    <group>
      <Float speed={1.3} rotationIntensity={0.3} floatIntensity={0.6}>
        <mesh position={[-5, 2.6, -1.5]}>
          <torusGeometry args={[0.6, 0.012, 8, 64]} />
          <meshBasicMaterial color="#0066FF" toneMapped={false} />
        </mesh>
      </Float>
      <Float speed={1.7} rotationIntensity={0.4} floatIntensity={0.7}>
        <mesh position={[5.2, 3, -2]} rotation={[0.6, 0.3, 0]}>
          <ringGeometry args={[0.4, 0.42, 32]} />
          <meshBasicMaterial color="#FA6400" toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
      </Float>
      <Float speed={1.1} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh position={[3.5, 2.2, 2]}>
          <octahedronGeometry args={[0.18, 0]} />
          <meshBasicMaterial color="#0066FF" toneMapped={false} wireframe />
        </mesh>
      </Float>
    </group>
  );
}

function CameraRig() {
  const { camera } = useThree();
  useEffect(() => {
    camera.position.set(0, 3.4, 9);
    camera.lookAt(0, 1.2, 0);
  }, [camera]);
  useFrame(({ clock, mouse }) => {
    const t = clock.getElapsedTime();
    const mx = (mouse.x || 0) * 0.4;
    const my = (mouse.y || 0) * 0.2;
    camera.position.x = Math.sin(t * 0.12) * 1.2 + mx;
    camera.position.y = 3.2 + Math.sin(t * 0.15) * 0.25 + my;
    camera.position.z = 9 + Math.cos(t * 0.12) * 0.5;
    camera.lookAt(0, 1.0, 0);
  });
  return null;
}

export default function Hero3D() {
  return (
    <Canvas
      data-testid="hero-3d-canvas"
      shadows
      dpr={[1, 1.7]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 3.4, 9], fov: 55 }}
    >
      <color attach="background" args={["#06070A"]} />
      <fogExp2 attach="fog" args={["#06070A", 0.06]} />
      <ambientLight intensity={0.25} />
      <LightBeams />
      <CameraRig />

      <ParticleRing />
      <Sparkles count={120} scale={[16, 6, 10]} size={2} speed={0.3} color="#0066FF" />

      {/* Reflective court floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 22]} />
        <MeshReflectorMaterial
          blur={[300, 80]}
          resolution={1024}
          mixBlur={1}
          mixStrength={50}
          roughness={0.85}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#08090c"
          metalness={0.6}
          mirror={0.45}
        />
      </mesh>

      <CourtLines />
      <Basketball position={[1.4, 0.6, 1.6]} />
      <Hoop position={[0, 0, -4.4]} />
      <Holograms />

      <Environment preset="night" />
    </Canvas>
  );
}
