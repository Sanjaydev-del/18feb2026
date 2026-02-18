"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, Float } from "@react-three/drei";
import * as THREE from "three";

function Orb({ position, size, speed }: { position: [number, number, number]; size: number; speed: number }) {
    const orbRef = useRef<THREE.Mesh>(null!);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        orbRef.current.position.y += Math.sin(time * speed) * 0.01;
        orbRef.current.position.x += Math.cos(time * speed) * 0.005;
    });

    return (
        <Sphere ref={orbRef} args={[size, 64, 64]} position={position}>
            <meshPhysicalMaterial
                transparent
                transmission={1.0}
                thickness={2}
                roughness={0.1}
                metalness={0.1}
                clearcoat={1}
                clearcoatRoughness={0.1}
                color="#c9a96e"
                opacity={0.3}
            />
        </Sphere>
    );
}

export default function WellnessOrbs() {
    return (
        <div className="absolute inset-0 z-0 opacity-40">
            <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1.5} color="#f5f0e8" />
                <pointLight position={[-10, -10, -10]} intensity={1} color="#c9a96e" />

                <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
                    <Orb position={[-3, 2, 0]} size={1.2} speed={1} />
                    <Orb position={[4, -1, -2]} size={1.8} speed={0.8} />
                    <Orb position={[-2, -3, 1]} size={0.8} speed={1.2} />
                    <Orb position={[2, 3, -1]} size={1.5} speed={0.9} />
                    <Orb position={[0, -0.5, 2]} size={0.5} speed={1.5} />
                </Float>
            </Canvas>
        </div>
    );
}
