"use client";

import { z } from "zod";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, RotateCcw, Shuffle } from "lucide-react";
import { cn } from "@/lib/utils";

export const flashCardSchema = z.object({
    title: z.string().optional().default("Flashcards").describe("Title for the flashcard deck"),
    cards: z
        .array(
            z.object({
                front: z.string().default("Question").describe("Front side of the card"),
                back: z.string().default("Answer").describe("Back side of the card"),
            })
        )
        .default([])
        .describe("Array of flashcards"),
    shuffle: z.boolean().optional().default(false).describe("Whether to shuffle"),
});

type FlashCardProps = z.infer<typeof flashCardSchema>;

export function FlashCard({ title, cards, shuffle }: FlashCardProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [cardOrder, setCardOrder] = useState(() =>
        shuffle ? [...Array(cards.length).keys()].sort(() => Math.random() - 0.5) : [...Array(cards.length).keys()]
    );

    const handleNext = () => {
        if (currentIndex < cards.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setIsFlipped(false);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
            setIsFlipped(false);
        }
    };

    const handleShuffle = () => {
        setCardOrder([...Array(cards.length).keys()].sort(() => Math.random() - 0.5));
        setCurrentIndex(0);
        setIsFlipped(false);
    };

    const handleReset = () => {
        setCardOrder([...Array(cards.length).keys()]);
        setCurrentIndex(0);
        setIsFlipped(false);
    };

    if (!cards || cards.length === 0) {
        return (
            <Card className="w-full border border-border">
                <CardHeader className="pb-3">
                    <CardTitle className="text-lg font-semibold">{title}</CardTitle>
                </CardHeader>
                <CardContent className="py-8 text-center text-muted-foreground">
                    <p>No flashcards available.</p>
                </CardContent>
            </Card>
        );
    }

    const current = cards[cardOrder[currentIndex]];
    if (!current) return null;

    return (
        <Card className="w-full border border-border">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold">{title}</CardTitle>
                    <span className="text-sm text-muted-foreground">
                        {currentIndex + 1} / {cards.length}
                    </span>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Card */}
                <button
                    onClick={() => setIsFlipped(!isFlipped)}
                    className="w-full aspect-[3/2] rounded-xl border border-border bg-muted/30 p-6 text-center transition-all hover:shadow-md cursor-pointer"
                >
                    <div className="h-full flex flex-col items-center justify-center">
                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                            {isFlipped ? "Answer" : "Question"}
                        </p>
                        <p className={cn(
                            "font-medium",
                            isFlipped ? "text-[var(--accent-primary)]" : ""
                        )}>
                            {isFlipped ? current.back : current.front}
                        </p>
                    </div>
                </button>

                <p className="text-xs text-center text-muted-foreground">
                    Click card to flip
                </p>

                {/* Controls */}
                <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                        <Button variant="outline" size="icon" onClick={handleShuffle} className="h-9 w-9">
                            <Shuffle className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="icon" onClick={handleReset} className="h-9 w-9">
                            <RotateCcw className="h-4 w-4" />
                        </Button>
                    </div>
                    <div className="flex gap-1">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={handlePrev}
                            disabled={currentIndex === 0}
                            className="h-9 w-9"
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={handleNext}
                            disabled={currentIndex === cards.length - 1}
                            className="h-9 w-9"
                        >
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

                {/* Progress dots */}
                <div className="flex justify-center gap-1">
                    {cards.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => { setCurrentIndex(i); setIsFlipped(false); }}
                            className={cn(
                                "w-2 h-2 rounded-full transition-colors",
                                i === currentIndex ? "bg-[var(--accent-primary)]" : "bg-border hover:bg-muted-foreground"
                            )}
                        />
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
