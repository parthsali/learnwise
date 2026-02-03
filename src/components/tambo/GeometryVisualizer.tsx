"use client";

import { z } from "zod";
import { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Scene3D } from "@/components/3d/Scene3D";
import { Grid3X3, RotateCw } from "lucide-react";
import * as THREE from "three";

export const geometryVisualizerSchema = z.object({
    shape: z.enum(["cube", "sphere", "cylinder", "cone", "torus", "pyramid"]).default("cube"),
    size: z.number().optional().default(2),
    color: z.string().optional().default("#8b5cf6"),
    wireframe: z.boolean().optional().default(false),
    showDimensions: z.boolean().optional().default(true),
    title: z.string().optional().default("3D Geometry"),
    description: z.string().optional(),
});

type GeometryVisualizerProps = z.infer<typeof geometryVisualizerSchema>;

const formulas: Record<string, { volume: string; surface: string }> = {
    cube: { volume: "V = s³", surface: "A = 6s²" },
    sphere: { volume: "V = (4/3)πr³", surface: "A = 4πr²" },
    cylinder: { volume: "V = πr²h", surface: "A = 2πr(r+h)" },
    cone: { volume: "V = (1/3)πr²h", surface: "A = πr(r+l)" },
    torus: { volume: "V = 2π²Rr²", surface: "A = 4π²Rr" },
    pyramid: { volume: "V = (1/3)Bh", surface: "A = B + ½Ps" },
};

function ShapeMesh({ shape, size, color, wireframe, autoRotate }: {
    shape: string; size: number; color: string; wireframe: boolean; autoRotate: boolean;
}) {
    const meshRef = useRef<THREE.Mesh>(null);
    useFrame(() => { if (meshRef.current && autoRotate) meshRef.current.rotation.y += 0.005; });

    const geometry = useMemo(() => {
        const half = size / 2;
        switch (shape) {
            case "sphere": return <sphereGeometry args={[half, 48, 48]} />;
            case "cylinder": return <cylinderGeometry args={[half * 0.7, half * 0.7, size, 32]} />;
            case "cone": return <coneGeometry args={[half, size, 32]} />;
            case "torus": return <torusGeometry args={[half, half * 0.35, 24, 64]} />;
            case "pyramid": return <coneGeometry args={[half, size, 4]} />;
            default: return <boxGeometry args={[size, size, size]} />;
        }
    }, [shape, size]);

    return (
        <mesh ref={meshRef} castShadow>
            {geometry}
            <meshStandardMaterial color={color} wireframe={wireframe} metalness={0.1} roughness={0.3} />
        </mesh>
    );
}

export function GeometryVisualizer({ shape = "cube", size = 2, color = "#8b5cf6", wireframe = false, showDimensions = true, title, description }: GeometryVisualizerProps) {
    const [isWireframe, setIsWireframe] = useState(wireframe);
    const [autoRotate, setAutoRotate] = useState(true);
    const formula = formulas[shape] || formulas.cube;

    return (
        <Card className="w-full border border-border overflow-hidden">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
                        <p className="text-sm text-muted-foreground capitalize mt-0.5">{shape}</p>
                    </div>
                    <div className="flex gap-1">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsWireframe(!isWireframe)}
                            className={`h-8 w-8 ${isWireframe ? "text-[var(--accent-primary)]" : ""}`}
                        >
                            <Grid3X3 className="h-4 w-4" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setAutoRotate(!autoRotate)}
                            className={`h-8 w-8 ${autoRotate ? "text-[var(--accent-primary)]" : ""}`}
                        >
                            <RotateCw className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
                {description && <p className="text-sm text-muted-foreground mt-2">{description}</p>}
            </CardHeader>
            <CardContent className="p-0">
                <div className="bg-muted/30 border-t border-border">
                    <Scene3D height="260px" cameraPosition={[4, 3, 4]}>
                        <ShapeMesh shape={shape} size={size} color={color} wireframe={isWireframe} autoRotate={autoRotate} />
                        <gridHelper args={[10, 10, "#27272a", "#18181b"]} position={[0, -size / 2 - 0.1, 0]} />
                    </Scene3D>
                </div>
                {showDimensions && (
                    <div className="p-3 border-t border-border grid grid-cols-2 gap-3">
                        <div className="text-center p-2 rounded-lg bg-muted/50">
                            <p className="text-xs text-muted-foreground mb-0.5">Volume</p>
                            <code className="text-sm font-mono">{formula.volume}</code>
                        </div>
                        <div className="text-center p-2 rounded-lg bg-muted/50">
                            <p className="text-xs text-muted-foreground mb-0.5">Surface</p>
                            <code className="text-sm font-mono">{formula.surface}</code>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
