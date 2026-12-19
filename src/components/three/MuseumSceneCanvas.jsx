"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { DoubleSide, SRGBColorSpace } from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { timeline } from "@/data/timeline";

gsap.registerPlugin(ScrollTrigger);

const exhibitPhotos = {
  jinnah: "/images/jinnah-1945.png",
  fatima: "/images/fatima-jinnah.jpg",
  liaquat: "/images/liaquat-ali-khan.jpg",
  committee: "/images/lahore-working-committee-1940.jpg",
  mazar: "/images/mazar-e-quaid.webp",
  wazir: "/images/wazir-mansion.webp",
};

function PhotoPanel({
  image,
  position,
  rotation = [0, 0, 0],
  size = [1.35, 1.85],
}) {
  const texture = useTexture(image);
  const displayTexture = useMemo(() => {
    const colorTexture = texture.clone();
    colorTexture.colorSpace = SRGBColorSpace;
    colorTexture.needsUpdate = true;
    return colorTexture;
  }, [texture]);
  useEffect(() => () => displayTexture.dispose(), [displayTexture]);

  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0, -0.04]}>
        <boxGeometry args={[size[0] + 0.13, size[1] + 0.13, 0.08]} />
        <meshStandardMaterial
          color="#b78a54"
          metalness={0.78}
          roughness={0.28}
        />
      </mesh>
      <mesh position={[0, 0, 0.012]}>
        <planeGeometry args={size} />
        <meshBasicMaterial
          map={displayTexture}
          side={DoubleSide}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0, 0, 0.025]}>
        <planeGeometry args={[size[0] + 0.025, size[1] + 0.025]} />
        <meshBasicMaterial
          color="#e2c18f"
          transparent
          opacity={0.08}
          side={DoubleSide}
        />
      </mesh>
    </group>
  );
}

function Dust({ count = 70 }) {
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      values[i * 3] = Math.sin(i * 12.9898) * 5;
      values[i * 3 + 1] = Math.cos(i * 78.233) * 2.2;
      values[i * 3 + 2] = Math.sin(i * 4.13) * 2.8 - 1;
    }
    return values;
  }, [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#d6b77c"
        size={0.025}
        transparent
        opacity={0.58}
        sizeAttenuation
      />
    </points>
  );
}

function JinnahEmblem({ reducedMotion = false }) {
  const group = useRef(null);
  const invalidate = useThree((state) => state.invalidate);
  const portraitTexture = useTexture("/images/jinnah-portrait-medallion.png");
  const displayTexture = useMemo(() => {
    const colorTexture = portraitTexture.clone();
    colorTexture.colorSpace = SRGBColorSpace;
    colorTexture.needsUpdate = true;
    return colorTexture;
  }, [portraitTexture]);

  useEffect(() => () => displayTexture.dispose(), [displayTexture]);

  useEffect(() => {
    if (!group.current || reducedMotion) return undefined;
    const tilt = gsap.to(group.current.rotation, {
      y: Math.PI * 2,
      duration: 42,
      repeat: -1,
      ease: "none",
      onUpdate: invalidate,
    });
    const turn = gsap.to(group.current.rotation, {
      z: Math.PI * 2,
      duration: 66,
      repeat: -1,
      ease: "none",
      onUpdate: invalidate,
    });
    return () => {
      tilt.kill();
      turn.kill();
    };
  }, [invalidate, reducedMotion]);

  return (
    <group ref={group}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.08, 1.08, 0.16, 64]} />
        <meshStandardMaterial
          color="#b88b50"
          metalness={0.88}
          roughness={0.23}
        />
      </mesh>
      <mesh position={[0, 0, 0.13]}>
        <torusGeometry args={[1.17, 0.035, 10, 72]} />
        <meshStandardMaterial
          color="#eed4a3"
          metalness={0.82}
          roughness={0.22}
        />
      </mesh>
      <mesh position={[0, 0, 0.15]}>
        <circleGeometry args={[0.93, 64]} />
        <meshBasicMaterial
          map={displayTexture}
          transparent
          side={DoubleSide}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function TimelineTrack({ markerRefs }) {
  const spacing = 1.75;
  const start = -((timeline.length - 1) * spacing) / 2;
  return (
    <group>
      <mesh position={[0, -0.18, -0.3]}>
        <boxGeometry
          args={[(timeline.length - 1) * spacing + 0.8, 0.035, 0.04]}
        />
        <meshStandardMaterial
          color="#9b7549"
          metalness={0.7}
          roughness={0.28}
        />
      </mesh>
      {timeline.map((item, index) => (
        <group
          key={`${item.year}-${item.title}`}
          position={[start + index * spacing, 0, 0]}
        >
          <mesh
            ref={(node) => {
              markerRefs.current[index] = node;
            }}
          >
            <sphereGeometry
              args={[
                index === 0 || index === timeline.length - 1 ? 0.17 : 0.12,
                20,
                20,
              ]}
            />
            <meshStandardMaterial
              color="#d0a669"
              emissive="#a66c2c"
              emissiveIntensity={0.16}
              metalness={0.65}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0, -0.38, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.38, 8]} />
            <meshStandardMaterial color="#bd925a" metalness={0.65} />
          </mesh>
          <mesh position={[0, -0.61, 0.01]}>
            <boxGeometry args={[0.04, 0.04, 0.04]} />
            <meshStandardMaterial
              color="#efdbb4"
              emissive="#b2844c"
              emissiveIntensity={0.3}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function SceneComposition({
  scene,
  reducedMotion,
  active,
  onProgress,
  onReady,
}) {
  const root = useRef(null);
  const markerRefs = useRef([]);
  const { camera, invalidate, size } = useThree();
  const isLoader = scene === "loader";
  const mobile = size.width < 700;

  useEffect(() => {
    onReady?.();
  }, [onReady]);

  useEffect(() => {
    if (isLoader && root.current) {
      root.current.position.x =
        size.width < 700 ? size.width * 0.00018 : size.width * 0.00028;
      root.current.position.y = 0.15;
      root.current.scale.setScalar(size.width < 700 ? 0.68 : 0.95);
      camera.position.set(0, 0, 8.8);
      camera.lookAt(0, 0, 0);
      invalidate();
      if (!reducedMotion) {
        const approach = gsap.to(camera.position, {
          z: 7.3,
          duration: 1.75,
          ease: "power2.inOut",
          onUpdate: invalidate,
        });
        return () => approach.kill();
      }
    }
    return undefined;
  }, [camera, invalidate, isLoader, reducedMotion, size.width]);

  const selectedPhotos =
    {
      biography: [
        { image: exhibitPhotos.jinnah, x: -2.45, y: 0.05, z: 0.2, ry: 0.2 },
        { image: exhibitPhotos.fatima, x: 0, y: -0.08, z: -0.45, ry: 0 },
        { image: exhibitPhotos.liaquat, x: 2.45, y: 0.05, z: 0.15, ry: -0.2 },
      ],
      movement: [
        { image: exhibitPhotos.jinnah, x: -3.3, y: 0.08, z: -0.15, ry: 0.2 },
        { image: exhibitPhotos.liaquat, x: -1.1, y: -0.08, z: 0.2, ry: 0.1 },
        {
          image: exhibitPhotos.committee,
          x: 1.1,
          y: 0.08,
          z: -0.15,
          ry: -0.1,
          size: [1.7, 1.03],
        },
        {
          image: exhibitPhotos.mazar,
          x: 3.3,
          y: -0.06,
          z: 0.25,
          ry: -0.2,
          size: [1.7, 1.06],
        },
      ],
      gallery: [
        { image: exhibitPhotos.jinnah, x: -4.25, y: 0, z: 0.2, ry: 0.18 },
        { image: exhibitPhotos.fatima, x: -2.55, y: 0.05, z: -0.2, ry: 0.08 },
        { image: exhibitPhotos.liaquat, x: -0.85, y: -0.04, z: 0.2, ry: 0 },
        {
          image: exhibitPhotos.committee,
          x: 0.85,
          y: 0.05,
          z: -0.2,
          ry: -0.08,
          size: [1.6, 0.97],
        },
        {
          image: exhibitPhotos.wazir,
          x: 2.55,
          y: -0.04,
          z: 0.2,
          ry: -0.15,
          size: [1.6, 1],
        },
        {
          image: exhibitPhotos.mazar,
          x: 4.25,
          y: 0.03,
          z: -0.1,
          ry: -0.2,
          size: [1.6, 1],
        },
      ],
      places: [
        {
          image: exhibitPhotos.wazir,
          x: -1.55,
          y: 0,
          z: 0.15,
          ry: 0.12,
          size: [1.7, 1.06],
        },
        {
          image: exhibitPhotos.mazar,
          x: 1.55,
          y: 0,
          z: -0.2,
          ry: -0.12,
          size: [1.7, 1.06],
        },
      ],
    }[scene] || [];

  return (
    <>
      <ambientLight intensity={0.82} />
      <directionalLight position={[3, 5, 6]} intensity={1.7} color="#fff0d6" />
      <pointLight
        position={[-3, 1.4, 3]}
        intensity={11}
        distance={13}
        color="#d5aa6b"
      />
      <group ref={root}>
        {isLoader && <JinnahEmblem reducedMotion={reducedMotion} />}
        {scene === "legacy" && (
          <>
            <group position={[-2.2, 0, 0]} scale={0.8}>
              <JinnahEmblem reducedMotion />
            </group>
            <PhotoPanel
              image={exhibitPhotos.jinnah}
              position={[2, 0, -0.35]}
              rotation={[0, -0.18, 0]}
              size={[1.3, 1.75]}
            />
          </>
        )}
        {scene === "timeline" && <TimelineTrack markerRefs={markerRefs} />}
        {selectedPhotos.map((photo) => (
          <PhotoPanel
            key={`${photo.image}-${photo.x}`}
            image={photo.image}
            position={[photo.x, photo.y, photo.z]}
            rotation={[0, photo.ry, 0]}
            size={photo.size}
          />
        ))}
        {(scene === "hero" || isLoader) && <Dust count={mobile ? 38 : 92} />}
      </group>
      <SceneScrollRig
        scene={scene}
        root={root}
        markerRefs={markerRefs}
        active={active}
        reducedMotion={reducedMotion}
        onProgress={onProgress}
      />
    </>
  );
}

function applyTimelineScrollProgress({
  progress,
  rootNode,
  camera,
  markerRefs,
  timelineStart,
  width,
  onProgress,
  invalidate,
}) {
  onProgress?.(progress);
  rootNode.rotation.y = (progress - 0.5) * 0.08;
  rootNode.rotation.x = Math.sin(progress * Math.PI * 2) * 0.035;
  rootNode.position.y = Math.sin(progress * Math.PI * 2) * 0.08;
  rootNode.position.z = Math.cos(progress * Math.PI * 2) * 0.14;
  camera.position.set(
    timelineStart + progress * (timeline.length - 1) * 1.75,
    0.35 + Math.sin(progress * Math.PI) * 0.28,
    width < 700 ? 8.5 : 8,
  );
  camera.lookAt(camera.position.x, -0.1, 0);
  markerRefs.current.forEach((marker, index) => {
    if (!marker) return;
    const closeness = Math.max(
      0,
      1 - Math.abs(index / (timeline.length - 1) - progress) * 4,
    );
    marker.material.emissiveIntensity = 0.16 + closeness * 1.8;
    marker.scale.setScalar(1 + closeness * 0.22);
  });
  invalidate();
}

function SceneScrollRig({
  scene,
  root,
  markerRefs,
  active,
  reducedMotion,
  onProgress,
}) {
  const { camera, invalidate, size } = useThree();

  useEffect(() => {
    if (!active || reducedMotion || scene === "loader") return undefined;
    const isTimeline = scene === "timeline";
    const triggerId = isTimeline
      ? "timeline-3d-story"
      : scene === "legacy"
        ? "closing"
        : scene === "hero"
          ? "hero"
          : scene;
    const triggerElement = document.getElementById(triggerId);
    if (!triggerElement || !root.current) return undefined;
    const timelineStart = -((timeline.length - 1) * 1.75) / 2;
    const rootNode = root.current;

    if (isTimeline) {
      const syncTimeline = (progress) =>
        applyTimelineScrollProgress({
          progress,
          rootNode,
          camera,
          markerRefs,
          timelineStart,
          width: size.width,
          onProgress,
          invalidate,
        });

      const onTimelineProgress = (event) => {
        syncTimeline(event.detail);
      };

      triggerElement.addEventListener(
        "timeline-scroll-progress",
        onTimelineProgress,
      );
      syncTimeline(ScrollTrigger.getById("timeline-3d-story")?.progress ?? 0);
      return () => {
        triggerElement.removeEventListener(
          "timeline-scroll-progress",
          onTimelineProgress,
        );
      };
    }

    const scrollTrigger = ScrollTrigger.create({
      trigger: triggerElement,
      start: "top bottom",
      end: "bottom top",
      scrub: false,
      onUpdate: (self) => {
        const progress = self.progress;
        onProgress?.(progress);
        rootNode.rotation.y = (progress - 0.5) * 0.34;
        rootNode.rotation.x = Math.sin(progress * Math.PI * 2) * 0.035;
        rootNode.position.y = Math.sin(progress * Math.PI * 2) * 0.08;
        rootNode.position.z = Math.cos(progress * Math.PI * 2) * 0.14;
        camera.position.set(
          Math.sin(progress * Math.PI * 2) * 0.16,
          0.15 + Math.cos(progress * Math.PI * 2) * 0.1,
          size.width < 700 ? 8.5 : 7.8,
        );
        camera.lookAt(0, 0, 0);
        invalidate();
      },
    });

    const pointerMove = (event) => {
      if (event.pointerType !== "mouse" || scene !== "hero") return;
      const bounds = triggerElement.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.22;
      const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.16;
      camera.position.x = x;
      camera.position.y = -y;
      camera.lookAt(0, 0, 0);
      invalidate();
    };

    if (scene === "hero")
      triggerElement.addEventListener("pointermove", pointerMove);
    return () => {
      scrollTrigger.kill();
      if (scene === "hero")
        triggerElement.removeEventListener("pointermove", pointerMove);
    };
  }, [
    active,
    camera,
    invalidate,
    markerRefs,
    onProgress,
    reducedMotion,
    root,
    scene,
    size.width,
  ]);

  return null;
}

function SceneRoot({ scene, reducedMotion, active, onProgress, onReady }) {
  return (
    <Suspense fallback={null}>
      <SceneComposition
        scene={scene}
        reducedMotion={reducedMotion}
        active={active}
        onProgress={onProgress}
        onReady={onReady}
      />
    </Suspense>
  );
}

export default function MuseumSceneCanvas({
  scene,
  active,
  reducedMotion,
  onProgress,
  onReady,
}) {
  const [quality] = useState(() => {
    if (typeof window === "undefined") return "high";
    const lowPower =
      window.matchMedia("(pointer: coarse)").matches ||
      (navigator.hardwareConcurrency || 8) <= 4;
    return lowPower ? "low" : "high";
  });

  return (
    <Canvas
      className="museum-scene-canvas"
      camera={{ position: [0, 0, 7.8], fov: 40, near: 0.1, far: 60 }}
      dpr={quality === "low" ? [1, 1.15] : [1, 1.5]}
      frameloop={active ? "demand" : "never"}
      gl={{
        alpha: true,
        antialias: quality === "high",
        powerPreference: "low-power",
        preserveDrawingBuffer: false,
      }}
      fallback={null}
      aria-hidden="true"
      tabIndex={-1}
    >
      <SceneRoot
        scene={scene}
        reducedMotion={reducedMotion}
        active={active}
        onProgress={onProgress}
        onReady={onReady}
      />
    </Canvas>
  );
}
