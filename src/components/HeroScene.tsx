"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial, Float, Plane, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useGSAP } from "@gsap/react";
import gsap from "@/lib/gsap";

function Particles({ count = 2000 }) {
    const points = useRef<THREE.Points>(null!);

    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 50;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 50;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 50;
        }
        return pos;
    }, [count]);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        points.current.rotation.y = time * 0.05;
        points.current.position.y = Math.sin(time * 0.2) * 2;
    });

    return (
        <Points ref={points} positions={positions} stride={3}>
            <PointMaterial
                transparent
                color="#c9a96e"
                size={0.15}
                sizeAttenuation={true}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
            />
        </Points>
    );
}

function Terrain() {
    const meshRef = useRef<THREE.Mesh>(null!);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        if (meshRef.current) {
            // Sinusoidal wave animation for terrain
            const positions = meshRef.current.geometry.attributes.position;
            for (let i = 0; i < positions.count; i++) {
                const x = positions.getX(i);
                const y = positions.getY(i);
                const z = Math.sin(x * 0.2 + time) * Math.cos(y * 0.2 + time) * 2;
                positions.setZ(i, z);
            }
            positions.needsUpdate = true;
        }
    });

    return (
        <Plane
            ref={meshRef}
            args={[100, 100, 64, 64]}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -15, -20]}
        >
            <meshStandardMaterial
                color="#141410"
                wireframe={true}
                transparent
                opacity={0.1}
            />
        </Plane>
    );
}

function CameraRig() {
    const { camera } = useThree();

    useGSAP(() => {
        gsap.to(camera.position, {
            z: 5,
            scrollTrigger: {
                trigger: "#hero",
                start: "top top",
                end: "bottom top",
                scrub: 1.5,
            },
        });
    }, [camera]);

    return null;
}

export default function HeroScene() {
    return (
        <div className="absolute inset-0 z-[-1]">
            <Canvas
                camera={{ position: [0, 0, 15], fov: 75 }}
                gl={{ antialias: true, alpha: true }}
                onCreated={({ scene }) => {
                    scene.background = new THREE.Color("#0a0a08");
                    scene.fog = new THREE.FogExp2("#0a0a08", 0.02);
                }}
            >
                <CameraRig />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} color="#c9a96e" intensity={1} />

                <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                    <Particles />
                </Float>

                <Terrain />
            </Canvas>
        </div>
    );
}
