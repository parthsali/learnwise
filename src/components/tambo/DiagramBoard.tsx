"use client";

import { z } from "zod";
import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const diagramBoardSchema = z.object({
    title: z.string().default("Diagram").describe("Title"),
    nodes: z.array(z.object({
        id: z.string().default("node").describe("Node ID"),
        label: z.string().default("Node").describe("Node label"),
        type: z.enum(["start", "end", "process", "decision"]).optional().default("process"),
        x: z.number().default(0).describe("X position"),
        y: z.number().default(0).describe("Y position"),
    })).default([]).describe("Diagram nodes"),
    connections: z.array(z.object({
        from: z.string().default("").describe("From node ID"),
        to: z.string().default("").describe("To node ID"),
        label: z.string().optional().describe("Connection label"),
    })).default([]),
    description: z.string().optional(),
});

type DiagramBoardProps = z.infer<typeof diagramBoardSchema>;

export function DiagramBoard({ title, nodes, connections, description }: DiagramBoardProps) {
    // Calculate layout
    const layout = useMemo(() => {
        const cols = Math.ceil(Math.sqrt(nodes.length));
        return nodes.map((node, i) => ({
            ...node,
            col: i % cols,
            row: Math.floor(i / cols),
        }));
    }, [nodes]);

    const nodeStyles = {
        start: "rounded-full bg-green-500/10 border-green-500/30 text-green-600",
        end: "rounded-full bg-red-500/10 border-red-500/30 text-red-600",
        process: "rounded-lg bg-muted border-border",
        decision: "rotate-45 bg-amber-500/10 border-amber-500/30",
    };

    return (
        <Card className="w-full border border-border">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold">{title}</CardTitle>
                    <Badge variant="outline" className="text-xs">{nodes.length} nodes</Badge>
                </div>
                {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
            </CardHeader>
            <CardContent>
                <div className="relative p-4 rounded-lg bg-muted/30 min-h-[200px]">
                    <div className="flex flex-wrap gap-4 justify-center">
                        {layout.map((node, i) => (
                            <div
                                key={node.id}
                                className={cn(
                                    "relative px-4 py-3 border-2 min-w-[100px] text-center transition-all hover:shadow-md",
                                    nodeStyles[node.type || "process"]
                                )}
                            >
                                <span className={cn(
                                    "text-sm font-medium",
                                    node.type === "decision" && "-rotate-45 block"
                                )}>
                                    {node.label}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Connections list */}
                    {connections && connections.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-border">
                            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Connections</p>
                            <div className="flex flex-wrap gap-2">
                                {connections.map((conn, i) => (
                                    <span key={i} className="text-xs px-2 py-1 rounded bg-muted">
                                        {conn.from} → {conn.to}
                                        {conn.label && <span className="text-muted-foreground ml-1">({conn.label})</span>}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
