"use client";

import { z } from "zod";
import { useRef, useMemo, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Scene3D } from "@/components/3d/Scene3D";
import * as THREE from "three";

const elementColors: Record<string, string> = {
    H: "#ffffff", C: "#404040", N: "#3050F8", O: "#FF0D0D", S: "#FFFF30",
    P: "#FF8000", Cl: "#1FF01F", Br: "#A62929", F: "#90E050", default: "#8b5cf6",
};

const elementSizes: Record<string, number> = {
    H: 0.31, C: 0.77, N: 0.71, O: 0.66, S: 1.05, P: 1.07, Cl: 0.99, default: 0.7,
};

export const molecule3DSchema = z.object({
    name: z.string().default("Molecule").describe("Name of the molecule"),
    formula: z.string().optional().describe("Chemical formula"),
    atoms: z.array(z.object({
        element: z.string().default("C").describe("Element symbol"),
        position: z.tuple([z.number(), z.number(), z.number()]).describe("3D position"),
    })).default([]).describe("Array of atoms"),
    bonds: z.array(z.object({
        from: z.number().default(0).describe("First atom index"),
        to: z.number().default(0).describe("Second atom index"),
        order: z.number().optional().default(1).describe("Bond order"),
    })).default([]),
    description: z.string().optional(),
});

type Molecule3DProps = z.infer<typeof molecule3DSchema>;

function AtomMesh({ element, position, index }: { element: string; position: [number, number, number]; index: number }) {
    const meshRef = useRef<THREE.Mesh>(null);
    const color = elementColors[element] || elementColors.default;
    const size = (elementSizes[element] || elementSizes.default) * 0.5;

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.5 + index * 0.5) * 0.02;
        }
    });

    return (
        <mesh ref={meshRef} position={position} castShadow>
            <sphereGeometry args={[size, 32, 32]} />
            <meshStandardMaterial color={color} metalness={0.1} roughness={0.3} />
        </mesh>
    );
}

function BondMesh({ from, to }: { from: [number, number, number]; to: [number, number, number] }) {
    const geometry = useMemo(() => {
        const start = new THREE.Vector3(...from);
        const end = new THREE.Vector3(...to);
        const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
        const length = start.distanceTo(end);
        const direction = new THREE.Vector3().subVectors(end, start).normalize();
        const quaternion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction);
        return { mid, length, quaternion };
    }, [from, to]);

    return (
        <mesh position={geometry.mid} quaternion={geometry.quaternion}>
            <cylinderGeometry args={[0.06, 0.06, geometry.length * 0.85, 16]} />
            <meshStandardMaterial color="#71717a" metalness={0.3} roughness={0.4} />
        </mesh>
    );
}

function MoleculeScene({ atoms, bonds }: { atoms: Molecule3DProps["atoms"]; bonds?: Molecule3DProps["bonds"] }) {
    const groupRef = useRef<THREE.Group>(null);
    useFrame(() => { if (groupRef.current) groupRef.current.rotation.y += 0.003; });

    return (
        <group ref={groupRef}>
            {atoms.map((atom, i) => <AtomMesh key={i} element={atom.element} position={atom.position} index={i} />)}
            {bonds?.map((bond, i) => <BondMesh key={i} from={atoms[bond.from].position} to={atoms[bond.to].position} />)}
        </group>
    );
}

export function Molecule3D({ name, formula, atoms, bonds, description }: Molecule3DProps) {
    const elements = useMemo(() => {
        return [...new Set(atoms.map(a => a.element))];
    }, [atoms]);

    return (
        <Card className="w-full border border-border overflow-hidden">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="text-lg font-semibold">{name}</CardTitle>
                        {formula && <p className="text-sm font-mono text-[var(--accent-primary)] mt-0.5">{formula}</p>}
                    </div>
                    <Badge variant="outline" className="text-xs">3D</Badge>
                </div>
                {description && <p className="text-sm text-muted-foreground mt-2">{description}</p>}
            </CardHeader>
            <CardContent className="p-0">
                <div className="bg-muted/30 border-t border-border">
                    <Scene3D height="280px" cameraPosition={[5, 4, 5]}>
                        <MoleculeScene atoms={atoms} bonds={bonds} />
                    </Scene3D>
                </div>
                <div className="p-3 border-t border-border flex items-center gap-3">
                    <span className="text-xs text-muted-foreground">Elements:</span>
                    <div className="flex gap-1.5">
                        {elements.map(el => (
                            <span
                                key={el}
                                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-mono border border-border"
                            >
                                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: elementColors[el] || elementColors.default }} />
                                {el}
                            </span>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
