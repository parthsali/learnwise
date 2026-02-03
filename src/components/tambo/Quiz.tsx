"use client";

import { z } from "zod";
import { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Check, X, RotateCcw, Trophy, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const quizSchema = z.object({
    title: z.string().default("Quiz").describe("Title of the quiz"),
    subject: z.string().optional().describe("Subject area"),
    questions: z
        .array(
            z.object({
                question: z.string().default("Question").describe("The question text"),
                type: z.enum(["multiple_choice", "true_false"]).default("multiple_choice"),
                options: z.array(z.string()).default(["Option A", "Option B"]).describe("Answer options"),
                correctAnswer: z.number().default(0).describe("Index of correct answer"),
                explanation: z.string().optional().describe("Explanation for the answer"),
            })
        )
        .default([])
        .describe("Array of quiz questions"),
    difficulty: z.enum(["easy", "medium", "hard"]).optional().default("medium"),
});

type QuizProps = z.infer<typeof quizSchema>;

export function Quiz({ title, subject, questions = [], difficulty = "medium" }: QuizProps) {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [showResult, setShowResult] = useState(false);
    const [score, setScore] = useState(0);
    const [answers, setAnswers] = useState<(number | null)[]>(() => new Array(questions.length).fill(null));
    const [isComplete, setIsComplete] = useState(false);

    const question = questions?.[currentQuestion];
    const progress = questions.length ? ((currentQuestion + 1) / questions.length) * 100 : 0;

    const handleSelectAnswer = useCallback((index: number) => {
        if (showResult) return;
        setSelectedAnswer(index);
    }, [showResult]);

    const handleSubmitAnswer = useCallback(() => {
        if (selectedAnswer === null || !question) return;
        const isCorrect = selectedAnswer === question.correctAnswer;
        if (isCorrect) setScore((prev) => prev + 1);
        const newAnswers = [...answers];
        newAnswers[currentQuestion] = selectedAnswer;
        setAnswers(newAnswers);
        setShowResult(true);
    }, [selectedAnswer, question?.correctAnswer, answers, currentQuestion]);

    const handleNextQuestion = useCallback(() => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion((prev) => prev + 1);
            setSelectedAnswer(null);
            setShowResult(false);
        } else {
            setIsComplete(true);
        }
    }, [currentQuestion, questions.length]);

    const handleRestart = useCallback(() => {
        setCurrentQuestion(0);
        setSelectedAnswer(null);
        setShowResult(false);
        setScore(0);
        setAnswers(new Array(questions.length).fill(null));
        setIsComplete(false);
    }, [questions.length]);

    // Handle empty questions array - Moved after hooks to prevent React Hooks violation
    if (!questions || questions.length === 0) {
        return (
            <Card className="w-full border border-border">
                <CardContent className="py-8 text-center text-muted-foreground">
                    <p>No questions available for this quiz.</p>
                </CardContent>
            </Card>
        );
    }

    if (isComplete) {
        const percentage = Math.round((score / questions.length) * 100);
        return (
            <Card className="w-full border border-border">
                <CardContent className="pt-8 pb-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-[var(--accent-primary)] flex items-center justify-center mx-auto mb-4">
                        <Trophy className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-1">Quiz Complete!</h3>
                    <p className="text-muted-foreground mb-4">
                        You scored {score} out of {questions.length}
                    </p>
                    <div className="text-4xl font-bold text-[var(--accent-primary)] mb-6">
                        {percentage}%
                    </div>
                    <Button onClick={handleRestart} variant="outline" className="gap-2">
                        <RotateCcw className="h-4 w-4" />
                        Try Again
                    </Button>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="w-full border border-border">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
                        {subject && (
                            <p className="text-xs text-muted-foreground mt-1">{subject}</p>
                        )}
                    </div>
                    <Badge variant="outline" className="text-xs capitalize">
                        {difficulty}
                    </Badge>
                </div>
                <div className="mt-3">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                        <span>Question {currentQuestion + 1} of {questions.length}</span>
                        <span>{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} className="h-1" />
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Question */}
                <p className="font-medium">{question.question}</p>

                {/* Options */}
                <div className="space-y-2">
                    {question.options.map((option, index) => {
                        const isSelected = selectedAnswer === index;
                        const isCorrect = index === question.correctAnswer;
                        const showCorrect = showResult && isCorrect;
                        const showIncorrect = showResult && isSelected && !isCorrect;

                        return (
                            <button
                                key={index}
                                onClick={() => handleSelectAnswer(index)}
                                disabled={showResult}
                                className={cn(
                                    "w-full p-3 text-left text-sm rounded-lg border transition-all",
                                    "hover:border-[var(--accent-primary)]",
                                    isSelected && !showResult && "border-[var(--accent-primary)] bg-[var(--accent-primary)]/5",
                                    showCorrect && "border-green-500 bg-green-500/10",
                                    showIncorrect && "border-red-500 bg-red-500/10",
                                    !isSelected && !showCorrect && "border-border"
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={cn(
                                        "w-6 h-6 rounded-full border flex items-center justify-center text-xs font-medium shrink-0",
                                        showCorrect && "border-green-500 bg-green-500 text-white",
                                        showIncorrect && "border-red-500 bg-red-500 text-white",
                                        isSelected && !showResult && "border-[var(--accent-primary)] text-[var(--accent-primary)]"
                                    )}>
                                        {showCorrect ? <Check className="h-3 w-3" /> :
                                            showIncorrect ? <X className="h-3 w-3" /> :
                                                String.fromCharCode(65 + index)}
                                    </div>
                                    <span>{option}</span>
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* Explanation */}
                {showResult && question.explanation && (
                    <div className="p-3 rounded-lg bg-muted text-sm">
                        <span className="font-medium">Explanation: </span>
                        {question.explanation}
                    </div>
                )}

                {/* Actions */}
                <div className="flex justify-end pt-2">
                    {!showResult ? (
                        <Button
                            onClick={handleSubmitAnswer}
                            disabled={selectedAnswer === null}
                            className="bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-dark)] text-white"
                        >
                            Check Answer
                        </Button>
                    ) : (
                        <Button onClick={handleNextQuestion} className="gap-1 bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-dark)] text-white">
                            {currentQuestion < questions.length - 1 ? "Next" : "Finish"}
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
