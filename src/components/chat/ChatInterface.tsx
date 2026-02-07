"use client";

import { useTamboThread, useTamboThreadInput, useTamboSuggestions } from "@tambo-ai/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Sparkles,
    ArrowUp,
    Loader2,
    FlaskConical,
    Calculator,
    Brain,
    Lightbulb,
    ChevronRight,
    Code2,
    User,
    Bot,
    Copy,
    Check,
    Trophy
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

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

const MessageItem = ({ message, isLast }: { message: any, isLast: boolean }) => {
    const isUser = message.role === "user";
    const [copied, setCopied] = useState(false);

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={cn(
                "flex gap-4 w-full group",
                isUser ? "flex-row-reverse" : "flex-row"
            )}
        >
            {/* Avatar */}
            <div className={cn(
                "w-10 h-10 rounded-xl shrink-0 flex items-center justify-center shadow-lg transition-transform duration-300 hover:scale-110",
                isUser
                    ? "bg-foreground text-background"
                    : "bg-linear-to-br from-violet-500 via-purple-500 to-fuchsia-600 text-white"
            )}>
                {isUser ? (
                    <User className="h-5 w-5" />
                ) : (
                    <Bot className="h-5 w-5" />
                )}
            </div>

            {/* Content Wrapper */}
            <div className={cn(
                "flex flex-col max-w-[85%] lg:max-w-[75%]",
                isUser ? "items-end" : "items-start"
            )}>
                {/* Name Label */}
                <div className="flex items-center gap-2 mb-1 px-1">
                    <span className="text-xs font-semibold text-muted-foreground">
                        {isUser ? "You" : "Tambo AI"}
                    </span>
                    {!isUser && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-violet-500/10 text-violet-500 font-medium border border-violet-500/20">
                            PRO
                        </span>
                    )}
                </div>

                {/* Message Bubble */}
                <div className={cn(
                    "relative rounded-2xl p-4 shadow-sm border transition-shadow duration-200",
                    isUser
                        ? "bg-violet-600 text-white border-transparent rounded-tr-none hover:shadow-md"
                        : "bg-background border-border rounded-tl-none hover:shadow-lg hover:border-violet-500/30"
                )}>
                    {/* Content */}
                    <div className={cn(
                        "text-sm md:text-base leading-relaxed font-normal [&>p]:mb-2 last:[&>p]:mb-0 max-w-none",
                        !isUser ? "prose dark:prose-invert" : ""
                    )}>
                        {Array.isArray(message.content) ? (
                            message.content.map((part: any, i: number) => {
                                if (part.type === "text" && part.text) {
                                    // Remove internal protocol messages and raw JSON outputs
                                    let cleaned = part.text.replace(/\{\{(success|step|error):[\s\S]*?\}\}/g, "").trim();

                                    // Robust check for JSON-like responses that shouldn't be shown
                                    if (cleaned.startsWith('{"success":') && cleaned.endsWith('}')) {
                                        return null;
                                    }

                                    if (!cleaned) return null;

                                    return (
                                        <div key={i}>
                                            <ReactMarkdown
                                                remarkPlugins={[remarkGfm]}
                                                components={{
                                                    // Override paragraph styling for user messages if needed, 
                                                    // ensuring text color inherits correctly (white for user)
                                                    p: ({ children }) => <p className={isUser ? "text-white/95" : ""}>{children}</p>
                                                }}
                                            >
                                                {cleaned}
                                            </ReactMarkdown>
                                        </div>
                                    );
                                }
                                return null;
                            })
                        ) : (
                            <div>
                                {(() => {
                                    let content = String(message?.content || "").replace(/\{\{(success|step|error):[\s\S]*?\}\}/g, "").trim();
                                    // Robust check for JSON-like responses
                                    if (content.startsWith('{"success":') && content.endsWith('}')) {
                                        return null;
                                    }
                                    if (!content) return null;

                                    return (
                                        <ReactMarkdown
                                            remarkPlugins={[remarkGfm]}
                                            components={{
                                                p: ({ children }) => <p className={isUser ? "text-white/95" : ""}>{children}</p>
                                            }}
                                        >
                                            {content}
                                        </ReactMarkdown>
                                    );
                                })()}
                            </div>
                        )}
                    </div>

                    {/* Copy Button (on hover) */}
                    <div className={cn(
                        "absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity",
                        isUser && "text-white/50 hover:text-white",
                        !isUser && "text-muted-foreground hover:text-foreground"
                    )}>
                        <button
                            onClick={() => handleCopy(String(message.content))}
                            className="p-1.5 rounded-md hover:bg-black/10 transition-colors"
                        >
                            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        </button>
                    </div>
                </div>

                {/* Component Renderer (if present) */}
                {message.renderedComponent && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                        className="mt-4 w-full overflow-hidden rounded-xl border border-border/50 shadow-sm"
                    >
                        {message.renderedComponent}
                    </motion.div>
                )}

                {/* Timestamp (Optional/Fake for now to show detail) */}
                <div className="mt-1 px-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-[10px] text-muted-foreground">
                        {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                </div>
            </div>
        </motion.div>
    );
};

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
        <div className="flex flex-col h-full bg-linear-to-b from-background to-background/50">
            {/* Messages Area */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto scroll-smooth">
                <div className="w-full max-w-4xl mx-auto px-4 py-8">
                    <AnimatePresence mode="wait">
                        {!hasMessages ? (
                            /* Enhanced Welcome Screen */
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.5 }}
                                className="flex flex-col items-center text-center mt-10 md:mt-20"
                            >
                                {/* Hero Badge */}
                                <motion.div
                                    initial={{ y: -20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.1 }}
                                    className="mb-8 relative group cursor-default"
                                >
                                    <div className="relative px-4 py-1.5 rounded-full bg-background/50 border border-border/50 flex items-center gap-2 shadow-sm backdrop-blur-sm hover:bg-background/80 transition-colors">
                                        <div className="w-1.5 h-1.5 rounded-full bg-linear-to-r from-violet-500 to-fuchsia-500 animate-pulse" />
                                        <span className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
                                            Powered by Tambo AI
                                        </span>
                                    </div>
                                </motion.div>

                                {/* Main Logo/Icon */}
                                <div className="mb-6 relative">
                                    <div className="absolute inset-0 bg-linear-to-tr from-violet-500/30 to-fuchsia-500/30 blur-3xl rounded-full" />
                                    <motion.div
                                        whileHover={{ rotate: 10, scale: 1.05 }}
                                        className="relative w-20 h-20 rounded-3xl bg-linear-to-br from-violet-600 via-purple-600 to-indigo-600 flex items-center justify-center shadow-xl shadow-violet-500/20"
                                    >
                                        <Sparkles className="h-10 w-10 text-white" />
                                    </motion.div>
                                </div>

                                <motion.h1
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-4xl md:text-5xl font-bold mb-4 tracking-tight"
                                >
                                    <span className="bg-linear-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                                        Hello, I'm
                                    </span>{" "}
                                    <span className="bg-linear-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
                                        Learnwise AI
                                    </span>
                                </motion.h1>

                                <motion.p
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                    className="text-muted-foreground text-lg max-w-xl mb-12 leading-relaxed"
                                >
                                    Your advanced AI companion for interactive learning. I can generate
                                    <span className="text-foreground font-medium"> quizzes</span>,
                                    <span className="text-foreground font-medium"> 3D visuals</span>, and
                                    <span className="text-foreground font-medium"> step-by-step solutions</span>.
                                </motion.p>

                                {/* Feature Grid */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl mb-12">
                                    {featureCategories.map((cat, idx) => {
                                        const Icon = cat.icon;
                                        const isSelected = selectedCategory === cat.id;
                                        return (
                                            <motion.button
                                                key={cat.id}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.4 + idx * 0.1 }}
                                                onClick={() => setSelectedCategory(isSelected ? null : cat.id)}
                                                className={cn(
                                                    "p-5 rounded-2xl border text-left group transition-all duration-300 relative overflow-hidden",
                                                    isSelected
                                                        ? "border-violet-500/50 bg-violet-500/5 shadow-xl shadow-violet-500/10"
                                                        : "border-border/50 bg-card hover:border-violet-500/30 hover:shadow-lg hover:-translate-y-1"
                                                )}
                                            >
                                                <div className={cn(
                                                    "w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-linear-to-br transition-transform group-hover:scale-110 duration-300",
                                                    cat.color
                                                )}>
                                                    <Icon className="h-6 w-6 text-white" />
                                                </div>
                                                <div className="space-y-1 relative z-10">
                                                    <h3 className="font-semibold">{cat.title}</h3>
                                                    <p className="text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                                                        Click to explore
                                                    </p>
                                                </div>
                                                <div className="absolute top-4 right-4 text-violet-500 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0">
                                                    <ChevronRight className="h-4 w-4" />
                                                </div>
                                            </motion.button>
                                        );
                                    })}
                                </div>

                                {/* Dynamic Content Area (Examples/Suggestions) */}
                                <div className="w-full max-w-3xl min-h-[120px]">
                                    <AnimatePresence mode="wait">
                                        {selectedCategory ? (
                                            <motion.div
                                                key="category"
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className="w-full"
                                            >
                                                <div className="bg-muted/30 border border-border/50 rounded-2xl p-1">
                                                    <div className="grid md:grid-cols-3 gap-2">
                                                        {featureCategories
                                                            .find((c) => c.id === selectedCategory)
                                                            ?.examples.map((example) => (
                                                                <button
                                                                    key={example}
                                                                    onClick={() => handleQuickPrompt(example)}
                                                                    className="text-left p-3 rounded-xl hover:bg-violet-500/10 hover:text-violet-600 transition-colors text-sm font-medium flex items-center gap-3 group"
                                                                >
                                                                    <div className="w-8 h-8 rounded-lg bg-background flex items-center justify-center shrink-0 border group-hover:border-violet-200">
                                                                        <Sparkles className="h-3.5 w-3.5 text-muted-foreground group-hover:text-violet-500" />
                                                                    </div>
                                                                    <span className="line-clamp-2">{example}</span>
                                                                </button>
                                                            ))}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ) : (
                                            <motion.div
                                                key="suggestions"
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                            >
                                                <p className="text-sm font-medium text-muted-foreground mb-4">
                                                    Popular request patterns
                                                </p>
                                                <div className="flex flex-wrap justify-center gap-2">
                                                    {quickSuggestions.map((item, i) => (
                                                        <motion.button
                                                            key={item.label}
                                                            initial={{ opacity: 0, scale: 0.8 }}
                                                            animate={{ opacity: 1, scale: 1 }}
                                                            transition={{ delay: 0.8 + i * 0.05 }}
                                                            onClick={() => handleQuickPrompt(item.prompt)}
                                                            className="px-4 py-2 text-sm rounded-full border border-border/60 bg-background hover:bg-violet-50 hover:border-violet-200 dark:hover:bg-violet-900/10 dark:hover:border-violet-800 transition-all shadow-sm hover:shadow"
                                                        >
                                                            {item.label}
                                                        </motion.button>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </motion.div>
                        ) : (
                            /* Message List */
                            <div className="space-y-8 pb-4">
                                {messages.map((message, index) => (
                                    <MessageItem
                                        key={message.id || index}
                                        message={message}
                                        isLast={index === messages.length - 1}
                                    />
                                ))}

                                {/* Loading Indicator */}
                                {isPending && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="flex gap-4"
                                    >
                                        <div className="w-10 h-10 rounded-xl bg-linear-to-br from-violet-500 via-purple-500 to-fuchsia-600 flex items-center justify-center text-white shadow-lg shrink-0">
                                            <Bot className="h-5 w-5" />
                                        </div>
                                        <div className="bg-background border border-border rounded-2xl rounded-tl-none p-4 shadow-md flex items-center gap-3">
                                            <div className="flex gap-1">
                                                <motion.div
                                                    animate={{ scale: [1, 1.2, 1] }}
                                                    transition={{ repeat: Infinity, duration: 1, delay: 0 }}
                                                    className="w-2 h-2 rounded-full bg-violet-500"
                                                />
                                                <motion.div
                                                    animate={{ scale: [1, 1.2, 1] }}
                                                    transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                                                    className="w-2 h-2 rounded-full bg-purple-500"
                                                />
                                                <motion.div
                                                    animate={{ scale: [1, 1.2, 1] }}
                                                    transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
                                                    className="w-2 h-2 rounded-full bg-fuchsia-500"
                                                />
                                            </div>
                                            <span className="text-sm font-medium text-muted-foreground animate-pulse">
                                                Tambo is thinking...
                                            </span>
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Suggestions Bar (if active) */}
            <AnimatePresence>
                {suggestions && suggestions.length > 0 && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-t border-border/50 bg-background/50 backdrop-blur-md"
                    >
                        <div className="max-w-4xl mx-auto px-4 py-3 flex gap-2 overflow-x-auto no-scrollbar">
                            {suggestions.map((suggestion) => (
                                <button
                                    key={suggestion.id}
                                    onClick={() => accept({ suggestion })}
                                    className="shrink-0 px-3 py-1.5 text-xs font-medium rounded-full border border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100 dark:bg-violet-900/20 dark:border-violet-800 dark:text-violet-300 transition-colors flex items-center gap-1.5"
                                >
                                    <Sparkles className="h-3 w-3" />
                                    {suggestion.title}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Input Area */}
            <div className="p-4 bg-background/80 backdrop-blur-xl border-t border-border/60 z-10">
                <div className="max-w-4xl mx-auto">
                    <motion.form
                        onSubmit={handleSubmit}
                        initial={false}
                        className="relative group"
                    >
                        <div className="absolute -inset-0.5 bg-linear-to-r from-violet-500 via-purple-500 to-fuchsia-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-500" />
                        <div className="relative flex items-center bg-background rounded-xl p-1 shadow-2xl">
                            <Input
                                ref={inputRef}
                                value={value}
                                onChange={(e) => setValue(e.target.value)}
                                placeholder="Ask Tambo anything..."
                                className="flex-1 border-0 bg-transparent shadow-none focus-visible:ring-0 px-4 h-12 text-base placeholder:text-muted-foreground/50"
                                disabled={isPending}
                            />
                            <div className="flex items-center gap-1 pr-1">
                                <Button
                                    type="submit"
                                    size="icon"
                                    disabled={isPending || !value.trim()}
                                    className="h-10 w-10 rounded-lg bg-linear-to-br from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95"
                                >
                                    {isPending ? (
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                    ) : (
                                        <ArrowUp className="h-5 w-5" />
                                    )}
                                </Button>
                            </div>
                        </div>
                    </motion.form>
                    <div className="flex justify-between items-center mt-3 px-1">
                        <p className="text-[10px] text-muted-foreground flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span>Tambo AI Online</span>
                        </p>
                        <p className="text-[10px] text-muted-foreground/60">
                            Powered by Tambo SDK v1.0
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
