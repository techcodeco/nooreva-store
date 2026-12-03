'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { Product } from '@/types';

type StandProduct = Pick<Product, 'id' | 'slug' | 'title' | 'subtitle' | 'price' | 'brandName' | 'frameShape' | 'variants' | 'images'>;

function FrameModel({ item, angle, selected, onSelect }: { item: StandProduct; angle: number; selected: boolean; onSelect: () => void }) {
  const group = useRef<THREE.Group>(null);
  const frameColor = item.variants[0]?.colorHex || '#b69a68';
  const lensColor = item.frameShape?.toLowerCase().includes('round') ? '#564f45' : '#343b3a';
  useFrame((_, delta) => {
    if (!group.current) return;
    const targetY = selected ? 2.55 : 1.72;
    const targetScale = selected ? 1.16 : 1;
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, targetY, 7, delta);
    group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x, targetScale, 7, delta));
  });
  return (
    <group ref={group} position={[Math.sin(angle) * 1.14, 1.72, Math.cos(angle) * 1.14]} rotation={[0, angle, 0]} onClick={(event) => { event.stopPropagation(); onSelect(); }} onPointerOver={() => { document.body.style.cursor = 'pointer'; }} onPointerOut={() => { document.body.style.cursor = ''; }}>
      <mesh position={[-0.22, 0, 0]} scale={[1.06, 0.82, 1]} castShadow>
        <torusGeometry args={[0.205, 0.027, 9, 36]}/><meshStandardMaterial color={frameColor} metalness={0.74} roughness={0.26}/>
      </mesh>
      <mesh position={[0.22, 0, 0]} scale={[1.06, 0.82, 1]} castShadow>
        <torusGeometry args={[0.205, 0.027, 9, 36]}/><meshStandardMaterial color={frameColor} metalness={0.74} roughness={0.26}/>
      </mesh>
      <mesh position={[-0.22, 0, -0.012]} scale={[0.92, 0.71, 0.2]}>
        <circleGeometry args={[0.205, 32]}/><meshPhysicalMaterial color={lensColor} transparent opacity={0.48} roughness={0.12} metalness={0.05} transmission={0.24} thickness={0.08}/>
      </mesh>
      <mesh position={[0.22, 0, -0.012]} scale={[0.92, 0.71, 0.2]}>
        <circleGeometry args={[0.205, 32]}/><meshPhysicalMaterial color={lensColor} transparent opacity={0.48} roughness={0.12} metalness={0.05} transmission={0.24} thickness={0.08}/>
      </mesh>
      <mesh position={[0, 0.015, 0]}><boxGeometry args={[0.12, 0.027, 0.035]}/><meshStandardMaterial color={frameColor} metalness={0.7} roughness={0.27}/></mesh>
      <mesh position={[-0.48, -0.02, -0.17]} rotation={[0.08, -0.42, 0.08]}><cylinderGeometry args={[0.012, 0.018, 0.55, 8]}/><meshStandardMaterial color={frameColor} metalness={0.65} roughness={0.31}/></mesh>
      <mesh position={[0.48, -0.02, -0.17]} rotation={[0.08, 0.42, -0.08]}><cylinderGeometry args={[0.012, 0.018, 0.55, 8]}/><meshStandardMaterial color={frameColor} metalness={0.65} roughness={0.31}/></mesh>
      {selected && <mesh position={[0, -0.39, 0.02]}><sphereGeometry args={[0.045, 12, 12]}/><meshStandardMaterial color="#d8c39b" emissive="#8f744c" emissiveIntensity={0.6}/></mesh>}
    </group>
  );
}

function Turntable({ items, selectedId, rotationStep, onSelect }: { items: StandProduct[]; selectedId: string | null; rotationStep: number; onSelect: (item: StandProduct) => void }) {
  const turntable = useRef<THREE.Group>(null);
  const angleRef = useRef(0);
  useFrame((_, delta) => {
    if (!turntable.current) return;
    angleRef.current = THREE.MathUtils.damp(angleRef.current, rotationStep, 5, delta);
    turntable.current.rotation.y = angleRef.current;
  });
  const positions = useMemo(() => items.map((item, index) => ({ item, angle: (index / items.length) * Math.PI * 2 })), [items]);
  return (
    <group ref={turntable}>
      <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.88, 1.02, 1.1, 64]}/><meshStandardMaterial color="#b6a17b" metalness={0.36} roughness={0.39}/>
      </mesh>
      <mesh position={[0, 1.13, 0]} castShadow>
        <cylinderGeometry args={[0.89, 0.9, 0.075, 64]}/><meshStandardMaterial color="#eee6d7" roughness={0.32} metalness={0.12}/>
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[1.04, 1.06, 0.11, 64]}/><meshStandardMaterial color="#6f5a3b" metalness={0.64} roughness={0.28}/>
      </mesh>
      <mesh position={[0, 1.18, 0]}>
        <torusGeometry args={[0.91, 0.027, 10, 64]}/><meshStandardMaterial color="#d9c295" metalness={0.8} roughness={0.2}/>
      </mesh>
      {positions.map(({ item, angle }) => <FrameModel key={item.id} item={item} angle={angle} selected={selectedId === item.id} onSelect={() => onSelect(item)}/>) }
      <mesh position={[0, 1.26, 0]}>
        <cylinderGeometry args={[0.08, 0.16, 0.2, 32]}/><meshStandardMaterial color="#d2bd91" metalness={0.75} roughness={0.25}/>
      </mesh>
    </group>
  );
}

export function ProductStandScene({ items, selectedId, rotationStep, onSelect }: { items: StandProduct[]; selectedId: string | null; rotationStep: number; onSelect: (item: StandProduct) => void }) {
  return (
    <Canvas shadows dpr={[1, 1.5]} camera={{ position: [3.6, 3.1, 5.7], fov: 37 }} gl={{ antialias: true, powerPreference: 'low-power', alpha: true }}>
      <color attach="background" args={['#e9e3d8']}/>
      <fog attach="fog" args={['#e9e3d8', 8, 16]}/>
      <ambientLight intensity={1.25}/>
      <directionalLight position={[4, 7, 4]} intensity={2.1} castShadow shadow-mapSize={[1024, 1024]}/>
      <pointLight position={[-3, 2.5, -2]} intensity={1.2} color="#f4d9a5"/>
      <Suspense fallback={null}>
        <Turntable items={items} selectedId={selectedId} rotationStep={rotationStep} onSelect={onSelect}/>
        <ContactShadows position={[0, -0.04, 0]} opacity={0.26} scale={7} blur={2.6}/>
      </Suspense>
      <OrbitControls makeDefault target={[0, 1.2, 0]} enablePan={false} enableZoom={false} minPolarAngle={0.62} maxPolarAngle={1.45} rotateSpeed={0.72} enableDamping dampingFactor={0.08}/>
    </Canvas>
  );
}
