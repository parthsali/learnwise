"use client";

import { z } from "zod";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export const formulaRendererSchema = z.object({
    title: z.string().default("Formula").describe("Title"),
    formula: z.string().default("E = mc^2").describe("The formula"),
    description: z.string().optional().describe("Description"),
    variables: z.array(z.object({
        symbol: z.string().default("x").describe("Variable symbol"),
        name: z.string().default("variable").describe("Variable name"),
        unit: z.string().optional().describe("Unit"),
    })).default([]),
    category: z.string().optional().default("general"),
    derivation: z.array(z.string()).default([]).describe("Derivation steps"),
});

type FormulaRendererProps = z.infer<typeof formulaRendererSchema>;

function renderFormula(formula: string): string {
    return formula
        .replace(/\^(\d+)/g, "<sup>$1</sup>")
        .replace(/\_(\w+)/g, "<sub>$1</sub>")
        .replace(/\\pi/g, "π")
        .replace(/\\sqrt\{([^}]+)\}/g, "√($1)")
        .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "($1)/($2)")
        .replace(/\\alpha/g, "α")
        .replace(/\\beta/g, "β")
        .replace(/\\gamma/g, "γ")
        .replace(/\\theta/g, "θ")
        .replace(/\\lambda/g, "λ")
        .replace(/\\sigma/g, "σ")
        .replace(/\\delta/g, "Δ");
}

export function FormulaRenderer({ title, formula, description, variables, category, derivation }: FormulaRendererProps) {
    const [copied, setCopied] = useState(false);
    const [showDerivation, setShowDerivation] = useState(false);

    const handleCopy = async () => {
        await navigator.clipboard.writeText(formula);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <Card className="w-full border border-border">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold">{title}</CardTitle>
                    <Button variant="ghost" size="sm" onClick={handleCopy} className="h-8 px-2 text-xs">
                        {copied ? <Check className="h-3 w-3 mr-1" /> : <Copy className="h-3 w-3 mr-1" />}
                        {copied ? "Copied" : "Copy"}
                    </Button>
                </div>
                {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Formula display */}
                <div className="p-4 rounded-lg bg-muted/50 text-center">
                    <p
                        className="text-xl font-mono font-medium"
                        dangerouslySetInnerHTML={{ __html: renderFormula(formula) }}
                    />
                </div>

                {/* Variables */}
                {variables && variables.length > 0 && (
                    <div className="space-y-2">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Variables</p>
                        <div className="grid grid-cols-2 gap-2">
                            {variables.map((v, i) => (
                                <div key={i} className="flex items-center gap-2 text-sm">
                                    <span className="font-mono font-medium text-[var(--accent-primary)]">{v.symbol}</span>
                                    <span className="text-muted-foreground">= {v.name}</span>
                                    {v.unit && <span className="text-xs text-muted-foreground">({v.unit})</span>}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Derivation */}
                {derivation && derivation.length > 0 && (
                    <div>
                        <button
                            onClick={() => setShowDerivation(!showDerivation)}
                            className="text-sm text-[var(--accent-primary)] hover:underline"
                        >
                            {showDerivation ? "Hide" : "Show"} derivation
                        </button>
                        {showDerivation && (
                            <div className="mt-2 space-y-1.5 pl-4 border-l-2 border-border">
                                {derivation.map((step, i) => (
                                    <p key={i} className="text-sm text-muted-foreground font-mono">
                                        {step}
                                    </p>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
