"use client";

import { z } from "zod";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, ChevronUp, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

export const timelineSchema = z.object({
    title: z.string().optional().default("Timeline").describe("Title for the timeline"),
    events: z
        .array(
            z.object({
                date: z.string().default("Unknown").describe("Date or time period"),
                title: z.string().default("Event").describe("Title of the event"),
                description: z.string().default("").describe("Description"),
                category: z.string().optional().describe("Category of event"),
            })
        )
        .default([])
        .describe("Array of timeline events"),
    showAll: z.boolean().optional().default(false),
});

type TimelineProps = z.infer<typeof timelineSchema>;

export function Timeline({ title, events, showAll = false }: TimelineProps) {
    const [expanded, setExpanded] = useState(showAll);
    const displayEvents = expanded ? events : events.slice(0, 4);

    return (
        <Card className="w-full border border-border">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold">{title}</CardTitle>
                    <Badge variant="outline" className="text-xs">
                        {events.length} events
                    </Badge>
                </div>
            </CardHeader>
            <CardContent>
                <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-border" />

                    {/* Events */}
                    <div className="space-y-4">
                        {displayEvents.map((event, index) => (
                            <div key={index} className="relative pl-7">
                                {/* Dot */}
                                <div className={cn(
                                    "absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 bg-background",
                                    index === 0 ? "border-[var(--accent-primary)]" : "border-border"
                                )}>
                                    {index === 0 && (
                                        <div className="absolute inset-1 rounded-full bg-[var(--accent-primary)]" />
                                    )}
                                </div>

                                <div className="min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-xs font-medium text-[var(--accent-primary)]">
                                            {event.date}
                                        </span>
                                        {event.category && (
                                            <Badge variant="secondary" className="text-xs font-normal">
                                                {event.category}
                                            </Badge>
                                        )}
                                    </div>
                                    <h4 className="font-medium text-sm">{event.title}</h4>
                                    {event.description && (
                                        <p className="text-sm text-muted-foreground mt-0.5">
                                            {event.description}
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Show more */}
                    {events.length > 4 && (
                        <button
                            onClick={() => setExpanded(!expanded)}
                            className="mt-4 w-full py-2 text-sm text-muted-foreground hover:text-foreground flex items-center justify-center gap-1 transition-colors"
                        >
                            {expanded ? (
                                <>Show less <ChevronUp className="h-4 w-4" /></>
                            ) : (
                                <>Show {events.length - 4} more <ChevronDown className="h-4 w-4" /></>
                            )}
                        </button>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
