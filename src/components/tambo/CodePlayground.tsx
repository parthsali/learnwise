"use client";

import { z } from "zod";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Copy, Check, Play, Code } from "lucide-react";
import { cn } from "@/lib/utils";

export const codePlaygroundSchema = z.object({
    language: z.enum(["javascript", "python", "html", "css", "typescript"]).default("javascript"),
    initialCode: z.string().default("// Write your code here"),
    title: z.string().optional().default("Code Playground"),
    description: z.string().optional(),
    readOnly: z.boolean().optional().default(false),
    showOutput: z.boolean().optional().default(true),
});

type CodePlaygroundProps = z.infer<typeof codePlaygroundSchema>;

export function CodePlayground({
    language,
    initialCode,
    title,
    description,
    readOnly = false,
    showOutput = true,
}: CodePlaygroundProps) {
    const [code, setCode] = useState(initialCode);
    const [output, setOutput] = useState<string>("");
    const [copied, setCopied] = useState(false);

    const handleRun = () => {
        if (language === "javascript" || language === "typescript") {
            try {
                const logs: string[] = [];
                const originalLog = console.log;
                console.log = (...args) => logs.push(args.map(String).join(" "));
                // eslint-disable-next-line no-eval
                eval(code);
                console.log = originalLog;
                setOutput(logs.join("\n") || "// No output");
            } catch (error) {
                setOutput(`Error: ${error instanceof Error ? error.message : "Unknown error"}`);
            }
        } else {
            setOutput(`// ${language} execution not supported in browser`);
        }
    };

    const handleCopy = async () => {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const langColors: Record<string, string> = {
        javascript: "text-yellow-500",
        typescript: "text-blue-500",
        python: "text-green-500",
        html: "text-orange-500",
        css: "text-purple-500",
    };

    return (
        <Card className="w-full border border-border overflow-hidden">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Code className={cn("h-4 w-4", langColors[language])} />
                        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
                    </div>
                    <Badge variant="outline" className="text-xs font-mono">
                        {language}
                    </Badge>
                </div>
                {description && (
                    <p className="text-sm text-muted-foreground mt-1">{description}</p>
                )}
            </CardHeader>
            <CardContent className="p-0">
                {/* Editor */}
                <div className="relative">
                    <div className="flex items-center justify-between px-4 py-2 bg-muted/50 border-y border-border">
                        <span className="text-xs text-muted-foreground">Code</span>
                        <div className="flex gap-1">
                            <Button variant="ghost" size="sm" onClick={handleCopy} className="h-7 px-2 text-xs">
                                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                            </Button>
                        </div>
                    </div>
                    <textarea
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        readOnly={readOnly}
                        className="w-full p-4 font-mono text-sm bg-muted/30 resize-none focus:outline-none min-h-[160px]"
                        spellCheck={false}
                    />
                </div>

                {/* Actions */}
                <div className="px-4 py-3 border-t border-border flex justify-end">
                    <Button
                        onClick={handleRun}
                        size="sm"
                        className="gap-1.5 bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-dark)] text-white"
                    >
                        <Play className="h-3 w-3" />
                        Run
                    </Button>
                </div>

                {/* Output */}
                {showOutput && output && (
                    <div className="border-t border-border">
                        <div className="px-4 py-2 bg-muted/50">
                            <span className="text-xs text-muted-foreground">Output</span>
                        </div>
                        <pre className="p-4 text-sm font-mono text-muted-foreground whitespace-pre-wrap bg-muted/30 min-h-[60px]">
                            {output}
                        </pre>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
