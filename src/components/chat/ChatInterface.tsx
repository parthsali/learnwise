"use client";

import { useTamboThread, useTamboThreadInput, useTamboSuggestions } from "@tambo-ai/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Send,
    Sparkles,
    ArrowUp,
    Loader2,
    BookOpen,
    FlaskConical,
    Calculator,
    Brain,
    Globe,
    Lightbulb,
    ChevronRight,
    Code2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useRef, useEffect, useState } from "react";

// Feature categories with example prompts
const featureCategories = [
    {
        id: "math",
        icon: Calculator,
        title: "Mathematics",
        color: "from-violet-500 to-purple-600",
        examples: [
            "Solve x² + 5x + 6 = 0 step by step",
            "Graph y = sin(x) and y = cos(x)",
            "Explain the Pythagorean theorem",
        ],
    },
    {
        id: "science",
        icon: FlaskConical,
        title: "Science",
        color: "from-emerald-500 to-teal-600",
        examples: [
            "Show me a water molecule in 3D",
            "Explain photosynthesis with a diagram",
            "Create a timeline of the universe",
        ],
    },
    {
        id: "quiz",
        icon: Brain,
        title: "Quizzes",
        color: "from-amber-500 to-orange-600",
        examples: [
            "Quiz me on world capitals",
            "Test my knowledge of the solar system",
            "Create flashcards for Spanish vocabulary",
        ],
    },
    {
        id: "code",
        icon: Code2,
        title: "Code",
        color: "from-rose-500 to-pink-600",
        examples: [
            "Debug this bubble sort step by step",
            "Dry run a binary search algorithm",
            "Explain how recursion works with code",
        ],
    },
];

// Quick suggestions for different subjects
const quickSuggestions = [
    { label: "📐 Geometry", prompt: "Show me a 3D cube and explain its properties" },
    { label: "🧪 Chemistry", prompt: "Show me the molecular structure of caffeine" },
    { label: "📊 Algebra", prompt: "Solve 2x + 5 = 15 step by step" },
    { label: "🌍 Geography", prompt: "Quiz me on European capitals" },
    { label: "📈 Functions", prompt: "Graph y = x² and explain parabolas" },
    { label: "🎴 Flashcards", prompt: "Create flashcards for basic French phrases" },
];

export function ChatInterface() {
    const { thread } = useTamboThread();
    const { value, setValue, submit, isPending } = useTamboThreadInput();
    const { suggestions, accept } = useTamboSuggestions({ maxSuggestions: 3 });
    const scrollRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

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
        setSelectedCategory(null);
    };

    const handleQuickPrompt = (prompt: string) => {
        setValue(prompt);
        setTimeout(() => submit(), 100);
        setSelectedCategory(null);
    };

    const messages = thread?.messages || [];
    const hasMessages = messages.length > 0;

    return (
        <div className="flex flex-col h-full">
            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto">
                <div className="max-w-3xl mx-auto px-4 py-8">
                    {!hasMessages ? (
                        /* Enhanced Welcome Screen */
                        <div className="flex flex-col items-center text-center">
                            {/* Hero */}
                            <div className="mb-8 relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-violet-500/20 to-purple-500/20 blur-3xl rounded-full" />
                                <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg">
                                    <Sparkles className="h-8 w-8 text-white" />
                                </div>
                            </div>

                            <h1 className="text-3xl font-bold mb-3 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                                What would you like to learn?
                            </h1>
                            <p className="text-muted-foreground max-w-md mb-10">
                                I can create interactive quizzes, visualizations, step-by-step solutions, and more.
                            </p>

                            {/* Feature Categories */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full max-w-2xl mb-8">
                                {featureCategories.map((cat) => {
                                    const Icon = cat.icon;
                                    const isSelected = selectedCategory === cat.id;
                                    return (
                                        <button
                                            key={cat.id}
                                            onClick={() => setSelectedCategory(isSelected ? null : cat.id)}
                                            className={cn(
                                                "p-4 rounded-xl border transition-all text-left group",
                                                isSelected
                                                    ? "border-violet-500/50 bg-violet-500/10 shadow-lg shadow-violet-500/10"
                                                    : "border-border hover:border-violet-500/30 hover:bg-muted/50"
                                            )}
                                        >
                                            <div className={cn(
                                                "w-10 h-10 rounded-lg flex items-center justify-center mb-3 bg-gradient-to-br",
                                                cat.color
                                            )}>
                                                <Icon className="h-5 w-5 text-white" />
                                            </div>
                                            <span className="font-medium text-sm">{cat.title}</span>
                                            <ChevronRight className={cn(
                                                "h-4 w-4 inline-block ml-1 transition-transform",
                                                isSelected && "rotate-90"
                                            )} />
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Selected Category Examples */}
                            {selectedCategory && (
                                <div className="w-full max-w-2xl mb-8 animate-in fade-in slide-in-from-top-2 duration-200">
                                    <div className="p-4 rounded-xl border border-border bg-muted/30">
                                        <p className="text-sm text-muted-foreground mb-3">
                                            Try one of these:
                                        </p>
                                        <div className="space-y-2">
                                            {featureCategories
                                                .find((c) => c.id === selectedCategory)
                                                ?.examples.map((example) => (
                                                    <button
                                                        key={example}
                                                        onClick={() => handleQuickPrompt(example)}
                                                        className="w-full text-left px-4 py-3 rounded-lg border border-border hover:border-violet-500/50 hover:bg-violet-500/5 transition-all text-sm flex items-center gap-3 group"
                                                    >
                                                        <Lightbulb className="h-4 w-4 text-muted-foreground group-hover:text-violet-500 transition-colors" />
                                                        <span>{example}</span>
                                                    </button>
                                                ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Quick Suggestions */}
                            {!selectedCategory && (
                                <div className="w-full max-w-2xl">
                                    <p className="text-sm text-muted-foreground mb-3">
                                        Quick start
                                    </p>
                                    <div className="flex flex-wrap justify-center gap-2">
                                        {quickSuggestions.map((item) => (
                                            <button
                                                key={item.label}
                                                onClick={() => handleQuickPrompt(item.prompt)}
                                                className="px-4 py-2 text-sm rounded-full border border-border hover:border-violet-500/50 hover:bg-violet-500/5 transition-all"
                                            >
                                                {item.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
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
                                                : "bg-gradient-to-br from-violet-500 to-purple-600 text-white"
                                        )}>
                                            {isUser ? "U" : <Sparkles className="h-4 w-4" />}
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
                                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-xs font-medium text-white shrink-0">
                                        <Sparkles className="h-4 w-4" />
                                    </div>
                                    <div className="bg-muted rounded-2xl px-4 py-3">
                                        <div className="flex items-center gap-2">
                                            <Loader2 className="h-4 w-4 animate-spin text-violet-500" />
                                            <span className="text-sm text-muted-foreground">Thinking...</span>
                                        </div>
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
                    <div className="max-w-3xl mx-auto flex gap-2 overflow-x-auto">
                        {suggestions.map((suggestion) => (
                            <button
                                key={suggestion.id}
                                onClick={() => accept({ suggestion })}
                                className="px-3 py-1.5 text-xs rounded-full border border-border hover:border-violet-500/50 hover:text-violet-500 transition-colors whitespace-nowrap"
                            >
                                {suggestion.title}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Input */}
            <div className="border-t p-4 bg-background/80 backdrop-blur-sm">
                <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
                    <div className="relative">
                        <Input
                            ref={inputRef}
                            value={value}
                            onChange={(e) => setValue(e.target.value)}
                            placeholder="Ask me anything..."
                            className="pr-12 h-12 rounded-xl border-border bg-muted/50 focus-visible:ring-violet-500 transition-shadow"
                            disabled={isPending}
                        />
                        <Button
                            type="submit"
                            size="icon"
                            disabled={isPending || !value.trim()}
                            className="absolute right-1.5 top-1/2 -translate-y-1/2 h-9 w-9 rounded-lg bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white shadow-md transition-all disabled:opacity-50"
                        >
                            {isPending ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <ArrowUp className="h-4 w-4" />
                            )}
                        </Button>
                    </div>
                    <p className="text-xs text-muted-foreground text-center mt-2">
                        Press Enter to send • Learnwise AI
                    </p>
                </form>
            </div>
        </div>
    );
}
