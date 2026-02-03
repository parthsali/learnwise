"use client";

import { z } from "zod";
import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Network, ArrowRight, Circle, Square, Diamond, Hexagon } from "lucide-react";

export const diagramBoardSchema = z.object({
    title: z.string().default("Diagram").describe("Title"),
    nodes: z.array(z.object({
        id: z.string().default("node").describe("Node ID"),
        label: z.string().default("Node").describe("Node label"),
        type: z.enum(["start", "end", "process", "decision", "input", "output"]).optional().default("process"),
        description: z.string().optional().describe("Node description"),
    })).default([]).describe("Diagram nodes"),
    connections: z.array(z.object({
        from: z.string().default("").describe("From node ID"),
        to: z.string().default("").describe("To node ID"),
        label: z.string().optional().describe("Connection label"),
    })).default([]),
    description: z.string().optional(),
});

type DiagramBoardProps = z.infer<typeof diagramBoardSchema>;

const nodeIcons = {
    start: Circle,
    end: Circle,
    process: Square,
    decision: Diamond,
    input: Hexagon,
    output: Hexagon,
};

const nodeStyles = {
    start: "bg-emerald-500/10 border-emerald-500/40 text-emerald-600 dark:text-emerald-400",
    end: "bg-rose-500/10 border-rose-500/40 text-rose-600 dark:text-rose-400",
    process: "bg-violet-500/10 border-violet-500/40 text-violet-600 dark:text-violet-400",
    decision: "bg-amber-500/10 border-amber-500/40 text-amber-600 dark:text-amber-400",
    input: "bg-blue-500/10 border-blue-500/40 text-blue-600 dark:text-blue-400",
    output: "bg-cyan-500/10 border-cyan-500/40 text-cyan-600 dark:text-cyan-400",
};

export function DiagramBoard({ title = "Diagram", nodes = [], connections = [], description }: DiagramBoardProps) {
    // Empty state
    if (!nodes || nodes.length === 0) {
        return (
            <Card className="w-full border border-border">
                <CardHeader className="pb-3">
                    <CardTitle className="text-lg font-semibold">{title}</CardTitle>
                    {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
                </CardHeader>
                <CardContent className="py-8 text-center text-muted-foreground">
                    <Network className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No diagram nodes to display.</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="w-full border border-border">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold">{title}</CardTitle>
                    <Badge variant="outline" className="text-xs gap-1">
                        <Network className="h-3 w-3" />
                        {nodes.length} nodes
                    </Badge>
                </div>
                {description && <p className="text-sm text-muted-foreground mt-2">{description}</p>}
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Visual flow */}
                <div className="p-4 rounded-xl bg-muted/30 border border-border/50">
                    <div className="flex flex-wrap items-center justify-center gap-3">
                        {nodes.map((node, i) => {
                            const Icon = nodeIcons[node.type || "process"];
                            const isLast = i === nodes.length - 1;

                            return (
                                <div key={node.id} className="flex items-center gap-3">
                                    <div className={cn(
                                        "relative group flex flex-col items-center gap-2 px-4 py-3 rounded-xl border-2 min-w-[120px] transition-all hover:shadow-lg cursor-default",
                                        nodeStyles[node.type || "process"]
                                    )}>
                                        <Icon className="h-5 w-5" />
                                        <span className="text-sm font-medium text-center">{node.label}</span>
                                        {node.description && (
                                            <span className="text-[10px] opacity-70 text-center max-w-[100px] truncate">
                                                {node.description}
                                            </span>
                                        )}
                                    </div>
                                    {!isLast && (
                                        <ArrowRight className="h-5 w-5 text-muted-foreground shrink-0" />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Connections detail */}
                {connections && connections.length > 0 && (
                    <div className="space-y-2">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Flow</p>
                        <div className="flex flex-wrap gap-2">
                            {connections.map((conn, i) => (
                                <div
                                    key={i}
                                    className="inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full bg-muted border border-border"
                                >
                                    <span className="font-medium">{conn.from}</span>
                                    <ArrowRight className="h-3 w-3" />
                                    <span className="font-medium">{conn.to}</span>
                                    {conn.label && <span className="text-muted-foreground">({conn.label})</span>}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
