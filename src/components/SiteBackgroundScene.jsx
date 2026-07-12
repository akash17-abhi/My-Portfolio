import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import { useRef } from 'react';

function AmbientObjects() {
  const group = useRef();

  useFrame((state) => {
    if (!group.current) return;

    group.current.rotation.y = state.clock.elapsedTime * 0.035;
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.1) * 0.08;
  });

  return (
    <group ref={group}>
      <Float speed={0.8} rotationIntensity={0.35} floatIntensity={0.5}>
        <mesh position={[-4.5, 2.7, -3]} rotation={[0.3, 0.8, 0]}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.24} />
        </mesh>
      </Float>
      <Float speed={1.1} rotationIntensity={0.3} floatIntensity={0.45}>
        <mesh position={[4.8, -2.4, -4]} rotation={[0.9, 0.2, 0.5]}>
          <torusKnotGeometry args={[0.78, 0.16, 80, 12]} />
          <meshBasicMaterial color="#A78BFA" wireframe transparent opacity={0.17} />
        </mesh>
      </Float>
      <Float speed={0.7} rotationIntensity={0.2} floatIntensity={0.4}>
        <mesh position={[3.4, 3.8, -5]} rotation={[0.2, 0.5, 0.6]}>
          <octahedronGeometry args={[0.72, 0]} />
          <meshBasicMaterial color="#22D3EE" wireframe transparent opacity={0.22} />
        </mesh>
      </Float>
    </group>
  );
}

export function SiteBackgroundScene() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 9], fov: 52 }} gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}>
      <Stars radius={80} depth={30} count={500} factor={2} saturation={0} fade speed={0.35} />
      <AmbientObjects />
    </Canvas>
  );
}
