import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line, Sphere } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/**
 * Signature moment — a glowing 3D route:
 *   waypoint nodes float in space, connected by a soft curve.
 *   A "parcel" pulse travels the route on loop.
 *   Camera parallax follows the cursor; scroll pulls the camera deeper in.
 */

const BG = "#0A0A18"; // deep midnight indigo, matches --ink

function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const vh = window.innerHeight;
      setP(Math.min(1, Math.max(0, window.scrollY / (vh * 1.1))));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return p;
}

const WAYPOINTS: THREE.Vector3[] = [
  new THREE.Vector3(-5.2, -0.8, -1.2),
  new THREE.Vector3(-3.4,  0.6,  0.4),
  new THREE.Vector3(-1.6, -0.4,  1.8),
  new THREE.Vector3( 0.2,  0.9,  0.6),
  new THREE.Vector3( 1.9, -0.2, -0.9),
  new THREE.Vector3( 3.6,  0.4,  0.5),
  new THREE.Vector3( 5.3, -0.5, -0.4),
];

function Route({ progress }: { progress: number }) {
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(WAYPOINTS, false, "catmullrom", 0.25),
    []
  );
  const points = useMemo(() => curve.getPoints(240), [curve]);

  const pulseRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const trailRef = useRef<THREE.Points>(null);

  // trailing dots
  const trailGeom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const arr = new Float32Array(60 * 3);
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);

  useFrame((state) => {
    const t = (state.clock.elapsedTime * 0.06) % 1;
    const pos = curve.getPointAt(t);
    if (pulseRef.current) pulseRef.current.position.copy(pos);
    if (glowRef.current) {
      glowRef.current.position.copy(pos);
      const s = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.15;
      glowRef.current.scale.setScalar(s);
    }
    // trail
    if (trailRef.current) {
      const attr = trailRef.current.geometry.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < 60; i++) {
        const tt = (t - i * 0.002 + 1) % 1;
        const p = curve.getPointAt(tt);
        attr.setXYZ(i, p.x, p.y, p.z);
      }
      attr.needsUpdate = true;
    }
  });

  return (
    <group rotation={[0, progress * 0.4, 0]}>
      {/* main line */}
      <Line
        points={points}
        color="#C9FF3D"
        lineWidth={1.4}
        transparent
        opacity={0.55}
      />
      {/* subtle ghost line for depth */}
      <Line
        points={points}
        color="#F4F4F0"
        lineWidth={0.6}
        transparent
        opacity={0.08}
      />

      {/* Waypoints */}
      {WAYPOINTS.map((w, i) => (
        <Waypoint key={i} position={w} index={i} total={WAYPOINTS.length} />
      ))}

      {/* trailing dots */}
      <points ref={trailRef} geometry={trailGeom}>
        <pointsMaterial
          size={0.045}
          color="#C9FF3D"
          transparent
          opacity={0.55}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Traveling parcel */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.28, 24, 24]} />
        <meshBasicMaterial color="#C9FF3D" transparent opacity={0.18} />
      </mesh>
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.11, 24, 24]} />
        <meshBasicMaterial color="#F4F4F0" />
      </mesh>
    </group>
  );
}

function Waypoint({ position, index, total }: { position: THREE.Vector3; index: number; total: number }) {
  const ref = useRef<THREE.Group>(null);
  const isHub = index === 0 || index === total - 1;
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime + index * 0.9;
    ref.current.position.y = position.y + Math.sin(t * 0.6) * 0.04;
    ref.current.rotation.y = t * 0.2;
  });
  return (
    <group ref={ref} position={position}>
      <Sphere args={[isHub ? 0.13 : 0.075, 20, 20]}>
        <meshBasicMaterial color={isHub ? "#FF5F5F" : "#F4F4F0"} />
      </Sphere>
      <Sphere args={[isHub ? 0.36 : 0.22, 20, 20]}>
        <meshBasicMaterial color={isHub ? "#FF5F5F" : "#C9FF3D"} transparent opacity={isHub ? 0.16 : 0.1} />
      </Sphere>
      {/* thin vertical guide */}
      <mesh position={[0, -position.y / 2 - 1.4, 0]}>
        <boxGeometry args={[0.005, Math.abs(position.y) + 2.8, 0.005]} />
        <meshBasicMaterial color="#F4F4F0" transparent opacity={0.08} />
      </mesh>
    </group>
  );
}

function GridFloor() {
  const size = 24;
  const divisions = 24;
  const grid = useMemo(() => {
    const g = new THREE.GridHelper(size, divisions, "#F4F4F0", "#F4F4F0");
    (g.material as THREE.Material).transparent = true;
    (g.material as THREE.Material).opacity = 0.08;
    return g;
  }, []);
  return <primitive object={grid} position={[0, -2.2, 0]} />;
}

function Rig({ progress }: { progress: number }) {
  const { camera, pointer } = useThree();
  useFrame(() => {
    const targetX = pointer.x * 0.9;
    const targetY = 0.4 + pointer.y * 0.5 - progress * 0.6;
    const targetZ = 7.2 - progress * 1.8;
    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (targetY - camera.position.y) * 0.05;
    camera.position.z += (targetZ - camera.position.z) * 0.05;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export function HeroScene() {
  const progress = useScrollProgress();
  const [reduced, setReduced] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const mq = window.matchMedia("(max-width: 767px)");
    const upd = () => setMobile(mq.matches);
    upd();
    mq.addEventListener("change", upd);
    return () => mq.removeEventListener("change", upd);
  }, []);

  if (mobile || reduced) {
    return <StaticFallback />;
  }

  return (
    <div className="absolute inset-0">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.4, 7.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={[BG]} />
        <fog attach="fog" args={[BG, 6, 16]} />
        <GridFloor />
        <Route progress={progress} />
        <Rig progress={progress} />
      </Canvas>

      {/* Vignette + top/bottom fade so text sits on the scene */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_35%,_#0A0A18_85%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-ink to-transparent" />
    </div>
  );
}

function StaticFallback() {
  // SVG route rendering — high fidelity, no WebGL.
  const nodes = [
    { x: 8,  y: 70, hub: true },
    { x: 22, y: 40 },
    { x: 36, y: 62 },
    { x: 50, y: 30 },
    { x: 64, y: 55 },
    { x: 78, y: 35 },
    { x: 92, y: 60, hub: true },
  ];
  const path = `M ${nodes[0].x} ${nodes[0].y} ` +
    nodes.slice(1).map((n, i) => {
      const p = nodes[i];
      const cx = (p.x + n.x) / 2;
      return `Q ${cx} ${p.y}, ${n.x} ${n.y}`;
    }).join(" ");

  return (
    <div className="absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <defs>
          <filter id="glow"><feGaussianBlur stdDeviation="0.6" /></filter>
        </defs>
        <path d={path} fill="none" stroke="#C9FF3D" strokeWidth="0.35" opacity="0.7" filter="url(#glow)" />
        <path d={path} fill="none" stroke="#C9FF3D" strokeWidth="0.15" opacity="0.9" />
        {nodes.map((n, i) => (
          <g key={i}>
            <circle cx={n.x} cy={n.y} r={n.hub ? 1.6 : 0.9} fill={n.hub ? "#FF5F5F" : "#C9FF3D"} opacity="0.25" />
            <circle cx={n.x} cy={n.y} r={n.hub ? 0.7 : 0.35} fill={n.hub ? "#FF5F5F" : "#F4F4F0"} />
          </g>
        ))}
      </svg>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_#0A0A18_85%)]" />
    </div>
  );
}
