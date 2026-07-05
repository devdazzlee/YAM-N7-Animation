import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Sparkles, MeshTransmissionMaterial } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

interface SceneProps {
  scrollProgress: React.MutableRefObject<number>;
}

// Palette per fragrance chapter
const CHAPTERS = [
  { fog: "#f4e4c1", light: "#fff6d9", accent: "#f6c76b" }, // citrus dawn
  { fog: "#f5c8d4", light: "#ffe0ec", accent: "#e88ea8" }, // rose field
  { fog: "#d9a066", light: "#ffcf88", accent: "#c76a2a" }, // amber desert
  { fog: "#3a2a1f", light: "#8a6b3a", accent: "#c9a15c" }, // woody forest
  { fog: "#1a0f0a", light: "#c9a15c", accent: "#f0d78c" }, // hero mist
];

function lerpColor(a: string, b: string, t: number) {
  const ca = new THREE.Color(a);
  const cb = new THREE.Color(b);
  return ca.lerp(cb, t);
}

function ChapterEnv({ scrollProgress }: SceneProps) {
  const { scene } = useThree();
  const fog = useRef(new THREE.FogExp2("#f4e4c1", 0.08));
  useMemo(() => {
    scene.fog = fog.current;
    scene.background = new THREE.Color("#f4e4c1");
  }, [scene]);

  useFrame(() => {
    const p = scrollProgress.current * (CHAPTERS.length - 1);
    const i = Math.floor(p);
    const t = p - i;
    const a = CHAPTERS[Math.min(i, CHAPTERS.length - 1)];
    const b = CHAPTERS[Math.min(i + 1, CHAPTERS.length - 1)];
    const fogCol = lerpColor(a.fog, b.fog, t);
    fog.current.color.copy(fogCol);
    fog.current.density = 0.05 + scrollProgress.current * 0.06;
    (scene.background as THREE.Color).copy(fogCol);
  });
  return null;
}

function Petals({ count = 220 }) {
  const mesh = useRef<THREE.InstancedMesh>(null!);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const data = useMemo(
    () =>
      Array.from({ length: count }).map(() => ({
        p: new THREE.Vector3((Math.random() - 0.5) * 60, Math.random() * 30 - 5, (Math.random() - 0.5) * 40),
        r: new THREE.Vector3(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI),
        s: 0.15 + Math.random() * 0.35,
        speed: 0.2 + Math.random() * 0.6,
        drift: Math.random() * Math.PI * 2,
      })),
    [count],
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    data.forEach((d, i) => {
      d.p.y -= d.speed * 0.02;
      d.p.x += Math.sin(t * 0.5 + d.drift) * 0.01;
      if (d.p.y < -8) d.p.y = 22;
      dummy.position.copy(d.p);
      dummy.rotation.set(d.r.x + t * 0.2, d.r.y + t * 0.15, d.r.z);
      dummy.scale.setScalar(d.s);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <planeGeometry args={[0.4, 0.6]} />
      <meshStandardMaterial
        color="#ffd1dc"
        side={THREE.DoubleSide}
        transparent
        opacity={0.85}
        emissive="#f4a4b8"
        emissiveIntensity={0.15}
      />
    </instancedMesh>
  );
}

function PerfumeBottle({ scrollProgress }: SceneProps) {
  const group = useRef<THREE.Group>(null!);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const p = scrollProgress.current;
    group.current.position.y = -1 + Math.sin(t * 0.6) * 0.2 + p * 2;
    group.current.rotation.y = t * 0.15;
    const scale = 0.8 + p * 0.6;
    group.current.scale.setScalar(scale);
  });

  return (
    <group ref={group} position={[0, -1, 0]}>
      {/* body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.4, 2, 0.7]} />
        <MeshTransmissionMaterial
          thickness={0.8}
          roughness={0.05}
          transmission={1}
          ior={1.5}
          chromaticAberration={0.15}
          backside
          color="#fff2c9"
          attenuationColor="#f6c76b"
          attenuationDistance={1.2}
        />
      </mesh>
      {/* neck */}
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.22, 0.28, 0.35, 32]} />
        <meshStandardMaterial color="#e8c477" metalness={0.9} roughness={0.15} />
      </mesh>
      {/* cap */}
      <mesh position={[0, 1.65, 0]}>
        <cylinderGeometry args={[0.42, 0.4, 0.55, 32]} />
        <meshStandardMaterial color="#d4a24a" metalness={1} roughness={0.1} emissive="#c9a15c" emissiveIntensity={0.3} />
      </mesh>
      {/* golden halo */}
      <mesh position={[0, 0, -0.6]}>
        <ringGeometry args={[1.6, 2.4, 64]} />
        <meshBasicMaterial color="#f0d78c" transparent opacity={0.25} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function Butterflies({ count = 8 }) {
  const refs = useRef<THREE.Group[]>([]);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    refs.current.forEach((g, i) => {
      if (!g) return;
      const off = i * 1.7;
      g.position.x = Math.sin(t * 0.4 + off) * 6;
      g.position.y = 2 + Math.sin(t * 0.6 + off) * 1.5;
      g.position.z = Math.cos(t * 0.3 + off) * 4 - 2;
      g.rotation.y = t * 0.5 + off;
      g.rotation.z = Math.sin(t * 4 + off) * 0.4;
    });
  });
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <group key={i} ref={(el) => (refs.current[i] = el!)}>
          <mesh>
            <planeGeometry args={[0.5, 0.35]} />
            <meshStandardMaterial color="#f4a4b8" side={THREE.DoubleSide} transparent opacity={0.9} emissive="#f0d78c" emissiveIntensity={0.2} />
          </mesh>
        </group>
      ))}
    </>
  );
}

function CameraRig({ scrollProgress }: SceneProps) {
  const { camera } = useThree();
  useFrame(() => {
    const p = scrollProgress.current;
    camera.position.x = Math.sin(p * Math.PI * 2) * 2;
    camera.position.y = 1 + p * 0.5;
    camera.position.z = 8 - p * 2;
    camera.lookAt(0, p * 1.5, 0);
  });
  return null;
}

export function FragranceScene({ scrollProgress }: SceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 1, 8], fov: 55 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: false }}
    >
      <Suspense fallback={null}>
        <ChapterEnv scrollProgress={scrollProgress} />
        <CameraRig scrollProgress={scrollProgress} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 8, 5]} intensity={1.4} color="#fff2c9" castShadow />
        <pointLight position={[-5, 3, -3]} intensity={0.8} color="#f4a4b8" />
        <pointLight position={[0, -2, 2]} intensity={0.6} color="#c9a15c" />

        <Float speed={1} rotationIntensity={0.3} floatIntensity={0.6}>
          <PerfumeBottle scrollProgress={scrollProgress} />
        </Float>

        <Petals />
        <Butterflies />

        <Sparkles count={140} scale={[24, 14, 12]} size={3} speed={0.4} color="#f0d78c" opacity={0.8} />
        <Sparkles count={80} scale={[16, 8, 8]} size={1.5} speed={0.2} color="#ffe0ec" />

        <Environment preset="sunset" />
      </Suspense>
    </Canvas>
  );
}