"use client";

import { z } from "zod";
import { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ZoomIn, ZoomOut, RotateCcw } from "lucide-react";

export const mathGraphSchema = z.object({
    equations: z.array(z.object({
        expression: z.string().default("x").describe("Math expression like 'x^2', '2*x+1'"),
        label: z.string().optional().describe("Label for this equation"),
        color: z.string().optional().describe("Color for the line"),
    })).default([]).describe("Equations to plot"),
    xMin: z.number().optional().default(-10),
    xMax: z.number().optional().default(10),
    title: z.string().optional().default("Function Graph"),
    showGrid: z.boolean().optional().default(true),
});

type MathGraphProps = z.infer<typeof mathGraphSchema>;

const defaultColors = ["#8b5cf6", "#ef4444", "#10b981", "#f59e0b", "#3b82f6"];

export function MathGraph({ equations = [], xMin = -10, xMax = 10, title = "Function Graph", showGrid = true }: MathGraphProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [scale, setScale] = useState(1);
    const [offset, setOffset] = useState({ x: 0, y: 0 });

    const hasEquations = equations && equations.length > 0;

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2 + offset.x;
        const centerY = height / 2 + offset.y;
        const pixelsPerUnit = (width / (xMax - xMin)) * scale;

        // Clear
        ctx.fillStyle = "#18181b";
        ctx.fillRect(0, 0, width, height);

        // Grid
        if (showGrid) {
            ctx.strokeStyle = "#27272a";
            ctx.lineWidth = 1;
            for (let i = -20; i <= 20; i++) {
                const x = centerX + i * pixelsPerUnit;
                const y = centerY + i * pixelsPerUnit;
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.stroke();
            }
        }

        // Axes
        ctx.strokeStyle = "#52525b";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, centerY);
        ctx.lineTo(width, centerY);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(centerX, 0);
        ctx.lineTo(centerX, height);
        ctx.stroke();

        // Equations
        equations.forEach((eq, eqIndex) => {
            const color = eq.color || defaultColors[eqIndex % defaultColors.length];
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            ctx.beginPath();

            let started = false;
            for (let px = 0; px < width; px++) {
                const x = (px - centerX) / pixelsPerUnit;
                try {
                    const expr = eq.expression
                        .replace(/\^/g, "**")
                        .replace(/sin/g, "Math.sin")
                        .replace(/cos/g, "Math.cos")
                        .replace(/tan/g, "Math.tan")
                        .replace(/sqrt/g, "Math.sqrt")
                        .replace(/abs/g, "Math.abs")
                        .replace(/log/g, "Math.log")
                        .replace(/exp/g, "Math.exp");
                    // eslint-disable-next-line no-eval
                    const y = eval(expr.replace(/x/g, `(${x})`));
                    const py = centerY - y * pixelsPerUnit;

                    if (!isFinite(y) || Math.abs(y) > 1000) {
                        started = false;
                        continue;
                    }

                    if (!started) {
                        ctx.moveTo(px, py);
                        started = true;
                    } else {
                        ctx.lineTo(px, py);
                    }
                } catch {
                    started = false;
                }
            }
            ctx.stroke();
        });
    }, [equations, xMin, xMax, showGrid, scale, offset]);

    return (
        <Card className="w-full border border-border overflow-hidden">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold">{title}</CardTitle>
                    <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setScale(s => Math.min(3, s + 0.25))}>
                            <ZoomIn className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setScale(s => Math.max(0.5, s - 0.25))}>
                            <ZoomOut className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => { setScale(1); setOffset({ x: 0, y: 0 }); }}>
                            <RotateCcw className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="p-0">
                <div className="bg-[#18181b] border-t border-border">
                    <canvas ref={canvasRef} width={500} height={300} className="w-full" />
                </div>
                {/* Legend */}
                <div className="p-3 border-t border-border flex flex-wrap gap-3">
                    {hasEquations ? (
                        equations.map((eq, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm">
                                <div
                                    className="w-3 h-0.5 rounded-full"
                                    style={{ backgroundColor: eq.color || defaultColors[i % defaultColors.length] }}
                                />
                                <span className="font-mono text-muted-foreground">
                                    y = {eq.expression}
                                </span>
                                {eq.label && <span className="text-xs text-muted-foreground">({eq.label})</span>}
                            </div>
                        ))
                    ) : (
                        <p className="text-sm text-muted-foreground">No equations to display. Try asking me to graph a function!</p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
