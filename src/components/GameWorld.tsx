import { Canvas, useFrame } from "@react-three/fiber";
import { useCallback, useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import type { Group, Mesh } from "three";
import {
  AdditiveBlending,
  BufferGeometry,
  CanvasTexture,
  Color,
  Float32BufferAttribute,
  MathUtils,
  Vector3
} from "three";
import { zones } from "../data/content";
import { sectionLabels, useExperience, type SectionId } from "../store/experience";
import { playDigitalSound } from "../utils/digitalAudio";
import { PlayerAvatar } from "./PlayerAvatar";

type CameraState = {
  yaw: number;
  pitch: number;
  distance: number;
};

type KeyState = Record<string, boolean>;

const WORLD_LIMIT = 5.6;

export function GameWorld() {
  const activeSection = useExperience((state) => state.activeSection);
  const setActiveSection = useExperience((state) => state.setActiveSection);
  const soundEnabled = useExperience((state) => state.soundEnabled);
  const [cameraState, setCameraState] = useState<CameraState>({ yaw: 0, pitch: 0.45, distance: 6.4 });
  const keys = useRef<KeyState>({});
  const drag = useRef({ active: false, x: 0, y: 0 });
  const nearestSection = useRef<SectionId>("intro");

  const selectSection = useCallback(
    (section: SectionId) => {
      setActiveSection(section);
      playDigitalSound(soundEnabled);
    },
    [setActiveSection, soundEnabled]
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      keys.current[event.code] = true;
      const index = Number(event.key) - 1;
      if (index >= 0 && index < zones.length) selectSection(zones[index].id);
      if (event.code === "KeyE" || event.code === "Enter") selectSection(nearestSection.current);
    };
    const handleKeyUp = (event: KeyboardEvent) => {
      keys.current[event.code] = false;
    };
    const clearKeys = () => { keys.current = {}; };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", clearKeys);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", clearKeys);
    };
  }, [selectSection]);

  return (
    <div
      className="game-host"
      onPointerDown={(event) => {
        drag.current = { active: true, x: event.clientX, y: event.clientY };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!drag.current.active) return;
        const dx = event.clientX - drag.current.x;
        const dy = event.clientY - drag.current.y;
        drag.current = { active: true, x: event.clientX, y: event.clientY };
        setCameraState((state) => ({
          ...state,
          yaw: state.yaw - dx * 0.006,
          pitch: MathUtils.clamp(state.pitch + dy * 0.0035, 0.18, 0.92)
        }));
      }}
      onPointerUp={(event) => {
        drag.current.active = false;
        event.currentTarget.releasePointerCapture(event.pointerId);
      }}
      onWheel={(event) => {
        setCameraState((state) => ({
          ...state,
          distance: MathUtils.clamp(state.distance + event.deltaY * 0.0035, 4.8, 9.2)
        }));
      }}
    >
      <Canvas fallback={<div className="scene-loading">Tu dispositivo no admite 3D. Usa el botón «Vista profesional» para ver el portafolio.</div>} camera={{ position: [0, 4.2, 6.2], fov: 50 }} dpr={[1, 1.8]}>
        <color attach="background" args={["#050b16"]} />
        <fog attach="fog" args={["#050b16", 8, 24]} />
        <ambientLight intensity={0.46} />
        <hemisphereLight args={["#7dd3fc", "#0f172a", 0.9]} />
        <directionalLight position={[5, 8, 5]} intensity={2.5} color="#dffcff" />
        <pointLight position={[-5, 3, -3]} intensity={4.2} color="#f97316" />
        <pointLight position={[4, 3, 4]} intensity={3.4} color="#5eead4" />
        <Starfield />
        <WorldFloor />
        <CityTowers />
        <EnergyRails />
        <Core />
        {zones.map((zone, index) => (
          <Portal
            active={zone.id === activeSection}
            color={zone.color}
            index={index + 1}
            key={zone.id}
            position={zone.position}
            section={zone.id}
            onSelect={() => selectSection(zone.id)}
          />
        ))}
        <ThirdPersonController
          activeSection={activeSection}
          cameraState={cameraState}
          keys={keys}
          onNearestSectionChange={(section) => {
            nearestSection.current = section;
          }}
          onSectionEnter={selectSection}
        />
      </Canvas>
      <div className="scene-status">
        <span>{sectionLabels[activeSection]}</span>
        <strong className="desktop-instructions">WASD mover · Shift correr · arrastra para mirar · E activar</strong>
        <strong className="touch-instructions">Usa las flechas para moverte y arrastra para mirar. También puedes usar el menú.</strong>
      </div>
      <div className="touch-controls" role="group" aria-label="Mover el avatar">
        {([
          ["KeyW", "↑", "Avanzar"], ["KeyA", "←", "Mover a la izquierda"],
          ["KeyS", "↓", "Retroceder"], ["KeyD", "→", "Mover a la derecha"]
        ] as const).map(([code, symbol, label]) => (
          <button key={code} aria-label={label}
            onPointerDown={(event) => {
              event.stopPropagation();
              event.currentTarget.setPointerCapture(event.pointerId);
              keys.current[code] = true;
            }}
            onPointerMove={(event) => event.stopPropagation()}
            onPointerUp={(event) => { event.stopPropagation(); keys.current[code] = false; }}
            onPointerCancel={() => { keys.current[code] = false; }}
            onLostPointerCapture={() => { keys.current[code] = false; }}
            onKeyDown={(event) => { if (event.key === " " || event.key === "Enter") { event.preventDefault(); event.stopPropagation(); keys.current[code] = true; } }}
            onKeyUp={(event) => { if (event.key === " " || event.key === "Enter") { event.stopPropagation(); keys.current[code] = false; } }}
            onBlur={() => { keys.current[code] = false; }}
          >{symbol}</button>
        ))}
      </div>
      <div
        className="scene-legend"
        onPointerDown={(event) => event.stopPropagation()}
        onPointerMove={(event) => event.stopPropagation()}
      >
        {zones.map((zone, index) => (
          <button
            key={zone.id}
            className={activeSection === zone.id ? "scene-pill active" : "scene-pill"}
            onClick={() => selectSection(zone.id)}
          >
            <span>{index + 1}</span>
            {sectionLabels[zone.id]}
          </button>
        ))}
      </div>
    </div>
  );
}

function ThirdPersonController({
  activeSection,
  cameraState,
  keys,
  onNearestSectionChange,
  onSectionEnter
}: {
  activeSection: SectionId;
  cameraState: CameraState;
  keys: MutableRefObject<KeyState>;
  onNearestSectionChange: (section: SectionId) => void;
  onSectionEnter: (section: SectionId) => void;
}) {
  const player = useRef<Group>(null);
  const motion = useRef(0);
  const target = useRef(new Vector3(0, 0, 1.1));
  const lastSection = useRef<SectionId>(activeSection);

  useFrame(({ camera }, delta) => {
    if (!player.current) return;

    const forwardInput = (keys.current.KeyW || keys.current.ArrowUp ? 1 : 0) -
      (keys.current.KeyS || keys.current.ArrowDown ? 1 : 0);
    const sideInput = (keys.current.KeyD || keys.current.ArrowRight ? 1 : 0) -
      (keys.current.KeyA || keys.current.ArrowLeft ? 1 : 0);
    const moving = forwardInput !== 0 || sideInput !== 0;
    const speed = keys.current.ShiftLeft || keys.current.ShiftRight ? 4.1 : 2.45;
    motion.current = moving ? (speed > 3 ? 1.35 : 1) : 0;

    if (moving) {
      const forward = new Vector3(Math.sin(cameraState.yaw), 0, Math.cos(cameraState.yaw)).normalize();
      const right = new Vector3(-forward.z, 0, forward.x).normalize();
      const direction = forward.multiplyScalar(forwardInput).add(right.multiplyScalar(sideInput)).normalize();
      target.current.addScaledVector(direction, speed * delta);
      target.current.x = MathUtils.clamp(target.current.x, -WORLD_LIMIT, WORLD_LIMIT);
      target.current.z = MathUtils.clamp(target.current.z, -WORLD_LIMIT, WORLD_LIMIT);
      player.current.rotation.y = Math.atan2(direction.x, direction.z);
    }

    player.current.position.lerp(target.current, 1 - Math.exp(-delta * 14));

    const nearest = zones.reduce(
      (best, zone) => {
        const distance = Math.hypot(target.current.x - zone.position[0], target.current.z - zone.position[2]);
        return distance < best.distance ? { id: zone.id, distance } : best;
      },
      { id: "intro" as SectionId, distance: Number.POSITIVE_INFINITY }
    );

    onNearestSectionChange(nearest.id);
    if (nearest.distance < 1.15 && nearest.id !== lastSection.current) {
      lastSection.current = nearest.id;
      onSectionEnter(nearest.id);
    }

    const planar = Math.cos(cameraState.pitch) * cameraState.distance;
    const cameraTarget = new Vector3(
      target.current.x - Math.sin(cameraState.yaw) * planar,
      1.05 + Math.sin(cameraState.pitch) * cameraState.distance,
      target.current.z - Math.cos(cameraState.yaw) * planar
    );
    const lookAt = new Vector3(target.current.x, 1.15, target.current.z);
    camera.position.lerp(cameraTarget, 1 - Math.exp(-delta * 7));
    camera.lookAt(lookAt);
  });

  return (
    <group ref={player} position={[0, 0, 1.1]}>
      <PlayerAvatar motion={motion} />
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.42, 0.54, 42]} />
        <meshBasicMaterial color="#5eead4" transparent opacity={0.5} />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.34, 42]} />
        <meshBasicMaterial color="#5eead4" transparent opacity={0.1} />
      </mesh>
      <PlayerName />
    </group>
  );
}

function PlayerName() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 128;
    const context = canvas.getContext("2d");

    if (context) {
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "rgba(5, 11, 22, 0.62)";
      context.strokeStyle = "rgba(94, 234, 212, 0.88)";
      context.lineWidth = 4;
      context.roundRect(36, 26, 440, 72, 18);
      context.fill();
      context.stroke();
      context.font = "800 34px Arial";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillStyle = "#eaffff";
      context.fillText("PEDRO CLEMENTE", 256, 54);
      context.font = "700 18px Arial";
      context.fillStyle = "#7dd3fc";
      context.fillText("FULL STACK DEVELOPER", 256, 82);
    }

    const nextTexture = new CanvasTexture(canvas);
    nextTexture.needsUpdate = true;
    return nextTexture;
  }, []);

  return (
    <sprite position={[0, 2.13, 0]} scale={[2.05, 0.52, 1]}>
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  );
}

function Starfield() {
  const geometry = useMemo(() => {
    const points: number[] = [];
    for (let index = 0; index < 420; index += 1) {
      const radius = 9 + Math.random() * 9;
      const angle = Math.random() * Math.PI * 2;
      points.push(Math.cos(angle) * radius, 2 + Math.random() * 8, Math.sin(angle) * radius);
    }
    const nextGeometry = new BufferGeometry();
    nextGeometry.setAttribute("position", new Float32BufferAttribute(points, 3));
    return nextGeometry;
  }, []);

  return (
    <points geometry={geometry}>
      <pointsMaterial color="#dffcff" size={0.035} transparent opacity={0.62} blending={AdditiveBlending} />
    </points>
  );
}

function WorldFloor() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <circleGeometry args={[6.45, 128]} />
        <meshStandardMaterial color="#071827" roughness={0.52} metalness={0.22} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[1.18, 6.18, 128]} />
        <meshStandardMaterial color="#0e7490" emissive="#083344" emissiveIntensity={0.35} wireframe />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
        <ringGeometry args={[6.18, 6.38, 128]} />
        <meshStandardMaterial color="#5eead4" emissive="#14b8a6" emissiveIntensity={0.58} />
      </mesh>
    </group>
  );
}

function CityTowers() {
  const towers = useMemo(
    () =>
      Array.from({ length: 46 }, (_, index) => {
        const angle = (index / 46) * Math.PI * 2;
        const radius = 4.55 + (index % 5) * 0.24;
        const height = 0.45 + ((index * 19) % 12) * 0.12;
        return {
          color: index % 3 === 0 ? "#164e63" : index % 3 === 1 ? "#312e81" : "#7c2d12",
          height,
          position: [Math.cos(angle) * radius, height / 2, Math.sin(angle) * radius] as [number, number, number],
          rotation: angle
        };
      }),
    []
  );

  return (
    <group>
      {towers.map((tower, index) => (
        <mesh key={index} position={tower.position} rotation={[0, tower.rotation, 0]}>
          <boxGeometry args={[0.26, tower.height, 0.26]} />
          <meshStandardMaterial color={tower.color} emissive={tower.color} emissiveIntensity={0.18} metalness={0.35} />
        </mesh>
      ))}
    </group>
  );
}

function EnergyRails() {
  return (
    <group>
      {zones.slice(1).map((zone) => (
        <mesh
          key={zone.id}
          position={[zone.position[0] / 2, 0.055, zone.position[2] / 2]}
          rotation={[0, Math.atan2(zone.position[0], zone.position[2]), 0]}
        >
          <boxGeometry args={[0.045, 0.035, Math.hypot(zone.position[0], zone.position[2])]} />
          <meshStandardMaterial color={zone.color} emissive={zone.color} emissiveIntensity={0.85} />
        </mesh>
      ))}
    </group>
  );
}

function Core() {
  const ref = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.45;
    ref.current.rotation.x += delta * 0.16;
  });

  return (
    <group position={[0, 1.15, 0]}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[0.76, 1]} />
        <meshStandardMaterial color="#5eead4" emissive="#14b8a6" emissiveIntensity={1.35} wireframe />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.1, 48, 48]} />
        <meshBasicMaterial color="#5eead4" transparent opacity={0.075} />
      </mesh>
    </group>
  );
}

function Portal({
  active,
  color,
  index,
  onSelect,
  position,
  section
}: {
  active: boolean;
  color: string;
  index: number;
  onSelect: () => void;
  position: [number, number, number];
  section: SectionId;
}) {
  const group = useRef<Group>(null);
  const ring = useRef<Mesh>(null);
  const colorValue = useMemo(() => new Color(color), [color]);

  useFrame((_, delta) => {
    if (!group.current || !ring.current) return;
    group.current.position.y = position[1] + Math.sin(Date.now() * 0.0014 + index) * 0.08;
    ring.current.rotation.z += delta * (active ? 1.25 : 0.45);
    const scale = MathUtils.lerp(group.current.scale.x, active ? 1.2 : 1, 0.08);
    group.current.scale.setScalar(scale);
  });

  return (
    <group ref={group} position={position} onClick={onSelect}>
      <mesh position={[0, -0.34, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.78, 0.94, 0.2, 56]} />
        <meshStandardMaterial color="#0f2437" emissive={color} emissiveIntensity={active ? 0.38 : 0.14} />
      </mesh>
      <mesh position={[0, -0.21, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.38, 0.86, 72]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={active ? 1.15 : 0.45} wireframe />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.66, 0.03, 14, 72]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={active ? 2 : 0.9} />
      </mesh>
      <mesh>
        <octahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={colorValue}
          emissiveIntensity={active ? 1.55 : 0.62}
          metalness={0.22}
          roughness={0.32}
        />
      </mesh>
      <mesh position={[0, 0.78, 0]} rotation={[0, index * 0.4, 0]}>
        <boxGeometry args={[0.18, 0.18, 0.18]} />
        <meshStandardMaterial color="#ffffff" emissive={color} emissiveIntensity={active ? 1.1 : 0.35} />
      </mesh>
      <mesh position={[0, 1.18, 0]}>
        <sphereGeometry args={[0.08, 18, 18]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.8} />
      </mesh>
      <StationMarker index={index} section={section} />
    </group>
  );
}

function StationMarker({ index, section }: { index: number; section: SectionId }) {
  return (
    <group position={[0, 1.58, 0]}>
      <mesh>
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshBasicMaterial color="#eef7fb" />
      </mesh>
      <mesh position={[0, -0.32, 0]}>
        <boxGeometry args={[0.62 + section.length * 0.03, 0.08, 0.04]} />
        <meshBasicMaterial color={index % 2 ? "#5eead4" : "#fdba74"} />
      </mesh>
    </group>
  );
}
