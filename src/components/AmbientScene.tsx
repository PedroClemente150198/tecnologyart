import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Mesh } from "three";

export function AmbientScene() {
  return (
    <div className="ambient">
      <Canvas camera={{ position: [0, 0, 6], fov: 55 }}>
        <color attach="background" args={["#06111f"]} />
        <ambientLight intensity={0.45} />
        <pointLight position={[4, 3, 4]} intensity={5} color="#5eead4" />
        <pointLight position={[-4, -2, 3]} intensity={3} color="#f97316" />
        <RotatingCore />
      </Canvas>
    </div>
  );
}

function RotatingCore() {
  const ref = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.18;
    ref.current.rotation.y += delta * 0.24;
  });

  return (
    <mesh ref={ref} position={[0, 0, 0]}>
      <icosahedronGeometry args={[2.15, 1]} />
      <meshStandardMaterial color="#164e63" wireframe emissive="#0f766e" emissiveIntensity={0.55} />
    </mesh>
  );
}
