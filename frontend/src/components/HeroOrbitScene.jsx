import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Icosahedron, Torus } from '@react-three/drei';

function OrbitCore() {
  const core = useRef(null);
  const outer = useRef(null);
  const inner = useRef(null);

  useFrame((state, delta) => {
    const step = Math.min(delta, 0.04);
    if (core.current) {
      core.current.rotation.x += step * 0.12;
      core.current.rotation.y += step * 0.2;
    }
    if (outer.current) outer.current.rotation.z -= step * 0.12;
    if (inner.current) inner.current.rotation.x += step * 0.1;
  });

  return (
    <Float speed={0.7} rotationIntensity={0.08} floatIntensity={0.12}>
      <group>
        <mesh ref={core}>
          <icosahedronGeometry args={[0.72, 1]} />
          <meshPhysicalMaterial
            color="#A895B8"
            metalness={0.62}
            roughness={0.24}
            clearcoat={0.9}
            clearcoatRoughness={0.18}
            flatShading
          />
        </mesh>
        <Torus ref={outer} args={[1.08, 0.012, 8, 96]} rotation={[0.82, 0.25, 0.2]}>
          <meshStandardMaterial color="#DCD2E8" metalness={0.7} roughness={0.28} />
        </Torus>
        <Torus ref={inner} args={[0.91, 0.009, 8, 96]} rotation={[1.15, -0.55, 0.5]}>
          <meshStandardMaterial color="#76618F" metalness={0.65} roughness={0.3} />
        </Torus>
        <pointLight color="#A895B8" intensity={1.2} distance={4} />
      </group>
    </Float>
  );
}

function StaticFallback() {
  return (
    <div className="hero-orbit-fallback" aria-hidden="true">
      <span />
      <i />
    </div>
  );
}

export default function HeroOrbitScene() {
  const [desktopPointer, setDesktopPointer] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const query = window.matchMedia('(min-width: 640px) and (pointer: fine)');
    const update = () => setDesktopPointer(query.matches);
    update();
    query.addEventListener?.('change', update);
    return () => query.removeEventListener?.('change', update);
  }, []);

  if (!desktopPointer || reducedMotion) return <StaticFallback />;

  return (
    <div className="hero-orbit-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 38 }}
        dpr={[1, 1.35]}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        fallback={<StaticFallback />}
      >
        <ambientLight intensity={1.05} />
        <directionalLight position={[3, 4, 5]} intensity={1.35} color="#F4ECFA" />
        <pointLight position={[-3, -2, 2]} intensity={0.7} color="#76618F" />
        <OrbitCore />
      </Canvas>
    </div>
  );
}
