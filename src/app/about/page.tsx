"use client";

import { TamboWrapper } from "@/components/providers/TamboWrapper";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CodeDebugger } from "@/components/tambo/CodeDebugger";
import { Molecule3D } from "@/components/tambo/Molecule3D";
import { MathGraph } from "@/components/tambo/MathGraph";
import { Quiz } from "@/components/tambo/Quiz";
import { Timeline } from "@/components/tambo/Timeline";
import { FlashCard } from "@/components/tambo/FlashCard";
import { ComparisonTable } from "@/components/tambo/ComparisonTable";
import { StepByStep } from "@/components/tambo/StepByStep";
import { ArrowLeft, Sparkles, Code2, FlaskConical, Calculator, Zap, Github, ArrowRight, Brain, Clock, Layers } from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";

export default function AboutPage() {
    return (
        <TamboWrapper>
            <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
                {/* Navigation */}
                <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
                    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                        <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                            <ArrowLeft className="h-4 w-4" />
                            <span className="text-sm font-medium">Back to Chat</span>
                        </Link>
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
                                <Sparkles className="h-4 w-4 text-white" />
                            </div>
                            <span className="font-semibold tracking-tight">Learnwise</span>
                        </div>
                        <Button variant="ghost" size="sm" asChild>
                            <a href="https://github.com/parthsali/learnwise" target="_blank" rel="noopener noreferrer">
                                <Github className="h-4 w-4 mr-2" />
                                GitHub
                            </a>
                        </Button>
                    </div>
                </nav>

                <main className="pt-32 pb-20">
                    {/* Hero Section */}
                    <div className="max-w-4xl mx-auto px-6 text-center mb-24">
                        <Badge variant="outline" className="mb-6 px-4 py-1.5 border-violet-500/30 bg-violet-500/5 text-violet-500 rounded-full">
                            ✨ Reimagining Education
                        </Badge>
                        <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/50 tracking-tight leading-tight mb-6">
                            Learning that feels like <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-fuchsia-500">magic</span>.
                        </h1>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
                            Learnwise combines advanced AI with interactive Generative UI to create a personalized tutor that explains concepts, visualizes data, and debugs code in real-time.
                        </p>
                        <div className="flex items-center justify-center gap-4">
                            <Button size="lg" className="rounded-full h-12 px-8 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 shadow-lg shadow-violet-500/25" asChild>
                                <Link href="/">
                                    Try it now <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                    </div>

                    {/* Features Showcase */}
                    <div className="max-w-6xl mx-auto px-6 space-y-32">

                        {/* Feature 1: Code Debugger */}
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div className="order-2 md:order-1 relative">
                                <div className="absolute -inset-4 bg-gradient-to-r from-rose-500/10 to-pink-500/10 rounded-3xl blur-2xl pointer-events-none" />
                                <div className="relative z-10">
                                    <CodeDebugger
                                        title="Bubble Sort Visualization"
                                        language="javascript"
                                        code={`function bubbleSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // Swap
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}`}
                                        steps={[
                                            { line: 1, explanation: "Start with array [5, 3, 8, 4, 2]", variables: [{ name: "arr", value: "[5, 3, 8, 4, 2]", changed: true }] },
                                            { line: 3, explanation: "First pass (i=0)", variables: [{ name: "i", value: "0", changed: true }] },
                                            { line: 4, explanation: "Compare arr[0] (5) > arr[1] (3)", variables: [{ name: "j", value: "0", changed: true }, { name: "arr[j]", value: "5" }, { name: "arr[j+1]", value: "3" }] },
                                            { line: 6, explanation: "Swap 5 and 3", variables: [{ name: "arr", value: "[3, 5, 8, 4, 2]", changed: true }] },
                                            { line: 4, explanation: "Compare arr[1] (5) > arr[2] (8)", variables: [{ name: "j", value: "1", changed: true }] },
                                            { line: 4, explanation: "Compare arr[2] (8) > arr[3] (4)", variables: [{ name: "j", value: "2", changed: true }] },
                                            { line: 6, explanation: "Swap 8 and 4", variables: [{ name: "arr", value: "[3, 5, 4, 8, 2]", changed: true }] },
                                            { line: 4, explanation: "Compare arr[3] (8) > arr[4] (2)", variables: [{ name: "j", value: "3", changed: true }] },
                                            { line: 6, explanation: "Swap 8 and 2", variables: [{ name: "arr", value: "[3, 5, 4, 2, 8]", changed: true }] },
                                            { line: 11, explanation: "Sorted array returned", variables: [], output: "[2, 3, 4, 5, 8]" }
                                        ]}
                                        finalOutput="[2, 3, 4, 5, 8]"
                                    />
                                </div>
                            </div>
                            <div className="order-1 md:order-2 space-y-6">
                                <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-600 mb-6">
                                    <Code2 className="h-6 w-6" />
                                </div>
                                <h2 className="text-3xl font-bold">Understand Code, <span className="text-rose-500">Step by Step</span>.</h2>
                                <p className="text-lg text-muted-foreground leading-relaxed">
                                    Don't just read code—watch it execute. Our interactive debugger visualizes algorithms line-by-line, tracking variables and logic flow so you truly grasp the concepts.
                                </p>
                                <ul className="space-y-3">
                                    {["Live variable tracking", "Algorithm dry runs", "Execution flow highlighting"].map((item) => (
                                        <li key={item} className="flex items-center gap-3 text-sm font-medium">
                                            <div className="w-1.5 h-1.5 rounded-full bg-rose-500" /> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Feature 2: 3D Visualization */}
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div className="space-y-6">
                                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 mb-6">
                                    <FlaskConical className="h-6 w-6" />
                                </div>
                                <h2 className="text-3xl font-bold">Immersive <span className="text-emerald-500">3D Learning</span>.</h2>
                                <p className="text-lg text-muted-foreground leading-relaxed">
                                    Textbooks are flat. The world isn't. Explore complex structures like molecules, geometry, and biology in interactive 3D space directly in your chat.
                                </p>
                                <ul className="space-y-3">
                                    {["Interactive rotation & zoom", "Molecular structures", "Geometric shapes"].map((item) => (
                                        <li key={item} className="flex items-center gap-3 text-sm font-medium">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="relative">
                                <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-3xl blur-2xl pointer-events-none" />
                                <div className="relative z-10">
                                    <Molecule3D
                                        name="Caffeine"
                                        formula="C8H10N4O2"
                                        description="A central nervous system stimulant of the methylxanthine class."
                                        atoms={[
                                            { element: "N", position: [1.5, 0, 0] },
                                            { element: "C", position: [0.7, 1.2, 0] },
                                            { element: "N", position: [-0.7, 1.2, 0] },
                                            { element: "C", position: [-1.4, 0, 0] },
                                            { element: "C", position: [-0.7, -1.2, 0] },
                                            { element: "N", position: [0.7, -1.2, 0] },
                                            { element: "O", position: [1.4, 2.4, 0] },
                                            { element: "O", position: [-2.8, 0, 0] },
                                            { element: "C", position: [2.9, 0, 0] }, // Methyl group
                                            { element: "C", position: [-1.4, 2.4, 0] }, // Methyl group
                                            { element: "C", position: [1.4, -2.4, 0] }, // Methyl group
                                        ]}
                                        bonds={[
                                            { from: 0, to: 1, order: 1 }, { from: 1, to: 2, order: 1 }, { from: 2, to: 3, order: 1 },
                                            { from: 3, to: 4, order: 2 }, { from: 4, to: 5, order: 1 }, { from: 5, to: 0, order: 2 },
                                            { from: 1, to: 6, order: 2 }, { from: 3, to: 7, order: 2 },
                                            { from: 0, to: 8, order: 1 }, { from: 2, to: 9, order: 1 }, { from: 5, to: 10, order: 1 }
                                        ]}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Feature 3: Visual Math */}
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div className="order-2 md:order-1 relative">
                                <div className="absolute -inset-4 bg-gradient-to-r from-violet-500/10 to-indigo-500/10 rounded-3xl blur-2xl pointer-events-none" />
                                <div className="relative z-10">
                                    <MathGraph
                                        title="Trigonometry Functions"
                                        equations={[
                                            { expression: "sin(x)", label: "sin(x)", color: "#8b5cf6" },
                                            { expression: "cos(x)", label: "cos(x)", color: "#3b82f6" },
                                            { expression: "sin(x) * cos(x)", label: "sin(x)cos(x)", color: "#ec4899" }
                                        ]}
                                        showGrid={true}
                                        xMin={-10}
                                        xMax={10}
                                    />
                                </div>
                            </div>
                            <div className="order-1 md:order-2 space-y-6">
                                <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-600 mb-6">
                                    <Calculator className="h-6 w-6" />
                                </div>
                                <h2 className="text-3xl font-bold">Math that <span className="text-violet-500">Clicks</span>.</h2>
                                <p className="text-lg text-muted-foreground leading-relaxed">
                                    See the patterns in the numbers. Plot multiple functions instantly, explore relationships, and visualize mathematical concepts with crystal clarity.
                                </p>
                                <ul className="space-y-3">
                                    {["Multi-function plotting", "Custom color coding", "Instant visualization"].map((item) => (
                                        <li key={item} className="flex items-center gap-3 text-sm font-medium">
                                            <div className="w-1.5 h-1.5 rounded-full bg-violet-500" /> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Section 4: Comprehensive Feature Showcase (Bento Grid) */}
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
                            <div className="text-center space-y-2">
                                <h2 className="text-3xl font-bold tracking-tight">Everything You Need to Win</h2>
                                <p className="text-muted-foreground max-w-2xl mx-auto">
                                    Learnwise combines powerful generative components to create an immersive learning experience. The AI decides which component to show based on your questions.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Quiz Component - Large Card */}
                                <div className="md:col-span-2 space-y-2">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="p-2 rounded-lg bg-orange-500/10">
                                            <Brain className="h-5 w-5 text-orange-500" />
                                        </div>
                                        <h3 className="font-semibold">Interactive Quizzes</h3>
                                    </div>
                                    <Quiz
                                        title="React Knowledge Check"
                                        subject="Frontend Development"
                                        questions={[
                                            {
                                                question: "What is the primary purpose of useEffect?",
                                                type: "multiple_choice",
                                                options: ["To manage state", "To handle side effects", "To create components", "To route pages"],
                                                correctAnswer: 1,
                                                explanation: "useEffect is a Hook that lets you synchronize a component with an external system."
                                            },
                                            {
                                                question: "Which hook is used for performance optimization?",
                                                type: "multiple_choice",
                                                options: ["useState", "useContext", "useMemo", "useReducer"],
                                                correctAnswer: 2,
                                                explanation: "useMemo caches the result of a calculation between re-renders."
                                            }
                                        ]}
                                        difficulty="medium"
                                    />
                                </div>

                                {/* FlashCards - Small Card */}
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="p-2 rounded-lg bg-blue-500/10">
                                            <Zap className="h-5 w-5 text-blue-500" />
                                        </div>
                                        <h3 className="font-semibold">Smart Flashcards</h3>
                                    </div>
                                    <FlashCard
                                        title="Core Concepts"
                                        cards={[
                                            { front: "Virtual DOM", back: "A lightweight copy of the real DOM used for performance." },
                                            { front: "JSX", back: "A syntax extension for JavaScript that looks like HTML." },
                                            { front: "Props", back: "Read-only components arguments passed from parent to child." },
                                            { front: "State", back: "Internal data that determines a component's behavior." }
                                        ]}
                                        shuffle={false}
                                    />
                                </div>

                                {/* Timeline - Vertical Card */}
                                <div className="space-y-2 row-span-2">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="p-2 rounded-lg bg-green-500/10">
                                            <Clock className="h-5 w-5 text-green-500" />
                                        </div>
                                        <h3 className="font-semibold">Visual Timelines</h3>
                                    </div>
                                    <Timeline
                                        title="Evolution of UI"
                                        events={[
                                            { date: "1990s", title: "Static HTML", description: "Basic documents linked together.", category: "Web 1.0" },
                                            { date: "2000s", title: "AJAX & CSS", description: "Dynamic content without reload.", category: "Web 2.0" },
                                            { date: "2010s", title: "SPA Frameworks", description: "React, Vue, Angular emerge.", category: "Rich UI" },
                                            { date: "2020s", title: "Generative UI", description: "AI-driven dynamic interfaces.", category: "Future" }
                                        ]}
                                        showAll={false}
                                    />
                                </div>

                                {/* Comparison Table - Medium Card */}
                                <div className="md:col-span-2 space-y-2">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="p-2 rounded-lg bg-violet-500/10">
                                            <Layers className="h-5 w-5 text-violet-500" />
                                        </div>
                                        <h3 className="font-semibold">Detailed Comparisons</h3>
                                    </div>
                                    <ComparisonTable
                                        title="Static vs Generative UI"
                                        items={["Traditional UI", "Generative UI (Tambo)"]}
                                        features={[
                                            { name: "Adaptability", values: ["Fixed Layouts", "AI-Driven Layouts"], category: "Flexibility" },
                                            { name: "Response Time", values: ["Instant", "Real-time Streaming"], category: "Performance" },
                                            { name: "Personalization", values: [false, true], category: "UX" },
                                            { name: "Development Speed", values: ["Manual Coding", "SDK Components"], category: "DevX" }
                                        ]}
                                        highlightIndex={1}
                                    />
                                </div>

                                {/* StepByStep - Full Width */}
                                <div className="md:col-span-3 space-y-2">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="p-2 rounded-lg bg-indigo-500/10">
                                            <Code2 className="h-5 w-5 text-indigo-500" />
                                        </div>
                                        <h3 className="font-semibold">Guided Walkthroughs</h3>
                                    </div>
                                    <StepByStep
                                        title="How to Use Learnwise"
                                        subject="Onboarding"
                                        steps={[
                                            { title: "Ask a Question", content: "Type any question in the chat, like 'Explain Bubble Sort' or 'Show me a Caffeine molecule'." },
                                            { title: "AI Analysis", content: "The AI analyzes your intent and selects the best visualization tool from its arsenal." },
                                            { title: "Dynamic Rendering", content: "Learnwise renders interactive React components (Graphs, 3D, Code) instead of just text." },
                                            { title: "Interactive Learning", content: "Interact with the components—rotate molecules, step through code, or take a quiz to verify knowledge." }
                                        ]}
                                        finalAnswer="You are now a Super Learner! 🚀"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="text-center py-20">
                            <h2 className="text-3xl font-bold mb-6">Ready to start learning?</h2>
                            <Button size="lg" className="rounded-full h-12 px-8 bg-foreground text-background hover:bg-foreground/90" asChild>
                                <Link href="/">
                                    Launch Learnwise <Zap className="ml-2 h-4 w-4 fill-current" />
                                </Link>
                            </Button>
                        </div>

                    </div>

                    {/* Footer - Reusable Component */}
                    <div className="mt-20">
                        <Footer />
                    </div>
                </main>
            </div>
        </TamboWrapper>
    );
}
