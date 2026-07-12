import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { useRef } from 'react';

function AnimatedGroup() {
  const ref = useRef();

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.45;
      ref.current.rotation.x += delta * 0.15;
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.2;
    }
  });

  return (
    <group ref={ref}>
      <mesh position={[1.6, -0.8, 0.3]} rotation={[0.9, 0.2, 0.1]}>
        <torusGeometry args={[0.45, 0.14, 18, 120]} />
        <meshStandardMaterial color="#22D3EE" metalness={0.6} roughness={0.2} />
      </mesh>
      <mesh position={[-1.6, 0.6, -0.2]}> 
        <sphereGeometry args={[0.28, 32, 32]} />
        <meshStandardMaterial color="#F472B6" emissive="#be185d" emissiveIntensity={0.35} roughness={0.25} />
      </mesh>
    </group>
  );
}

export function HeroScene() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4], fov: 45 }} gl={{ antialias: false, powerPreference: 'high-performance' }}>
      <ambientLight intensity={0.65} />
      <directionalLight position={[3, 3, 3]} intensity={1.1} />
      <pointLight position={[-2, 1.5, 2]} color="#38bdf8" intensity={0.6} />
      <Float speed={2} rotationIntensity={0.8} floatIntensity={0.9}>
        <mesh>
          <icosahedronGeometry args={[1.2, 2]} />
          <MeshDistortMaterial color="#3B82F6" emissive="#1d4ed8" emissiveIntensity={0.5} roughness={0.18} metalness={0.3} distort={0.45} speed={2} />
        </mesh>
      </Float>
      <AnimatedGroup />
      <Sphere args={[0.55, 64, 64]} position={[0.9, 1.1, -0.6]}>
        <meshStandardMaterial color="#8B5CF6" emissive="#7c3aed" emissiveIntensity={0.35} roughness={0.28} />
      </Sphere>
      <Sphere args={[0.35, 64, 64]} position={[-1.1, -1.1, 0.4]}>
        <meshStandardMaterial color="#22D3EE" emissive="#0284c7" emissiveIntensity={0.25} roughness={0.26} />
      </Sphere>
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={3} />
    </Canvas>
  );
}
