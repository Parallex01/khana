"use client";

import {
  Canvas,
  useFrame,
  useThree,
  type ThreeEvent,
} from "@react-three/fiber";

import { RoundedBox, Billboard, ContactShadows, OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import styles from "./camera-controls.module.css";

import { useEffect, useMemo, useRef, useState } from "react";

import * as THREE from "three";

import type { Ingredient } from "@/types/ingredient";

/* =========================================
   TYPES
========================================= */

type Position = [number, number, number];

interface KitchenCanvasProps {
  ingredients: Ingredient[];
  selected: Ingredient[];
  seasoning: string | null;
  large: boolean;
  onAdd: (id: string) => void;
}

interface DragState {
  id: string;
  origin: Position;
  position: Position;
  returning: boolean;
}

/* =========================================
   CONSTANTS
========================================= */

const BOWL_POSITION: Position = [0, 0, 1.15];

const FOOD_COLORS: Record<string, string[]> = {
  basmati: ["#fff4d7", "#e9d7b0", "#fffaf0"],

  noodles: ["#d99a38", "#f1c26a", "#b87928"],

  paneer: ["#e5a052", "#f5cb90", "#bf692d"],

  chicken: ["#9c421c", "#c66a32", "#e6a264"],

  greens: ["#426c26", "#659936", "#92b54b"],

  onions: ["#9c5424", "#c58237", "#e8ad5e"],

  makhani: ["#bd4118", "#e37a26"],

  chilli: ["#95140b", "#d23219"],

  chaat: ["#886039", "#c1a071"],

  tandoori: ["#a72f13", "#d2672c"],

  herb: ["#527829", "#7fa343"],
};

/* =========================================
   SEEDED RANDOM
========================================= */

function seededRandom(seed: number) {
  let state = seed;

  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;

    return state / 4294967296;
  };
}

/* =========================================
   FOOD GEOMETRY GENERATOR
========================================= */

function createFoodGeometry(id: string) {
  if (id === "noodles") {
    const points = Array.from(
      { length: 20 },
      (_, index) =>
        new THREE.Vector3(
          index * 0.032 - 0.3,

          Math.sin(index * 0.8) * 0.045,

          Math.cos(index * 0.65) * 0.08,
        ),
    );

    return new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(points),
      28,
      0.023,
      6,
      false,
    );
  }

  if (id === "onions") {
    return new THREE.TorusGeometry(0.115, 0.021, 6, 18, Math.PI * 1.6);
  }

  if (id === "paneer") {
    return new THREE.BoxGeometry(0.21, 0.21, 0.21);
  }

  if (id === "greens") {
    const geometry = new THREE.PlaneGeometry(0.28, 0.19, 7, 5);

    const positions = geometry.attributes.position;

    for (let index = 0; index < positions.count; index++) {
      const x = positions.getX(index);
      const y = positions.getY(index);

      positions.setZ(
        index,

        Math.sin(x * 28) * 0.035 + Math.cos(y * 26) * 0.025,
      );
    }

    geometry.computeVertexNormals();

    return geometry;
  }

  if (id === "chicken") {
    const geometry = new THREE.IcosahedronGeometry(0.14, 1);

    const positions = geometry.attributes.position;

    const random = seededRandom(91);

    for (let index = 0; index < positions.count; index++) {
      const scale = 0.85 + random() * 0.3;

      positions.setXYZ(
        index,
        positions.getX(index) * scale,
        positions.getY(index) * scale,
        positions.getZ(index) * scale,
      );
    }

    geometry.computeVertexNormals();

    return geometry;
  }

  return new THREE.SphereGeometry(1, 8, 6);
}

/* =========================================
   PROCEDURAL FOOD
========================================= */

interface FoodProps {
  id: string;
  radius?: number;
  portion?: number;
  animate?: boolean;
}

function Food({ id, radius = 0.65, portion = 1, animate = false }: FoodProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const time = useRef(0);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  const color = useMemo(() => new THREE.Color(), []);

  const geometry = useMemo(() => createFoodGeometry(id), [id]);

  const pieces = useMemo(() => {
    const random = seededRandom(
      id.split("").reduce((sum, character) => sum + character.charCodeAt(0), 0),
    );

    const rice = id === "basmati";
    const noodle = id === "noodles";
    const green = id === "greens";
    const onion = id === "onions";

    const sauce = ["makhani", "chilli", "herb"].includes(id);

    const spice = ["chaat", "tandoori"].includes(id);

    const baseCount = rice
      ? 420
      : noodle
        ? 80
        : green
          ? 65
          : onion
            ? 50
            : spice
              ? 160
              : sauce
                ? 65
                : 34;

    const count = Math.max(1, Math.floor(baseCount * portion));

    const palette = FOOD_COLORS[id] || FOOD_COLORS.basmati;

    return Array.from({ length: count }, () => {
      const angle = random() * Math.PI * 2;

      const distance = Math.sqrt(random()) * radius;

      const x = Math.cos(angle) * distance;

      const z = Math.sin(angle) * distance;

      const y = random() * 0.13 + (1 - distance / radius) * 0.06;

      const size = 0.75 + random() * 0.5;

      let scale: Position = [size, size, size];

      if (rice) {
        scale = [0.052 * size, 0.018 * size, 0.023 * size];
      }

      if (sauce) {
        scale = [0.085 * size, 0.023 * size, 0.07 * size];
      }

      if (spice) {
        scale = [0.012, 0.012, 0.012];
      }

      return {
        x,
        y,
        z,
        scale,

        rotation: [
          green ? -Math.PI / 2 + random() * 0.4 : random() * 0.4,

          random() * Math.PI * 2,

          random() * 0.5,
        ] as Position,

        color: palette[Math.floor(random() * palette.length)],

        delay: random() * 0.35,

        height: 0.7 + random() * 0.8,
      };
    });
  }, [id, radius, portion]);

  useEffect(() => {
    time.current = 0;

    const mesh = meshRef.current;

    if (!mesh) return;

    pieces.forEach((piece, index) => {
      color.set(piece.color);

      mesh.setColorAt(index, color);
    });

    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  }, [pieces, color]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((_, delta) => {
    const mesh = meshRef.current;

    if (!mesh) return;

    time.current += delta;

    pieces.forEach((piece, index) => {
      const elapsed = Math.max(0, time.current - piece.delay);

      const fall = animate
        ? Math.max(0, piece.height - 6.5 * elapsed * elapsed)
        : 0;

      dummy.position.set(piece.x, piece.y + fall, piece.z);

      dummy.rotation.set(
        piece.rotation[0],
        piece.rotation[1],
        piece.rotation[2],
      );

      dummy.scale.set(piece.scale[0], piece.scale[1], piece.scale[2]);

      dummy.updateMatrix();

      mesh.setMatrixAt(index, dummy.matrix);
    });

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, undefined, pieces.length]}
      frustumCulled={false}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial
        roughness={["makhani", "chilli", "herb"].includes(id) ? 0.3 : 0.72}
        metalness={0}
        side={THREE.DoubleSide}
      />
    </instancedMesh>
  );
}

/* =========================================
   CERAMIC BOWL
========================================= */

function CeramicBowl({ large, active }: { large: boolean; active: boolean }) {
  const points = useMemo(
    () =>
      [
        [0, 0.05],
        [0.42, 0.05],
        [0.55, 0.08],
        [0.66, 0.17],
        [0.8, 0.32],
        [0.93, 0.53],
        [1.06, 0.72],
        [1.07, 0.77],
        [1.03, 0.79],
        [0.99, 0.75],
        [0.91, 0.57],
        [0.78, 0.37],
        [0.61, 0.23],
        [0.42, 0.15],
        [0, 0.15],
      ].map(([x, y]) => new THREE.Vector2(x, y)),
    [],
  );

  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ringRef.current) return;

    const scale = active ? 1 + Math.sin(clock.elapsedTime * 5) * 0.025 : 1;

    ringRef.current.scale.setScalar(scale);
  });

  return (
    <group scale={large ? 1.15 : 1}>
      {/* Ceramic body */}

      <mesh castShadow receiveShadow>
        <latheGeometry args={[points, 96]} />

        <meshPhysicalMaterial
          color="#292b2d"
          roughness={0.24}
          metalness={0.03}
          clearcoat={0.9}
          clearcoatRoughness={0.2}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Bowl rim */}

      <mesh position={[0, 0.77, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.045, 0.035, 12, 96]} />

        <meshStandardMaterial
          color={active ? "#ff333b" : "#414447"}
          emissive={active ? "#d10d14" : "#000000"}
          emissiveIntensity={active ? 0.8 : 0}
          roughness={0.3}
        />
      </mesh>

      {/* Foot ring */}

      <mesh position={[0, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.43, 0.045, 10, 64]} />

        <meshStandardMaterial color="#171819" roughness={0.7} />
      </mesh>

      {/* Drop target */}

      {active && (
        <mesh
          ref={ringRef}
          position={[0, 0.015, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[1.18, 1.22, 80]} />

          <meshBasicMaterial color="#ff333b" transparent opacity={0.85} />
        </mesh>
      )}
    </group>
  );
}

/* =========================================
   SERVING SPOON
========================================= */

function ServingSpoon({
  position,
  rotation = [0, 0, 0],
}: {
  position: Position;
  rotation?: Position;
}) {
  return (
    <group position={position} rotation={rotation}>
      {/* Handle */}

      <RoundedBox
        args={[0.075, 0.055, 0.85]}
        radius={0.025}
        position={[0, 0, -0.42]}
        castShadow
      >
        <meshStandardMaterial
          color="#bfc5c8"
          metalness={0.9}
          roughness={0.22}
        />
      </RoundedBox>

      {/* Spoon head */}

      <mesh position={[0, 0, 0.14]} scale={[0.19, 0.055, 0.29]} castShadow>
        <sphereGeometry args={[1, 32, 20]} />

        <meshStandardMaterial
          color="#d6dadd"
          metalness={0.85}
          roughness={0.18}
        />
      </mesh>
    </group>
  );
}

/* =========================================
   INGREDIENT TRAY
========================================= */

interface TrayProps {
  item: Ingredient;
  position: Position;
  selected: boolean;
  dragging: boolean;

  onPick: (
    event: ThreeEvent<PointerEvent>,
    id: string,
    position: Position,
  ) => void;
}

function KitchenLabel({
  text,
  position,
  width = 1.35,
  height = 0.34,
  background = "#141414",
  color = "#ffffff",
}: {
  text: string;
  position: Position;
  width?: number;
  height?: number;
  background?: string;
  color?: string;
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");

    canvas.width = 768;
    canvas.height = 192;

    const context = canvas.getContext("2d");

    if (!context) {
      return new THREE.CanvasTexture(canvas);
    }

    context.clearRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    context.fillStyle = background;

    context.beginPath();
    context.roundRect(
      0,
      0,
      canvas.width,
      canvas.height,
      22
    );
    context.fill();

    context.font = "bold 68px Arial";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = color;

    context.fillText(
      text,
      canvas.width / 2,
      canvas.height / 2,
      canvas.width - 48
    );

    const map = new THREE.CanvasTexture(canvas);

    map.colorSpace = THREE.SRGBColorSpace;
    map.minFilter = THREE.LinearFilter;
    map.magFilter = THREE.LinearFilter;

    return map;
  }, [text, background, color]);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  return (
    <Billboard position={position}>
      <mesh
        renderOrder={100}
        raycast={() => null}
      >
        <planeGeometry args={[width, height]} />

        <meshBasicMaterial
          map={texture}
          transparent
          depthTest={false}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </Billboard>
  );
}

function IngredientTray({
  item,
  position,
  selected,
  dragging,
  onPick,
}: TrayProps) {
  const groupRef = useRef<THREE.Group>(null);

  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    groupRef.current.position.y = THREE.MathUtils.damp(
      groupRef.current.position.y,

      hovered && !dragging ? 0.075 : 0,

      12,

      delta,
    );
  });

  return (
    <group position={position}>
      <group
        ref={groupRef}
        onPointerOver={(event) => {
          event.stopPropagation();

          setHovered(true);
        }}
        onPointerOut={() => {
          setHovered(false);
        }}
        onPointerDown={(event) => {
          event.stopPropagation();

          onPick(event, item.id, position);
        }}
      >
        {/* Tray base */}

        <RoundedBox
          args={[1.86, 0.12, 1.18]}
          radius={0.055}
          position={[0, 0.06, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#939b9f"
            metalness={0.8}
            roughness={0.3}
          />
        </RoundedBox>

        {/* Tray interior */}

        <RoundedBox
          args={[1.68, 0.05, 1]}
          radius={0.045}
          position={[0, 0.135, 0]}
        >
          <meshStandardMaterial
            color="#565d61"
            metalness={0.6}
            roughness={0.42}
          />
        </RoundedBox>

        {/* Front and back walls */}

        {[-0.55, 0.55].map((z) => (
          <RoundedBox
            key={z}
            args={[1.86, 0.25, 0.09]}
            radius={0.035}
            position={[0, 0.2, z]}
            castShadow
          >
            <meshStandardMaterial
              color="#b9c0c4"
              metalness={0.8}
              roughness={0.25}
            />
          </RoundedBox>
        ))}

        {/* Side walls */}

        {[-0.88, 0.88].map((x) => (
          <RoundedBox
            key={x}
            args={[0.09, 0.25, 1.05]}
            radius={0.035}
            position={[x, 0.2, 0]}
            castShadow
          >
            <meshStandardMaterial
              color="#b9c0c4"
              metalness={0.8}
              roughness={0.25}
            />
          </RoundedBox>
        ))}

        {/* Food */}

        <group position={[0, 0.22, 0]} scale={[1, 1, 0.65]}>
          <Food id={item.id} radius={0.67} />
        </group>

        {/* Highlight */}

        <RoundedBox
          args={[1.82, 0.035, 0.065]}
          radius={0.01}
          position={[0, 0.34, 0.56]}
        >
          <meshStandardMaterial
            color={hovered || selected ? "#d10d14" : "#34383b"}
            emissive={hovered ? "#d10d14" : "#000000"}
            emissiveIntensity={hovered ? 0.5 : 0}
          />
        </RoundedBox>

        {/* Ingredient label */}

        <KitchenLabel
          text={`${item.shortName}  ₹${item.price}`}
          position={[
            item.id === "basmati" ? 0.22 : 0,
            0.48,
            0.64
          ]}
          width={1.35}
          height={0.34}
        />
      </group>
    </group>
  );
}

/* =========================================
   DRAGGED FOOD AND SPOON
========================================= */

function DraggedPortion({
  drag,
  onReturnComplete,
}: {
  drag: DragState;
  onReturnComplete: () => void;
}) {
  const ref = useRef<THREE.Group>(null);

  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    if (!ref.current) return;

    const position = drag.returning ? drag.origin : drag.position;

    target.set(position[0], drag.returning ? 0.3 : position[1], position[2]);

    ref.current.position.lerp(target, 1 - Math.exp(-18 * delta));

    ref.current.rotation.z = THREE.MathUtils.damp(
      ref.current.rotation.z,
      drag.returning ? 0 : -0.08,
      10,
      delta,
    );

    if (drag.returning && ref.current.position.distanceTo(target) < 0.035) {
      onReturnComplete();
    }
  });

  return (
    <group ref={ref} position={[drag.origin[0], 0.4, drag.origin[2]]}>
      <ServingSpoon position={[0, 0, 0]} rotation={[0, -0.5, 0]} />

      <group position={[0, 0.1, 0.12]}>
        <Food id={drag.id} radius={0.28} portion={0.24} />
      </group>
    </group>
  );
}

/* =========================================
   CHOPPING BOARD
========================================= */

function ChoppingBoard() {
  return (
    <group position={[-2.85, 0.02, 1.25]}>
      <RoundedBox
        args={[1.55, 0.09, 1.7]}
        radius={0.09}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#9c6840" roughness={0.88} />
      </RoundedBox>

      {Array.from({ length: 9 }, (_, index) => (
        <mesh
          key={index}
          position={[-0.62 + index * 0.155, 0.047, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[0.012, 1.48]} />

          <meshBasicMaterial color="#80522f" transparent opacity={0.35} />
        </mesh>
      ))}

      <ServingSpoon position={[-0.25, 0.1, 0.25]} rotation={[0, 0.45, 0]} />

      <ServingSpoon position={[0.35, 0.1, 0.1]} rotation={[0, -0.3, 0]} />
    </group>
  );
}

/* =========================================
   SAUCE BOTTLE
========================================= */

function SauceBottle({
  position,
  color,
}: {
  position: Position;
  color: string;
}) {
  return (
    <group position={position}>
      <mesh position={[0, 0.32, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.19, 0.58, 32]} />

        <meshPhysicalMaterial color={color} roughness={0.32} clearcoat={0.5} />
      </mesh>

      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.095, 0.15, 0.12, 24]} />

        <meshStandardMaterial color="#242424" />
      </mesh>

      <mesh position={[0, 0.78, 0]}>
        <coneGeometry args={[0.075, 0.2, 24]} />

        <meshStandardMaterial color="#e4e1d8" roughness={0.4} />
      </mesh>

      <mesh position={[0, 0.34, 0]}>
        <cylinderGeometry args={[0.174, 0.18, 0.16, 32]} />

        <meshStandardMaterial color="#efebe1" roughness={0.9} />
      </mesh>
    </group>
  );
}

/* =========================================
   SEASONING STATION
========================================= */

function SeasoningStation() {
  return (
    <group position={[2.9, 0, 1.3]}>
      <RoundedBox args={[1.45, 0.08, 1.1]} radius={0.05} receiveShadow>
        <meshStandardMaterial color="#25282a" roughness={0.7} />
      </RoundedBox>

      <SauceBottle position={[-0.43, 0.05, 0]} color="#a82016" />

      <SauceBottle position={[0, 0.05, 0]} color="#e39b31" />

      <SauceBottle position={[0.43, 0.05, 0]} color="#64832d" />
    </group>
  );
}

/* =========================================
   KITCHEN COUNTER
========================================= */

function KitchenCounter() {
  return (
    <group>
      {/* Stainless steel countertop */}

      <RoundedBox
        args={[9.5, 0.28, 6.2]}
        radius={0.055}
        position={[0, -0.17, -0.35]}
        receiveShadow
      >
        <meshStandardMaterial
          color="#858b8e"
          metalness={0.65}
          roughness={0.38}
        />
      </RoundedBox>

      {/* Counter body */}

      <RoundedBox
        args={[9.3, 1.3, 5.95]}
        radius={0.04}
        position={[0, -0.95, -0.35]}
        castShadow
      >
        <meshStandardMaterial
          color="#242729"
          metalness={0.45}
          roughness={0.55}
        />
      </RoundedBox>

      {/* Rear backsplash */}

      <RoundedBox
        args={[9.5, 0.65, 0.12]}
        radius={0.035}
        position={[0, 0.3, -3.43]}
      >
        <meshStandardMaterial
          color="#777e82"
          metalness={0.65}
          roughness={0.35}
        />
      </RoundedBox>

      {/* Counter front accent */}

      <mesh position={[0, -0.4, 2.635]}>
        <boxGeometry args={[9.25, 0.045, 0.025]} />

        <meshStandardMaterial color="#d10d14" />
      </mesh>
    </group>
  );
}

/* =========================================
   KITCHEN SCENE AND INTERACTION
========================================= */

function KitchenScene({
  ingredients,
  selected,
  seasoning,
  large,
  onAdd,
}: KitchenCanvasProps) {
  const { camera, gl } = useThree();

  const [drag, setDrag] = useState<DragState | null>(null);

  const dragRef = useRef<DragState | null>(null);

  const startPointer = useRef({
    x: 0,
    y: 0,
  });

  const hasMoved = useRef(false);
  const activePointer = useRef<number | null>(null);
  const touches = useRef(new Set<number>());
  const cameraGesture = useRef(false);

  const raycaster = useMemo(() => new THREE.Raycaster(), []);

  const pointer = useMemo(() => new THREE.Vector2(), []);

  const plane = useMemo(
    () => new THREE.Plane(new THREE.Vector3(0, 1, 0), -1.1),
    [],
  );

  const intersection = useMemo(() => new THREE.Vector3(), []);

  function updateDrag(next: DragState | null) {
    dragRef.current = next;

    setDrag(next);
  }

  /* Pick up ingredient */

  function pickIngredient(
    event: ThreeEvent<PointerEvent>,
    id: string,
    origin: Position,
  ) {
    if (dragRef.current || cameraGesture.current) return;

    if (event.nativeEvent.button !== 0) {
      return;
    }

    activePointer.current = event.nativeEvent.pointerId;
    startPointer.current = {
      x: event.nativeEvent.clientX,
      y: event.nativeEvent.clientY,
    };

    hasMoved.current = false;

    updateDrag({
      id,
      origin,

      position: [origin[0], 1.1, origin[2]],

      returning: false,
    });

    gl.domElement.style.cursor = "grabbing";
  }

  /* Global pointer tracking */

  useEffect(() => {
    function handleMove(event: PointerEvent) {
      if (cameraGesture.current || event.pointerId !== activePointer.current) return;
      const current = dragRef.current;

      if (!current || current.returning) {
        return;
      }

      const movement = Math.hypot(
        event.clientX - startPointer.current.x,

        event.clientY - startPointer.current.y,
      );

      if (movement > 6) {
        hasMoved.current = true;
      }

      const rect = gl.domElement.getBoundingClientRect();

      pointer.set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,

        -((event.clientY - rect.top) / rect.height) * 2 + 1,
      );

      raycaster.setFromCamera(pointer, camera);

      const hit = raycaster.ray.intersectPlane(plane, intersection);

      if (!hit) return;

      updateDrag({
        ...current,

        position: [
          THREE.MathUtils.clamp(intersection.x, -4.5, 4.5),

          1.1,

          THREE.MathUtils.clamp(intersection.z, -3, 2.6),
        ],
      });
    }

    function handleRelease(event: PointerEvent) {
      touches.current.delete(event.pointerId);
      if (cameraGesture.current) {
        if (!touches.current.size) cameraGesture.current = false;
        return;
      }
      if (event.pointerId !== activePointer.current) return;
      activePointer.current = null;
      const current = dragRef.current;

      if (!current || current.returning) {
        return;
      }

      gl.domElement.style.cursor = "default";

      const distance = Math.hypot(
        current.position[0] - BOWL_POSITION[0],

        current.position[2] - BOWL_POSITION[2],
      );

      const dropRadius = large ? 1.45 : 1.25;

      /* Click fallback */

      if (!hasMoved.current) {
        onAdd(current.id);

        updateDrag(null);

        return;
      }

      /* Valid drop */

      if (distance < dropRadius) {
        onAdd(current.id);

        updateDrag(null);

        return;
      }

      /* Invalid drop */

      updateDrag({
        ...current,
        returning: true,
      });
    }

    function handleCancel() {
      activePointer.current = null;
      const current = dragRef.current;

      if (!current) return;

      gl.domElement.style.cursor = "default";

      updateDrag({
        ...current,
        returning: true,
      });
    }

    function handleDown(event: PointerEvent) {
      if (event.pointerType !== "touch") return;
      touches.current.add(event.pointerId);
      if (touches.current.size > 1) {
        cameraGesture.current = true;
        handleCancel();
      }
    }
    function cancelPointer(event: PointerEvent) {
      touches.current.delete(event.pointerId);
      if (!touches.current.size) cameraGesture.current = false;
      handleCancel();
    }
    function blur() {
      touches.current.clear();
      cameraGesture.current = false;
      handleCancel();
    }
    gl.domElement.addEventListener("pointerdown", handleDown, true);
    window.addEventListener("pointermove", handleMove);

    window.addEventListener("pointerup", handleRelease);

    window.addEventListener("pointercancel", cancelPointer);

    window.addEventListener("blur", blur);

    return () => {
      gl.domElement.removeEventListener("pointerdown", handleDown, true);
      window.removeEventListener("pointermove", handleMove);

      window.removeEventListener("pointerup", handleRelease);

      window.removeEventListener("pointercancel", cancelPointer);

      window.removeEventListener("blur", blur);
    };
  }, [camera, gl, pointer, raycaster, plane, intersection, large, onAdd]);

  const validDrop =
    drag !== null &&
    !drag.returning &&
    Math.hypot(
      drag.position[0] - BOWL_POSITION[0],

      drag.position[2] - BOWL_POSITION[2],
    ) < (large ? 1.45 : 1.25);

  return (
    <>
      {/* Environment */}

      <color attach="background" args={["#1b1d1e"]} />

      <ambientLight intensity={0.85} />

      <hemisphereLight args={["#fff2df", "#555b60", 1.3]} />

      <directionalLight
        position={[-4, 8, 5]}
        intensity={3.2}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-normalBias={0.025}
      />

      <directionalLight position={[5, 4, -3]} intensity={2} color="#e3eaff" />

      {/* Kitchen equipment */}

      <KitchenCounter />

      <ChoppingBoard />

      <SeasoningStation />

      {/* Ingredient trays */}

      {ingredients.map((item, index) => {
        const column = index % 4;

        const row = Math.floor(index / 4);

        const position: Position = [
          (column - 1.5) * 2.15,

          0,

          -2.65 + row * 1.38,
        ];

        return (
          <IngredientTray
            key={item.id}
            item={item}
            position={position}
            selected={selected.some((ingredient) => ingredient.id === item.id)}
            dragging={drag !== null}
            onPick={pickIngredient}
          />
        );
      })}

      {/* Main bowl */}

      <group position={BOWL_POSITION}>
        <CeramicBowl large={large} active={validDrop} />

        {/* Selected food */}

        <group scale={large ? 1.12 : 1}>
          {selected.map((item, index) => (
            <group
              key={item.id}
              position={[0, 0.22 + Math.min(index, 5) * 0.075, 0]}
            >
              <Food
                id={item.id}
                radius={item.kind === "base" ? 0.68 : 0.61}
                animate
              />
            </group>
          ))}

          {seasoning && (
            <group
              key={seasoning}
              position={[
                0,

                Math.min(
                  0.66,

                  0.28 + selected.length * 0.075,
                ),

                0,
              ]}
            >
              <Food id={seasoning} radius={0.6} animate />
            </group>
          )}
        </group>

        {/* Empty bowl instruction */}

        {selected.length === 0 && !drag && (
          <KitchenLabel
            text="Drag ingredients here"
            position={[0, 0.45, 0]}
            width={1.85}
            height={0.46}
            background="#242424"
          />
        )}

        {/* Valid drop feedback */}

        {validDrop && (
          <KitchenLabel
            text="RELEASE TO ADD"
            position={[0, 1.35, 0]}
            width={1.85}
            height={0.46}
            background="#d10d14"
          />
        )}
      </group>

      {/* Dragged ingredient */}

      {drag && (
        <DraggedPortion
          key={drag.id}
          drag={drag}
          onReturnComplete={() => {
            updateDrag(null);
          }}
        />
      )}

      {/* Contact shadows */}

      <ContactShadows
        position={[0, 0.005, 0]}
        opacity={0.28}
        scale={10}
        blur={2.4}
        far={2.5}
        resolution={512}
      />
    </>
  );
}

/* =========================================
   RESPONSIVE CAMERA
========================================= */

function ResponsiveKitchenCamera({ actions }: { actions: React.RefObject<((action: string) => void) | null> }) {
  const { camera, size, invalidate } = useThree();
  const controls = useRef<OrbitControlsImpl>(null);
  const correction = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    if (!(camera instanceof THREE.PerspectiveCamera)) {
      return;
    }

    if (!size.width || !size.height) {
      return;
    }

    const aspect = size.width / size.height;
    const compact = size.width < 700;

    if (compact) {
      camera.position.set(0, 10.8, 9.8);

      camera.fov = 36;

      camera.zoom = Math.min(
        1.05,
        aspect * 0.86
      );

      camera.lookAt(0, 0, -0.4);
    } else {
      camera.position.set(0, 9.8, 9.3);

      camera.fov = 32;

      camera.zoom = 1.25;

      camera.lookAt(0, 0, -0.65);
    }

    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    const orbit = controls.current;
    if (orbit) {
      orbit.target.set(0, 0, compact ? -0.4 : -0.65);
      orbit.minDistance = camera.position.distanceTo(orbit.target) * 0.5;
      orbit.maxDistance = camera.position.distanceTo(orbit.target) * 1.35;
      orbit.update();
      orbit.saveState();
    }

    invalidate();

  }, [
    camera,
    size.width,
    size.height,
    invalidate,
  ]);

  useEffect(() => {
    actions.current = (action) => {
      const orbit = controls.current;
      if (!orbit) return;
      if (action === "reset") {
        // Drain pending damping before restoring the responsive saved view.
        orbit.enableDamping = false;
        orbit.update();
        orbit.reset();
        orbit.enableDamping = true;
      } else if (action === "in") orbit.dollyIn(0.85);
      else orbit.dollyOut(0.85);
      orbit.update();
      invalidate();
    };
    return () => { actions.current = null; };
  }, [actions, invalidate]);

  useFrame(() => {
    const orbit = controls.current;
    if (!orbit) return;
    correction.copy(orbit.target);
    orbit.target.clamp(
      lowerBound,
      upperBound,
    );
    correction.sub(orbit.target);
    camera.position.sub(correction);
  });

  return <OrbitControls ref={controls} enableRotate={false} enableDamping dampingFactor={0.12}
    screenSpacePanning panSpeed={0.7} zoomSpeed={0.7}
    mouseButtons={{ RIGHT: THREE.MOUSE.PAN }}
    touches={{ TWO: THREE.TOUCH.DOLLY_PAN }} />;
}

const lowerBound = new THREE.Vector3(-2.5, -1.5, -2.5);
const upperBound = new THREE.Vector3(2.5, 1.5, 1.5);

/* =========================================
   MAIN CANVAS
========================================= */

export default function KitchenCanvas(
  props: KitchenCanvasProps
) {
  const actions = useRef<((action: string) => void) | null>(null);
  return (
    <div className={styles.viewport} onContextMenu={(event) => event.preventDefault()}>
    <Canvas
      shadows="percentage"
      dpr={[1, 1.5]}

      camera={{
        position: [0, 9.8, 9.3],
        fov: 32,
        zoom: 1.25,
        near: 0.1,
        far: 100,
      }}

      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      }}

      style={{
        touchAction: "none",
        width: "100%",
        height: "100%",
      }}

      onCreated={({ camera, gl }) => {
        camera.lookAt(0, 0, -0.65);

        camera.updateProjectionMatrix();

        gl.toneMapping =
          THREE.ACESFilmicToneMapping;

        gl.toneMappingExposure = 1.15;
      }}

      fallback={
        <div
          style={{
            padding: "24px",
            color: "#ffffff",
            fontSize: "14px",
          }}
        >
          Your browser does not support WebGL.
          You can still add ingredients using
          the controls below.
        </div>
      }
    >
      <ResponsiveKitchenCamera actions={actions} />

      <KitchenScene {...props} />
    </Canvas>
    <div className={styles.controls} role="group" aria-label="Kitchen camera">
      <button type="button" aria-label="Zoom in" onClick={() => actions.current?.("in")}>+</button>
      <button type="button" aria-label="Zoom out" onClick={() => actions.current?.("out")}>−</button>
      <button type="button" onClick={() => actions.current?.("reset")}>Reset View</button>
    </div>
    </div>
  );
}
