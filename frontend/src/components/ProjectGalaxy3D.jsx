import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Float, OrbitControls, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';
import './ProjectGalaxy3D.css';

const PROJECT_MARKS = {
  soulcare: '✦',
  urminexus: '◎',
  sujiportfolio: '</>',
  careeros: '▤',
  habitflow: '↗',
};

const PROJECT_TINTS = ['#c69cff', '#8ecbff', '#e3b7ff', '#ffc58e', '#9ce7c7'];

function CentralCore() {
  const core = useRef();
  const halo = useRef();

  useFrame((_, delta) => {
    if (core.current) core.current.rotation.y += delta * 0.16;
    if (halo.current) halo.current.rotation.z -= delta * 0.08;
  });

  return (
    <group>
      <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.18}>
        <mesh ref={core}>
          <icosahedronGeometry args={[0.72, 2]} />
          <meshPhysicalMaterial
            color="#8d64b6"
            metalness={0.78}
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.12}
            emissive="#51277d"
            emissiveIntensity={0.7}
          />
        </mesh>
      </Float>
      <mesh ref={halo} rotation={[Math.PI / 2.5, 0.25, 0]}>
        <torusGeometry args={[1.05, 0.012, 10, 160]} />
        <meshBasicMaterial color="#c9a2ff" transparent opacity={0.72} />
      </mesh>
      <mesh rotation={[Math.PI / 2.2, -0.25, 0]}>
        <torusGeometry args={[1.32, 0.006, 8, 160]} />
        <meshBasicMaterial color="#8b6ca8" transparent opacity={0.48} />
      </mesh>
      <pointLight position={[0, 0, 0]} color="#a66bea" intensity={2.2} distance={5} />
    </group>
  );
}

function OrbitTrack({ radius, tilt = 0, opacity = 0.35 }) {
  return (
    <mesh rotation={[Math.PI / 2 + tilt, 0, 0]}>
      <torusGeometry args={[radius, 0.006, 8, 180]} />
      <meshBasicMaterial color="#b99bd4" transparent opacity={opacity} />
    </mesh>
  );
}

function ProjectNode({ project, index, total, onSelect }) {
  const node = useRef();
  const angle = (index / Math.max(total, 1)) * Math.PI * 2 - Math.PI / 2;
  const radius = total > 4 ? 3.55 : 3.25;
  const color = PROJECT_TINTS[index % PROJECT_TINTS.length];
  const position = [
    Math.cos(angle) * radius,
    Math.sin(angle * 2) * 0.48,
    Math.sin(angle) * radius,
  ];

  useFrame((state) => {
    if (!node.current) return;
    node.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.1 + index) * 0.07;
  });

  return (
    <group ref={node} position={position}>
      <Float speed={1.4 + index * 0.08} rotationIntensity={0.12} floatIntensity={0.16}>
        <mesh>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshPhysicalMaterial
            color={color}
            metalness={0.72}
            roughness={0.18}
            clearcoat={1}
            emissive={color}
            emissiveIntensity={0.42}
          />
        </mesh>
        <mesh scale={1.34}>
          <sphereGeometry args={[0.28, 24, 24]} />
          <meshBasicMaterial color={color} transparent opacity={0.1} side={THREE.BackSide} />
        </mesh>
      </Float>
      <Html center sprite distanceFactor={8.5} position={[0, 0.58, 0]} zIndexRange={[30, 0]}>
        <button
          type="button"
          className="galaxy-3d-node"
          onClick={(event) => {
            event.stopPropagation();
            onSelect(project.id);
          }}
          aria-label={`Open ${project.name} project details`}
          style={{ '--node-accent': color }}
        >
          <span className="galaxy-3d-node-icon" aria-hidden="true">{PROJECT_MARKS[project.id] || '✧'}</span>
          <span className="galaxy-3d-node-number">{project.number}</span>
          <span className="galaxy-3d-node-name">{project.name}</span>
          <span className="galaxy-3d-node-category">{project.category}</span>
          <span className="galaxy-3d-node-action">OPEN WORLD ↗</span>
        </button>
      </Html>
    </group>
  );
}

function GalaxyScene({ projects, onSelect }) {
  const system = useRef();

  useFrame((_, delta) => {
    if (system.current) system.current.rotation.y += delta * 0.035;
  });

  return (
    <>
      <color attach="background" args={['#17121f']} />
      <fog attach="fog" args={['#17121f', 10, 23]} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 5, 5]} intensity={1.8} color="#e5d4ff" />
      <pointLight position={[-5, -2, -4]} intensity={1.5} color="#6d42a1" />
      <Stars radius={55} depth={35} count={650} factor={2.4} saturation={0.15} fade speed={0.35} />
      <Sparkles count={42} scale={10} size={2.2} speed={0.22} color="#c8a5f4" opacity={0.55} />
      <group ref={system}>
        <OrbitTrack radius={2.2} tilt={0.12} opacity={0.28} />
        <OrbitTrack radius={3.25} tilt={-0.08} opacity={0.52} />
        <OrbitTrack radius={4.15} tilt={0.16} opacity={0.24} />
        <CentralCore />
        {projects.map((project, index) => (
          <ProjectNode
            key={project.id}
            project={project}
            index={index}
            total={projects.length}
            onSelect={onSelect}
          />
        ))}
      </group>
      <OrbitControls
        makeDefault
        enablePan={false}
        enableZoom
        minDistance={7}
        maxDistance={12}
        minPolarAngle={Math.PI * 0.28}
        maxPolarAngle={Math.PI * 0.72}
        autoRotate
        autoRotateSpeed={0.28}
        dampingFactor={0.06}
        enableDamping
      />
    </>
  );
}

function StaticFallback({ projects, onSelect }) {
  return (
    <div className="galaxy-3d-fallback">
      {projects.map((project, index) => (
        <button key={project.id} type="button" onClick={() => onSelect(project.id)}>
          <span>{PROJECT_MARKS[project.id] || '✧'}</span>
          <strong>{project.name}</strong>
          <small>{String(index + 1).padStart(2, '0')} · {project.category}</small>
        </button>
      ))}
    </div>
  );
}

export default function ProjectGalaxy3D({ projects, onSelect }) {
  return (
    <div className="project-galaxy-3d" aria-label="Interactive three-dimensional project universe">
      <div className="project-galaxy-3d-label">
        <span>SUJI'S PROJECT UNIVERSE</span>
        <span>DRAG TO ROTATE · SCROLL TO ZOOM · SELECT A WORLD</span>
      </div>
      <Canvas
        camera={{ position: [0, 1.1, 9.2], fov: 46 }}
        dpr={[1, 1.45]}
        gl={{ antialias: true, alpha: false, powerPreference: 'low-power' }}
        fallback={<StaticFallback projects={projects} onSelect={onSelect} />}
      >
        <GalaxyScene projects={projects} onSelect={onSelect} />
      </Canvas>
      <div className="project-galaxy-3d-footer" aria-hidden="true">
        <span>05 WORLDS</span><span>REAL-TIME 3D SCENE</span><span>BUILT WITH THREE.JS</span>
      </div>
    </div>
  );
}
