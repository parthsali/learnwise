"use client";

import { z } from "zod";
import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Play,
    Pause,
    SkipForward,
    SkipBack,
    RotateCcw,
    Bug,
    Variable,
    ArrowRight,
    CheckCircle2,
    ChevronDown,
    ChevronUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const codeDebuggerSchema = z.object({
    title: z.string().default("Code Walkthrough").describe("Title"),
    language: z.string().default("javascript").describe("Programming language"),
    code: z.string().default("").describe("The complete code to debug"),
    steps: z.array(z.object({
        line: z.number().describe("Line number being executed (1-indexed)"),
        explanation: z.string().describe("What happens at this step"),
        variables: z.array(z.object({
            name: z.string().describe("Variable name"),
            value: z.string().describe("Current value"),
            changed: z.boolean().optional().describe("Did this variable change?"),
        })).optional().default([]),
        output: z.string().optional().describe("Any console output at this step"),
    })).default([]).describe("Execution steps"),
    finalOutput: z.string().optional().describe("Final program output"),
});

type CodeDebuggerProps = z.infer<typeof codeDebuggerSchema>;

export function CodeDebugger({
    title = "Code Walkthrough",
    language = "javascript",
    code = "",
    steps = [],
    finalOutput
}: CodeDebuggerProps) {
    const [currentStep, setCurrentStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showVariables, setShowVariables] = useState(true);

    const codeLines = useMemo(() => code.split("\n"), [code]);
    const step = steps[currentStep];
    const isComplete = currentStep >= steps.length - 1;

    // Auto-play functionality
    useState(() => {
        if (isPlaying && !isComplete) {
            const timer = setTimeout(() => {
                setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
            }, 2000);
            return () => clearTimeout(timer);
        }
    });

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handlePrev = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleReset = () => {
        setCurrentStep(0);
        setIsPlaying(false);
    };

    // Empty state
    if (!code || steps.length === 0) {
        return (
            <Card className="w-full border border-border">
                <CardHeader className="pb-3">
                    <CardTitle className="text-lg font-semibold">{title}</CardTitle>
                </CardHeader>
                <CardContent className="py-8 text-center text-muted-foreground">
                    <Bug className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No code to debug.</p>
                    <p className="text-xs mt-1">Ask me to explain code step by step!</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="w-full border border-border overflow-hidden">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Bug className="h-5 w-5 text-violet-500" />
                        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
                    </div>
                    <Badge variant="outline" className="text-xs font-mono">{language}</Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-4 p-0">
                {/* Code Panel */}
                <div className="border-t border-border bg-[#1e1e1e] overflow-x-auto">
                    <pre className="p-4 text-sm leading-relaxed">
                        {codeLines.map((line, i) => {
                            const lineNum = i + 1;
                            const isCurrentLine = step?.line === lineNum;
                            const isExecuted = steps.slice(0, currentStep + 1).some(s => s.line === lineNum);

                            return (
                                <div
                                    key={i}
                                    className={cn(
                                        "flex transition-all duration-200",
                                        isCurrentLine && "bg-violet-500/20 -mx-4 px-4 border-l-2 border-violet-500",
                                        isExecuted && !isCurrentLine && "opacity-50"
                                    )}
                                >
                                    <span className="w-8 shrink-0 text-right pr-4 text-zinc-500 select-none font-mono text-xs">
                                        {lineNum}
                                    </span>
                                    <code className={cn(
                                        "font-mono",
                                        isCurrentLine ? "text-white" : "text-zinc-300"
                                    )}>
                                        {line || " "}
                                    </code>
                                    {isCurrentLine && (
                                        <ArrowRight className="ml-2 h-4 w-4 text-violet-400 animate-pulse" />
                                    )}
                                </div>
                            );
                        })}
                    </pre>
                </div>

                {/* Controls */}
                <div className="px-4 flex items-center justify-between">
                    <div className="flex items-center gap-1">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={handleReset}
                        >
                            <RotateCcw className="h-4 w-4" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={handlePrev}
                            disabled={currentStep === 0}
                        >
                            <SkipBack className="h-4 w-4" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setIsPlaying(!isPlaying)}
                        >
                            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={handleNext}
                            disabled={isComplete}
                        >
                            <SkipForward className="h-4 w-4" />
                        </Button>
                    </div>
                    <div className="text-xs text-muted-foreground">
                        Step {currentStep + 1} of {steps.length}
                        {isComplete && (
                            <CheckCircle2 className="inline-block ml-2 h-4 w-4 text-emerald-500" />
                        )}
                    </div>
                </div>

                {/* Current Step Explanation */}
                {step && (
                    <div className="px-4 py-3 border-t border-border bg-muted/30">
                        <div className="flex items-start gap-3">
                            <div className="w-6 h-6 rounded-full bg-violet-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                                {currentStep + 1}
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-medium">Line {step.line}</p>
                                <p className="text-sm text-muted-foreground mt-1">{step.explanation}</p>

                                {/* Console Output */}
                                {step.output && (
                                    <div className="mt-2 p-2 rounded bg-zinc-900 text-emerald-400 font-mono text-xs">
                                        <span className="text-zinc-500">→ </span>{step.output}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Variables Panel */}
                {step?.variables && step.variables.length > 0 && (
                    <div className="border-t border-border">
                        <button
                            onClick={() => setShowVariables(!showVariables)}
                            className="w-full px-4 py-2 flex items-center justify-between text-sm text-muted-foreground hover:bg-muted/30 transition-colors"
                        >
                            <span className="flex items-center gap-2">
                                <Variable className="h-4 w-4" />
                                Variables ({step.variables.length})
                            </span>
                            {showVariables ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                        </button>

                        {showVariables && (
                            <div className="px-4 pb-4 pt-2 grid grid-cols-2 gap-2">
                                {step.variables.map((v, i) => (
                                    <div
                                        key={i}
                                        className={cn(
                                            "p-2 rounded-lg border text-sm font-mono",
                                            v.changed
                                                ? "border-amber-500/50 bg-amber-500/10"
                                                : "border-border bg-muted/30"
                                        )}
                                    >
                                        <span className="text-muted-foreground">{v.name}</span>
                                        <span className="mx-2">=</span>
                                        <span className={cn(
                                            "font-medium",
                                            v.changed && "text-amber-500"
                                        )}>
                                            {v.value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Final Output */}
                {isComplete && finalOutput && (
                    <div className="px-4 pb-4">
                        <div className="p-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10">
                            <p className="text-xs text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-1 font-medium">
                                Final Output
                            </p>
                            <pre className="font-mono text-sm text-emerald-700 dark:text-emerald-300">
                                {finalOutput}
                            </pre>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
