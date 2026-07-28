"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Cta } from "@/components/ui/cta";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import * as THREE from "three";

const FINISHES = [
  { id: "white", label: "Signal white", color: "#f5f5f0" },
  { id: "grey", label: "Anthracite grey", color: "#3a3a3e" },
  { id: "bronze", label: "Bronze", color: "#6b4c3b" },
  { id: "wood", label: "Oak woodgrain", color: "#a0774a" },
] as const;

const GLASS_TYPES = [
  { id: "clear", label: "Clear glass", opacity: 0.45, color: "#b8d4e8" },
  { id: "tinted", label: "Tinted glass", opacity: 0.55, color: "#6b8f71" },
  { id: "frosted", label: "Frosted glass", opacity: 0.3, color: "#e0e0e0" },
  { id: "reflective", label: "Reflective", opacity: 0.6, color: "#7e9bb5" },
] as const;

function DoorFrame({ finish }: { finish: string }) {
  const color = FINISHES.find((f) => f.id === finish)?.color ?? "#f5f5f0";

  return (
    <group>
      <mesh position={[-1.45, 0, 0]} castShadow>
        <boxGeometry args={[0.1, 4.2, 0.12]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.1} />
      </mesh>
      <mesh position={[1.45, 0, 0]} castShadow>
        <boxGeometry args={[0.1, 4.2, 0.12]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.1} />
      </mesh>
      <mesh position={[0, 2.1, 0]} castShadow>
        <boxGeometry args={[3.0, 0.1, 0.12]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.1} />
      </mesh>
      <mesh position={[0, -2.1, 0]} castShadow>
        <boxGeometry args={[3.0, 0.12, 0.15]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.1} />
      </mesh>
    </group>
  );
}

function DoorPanel({
  position,
  isSliding,
  slideOffset,
  finish,
  glassType,
}: {
  position: [number, number, number];
  isSliding: boolean;
  slideOffset: number;
  finish: string;
  glassType: string;
}) {
  const ref = useRef<THREE.Group>(null);
  const finishColor = FINISHES.find((f) => f.id === finish)?.color ?? "#f5f5f0";
  const glass = GLASS_TYPES.find((g) => g.id === glassType) ?? GLASS_TYPES[0];
  const targetX = position[0] + (isSliding ? slideOffset : 0);

  useFrame(() => {
    if (ref.current) {
      ref.current.position.x += (targetX - ref.current.position.x) * 0.08;
    }
  });

  return (
    <group ref={ref} position={position}>
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[1.32, 3.8, 0.05]} />
        <meshStandardMaterial color={finishColor} roughness={0.4} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0, 0.01]}>
        <boxGeometry args={[0.95, 2.6, 0.025]} />
        <meshStandardMaterial
          color={glass.color}
          transparent
          opacity={glass.opacity}
          roughness={0.05}
          metalness={0.3}
          envMapIntensity={1.2}
        />
      </mesh>
      <mesh position={[0.58, -0.6, 0.04]} castShadow>
        <boxGeometry args={[0.12, 0.5, 0.025]} />
        <meshStandardMaterial color={finishColor} roughness={0.3} metalness={0.2} />
      </mesh>
    </group>
  );
}

function Scene({
  doorOpen,
  finish,
  glassType,
}: {
  doorOpen: boolean;
  finish: string;
  glassType: string;
}) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[5, 8, 6]}
        intensity={1.8}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-3, 4, -2]} intensity={0.4} />
      <pointLight position={[0, 3, 2]} intensity={0.6} color="#ffeedd" />

      <DoorFrame finish={finish} />
      <DoorPanel
        position={[-0.7, 0, 0]}
        isSliding={doorOpen}
        slideOffset={-1.45}
        finish={finish}
        glassType={glassType}
      />
      <DoorPanel
        position={[0.7, 0, 0.04]}
        isSliding={doorOpen}
        slideOffset={1.45}
        finish={finish}
        glassType={glassType}
      />

      <mesh position={[0, -2.25, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[6, 4]} />
        <meshStandardMaterial color="#f0ede8" roughness={0.8} />
      </mesh>

      <ContactShadows position={[0, -2.15, 0]} opacity={0.4} scale={5} blur={2.5} far={2} />

      <Environment preset="apartment" />

      <OrbitControls
        enablePan={false}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.2}
        minAzimuthAngle={-Math.PI / 4}
        maxAzimuthAngle={Math.PI / 4}
        minDistance={3}
        maxDistance={8}
        target={[0, 0.2, 0]}
      />
    </>
  );
}

export function SlidingDoorSection() {
  const [doorOpen, setDoorOpen] = useState(false);
  const [finish, setFinish] = useState<string>("white");
  const [glassType, setGlassType] = useState<string>("clear");

  return (
    <section id="sliding-door" aria-labelledby="sliding-door-heading" className="bg-surface">
      <div className="py-20 sm:py-28 lg:py-32">
        <div className="page-shell mb-12 sm:mb-16">
          <SectionHeading
            eyebrow="Sliding Door"
            headingId="sliding-door-heading"
            title="3D interactive sliding doors."
            copy="Spin, zoom and toggle both doors to see how they slide open. Select a frame finish and glass type to preview your configuration."
          />
        </div>

        <Reveal className="w-full overflow-hidden bg-background shadow-soft">
          <div className="aspect-[4/3] w-full sm:aspect-[16/9]">
            <Canvas
              camera={{ position: [3.5, 1.5, 4], fov: 40 }}
              shadows
              gl={{ antialias: true, alpha: true }}
            >
              <Scene doorOpen={doorOpen} finish={finish} glassType={glassType} />
            </Canvas>
          </div>
        </Reveal>

        <div className="page-shell mt-10 sm:mt-14">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-wrap items-end gap-4 sm:gap-6">
              <Reveal delay={0.1}>
                <button
                  type="button"
                  onClick={() => setDoorOpen((prev) => !prev)}
                  className={cn(
                    "flex min-h-14 items-center justify-center gap-3 rounded-2xl border-2 px-8 text-lg font-semibold transition-all duration-300",
                    doorOpen
                      ? "border-primary/30 bg-primary/5 text-primary"
                      : "border-border bg-background text-foreground hover:border-foreground/30",
                  )}
                >
                  <span
                    className={cn(
                      "inline-block size-3 rounded-full transition-colors duration-500",
                      doorOpen ? "bg-primary" : "bg-muted-foreground",
                    )}
                  />
                  {doorOpen ? "Close doors" : "Open doors"}
                </button>
              </Reveal>

              <fieldset>
                <legend className="type-eyebrow text-muted-foreground">Frame finish</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {FINISHES.map((option) => {
                    const selected = finish === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setFinish(option.id)}
                        className={cn(
                          "flex min-h-11 items-center gap-2 rounded-full px-4 text-[0.875rem] font-medium transition-colors",
                          selected
                            ? "bg-foreground text-background"
                            : "border border-border bg-background text-muted-foreground hover:text-foreground",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className="size-4 rounded-full border border-black/10"
                          style={{ backgroundColor: option.color }}
                        />
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset>
                <legend className="type-eyebrow text-muted-foreground">Glass type</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {GLASS_TYPES.map((option) => {
                    const selected = glassType === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setGlassType(option.id)}
                        className={cn(
                          "flex min-h-11 items-center gap-2 rounded-full px-4 text-[0.875rem] font-medium transition-colors",
                          selected
                            ? "bg-foreground text-background"
                            : "border border-border bg-background text-muted-foreground hover:text-foreground",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className="size-4 rounded border border-black/10"
                          style={{
                            backgroundColor: option.color,
                            opacity: option.opacity + 0.2,
                          }}
                        />
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            <Reveal delay={0.2}>
              <Cta asChild>
                <a href="#consultation">
                  Enquire about this door
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </Cta>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
