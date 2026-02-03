"use client";

import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Flame, Star, Trophy, Zap, Brain } from "lucide-react";

export const progressTrackerSchema = z.object({
    title: z.string().optional().default("Progress"),
    topics: z.array(z.object({
        name: z.string().default("Topic").describe("Topic name"),
        progress: z.number().min(0).max(100).default(0).describe("Progress percentage"),
        completedLessons: z.number().optional(),
        totalLessons: z.number().optional(),
    })).default([]).describe("Topics with progress"),
    streakDays: z.number().optional().default(0),
    totalXP: z.number().optional().default(0),
    badges: z.array(z.object({
        name: z.string().default("Badge"),
        icon: z.enum(["star", "trophy", "zap", "brain"]).default("star"),
        earned: z.boolean().default(false),
    })).default([]),
});

export const progressTrackerBaseSchema = progressTrackerSchema;

type ProgressTrackerProps = z.infer<typeof progressTrackerSchema>;

const iconMap = { star: Star, trophy: Trophy, zap: Zap, brain: Brain };

export function ProgressTrackerBase({ title, topics, streakDays, totalXP, badges }: ProgressTrackerProps) {
    const overallProgress = topics.length
        ? Math.round(topics.reduce((sum, t) => sum + t.progress, 0) / topics.length)
        : 0;

    return (
        <Card className="w-full border border-border">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-semibold">{title}</CardTitle>
                    <Badge variant="outline" className="text-xs">{overallProgress}%</Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Stats */}
                <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                        <Flame className="h-4 w-4 text-orange-500" />
                        <span className="text-sm font-medium">{streakDays} days</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-[var(--accent-primary)]" />
                        <span className="text-sm font-medium">{totalXP} XP</span>
                    </div>
                </div>

                {/* Topics */}
                <div className="space-y-3">
                    {topics.map((topic, i) => (
                        <div key={i}>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="text-muted-foreground">{topic.name}</span>
                                <span className="text-xs tabular-nums">{topic.progress}%</span>
                            </div>
                            <Progress value={topic.progress} className="h-1.5" />
                        </div>
                    ))}
                </div>

                {/* Badges */}
                {badges && badges.length > 0 && (
                    <div className="pt-2 border-t border-border">
                        <p className="text-xs text-muted-foreground mb-2">Badges</p>
                        <div className="flex gap-2">
                            {badges.map((badge, i) => {
                                const Icon = iconMap[badge.icon] || Star;
                                return (
                                    <div
                                        key={i}
                                        className={`w-8 h-8 rounded-lg flex items-center justify-center ${badge.earned
                                            ? "bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]"
                                            : "bg-muted text-muted-foreground/50"
                                            }`}
                                        title={badge.name}
                                    >
                                        <Icon className="h-4 w-4" />
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

