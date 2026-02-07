"use client";

import { z } from "zod";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Scene3D } from "@/components/3d/Scene3D";
import { FlaskConical } from "lucide-react";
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
    formula: z.string().optional().describe("Chemical formula e.g. H2O"),
    atoms: z.array(z.object({
        element: z.string().default("C").describe("Element symbol e.g. H, O, C"),
        position: z.array(z.number()).default([0, 0, 0]).describe("[x, y, z] coordinates"),
    })).default([]).describe("Array of atoms with positions"),
    bonds: z.array(z.object({
        from: z.number().default(0).describe("Index of first atom"),
        to: z.number().default(0).describe("Index of second atom"),
        order: z.number().optional().default(1).describe("Bond order 1=single, 2=double"),
    })).default([]).describe("Array of bonds between atoms"),
    description: z.string().optional().describe("Description of the molecule"),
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

const getPosition = (pos: number[]): [number, number, number] => {
    return [pos[0] ?? 0, pos[1] ?? 0, pos[2] ?? 0];
};

export function MoleculeScene({ atoms, bonds }: { atoms: Molecule3DProps["atoms"]; bonds?: Molecule3DProps["bonds"] }) {
    const groupRef = useRef<THREE.Group>(null);
    useFrame(() => { if (groupRef.current) groupRef.current.rotation.y += 0.003; });

    // Safe bond rendering - only render if both atoms exist
    const validBonds = useMemo(() => {
        if (!bonds || !atoms || atoms.length === 0) return [];
        return bonds.filter(bond =>
            bond.from >= 0 && bond.from < atoms.length &&
            bond.to >= 0 && bond.to < atoms.length
        );
    }, [bonds, atoms]);

    return (
        <group ref={groupRef}>
            {atoms.map((atom, i) => (
                <AtomMesh key={i} element={atom.element} position={getPosition(atom.position)} index={i} />
            ))}
            {validBonds.map((bond, i) => (
                <BondMesh key={i} from={getPosition(atoms[bond.from].position)} to={getPosition(atoms[bond.to].position)} />
            ))}
        </group>
    );
}

export function Molecule3D({ name = "Molecule", formula, atoms = [], bonds = [], description }: Molecule3DProps) {
    const elements = useMemo(() => {
        return [...new Set(atoms.map(a => a.element))];
    }, [atoms]);

    // Empty state
    if (!atoms || atoms.length === 0) {
        return (
            <Card className="w-full border border-border">
                <CardHeader className="pb-3">
                    <CardTitle className="text-lg font-semibold">{name}</CardTitle>
                    {formula && <p className="text-sm font-mono text-violet-500 mt-0.5">{formula}</p>}
                </CardHeader>
                <CardContent className="py-8 text-center text-muted-foreground">
                    <FlaskConical className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No molecular structure to display.</p>
                    <p className="text-xs mt-1">Ask me to show a specific molecule!</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="w-full border border-border overflow-hidden">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="text-lg font-semibold">{name}</CardTitle>
                        {formula && <p className="text-sm font-mono text-violet-500 mt-0.5">{formula}</p>}
                    </div>
                    <Badge variant="outline" className="text-xs gap-1">
                        <FlaskConical className="h-3 w-3" />
                        3D
                    </Badge>
                </div>
                {description && <p className="text-sm text-muted-foreground mt-2">{description}</p>}
            </CardHeader>
            <CardContent className="p-0">
                <div className="bg-gradient-to-b from-muted/30 to-muted/10 border-t border-border">
                    <Scene3D height="280px" cameraPosition={[5, 4, 5]}>
                        <MoleculeScene atoms={atoms} bonds={bonds} />
                    </Scene3D>
                </div>
                <div className="p-3 border-t border-border">
                    <div className="flex items-center gap-3 flex-wrap">
                        <span className="text-xs text-muted-foreground">Elements:</span>
                        <div className="flex gap-1.5 flex-wrap">
                            {elements.map(el => (
                                <span
                                    key={el}
                                    className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-mono border border-border bg-muted/50"
                                >
                                    <span
                                        className="w-2.5 h-2.5 rounded-full border border-white/20"
                                        style={{ backgroundColor: elementColors[el] || elementColors.default }}
                                    />
                                    {el}
                                </span>
                            ))}
                        </div>
                        <span className="text-xs text-muted-foreground ml-auto">
                            {atoms.length} atoms • {bonds?.length || 0} bonds
                        </span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
