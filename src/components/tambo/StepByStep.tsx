"use client";

import { z } from "zod";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Check, ChevronDown, ChevronUp, Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";

export const stepByStepSchema = z.object({
    title: z.string().default("Solution").describe("Title"),
    problem: z.string().optional().describe("Problem statement"),
    steps: z.array(z.object({
        title: z.string().default("Step").describe("Step title"),
        content: z.string().default("").describe("Step content"),
        formula: z.string().optional().describe("Formula used"),
        hint: z.string().optional().describe("Helpful hint"),
    })).default([]).describe("Solution steps"),
    finalAnswer: z.string().optional().describe("Final answer"),
    subject: z.string().optional().default("math"),
});

type StepByStepProps = z.infer<typeof stepByStepSchema>;

export function StepByStep({ title = "Solution", problem, steps = [], finalAnswer, subject = "math" }: StepByStepProps) {
    const [currentStep, setCurrentStep] = useState(0);
    const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
    const [expandedSteps, setExpandedSteps] = useState<Set<number>>(new Set([0]));

    const progress = steps.length > 0 ? (completedSteps.size / steps.length) * 100 : 0;

    const toggleStep = (index: number) => {
        const newExpanded = new Set(expandedSteps);
        if (newExpanded.has(index)) newExpanded.delete(index);
        else newExpanded.add(index);
        setExpandedSteps(newExpanded);
    };

    const completeStep = (index: number) => {
        const newCompleted = new Set(completedSteps);
        newCompleted.add(index);
        setCompletedSteps(newCompleted);
        if (index < steps.length - 1) {
            setCurrentStep(index + 1);
            setExpandedSteps(new Set([index + 1]));
        }
    };

    // Empty state
    if (!steps || steps.length === 0) {
        return (
            <Card className="w-full border border-border">
                <CardHeader className="pb-3">
                    <CardTitle className="text-lg font-semibold">{title}</CardTitle>
                    {problem && <p className="text-sm text-muted-foreground mt-2">{problem}</p>}
                </CardHeader>
                <CardContent className="py-8 text-center text-muted-foreground">
                    <p className="text-sm">No steps available yet.</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="w-full border border-border">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold">{title}</CardTitle>
                    <Badge variant="outline" className="text-xs capitalize">{subject}</Badge>
                </div>
                {problem && <p className="text-sm text-muted-foreground mt-2">{problem}</p>}
                <div className="mt-3">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                        <span>{completedSteps.size} of {steps.length} steps</span>
                        <span>{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} className="h-1" />
                </div>
            </CardHeader>
            <CardContent className="space-y-2">
                {steps.map((step, index) => {
                    const isCompleted = completedSteps.has(index);
                    const isExpanded = expandedSteps.has(index);

                    return (
                        <div key={index} className={cn(
                            "border rounded-lg overflow-hidden transition-all",
                            isCompleted ? "border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/5" : "border-border"
                        )}>
                            <button
                                onClick={() => toggleStep(index)}
                                className="w-full p-3 flex items-center justify-between text-left"
                            >
                                <div className="flex items-center gap-3">
                                    <div className={cn(
                                        "w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium border",
                                        isCompleted
                                            ? "bg-[var(--accent-primary)] border-[var(--accent-primary)] text-white"
                                            : "border-border"
                                    )}>
                                        {isCompleted ? <Check className="h-3 w-3" /> : index + 1}
                                    </div>
                                    <span className="font-medium text-sm">{step.title}</span>
                                </div>
                                {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                            </button>

                            {isExpanded && (
                                <div className="px-3 pb-3 space-y-3">
                                    <p className="text-sm text-muted-foreground pl-9">{step.content}</p>

                                    {step.formula && (
                                        <div className="ml-9 p-2 rounded bg-muted/50 font-mono text-sm">
                                            {step.formula}
                                        </div>
                                    )}

                                    {step.hint && (
                                        <div className="ml-9 flex items-start gap-2 text-sm text-muted-foreground">
                                            <Lightbulb className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                                            {step.hint}
                                        </div>
                                    )}

                                    {!isCompleted && (
                                        <div className="pl-9">
                                            <Button
                                                size="sm"
                                                onClick={() => completeStep(index)}
                                                className="bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-dark)] text-white"
                                            >
                                                Complete Step
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}

                {finalAnswer && completedSteps.size === steps.length && (
                    <div className="mt-4 p-4 rounded-lg border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/5">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Final Answer</p>
                        <p className="font-semibold text-[var(--accent-primary)]">{finalAnswer}</p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
