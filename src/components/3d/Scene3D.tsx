"use client";

import { Suspense, ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, PerspectiveCamera, Html } from "@react-three/drei";
import { Skeleton } from "@/components/ui/skeleton";

interface Scene3DProps {
    children: ReactNode;
    cameraPosition?: [number, number, number];
    enableControls?: boolean;
    height?: string;
}

function LoadingFallback() {
    return (
        <Html center>
            <div className="flex flex-col items-center gap-2">
                <Skeleton className="w-12 h-12 rounded-full" />
                <span className="text-sm text-muted-foreground">Loading 3D...</span>
            </div>
        </Html>
    );
}

export function Scene3D({
    children,
    cameraPosition = [5, 5, 5],
    enableControls = true,
    height = "300px",
}: Scene3DProps) {
    return (
        <div className="w-full rounded-xl overflow-hidden bg-zinc-950" style={{ height }}>
            <Canvas shadows>
                <Suspense fallback={<LoadingFallback />}>
                    <PerspectiveCamera makeDefault position={cameraPosition} />
                    <ambientLight intensity={0.4} />
                    <directionalLight
                        position={[10, 10, 5]}
                        intensity={1}
                        castShadow
                        shadow-mapSize={[1024, 1024]}
                    />
                    <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
                    <Environment preset="city" />
                    {children}
                    {enableControls && (
                        <OrbitControls
                            enablePan={true}
                            enableZoom={true}
                            enableRotate={true}
                            autoRotate
                            autoRotateSpeed={0.5}
                        />
                    )}
                </Suspense>
            </Canvas>
        </div>
    );
}
