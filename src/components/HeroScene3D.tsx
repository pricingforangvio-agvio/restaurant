import { useEffect, useRef, useMemo, type MutableRefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface SpiceFieldProps {
  mouseRef: MutableRefObject<{ x: number; y: number }>;
}

function SpiceParticles({ mouseRef }: SpiceFieldProps) {
  const groupRef = useRef<THREE.Group>(null);

  const leafGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.22);
    shape.quadraticCurveTo(0.14, 0, 0, 0.24);
    shape.quadraticCurveTo(-0.14, 0, 0, -0.22);
    return new THREE.ShapeGeometry(shape, 12);
  }, []);

  useEffect(() => {
    return () => {
      leafGeometry.dispose();
    };
  }, [leafGeometry]);

  const leaves = useMemo(
    () => [
      { pos: [-2.1, 1.3, -0.8] as [number, number, number], rot: [0.4, 0.5, -0.3] as [number, number, number], scale: 1.1 },
      { pos: [2.2, -1.1, -0.5] as [number, number, number], rot: [-0.3, -0.4, 0.6] as [number, number, number], scale: 0.95 },
      { pos: [1.8, 1.5, -1.1] as [number, number, number], rot: [0.2, 0.8, 0.2] as [number, number, number], scale: 0.85 },
      { pos: [-1.8, -1.4, -0.6] as [number, number, number], rot: [-0.5, 0.2, -0.6] as [number, number, number], scale: 1.0 },
    ],
    []
  );

  const spiceSeeds = useMemo(
    () => [
      { pos: [-1.4, 0.9, 0.4] as [number, number, number], r: 0.045, color: '#C49A54' },
      { pos: [1.6, 0.6, 0.3] as [number, number, number], r: 0.038, color: '#3B2518' },
      { pos: [1.3, -0.9, 0.5] as [number, number, number], r: 0.042, color: '#C49A54' },
      { pos: [-1.6, -0.7, 0.2] as [number, number, number], r: 0.036, color: '#8B281E' },
      { pos: [0.4, 1.7, -0.3] as [number, number, number], r: 0.04, color: '#DFBD7E' },
    ],
    []
  );

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mouseRef.current.x * 0.24,
      Math.min(1, delta * 3)
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -mouseRef.current.y * 0.18,
      Math.min(1, delta * 3)
    );
  });

  return (
    <group ref={groupRef}>
      <Sparkles
        count={48}
        scale={[6, 5, 3]}
        size={2.2}
        speed={0.28}
        opacity={0.55}
        color="#DFBD7E"
      />

      {leaves.map((leaf, i) => (
        <Float
          key={i}
          speed={1.2 + i * 0.15}
          rotationIntensity={0.45}
          floatIntensity={0.6}
        >
          <mesh
            geometry={leafGeometry}
            position={leaf.pos}
            rotation={leaf.rot}
            scale={leaf.scale}
          >
            <meshStandardMaterial
              color="#2E5430"
              roughness={0.55}
              metalness={0.08}
              side={THREE.DoubleSide}
            />
          </mesh>
        </Float>
      ))}

      {spiceSeeds.map((seed, i) => (
        <Float
          key={`seed-${i}`}
          speed={1.4 + i * 0.12}
          rotationIntensity={0.3}
          floatIntensity={0.5}
        >
          <mesh position={seed.pos}>
            <sphereGeometry args={[seed.r, 16, 16]} />
            <meshStandardMaterial
              color={seed.color}
              roughness={0.32}
              metalness={0.65}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export default function HeroScene3D({ mouseRef }: SpiceFieldProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4.8], fov: 42 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.7} color="#FFF5E8" />
      <directionalLight position={[3, 4, 4]} intensity={1.8} color="#DFBD7E" />
      <pointLight position={[-3, -2, 2]} intensity={0.9} color="#8B281E" />
      <SpiceParticles mouseRef={mouseRef} />
    </Canvas>
  );
}
