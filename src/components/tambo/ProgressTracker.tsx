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
        <Card className="w-full border border-border bg-background/50 backdrop-blur-sm">
            <CardHeader className="pb-3 border-b border-border/50">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-md bg-emerald-500/10">
                            <Trophy className="h-4 w-4 text-emerald-500" />
                        </div>
                        <CardTitle className="text-base font-semibold">{title}</CardTitle>
                    </div>
                    <Badge variant="outline" className="text-xs font-mono bg-emerald-500/5 text-emerald-600 border-emerald-200/50">
                        {overallProgress}% Complete
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="space-y-6 pt-4">
                {/* Stats */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-orange-500/5 border border-orange-500/10">
                        <div className="flex items-center gap-1.5 mb-1">
                            <Flame className="h-4 w-4 text-orange-500 fill-orange-500" />
                            <span className="text-xs font-medium text-orange-600">Streak</span>
                        </div>
                        <span className="text-lg font-bold text-foreground">{streakDays} Days</span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-violet-500/5 border border-violet-500/10">
                        <div className="flex items-center gap-1.5 mb-1">
                            <Star className="h-4 w-4 text-violet-500 fill-violet-500" />
                            <span className="text-xs font-medium text-violet-600">Total XP</span>
                        </div>
                        <span className="text-lg font-bold text-foreground">{totalXP}</span>
                    </div>
                </div>

                {/* Topics */}
                <div className="space-y-4">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Current Topics</h4>
                    <div className="space-y-3">
                        {topics.map((topic, i) => (
                            <div key={i} className="space-y-1.5">
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium text-foreground/90">{topic.name}</span>
                                    <span className="text-xs font-mono text-muted-foreground">{topic.progress}%</span>
                                </div>
                                <div className="h-2 w-full bg-secondary/50 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-linear-to-r from-violet-500 to-fuchsia-500 transition-all duration-500 ease-out"
                                        style={{ width: `${topic.progress}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Badges */}
                {badges && badges.length > 0 && (
                    <div className="pt-2">
                        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Recent Achievements</h4>
                        <div className="flex gap-2 flex-wrap">
                            {badges.map((badge, i) => {
                                const Icon = iconMap[badge.icon] || Star;
                                return (
                                    <div
                                        key={i}
                                        className={`group relative p-2 rounded-xl border flex items-center justify-center transition-all duration-300 ${badge.earned
                                            ? "bg-linear-to-br from-yellow-500/10 to-amber-500/10 border-amber-500/20 text-amber-500 shadow-sm hover:shadow-md hover:border-amber-500/40"
                                            : "bg-muted/50 border-border/50 text-muted-foreground/30 grayscale"
                                            }`}
                                        title={badge.name}
                                    >
                                        <Icon className={`h-5 w-5 ${badge.earned ? "fill-current" : ""}`} />

                                        {/* Tooltip */}
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-popover text-popover-foreground text-[10px] rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border">
                                            {badge.name}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </CardContent>
            <div className="px-4 py-2 bg-muted/20 border-t border-border/50 text-[10px] text-muted-foreground flex justify-between items-center">
                <span>Updated just now</span>
                <span className="flex items-center gap-1">
                    <Zap className="h-3 w-3 text-amber-500" />
                    AI Tracking Active
                </span>
            </div>
        </Card>
    );
}

// Export interactive component
export const ProgressTracker = ProgressTrackerBase;

