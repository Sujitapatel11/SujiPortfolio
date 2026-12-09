import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles, Torus } from '@react-three/drei';

function OrbitCore() {
  const core = useRef(null);
  const outer = useRef(null);
  const inner = useRef(null);
  const halo = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onPointerMove = (event) => {
      pointer.current.x = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointer.current.y = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  useFrame((state, delta) => {
    const step = Math.min(delta, 0.035);

    if (core.current) {
      core.current.rotation.x += (pointer.current.y * 0.12 - core.current.rotation.x) * 0.025;
      core.current.rotation.y += step * 0.16 + (pointer.current.x * 0.16 - core.current.rotation.y) * 0.025;
    }
    if (outer.current) outer.current.rotation.z -= step * 0.105;
    if (inner.current) inner.current.rotation.x += step * 0.085;
    if (halo.current) halo.current.rotation.y -= step * 0.035;
  });

  return (
    <Float speed={0.9} rotationIntensity={0.12} floatIntensity={0.18}>
      <group>
        <mesh ref={core}>
          <icosahedronGeometry args={[0.78, 2]} />
          <MeshDistortMaterial
            color="#A895B8"
            metalness={0.72}
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.12}
            distort={0.16}
            speed={0.65}
          />
        </mesh>

        <mesh ref={halo} scale={1.12}>
          <icosahedronGeometry args={[0.78, 1]} />
          <meshBasicMaterial color="#DCD2E8" wireframe transparent opacity={0.12} />
        </mesh>

        <Torus ref={outer} args={[1.2, 0.018, 10, 112]} rotation={[0.82, 0.25, 0.2]}>
          <meshPhysicalMaterial color="#E8DFF0" metalness={0.82} roughness={0.2} clearcoat={1} />
        </Torus>
        <Torus ref={inner} args={[0.98, 0.012, 8, 112]} rotation={[1.15, -0.55, 0.5]}>
          <meshStandardMaterial color="#8F79A7" metalness={0.76} roughness={0.24} />
        </Torus>
        <pointLight color="#C7B4DA" intensity={1.5} distance={4.5} />
        <Sparkles count={22} scale={3.2} size={1.5} speed={0.18} opacity={0.42} color="#E8DFF0" />
      </group>
    </Float>
  );
}

function StaticFallback() {
  return (
    <div className="hero-orbit-fallback" aria-hidden="true">
      <span />
      <i />
      <b />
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
        dpr={[1, 1.25]}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        fallback={<StaticFallback />}
      >
        <ambientLight intensity={0.72} />
        <directionalLight position={[3, 4, 5]} intensity={1.65} color="#F4ECFA" />
        <directionalLight position={[-3, -1, -2]} intensity={0.8} color="#9B7DB8" />
        <pointLight position={[-2.5, 1.8, 2]} intensity={0.9} color="#76618F" distance={5} />
        <OrbitCore />
      </Canvas>
    </div>
  );
}
