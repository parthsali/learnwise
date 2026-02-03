"use client";

import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const conceptCardSchema = z.object({
    title: z.string().default("Concept").describe("Title of the concept"),
    summary: z.string().default("").describe("Brief summary or explanation of the concept"),
    keyPoints: z.array(z.string()).default([]).describe("Key points or important takeaways"),
    subject: z.enum([
        "math", "science", "history", "language", "programming",
        "art", "music", "physics", "chemistry", "biology", "geography", "sports", "general"
    ]).optional().default("general").describe("Subject area of the concept"),
    difficulty: z.enum(["beginner", "intermediate", "advanced"]).optional().default("intermediate"),
    relatedTopics: z.array(z.string()).default([]).describe("Related topics to explore"),
});

type ConceptCardProps = z.infer<typeof conceptCardSchema>;

export function ConceptCard({
    title,
    summary,
    keyPoints,
    subject = "general",
    difficulty = "intermediate",
    relatedTopics,
}: ConceptCardProps) {
    return (
        <Card className="w-full border border-border overflow-hidden">
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
                        <p className="text-xs text-muted-foreground mt-1 capitalize">{subject}</p>
                    </div>
                    <Badge variant="outline" className="text-xs capitalize shrink-0">
                        {difficulty}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Summary */}
                {summary && (
                    <p className="text-sm text-muted-foreground leading-relaxed">{summary}</p>
                )}

                {/* Key Points */}
                {keyPoints && keyPoints.length > 0 && (
                    <div className="space-y-2">
                        <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                            <Lightbulb className="h-3 w-3" />
                            Key Points
                        </h4>
                        <ul className="space-y-1.5">
                            {keyPoints.map((point, index) => (
                                <li key={index} className="flex items-start gap-2 text-sm">
                                    <ChevronRight className="h-4 w-4 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Related Topics */}
                {relatedTopics && relatedTopics.length > 0 && (
                    <div className="pt-2 border-t">
                        <div className="flex flex-wrap gap-1.5">
                            {relatedTopics.map((topic, index) => (
                                <Badge key={index} variant="secondary" className="text-xs font-normal">
                                    {topic}
                                </Badge>
                            ))}
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
