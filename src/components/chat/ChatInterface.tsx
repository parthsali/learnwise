"use client";

import { useTamboThread, useTamboThreadInput, useTamboSuggestions } from "@tambo-ai/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Send,
    Sparkles,
    ArrowUp,
    Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useRef, useEffect } from "react";

const quickPrompts = [
    "Explain photosynthesis",
    "Quiz me on the solar system",
    "Show me a 3D cube",
    "Create flashcards for Spanish",
    "Solve x² + 5x + 6 = 0",
];

export function ChatInterface() {
    const { thread } = useTamboThread();
    const { value, setValue, submit, isPending } = useTamboThreadInput();
    const { suggestions, accept } = useTamboSuggestions({ maxSuggestions: 3 });
    const scrollRef = useRef<HTMLDivElement>(null);

    // Auto-scroll
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [thread?.messages, isPending]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!value.trim() || isPending) return;
        submit();
    };

    const handleQuickPrompt = (prompt: string) => {
        setValue(prompt);
        setTimeout(() => submit(), 100);
    };

    const messages = thread?.messages || [];
    const hasMessages = messages.length > 0;

    return (
        <div className="flex flex-col h-full">
            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto">
                <div className="max-w-2xl mx-auto px-4 py-8">
                    {!hasMessages ? (
                        /* Welcome */
                        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                            <div className="w-12 h-12 rounded-2xl bg-[var(--accent-primary)] flex items-center justify-center mb-6">
                                <Sparkles className="h-6 w-6 text-white" />
                            </div>
                            <h1 className="text-2xl font-semibold mb-2">
                                What would you like to learn?
                            </h1>
                            <p className="text-muted-foreground text-sm max-w-md mb-8">
                                Ask anything and I'll create interactive explanations, quizzes, and visualizations.
                            </p>

                            {/* Quick prompts */}
                            <div className="flex flex-wrap justify-center gap-2 max-w-lg">
                                {quickPrompts.map((prompt) => (
                                    <button
                                        key={prompt}
                                        onClick={() => handleQuickPrompt(prompt)}
                                        className="px-3 py-1.5 text-sm rounded-full border border-border hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
                                    >
                                        {prompt}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        /* Messages */
                        <div className="space-y-6">
                            {messages.map((message) => {
                                const isUser = message.role === "user";
                                return (
                                    <div
                                        key={message.id}
                                        className={cn(
                                            "flex gap-4",
                                            isUser && "flex-row-reverse"
                                        )}
                                    >
                                        {/* Avatar */}
                                        <div className={cn(
                                            "w-8 h-8 rounded-lg shrink-0 flex items-center justify-center text-xs font-medium",
                                            isUser
                                                ? "bg-foreground text-background"
                                                : "bg-[var(--accent-primary)] text-white"
                                        )}>
                                            {isUser ? "U" : "AI"}
                                        </div>

                                        {/* Content */}
                                        <div className={cn(
                                            "flex-1 min-w-0",
                                            isUser && "flex flex-col items-end"
                                        )}>
                                            {Array.isArray(message.content) ? (
                                                message.content.map((part, i) => {
                                                    if (part.type === "text" && part.text) {
                                                        return (
                                                            <div
                                                                key={i}
                                                                className={cn(
                                                                    "rounded-2xl px-4 py-2.5 max-w-[85%]",
                                                                    isUser
                                                                        ? "bg-foreground text-background"
                                                                        : "bg-muted"
                                                                )}
                                                            >
                                                                <p className="text-sm whitespace-pre-wrap leading-relaxed">
                                                                    {part.text}
                                                                </p>
                                                            </div>
                                                        );
                                                    }
                                                    return null;
                                                })
                                            ) : (
                                                <div
                                                    className={cn(
                                                        "rounded-2xl px-4 py-2.5 max-w-[85%]",
                                                        isUser
                                                            ? "bg-foreground text-background"
                                                            : "bg-muted"
                                                    )}
                                                >
                                                    <p className="text-sm whitespace-pre-wrap leading-relaxed">
                                                        {String(message.content)}
                                                    </p>
                                                </div>
                                            )}

                                            {/* Component */}
                                            {message.renderedComponent && (
                                                <div className="mt-3 w-full max-w-xl">
                                                    {message.renderedComponent}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}

                            {/* Loading */}
                            {isPending && (
                                <div className="flex gap-4">
                                    <div className="w-8 h-8 rounded-lg bg-[var(--accent-primary)] flex items-center justify-center text-xs font-medium text-white shrink-0">
                                        AI
                                    </div>
                                    <div className="bg-muted rounded-2xl px-4 py-2.5">
                                        <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Suggestions */}
            {suggestions && suggestions.length > 0 && (
                <div className="border-t px-4 py-2">
                    <div className="max-w-2xl mx-auto flex gap-2 overflow-x-auto">
                        {suggestions.map((suggestion) => (
                            <button
                                key={suggestion.id}
                                onClick={() => accept({ suggestion })}
                                className="px-3 py-1 text-xs rounded-full border border-border hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors whitespace-nowrap"
                            >
                                {suggestion.title}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Input */}
            <div className="border-t p-4">
                <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
                    <div className="relative">
                        <Input
                            value={value}
                            onChange={(e) => setValue(e.target.value)}
                            placeholder="Ask anything..."
                            className="pr-12 h-12 rounded-xl border-border bg-muted/50 focus-visible:ring-[var(--accent-primary)]"
                            disabled={isPending}
                        />
                        <Button
                            type="submit"
                            size="icon"
                            disabled={isPending || !value.trim()}
                            className="absolute right-1.5 top-1/2 -translate-y-1/2 h-9 w-9 rounded-lg bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-dark)] text-white"
                        >
                            {isPending ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <ArrowUp className="h-4 w-4" />
                            )}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
