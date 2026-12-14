import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

/**
 * LatheGeometry-turned traditional South Indian Brass Davara & Tumbler
 * with frothy filter coffee crema and warm metallic studio lighting.
 */
function BrassDavaraTumbler() {
  const groupRef = useRef<THREE.Group>(null);

  const tumblerGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.42, 0.0),
      new THREE.Vector2(0.45, 0.12),
      new THREE.Vector2(0.48, 0.72),
      new THREE.Vector2(0.56, 1.18),
      new THREE.Vector2(0.62, 1.26),
      new THREE.Vector2(0.58, 1.27),
      new THREE.Vector2(0.51, 1.16),
      new THREE.Vector2(0.43, 0.7),
      new THREE.Vector2(0.38, 0.08),
      new THREE.Vector2(0.0, 0.08),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  const davaraGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.06),
      new THREE.Vector2(0.55, -0.06),
      new THREE.Vector2(0.68, 0.04),
      new THREE.Vector2(0.86, 0.24),
      new THREE.Vector2(0.94, 0.36),
      new THREE.Vector2(0.98, 0.4),
      new THREE.Vector2(0.93, 0.41),
      new THREE.Vector2(0.82, 0.24),
      new THREE.Vector2(0.62, 0.05),
      new THREE.Vector2(0.0, 0.01),
    ];
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  useEffect(() => {
    return () => {
      tumblerGeometry.dispose();
      davaraGeometry.dispose();
    };
  }, [tumblerGeometry, davaraGeometry]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.28;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.18} floatIntensity={0.35}>
      <group ref={groupRef} position={[0, -0.45, 0]}>
        {/* Brass Davara (Base Bowl) */}
        <mesh geometry={davaraGeometry} castShadow receiveShadow>
          <meshStandardMaterial
            color="#C49A54"
            metalness={0.88}
            roughness={0.22}
          />
        </mesh>

        {/* Brass Tumbler seated in Davara */}
        <mesh geometry={tumblerGeometry} position={[0, 0.05, 0]} castShadow>
          <meshStandardMaterial
            color="#DFBD7E"
            metalness={0.9}
            roughness={0.18}
          />
        </mesh>

        {/* Frothy Filter Coffee Surface */}
        <mesh position={[0, 1.16, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.52, 36]} />
          <meshStandardMaterial
            color="#D9B382"
            roughness={0.65}
            metalness={0.05}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function BrassCoffee3D() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.15, 3.3], fov: 38 }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.75} color="#FFF5E8" />
      <directionalLight position={[4, 5, 3]} intensity={2.2} color="#FFF1D6" />
      <directionalLight position={[-4, 2, -2]} intensity={1.1} color="#C49A54" />
      <pointLight position={[0, -1, 2]} intensity={0.8} color="#8B281E" />
      <BrassDavaraTumbler />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3.5}
        maxPolarAngle={Math.PI / 2.1}
      />
    </Canvas>
  );
}
