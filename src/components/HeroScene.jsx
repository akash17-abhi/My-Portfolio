import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, Sphere, MeshDistortMaterial } from '@react-three/drei';

export function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 3, 3]} intensity={1.2} />
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh>
          <icosahedronGeometry args={[1.2, 2]} />
          <MeshDistortMaterial color="#3B82F6" emissive="#1d4ed8" emissiveIntensity={0.5} roughness={0.2} metalness={0.2} />
        </mesh>
      </Float>
      <Sphere args={[0.55, 64, 64]}>
        <meshStandardMaterial color="#8B5CF6" emissive="#7c3aed" emissiveIntensity={0.4} />
      </Sphere>
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={3} />
    </Canvas>
  );
}
