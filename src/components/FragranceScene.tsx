import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Sparkles, MeshTransmissionMaterial } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { PALETTE, SCENE_CHAPTERS } from "@/lib/palette";

interface SceneProps {
  scrollProgress: React.MutableRefObject<number>;
}

function createBrandTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = PALETTE.tiffany;
  ctx.font = "700 156px Georgia, 'Times New Roman', serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("YAM-N7", canvas.width / 2, canvas.height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.premultiplyAlpha = true;
  texture.needsUpdate = true;
  return texture;
}

function lerpColor(a: string, b: string, t: number) {
  const ca = new THREE.Color(a);
  const cb = new THREE.Color(b);
  return ca.lerp(cb, t);
}

function ChapterEnv({ scrollProgress }: SceneProps) {
  const { scene } = useThree();
  const fog = useRef(new THREE.FogExp2(PALETTE.dark, 0.08));

  useMemo(() => {
    scene.fog = fog.current;
    scene.background = new THREE.Color(PALETTE.dark);
  }, [scene]);

  useFrame(() => {
    const p = scrollProgress.current * (SCENE_CHAPTERS.length - 1);
    const i = Math.floor(p);
    const t = p - i;
    const a = SCENE_CHAPTERS[Math.min(i, SCENE_CHAPTERS.length - 1)];
    const b = SCENE_CHAPTERS[Math.min(i + 1, SCENE_CHAPTERS.length - 1)];
    const fogCol = lerpColor(a.fog, b.fog, t);
    fog.current.color.copy(fogCol);
    fog.current.density = 0.055 + scrollProgress.current * 0.045;
    (scene.background as THREE.Color).copy(fogCol);
  });

  return null;
}

function DynamicLights({ scrollProgress }: SceneProps) {
  const dirRef = useRef<THREE.DirectionalLight>(null!);
  const pointA = useRef<THREE.PointLight>(null!);
  const pointB = useRef<THREE.PointLight>(null!);
  const ambientRef = useRef<THREE.AmbientLight>(null!);

  useFrame(() => {
    const p = scrollProgress.current * (SCENE_CHAPTERS.length - 1);
    const i = Math.floor(p);
    const t = p - i;
    const a = SCENE_CHAPTERS[Math.min(i, SCENE_CHAPTERS.length - 1)];
    const b = SCENE_CHAPTERS[Math.min(i + 1, SCENE_CHAPTERS.length - 1)];
    const lightCol = lerpColor(a.light, b.light, t);
    const accentCol = lerpColor(a.accent, b.accent, t);

    dirRef.current.color.copy(lightCol);
    pointA.current.color.copy(accentCol);
    pointB.current.color.copy(lightCol);
    ambientRef.current.color.set(PALETTE.darkMid);
    ambientRef.current.intensity = 0.35 + scrollProgress.current * 0.15;
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.4} />
      <directionalLight ref={dirRef} position={[5, 8, 5]} intensity={1.2} color={PALETTE.tiffany} castShadow />
      <pointLight ref={pointA} position={[-5, 3, -3]} intensity={0.9} color={PALETTE.tiffanySoft} />
      <pointLight ref={pointB} position={[0, -2, 2]} intensity={0.7} color={PALETTE.tiffany} />
    </>
  );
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
        color={PALETTE.tiffanySoft}
        side={THREE.DoubleSide}
        transparent
        opacity={0.7}
        emissive={PALETTE.tiffany}
        emissiveIntensity={0.2}
      />
    </instancedMesh>
  );
}

function BottleBrandLabel({
  texture,
  position,
  rotation = [0, 0, 0] as [number, number, number],
}: {
  texture: THREE.Texture;
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const { camera } = useThree();
  const normal = useMemo(() => new THREE.Vector3(), []);
  const toCamera = useMemo(() => new THREE.Vector3(), []);
  const worldPos = useMemo(() => new THREE.Vector3(), []);
  const worldQuat = useMemo(() => new THREE.Quaternion(), []);

  useFrame(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    mesh.getWorldPosition(worldPos);
    mesh.getWorldQuaternion(worldQuat);
    normal.set(0, 0, 1).applyQuaternion(worldQuat);
    toCamera.subVectors(camera.position, worldPos).normalize();
    mesh.visible = normal.dot(toCamera) > 0.45;
  });

  return (
    <mesh ref={meshRef} position={position} rotation={rotation} renderOrder={10}>
      <planeGeometry args={[1.18, 0.34]} />
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={1}
        alphaTest={0.55}
        depthTest
        depthWrite
        toneMapped={false}
        side={THREE.FrontSide}
        polygonOffset
        polygonOffsetFactor={-2}
      />
    </mesh>
  );
}

function PerfumeBottle({ scrollProgress }: SceneProps) {
  const group = useRef<THREE.Group>(null!);
  const haloMat = useRef<THREE.MeshBasicMaterial>(null!);
  const brandTexture = useMemo(() => createBrandTexture(), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const p = scrollProgress.current;
    group.current.position.y = -1 + Math.sin(t * 0.6) * 0.2 + p * 2;
    group.current.rotation.y = t * 0.15;
    const scale = 0.8 + p * 0.6;
    group.current.scale.setScalar(scale);

    if (haloMat.current) {
      haloMat.current.opacity = 0.08 + Math.sin(t * 1.2) * 0.03 + p * 0.05;
    }
  });

  return (
    <group ref={group} position={[0, -1, 0]}>
      <mesh position={[0, 0, 0]} renderOrder={0}>
        <boxGeometry args={[1.4, 2, 0.7]} />
        <MeshTransmissionMaterial
          thickness={0.6}
          roughness={0.08}
          transmission={0.88}
          ior={1.45}
          chromaticAberration={0}
          backside={false}
          color="#d4fff0"
          attenuationColor={PALETTE.tiffany}
          attenuationDistance={1.4}
        />
      </mesh>
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.22, 0.28, 0.35, 32]} />
        <meshStandardMaterial color={PALETTE.tiffanyDim} metalness={0.95} roughness={0.12} emissive={PALETTE.tiffany} emissiveIntensity={0.15} />
      </mesh>
      <mesh position={[0, 1.65, 0]}>
        <cylinderGeometry args={[0.42, 0.4, 0.55, 32]} />
        <meshStandardMaterial color={PALETTE.tiffany} metalness={1} roughness={0.08} emissive={PALETTE.tiffanySoft} emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[0, 0, -1.2]} renderOrder={0}>
        <ringGeometry args={[1.6, 2.4, 64]} />
        <meshBasicMaterial ref={haloMat} color={PALETTE.tiffany} transparent opacity={0.12} side={THREE.DoubleSide} />
      </mesh>
      {brandTexture && (
        <>
          <BottleBrandLabel texture={brandTexture} position={[0, 0.05, 0.38]} />
          <BottleBrandLabel texture={brandTexture} position={[0, 0.05, -0.38]} rotation={[0, Math.PI, 0]} />
        </>
      )}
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
            <meshStandardMaterial
              color={PALETTE.tiffanySoft}
              side={THREE.DoubleSide}
              transparent
              opacity={0.85}
              emissive={PALETTE.tiffany}
              emissiveIntensity={0.25}
            />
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
    <Canvas camera={{ position: [0, 1, 8], fov: 55 }} dpr={[1, 2]} gl={{ antialias: true, alpha: false }}>
      <ChapterEnv scrollProgress={scrollProgress} />
      <CameraRig scrollProgress={scrollProgress} />
      <DynamicLights scrollProgress={scrollProgress} />

      <Float speed={1} rotationIntensity={0.3} floatIntensity={0.6}>
        <PerfumeBottle scrollProgress={scrollProgress} />
      </Float>

      <Petals />
      <Butterflies />

      <Sparkles count={160} scale={[24, 14, 12]} size={3} speed={0.4} color={PALETTE.tiffany} opacity={0.85} />
      <Sparkles count={90} scale={[16, 8, 8]} size={1.5} speed={0.2} color={PALETTE.tiffanySoft} opacity={0.7} />

      <Suspense fallback={null}>
        <Environment preset="night" />
      </Suspense>
    </Canvas>
  );
}
