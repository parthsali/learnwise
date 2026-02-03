"use client";

import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, X, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export const comparisonTableSchema = z.object({
    title: z.string().default("Comparison").describe("Title"),
    items: z.array(z.string()).default([]).describe("Items to compare"),
    features: z.array(z.object({
        name: z.string().default("Feature").describe("Feature name"),
        values: z.array(z.union([z.string(), z.boolean(), z.number()])).default([]).describe("Values for each item"),
        category: z.string().optional().describe("Category"),
    })).default([]).describe("Features to compare"),
    highlightIndex: z.number().optional().describe("Index to highlight"),
});

type ComparisonTableProps = z.infer<typeof comparisonTableSchema>;

function renderValue(value: string | boolean | number) {
    if (typeof value === "boolean") {
        return value ? (
            <Check className="h-4 w-4 text-green-500" />
        ) : (
            <X className="h-4 w-4 text-red-500" />
        );
    }
    if (value === "partial") {
        return <Minus className="h-4 w-4 text-amber-500" />;
    }
    return <span className="text-sm">{String(value)}</span>;
}

export function ComparisonTable({ title, items, features, highlightIndex }: ComparisonTableProps) {
    const categories = [...new Set(features.map(f => f.category).filter(Boolean))];


    return (
        <Card className="w-full border border-border overflow-hidden">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold">{title}</CardTitle>
                    <Badge variant="outline" className="text-xs">{items.length} items</Badge>
                </div>
            </CardHeader>
            <CardContent className="p-0">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-t border-border bg-muted/50">
                                <th className="py-3 px-4 text-left font-medium text-muted-foreground">Feature</th>
                                {items.map((item, i) => (
                                    <th
                                        key={i}
                                        className={cn(
                                            "py-3 px-4 text-center font-medium",
                                            highlightIndex === i && "bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]"
                                        )}
                                    >
                                        {item}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {features.map((feature, fi) => (
                                <tr key={fi} className="border-t border-border">
                                    <td className="py-3 px-4 text-muted-foreground">
                                        {feature.name}
                                        {feature.category && (
                                            <span className="ml-2 text-xs px-1.5 py-0.5 rounded bg-muted">
                                                {feature.category}
                                            </span>
                                        )}
                                    </td>
                                    {feature.values.map((value, vi) => (
                                        <td
                                            key={vi}
                                            className={cn(
                                                "py-3 px-4 text-center",
                                                highlightIndex === vi && "bg-[var(--accent-primary)]/5"
                                            )}
                                        >
                                            <div className="flex justify-center">
                                                {renderValue(value)}
                                            </div>
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    );
}
