'use client';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import { Suspense } from 'react';
function Boutique() {
 return <group><mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.04,0]} receiveShadow><planeGeometry args={[18,14]}/><meshStandardMaterial color="#d9d0c0" roughness={0.82}/></mesh><mesh position={[0,2.5,-3.8]}><boxGeometry args={[13,5,0.22]}/><meshStandardMaterial color="#b9aa91" roughness={0.8}/></mesh><mesh position={[-4,1.25,-2.8]}><boxGeometry args={[0.08,2.5,0.08]}/><meshStandardMaterial color="#8d7755"/></mesh><mesh position={[4,1.25,-2.8]}><boxGeometry args={[0.08,2.5,0.08]}/><meshStandardMaterial color="#8d7755"/></mesh><mesh position={[0,3.8,-3.65]}><boxGeometry args={[3.8,0.025,0.03]}/><meshStandardMaterial color="#d6c29a" emissive="#a18454" emissiveIntensity={0.2}/></mesh><mesh position={[0,3.5,-3.61]}><boxGeometry args={[1.35,0.08,0.035]}/><meshStandardMaterial color="#8b7148" metalness={0.65} roughness={0.3}/></mesh><mesh position={[-5.8,1.55,-1.5]}><boxGeometry args={[0.6,3.1,0.25]}/><meshStandardMaterial color="#756b5b" roughness={0.6}/></mesh><mesh position={[5.8,1.55,-1.5]}><boxGeometry args={[0.6,3.1,0.25]}/><meshStandardMaterial color="#756b5b" roughness={0.6}/></mesh></group>;
}
export function VirtualStoreScene({ quality }: { quality: string }) {
 const dpr = quality === 'light' ? 1 : quality === 'rich' ? 1.75 : 1.25;
 return <Canvas shadows={quality !== 'light'} dpr={dpr} camera={{ position: [0,2.7,7.8], fov: 42 }} gl={{ antialias: quality !== 'light', powerPreference: 'low-power' }}>
  <color attach="background" args={['#cfc3af']}/><fog attach="fog" args={['#cfc3af',9,20]}/><ambientLight intensity={1.1}/><directionalLight position={[4,8,4]} intensity={2.2} castShadow shadow-mapSize={[quality==='rich'?2048:1024,quality==='rich'?2048:1024]}/><pointLight position={[-4,3,-2]} intensity={1.4} color="#ffe2b1"/><Suspense fallback={null}><Boutique/>{quality !== 'light' && <ContactShadows position={[0,0,0]} opacity={quality === 'rich' ? 0.28 : 0.18} scale={14} blur={quality === 'rich' ? 2 : 2.6}/>}</Suspense><OrbitControls makeDefault minDistance={4} maxDistance={11} maxPolarAngle={Math.PI/2.05} target={[0,1,0]}/>
 </Canvas>;
}
