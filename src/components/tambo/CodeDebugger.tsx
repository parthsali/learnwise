"use client";

import { z } from "zod";
import React, { useState, useMemo, useEffect } from "react";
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
    title: z.string().default("Code Walkthrough").describe("Title of the debugging session"),
    language: z.string().default("javascript").describe("Programming language (e.g., javascript, python)"),
    code: z.string().describe("The **COMPLETE** source code to debug. MUST be provided."),
    steps: z.array(z.object({
        line: z.number().describe("1-indexed line number being executed"),
        explanation: z.string().describe("Short explanation of what happens at this step"),
        variables: z.array(z.object({
            name: z.string().describe("Variable name"),
            value: z.string().describe("Current value"),
            changed: z.boolean().optional().describe("True if the variable changed in this step"),
        })).optional().default([]),
        output: z.string().optional().describe("Console output produced at this step (if any)"),
    })).min(1).describe("A detailed sequence of execution steps. MUST include at least one step."),
    finalOutput: z.string().optional().describe("The final output of the program execution"),
});

type CodeDebuggerProps = z.infer<typeof codeDebuggerSchema> & {
    autoPlay?: boolean;
};

export function CodeDebugger({
    title = "Code Walkthrough",
    language = "javascript",
    code = "",
    steps = [],
    finalOutput,
    autoPlay = true // Default to true as requested
}: CodeDebuggerProps) {
    const [currentStep, setCurrentStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showVariables, setShowVariables] = useState(true);

    const codeLines = useMemo(() => code ? code.split("\n") : [], [code]);
    const step = steps[currentStep];
    const isComplete = steps.length > 0 && currentStep >= steps.length - 1;

    // Initialize auto-play
    useEffect(() => {
        if (autoPlay && steps.length > 0) {
            setIsPlaying(true);
        }
    }, [autoPlay, steps.length]);

    // Auto-play timer
    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (isPlaying && !isComplete) {
            timer = setTimeout(() => {
                setCurrentStep(prev => {
                    const next = prev + 1;
                    if (next >= steps.length - 1) {
                        setIsPlaying(false); // Stop at the end
                    }
                    return Math.min(next, steps.length - 1);
                });
            }, 1000); // 1s delay
        }
        return () => clearTimeout(timer);
    }, [isPlaying, isComplete, currentStep, steps.length]);

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(prev => prev + 1);
            setIsPlaying(false); // Pause on manual interaction
        }
    };

    const handlePrev = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
            setIsPlaying(false); // Pause on manual interaction
        }
    };

    const handleReset = () => {
        setCurrentStep(0);
        setIsPlaying(false);
    };

    // Empty state - robust check
    if (!code || steps.length === 0) {
        return (
            <Card className="w-full border border-border">
                <CardHeader className="pb-3">
                    <CardTitle className="text-lg font-semibold">{title}</CardTitle>
                </CardHeader>
                <CardContent className="py-8 text-center text-muted-foreground">
                    <Bug className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm font-medium">Waiting for code...</p>
                    <p className="text-xs mt-1">Generating debug steps...</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="w-full border border-border overflow-hidden bg-background/50 backdrop-blur-sm">
            <CardHeader className="pb-3 border-b border-border/50">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-md bg-violet-500/10">
                            <Bug className="h-4 w-4 text-violet-500" />
                        </div>
                        <CardTitle className="text-base font-semibold tracking-tight">{title}</CardTitle>
                    </div>
                    <Badge variant="outline" className="text-[10px] font-mono uppercase tracking-wider bg-muted/50">{language}</Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-0 p-0">
                {/* Code Panel */}
                <div className="bg-[#1e1e1e] overflow-x-auto max-h-[300px] overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent">
                    <pre className="p-4 text-sm leading-relaxed font-mono">
                        {codeLines.map((line, i) => {
                            const lineNum = i + 1;
                            const isCurrentLine = step?.line === lineNum;
                            const isExecuted = step?.line ? lineNum < step.line : false; // Simple heuristic for executed lines

                            return (
                                <div
                                    key={i}
                                    id={`line-${lineNum}`}
                                    className={cn(
                                        "flex transition-all duration-300 relative",
                                        isCurrentLine && "bg-violet-500/20 -mx-4 px-4 border-l-2 border-violet-500"
                                    )}
                                >
                                    <span className="w-8 shrink-0 text-right pr-4 text-zinc-600 select-none text-xs pt-0.5">
                                        {lineNum}
                                    </span>
                                    <code className={cn(
                                        "block flex-1 min-w-0 break-all",
                                        isCurrentLine ? "text-white font-medium" : "text-zinc-400"
                                    )}>
                                        {line || " "}
                                    </code>
                                    {isCurrentLine && (
                                        <div className="absolute right-2 top-1/2 -translate-y-1/2">
                                            <span className="relative flex h-2 w-2">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
                                            </span>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </pre>
                </div>

                {/* Controls Bar */}
                <div className="px-3 py-2 border-b border-border bg-muted/20 flex items-center justify-between sticky top-0">
                    <div className="flex items-center gap-1">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 hover:bg-violet-500/10 hover:text-violet-600"
                            onClick={handleReset}
                            title="Reset"
                        >
                            <RotateCcw className="h-3.5 w-3.5" />
                        </Button>
                        <div className="w-px h-4 bg-border mx-1" />
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 hover:bg-violet-500/10 hover:text-violet-600"
                            onClick={handlePrev}
                            disabled={currentStep === 0}
                            title="Previous Step"
                        >
                            <SkipBack className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                            variant={isPlaying ? "destructive" : "default"}
                            size="icon"
                            className={cn(
                                "h-7 w-7 rounded-md transition-all shadow-sm",
                                isPlaying
                                    ? "bg-red-500/10 text-red-500 hover:bg-red-500/20 hover:text-red-600 border border-red-200/20"
                                    : "bg-violet-600 text-white hover:bg-violet-700 border-transparent"
                            )}
                            onClick={() => setIsPlaying(!isPlaying)}
                            title={isPlaying ? "Pause" : "Play"}
                        >
                            {isPlaying ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5 fill-current" />}
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 hover:bg-violet-500/10 hover:text-violet-600"
                            onClick={handleNext}
                            disabled={isComplete}
                            title="Next Step"
                        >
                            <SkipForward className="h-3.5 w-3.5" />
                        </Button>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                            Step {currentStep + 1} / {steps.length}
                        </span>
                        {isComplete && (
                            <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 text-[10px] border-emerald-200/20 h-5 px-1.5 gap-1">
                                <CheckCircle2 className="h-3 w-3" />
                                Done
                            </Badge>
                        )}
                    </div>
                </div>

                {/* Explanation Area */}
                <div className="p-4 bg-background">
                    {step && (
                        <div className="space-y-4">
                            <div className="flex gap-3">
                                <div className="mt-0.5 w-5 h-5 rounded-full bg-violet-600 text-white flex items-center justify-center text-[10px] font-bold shrink-0 shadow-sm shadow-violet-500/20">
                                    {currentStep + 1}
                                </div>
                                <div className="flex-1 space-y-2">
                                    <div className="flex items-baseline justify-between">
                                        <h4 className="text-sm font-semibold text-foreground">
                                            Executing Line {step.line}
                                        </h4>
                                    </div>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {step.explanation}
                                    </p>
                                </div>
                            </div>

                            {/* Console Output */}
                            {step.output && (
                                <div className="ml-8 mt-2 p-2.5 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-xs">
                                    <div className="flex items-center gap-2 text-zinc-500 text-[10px] mb-1 uppercase tracking-wider">
                                        <span>Console Output</span>
                                    </div>
                                    <div className="text-emerald-400">
                                        <span className="text-zinc-600 mr-2">➜</span>
                                        {step.output}
                                    </div>
                                </div>
                            )}

                            {/* Variables Panel */}
                            {step.variables && step.variables.length > 0 && (
                                <div className="ml-8 mt-2 rounded-lg border border-border bg-muted/20 overflow-hidden">
                                    <button
                                        onClick={() => setShowVariables(!showVariables)}
                                        className="w-full px-3 py-2 flex items-center justify-between text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-colors"
                                    >
                                        <span className="flex items-center gap-2">
                                            <Variable className="h-3.5 w-3.5" />
                                            Variables State
                                        </span>
                                        {showVariables ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                                    </button>

                                    {showVariables && (
                                        <div className="px-3 pb-3 pt-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                                            {step.variables.map((v, i) => (
                                                <div
                                                    key={i}
                                                    className={cn(
                                                        "px-2.5 py-1.5 rounded-md border text-xs font-mono flex items-center justify-between transition-colors",
                                                        v.changed
                                                            ? "border-amber-500/30 bg-amber-500/5 text-amber-700 dark:text-amber-400"
                                                            : "border-border/50 bg-background text-zinc-500"
                                                    )}
                                                >
                                                    <span className="font-semibold">{v.name}</span>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-zinc-300">=</span>
                                                        <span className={cn(
                                                            "truncate max-w-[120px]",
                                                            v.changed && "font-bold"
                                                        )}>
                                                            {v.value}
                                                        </span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Final Output */}
                {isComplete && finalOutput && (
                    <div className="border-t border-border p-4 bg-emerald-500/5">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                                Program Finished
                            </p>
                        </div>
                        <pre className="font-mono text-xs text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 p-3 rounded-lg border border-emerald-500/20 whitespace-pre-wrap">
                            {finalOutput}
                        </pre>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
