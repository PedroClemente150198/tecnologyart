import { useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils, type Group } from "three";

const SKIN = "#c98e69";
const SUIT = "#dce9ee";
const DARK = "#172b40";
type Point = [number, number, number];

function Shape({ position, scale, color }: { position: Point; scale: Point; color: string }) {
  return (
    <mesh position={position} scale={scale}>
      <sphereGeometry args={[1, 16, 12]} />
      <meshStandardMaterial color={color} roughness={0.75} />
    </mesh>
  );
}

function Limb({ length, radius, color }: { length: number; radius: number; color: string }) {
  return (
    <mesh position={[0, -length / 2, 0]}>
      <capsuleGeometry args={[radius, length - radius * 2, 6, 12]} />
      <meshStandardMaterial color={color} roughness={0.7} />
    </mesh>
  );
}

function Hand({ side }: { side: number }) {
  return (
    <group position={[0, -0.285, 0]}>
      <Shape position={[0, -0.045, 0]} scale={[0.048, 0.065, 0.029]} color={SKIN} />
      {[0.065, 0.085, 0.078, 0.058].map((length, index) => (
        <group
          key={index}
          position={[(index - 1.5) * 0.025 * side, -0.09, 0.003]}
          rotation={[0.14, 0, (index - 1.5) * 0.07 * side]}
        >
          <Limb length={length} radius={0.0105} color={SKIN} />
          <Shape position={[0, -length + 0.005, 0.008]} scale={[0.01, 0.014, 0.012]} color={SKIN} />
        </group>
      ))}
      <group position={[-side * 0.042, -0.035, 0.015]} rotation={[-0.3, 0, -side * 0.65]}>
        <Limb length={0.062} radius={0.016} color={SKIN} />
      </group>
    </group>
  );
}

function Shoe() {
  return (
    <group position={[0, -0.35, 0]}>
      <Shape position={[0, -0.012, 0]} scale={[0.073, 0.095, 0.075]} color={DARK} />
      <Shape position={[0, -0.065, 0.065]} scale={[0.087, 0.065, 0.155]} color={DARK} />
      <Shape position={[0, -0.102, 0.065]} scale={[0.09, 0.025, 0.158]} color={SUIT} />
      <Shape position={[0, -0.044, 0.16]} scale={[0.077, 0.042, 0.055]} color="#314b60" />
      {[0.04, 0.075, 0.11].map((z) => (
        <mesh key={z} position={[0, -0.006, z]} rotation={[-0.15, 0, 0]}>
          <boxGeometry args={[0.09, 0.009, 0.012]} />
          <meshStandardMaterial color="#91dcd8" />
        </mesh>
      ))}
    </group>
  );
}

export function PlayerAvatar({ motion }: { motion: MutableRefObject<number> }) {
  const body = useRef<Group>(null);
  const leftArm = useRef<Group>(null);
  const rightArm = useRef<Group>(null);
  const leftLeg = useRef<Group>(null);
  const rightLeg = useRef<Group>(null);
  const leftKnee = useRef<Group>(null);
  const rightKnee = useRef<Group>(null);
  const phase = useRef(0);
  const activity = useRef(0);

  useFrame(({ clock }, delta) => {
    activity.current = MathUtils.damp(activity.current, motion.current, 10, delta);
    const amount = activity.current;
    phase.current += delta * (motion.current > 1 ? 11 : 7);
    const swing = Math.sin(phase.current) * 0.55 * amount;
    if (leftLeg.current) leftLeg.current.rotation.x = swing;
    if (rightLeg.current) rightLeg.current.rotation.x = -swing;
    if (leftArm.current) leftArm.current.rotation.x = -swing * 0.75;
    if (rightArm.current) rightArm.current.rotation.x = swing * 0.75;
    if (leftKnee.current) leftKnee.current.rotation.x = -Math.max(0, Math.cos(phase.current)) * 0.65 * amount;
    if (rightKnee.current) rightKnee.current.rotation.x = -Math.max(0, -Math.cos(phase.current)) * 0.65 * amount;
    if (body.current) {
      body.current.position.y = Math.abs(Math.sin(phase.current)) * 0.025 * amount;
      body.current.rotation.z = Math.sin(clock.elapsedTime * 1.7) * 0.008 + swing * 0.025;
    }
  });

  return (
    <group ref={body}>
      <Shape position={[0, 0.9, 0]} scale={[0.18, 0.16, 0.115]} color={DARK} />
      <Shape position={[0, 1.13, 0]} scale={[0.215, 0.27, 0.125]} color={SUIT} />
      <Shape position={[0, 1.01, 0]} scale={[0.165, 0.13, 0.12]} color={SUIT} />
      <mesh position={[0, 1.17, 0.125]}>
        <boxGeometry args={[0.018, 0.3, 0.012]} />
        <meshStandardMaterial color={DARK} />
      </mesh>
      <mesh position={[-0.105, 1.24, 0.115]}>
        <boxGeometry args={[0.065, 0.028, 0.015]} />
        <meshStandardMaterial color="#5eead4" emissive="#14b8a6" emissiveIntensity={0.45} />
      </mesh>
      <Shape position={[0, 1.405, 0]} scale={[0.065, 0.09, 0.065]} color={SKIN} />
      <Shape position={[0, 1.59, 0.01]} scale={[0.135, 0.18, 0.12]} color={SKIN} />
      <Shape position={[0, 1.51, 0.045]} scale={[0.102, 0.095, 0.095]} color={SKIN} />
      <Shape position={[0, 1.685, -0.018]} scale={[0.139, 0.095, 0.125]} color="#292327" />
      <Shape position={[0, 1.6, -0.075]} scale={[0.13, 0.13, 0.06]} color="#292327" />
      {[-1, 1].map((side) => (
        <group key={side}>
          <Shape position={[side * 0.133, 1.58, 0]} scale={[0.025, 0.044, 0.029]} color={SKIN} />
          <Shape position={[side * 0.049, 1.615, 0.113]} scale={[0.028, 0.018, 0.012]} color="#f8f4ec" />
          <Shape position={[side * 0.049, 1.615, 0.124]} scale={[0.011, 0.013, 0.006]} color="#252e37" />
          <Shape position={[side * 0.05, 1.648, 0.111]} scale={[0.031, 0.007, 0.01]} color="#292327" />
          <group ref={side === -1 ? leftArm : rightArm} position={[side * 0.235, 1.31, 0]} rotation={[0, 0, side * 0.12]}>
            <Shape position={[0, -0.025, 0]} scale={[0.09, 0.095, 0.09]} color={SUIT} />
            <Limb length={0.28} radius={0.067} color={SUIT} />
            <group position={[0, -0.28, 0]} rotation={[-0.12, 0, 0]}>
              <Shape position={[0, 0, 0]} scale={[0.058, 0.06, 0.058]} color={DARK} />
              <Limb length={0.265} radius={0.052} color={SUIT} />
              <Shape position={[0, -0.25, 0]} scale={[0.048, 0.033, 0.048]} color={DARK} />
              <Hand side={side} />
            </group>
          </group>
          <group ref={side === -1 ? leftLeg : rightLeg} position={[side * 0.108, 0.88, 0]}>
            <Limb length={0.39} radius={0.085} color={DARK} />
            <group ref={side === -1 ? leftKnee : rightKnee} position={[0, -0.39, 0]}>
              <Shape position={[0, 0, 0.014]} scale={[0.072, 0.075, 0.073]} color="#314b60" />
              <Limb length={0.35} radius={0.064} color={DARK} />
              <Shoe />
            </group>
          </group>
        </group>
      ))}
      <Shape position={[0, 1.58, 0.126]} scale={[0.023, 0.034, 0.032]} color={SKIN} />
      <Shape position={[0, 1.525, 0.131]} scale={[0.033, 0.006, 0.005]} color="#825148" />
    </group>
  );
}
