import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, OrbitControls, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function ProjectNode({ project, index, total, onSelect }) {
  const group = useRef();
  const angle = (index / Math.max(total, 1)) * Math.PI * 2;
  const radius = total <= 3 ? 2.7 : total <= 5 ? 3.25 : 3.75;
  const position = [Math.cos(angle) * radius, Math.sin(index * 1.7) * 0.22, Math.sin(angle) * radius];

  useFrame((state) => {
    if (!group.current) return;
    group.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.15 + index) * 0.09;
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.45 + index) * 0.045;
  });

  return (
    <group ref={group} position={position}>
      <Float speed={1.1 + (index % 3) * 0.25} rotationIntensity={0.08} floatIntensity={0.12}>
        <RoundedBox args={[2.05, 1.42, 0.16]} radius={0.12} smoothness={5}>
          <meshPhysicalMaterial color="#30263c" roughness={0.26} metalness={0.48} clearcoat={1} clearcoatRoughness={0.18} transparent opacity={0.96} />
        </RoundedBox>
        <mesh position={[0, 0, 0.091]}>
          <planeGeometry args={[1.94, 1.31]} />
          <meshBasicMaterial color="#a895b8" transparent opacity={0.045} />
        </mesh>
        <mesh position={[0, 0.78, 0.04]}>
          <sphereGeometry args={[0.22, 24, 24]} />
          <meshPhysicalMaterial color="#c9a9ef" metalness={0.68} roughness={0.2} emissive="#7148a0" emissiveIntensity={0.6} />
        </mesh>
        <mesh position={[0, 0.78, 0.04]} rotation={[Math.PI / 2.5, 0, 0]}>
          <torusGeometry args={[0.31, 0.012, 8, 48]} />
          <meshStandardMaterial color="#d8c2f4" metalness={0.8} emissive="#8f64bd" emissiveIntensity={0.5} />
        </mesh>
        <Html transform position={[0, -0.04, 0.105]} distanceFactor={7.8} style={{ pointerEvents: 'auto' }}>
          <button type="button" onClick={() => onSelect(project.id)} aria-label={`Explore ${project.name}`} className="galaxy-3d-hit">
            <span className="galaxy-3d-number">{project.number}</span>
            <strong>{project.name}</strong>
            <small>{project.category}</small>
            <span className="galaxy-3d-explore">ENTER PROJECT ↗</span>
          </button>
        </Html>
      </Float>
    </group>
  );
}

function GalaxyScene({ projects, onSelect, reducedMotion }) {
  const orbit = useRef();
  useFrame((state, delta) => {
    if (orbit.current && !reducedMotion) orbit.current.rotation.y += delta * 0.035;
  });

  return (
    <>
      <color attach="background" args={['#17121f']} />
      <fog attach="fog" args={['#17121f', 11, 23]} />
      <ambientLight intensity={0.75} />
      <pointLight position={[0, 4, 1]} intensity={38} color="#c7a0ff" distance={15} />
      <pointLight position={[-6, -2, -4]} intensity={24} color="#7450a5" distance={14} />
      <Sparkles count={115} scale={15} size={2.1} speed={0.22} opacity={0.6} color="#d8c4f2" />
      <group ref={orbit}>
        <Float speed={0.55} floatIntensity={0.1} rotationIntensity={0.03}>
          <mesh>
            <sphereGeometry args={[0.78, 48, 48]} />
            <meshPhysicalMaterial color="#6e5689" roughness={0.28} metalness={0.42} emissive="#35224d" emissiveIntensity={0.8} clearcoat={1} />
          </mesh>
          <mesh rotation={[Math.PI / 2.2, 0.2, 0]}>
            <torusGeometry args={[1.08, 0.018, 12, 120]} />
            <meshStandardMaterial color="#d6c1f1" metalness={0.75} emissive="#805ca8" emissiveIntensity={0.7} />
          </mesh>
          <mesh rotation={[1.1, 0.6, 0.35]}>
            <torusGeometry args={[1.28, 0.008, 8, 120]} />
            <meshBasicMaterial color="#a895b8" transparent opacity={0.55} />
          </mesh>
          <Html center position={[0, 0, 0.82]} distanceFactor={8}>
            <div className="galaxy-3d-core"><span>SUJI'S</span><strong>PROJECT UNIVERSE</strong><small>{projects.length} WORLDS · ONE BUILDER</small></div>
          </Html>
        </Float>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[projects.length <= 3 ? 2.7 : projects.length <= 5 ? 3.25 : 3.75, 0.009, 8, 160]} />
          <meshBasicMaterial color="#a895b8" transparent opacity={0.35} />
        </mesh>
        {projects.map((project, index) => (
          <ProjectNode key={project.id} project={project} index={index} total={projects.length} onSelect={onSelect} />
        ))}
      </group>
      <OrbitControls enablePan={false} enableZoom={false} enableRotate={!reducedMotion} rotateSpeed={0.32} minPolarAngle={Math.PI * 0.31} maxPolarAngle={Math.PI * 0.69} />
    </>
  );
}

export default function ProjectGalaxy3D({ projects, onSelect, reducedMotion }) {
  const dpr = useMemo(() => [1, Math.min(window.devicePixelRatio || 1, 1.5)], []);
  return (
    <div className="project-galaxy-3d" role="group" aria-label="Interactive three-dimensional project galaxy">
      <Canvas camera={{ position: [0, 4.7, 9.6], fov: 43 }} dpr={dpr} gl={{ antialias: true, alpha: false, powerPreference: 'low-power' }} fallback={<div className="project-galaxy-fallback">3D graphics are unavailable in this browser. Use the project list below.</div>}>
        <GalaxyScene projects={projects} onSelect={onSelect} reducedMotion={reducedMotion} />
      </Canvas>
      <div className="project-galaxy-3d-hint" aria-hidden="true">DRAG TO ROTATE · SELECT A FLOATING PROJECT</div>
    </div>
  );
}
