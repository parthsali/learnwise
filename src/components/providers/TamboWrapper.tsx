"use client";

import { TamboProvider } from "@tambo-ai/react";
import { tamboComponents } from "@/components/tambo";
import { tamboTools } from "@/lib/tools";

interface TamboWrapperProps {
    children: React.ReactNode;
}

export function TamboWrapper({ children }: TamboWrapperProps) {
    const apiKey = process.env.NEXT_PUBLIC_TAMBO_API_KEY;

    if (!apiKey) {
        console.warn("NEXT_PUBLIC_TAMBO_API_KEY is not set");
    }

    return (
        <TamboProvider
            apiKey={apiKey || ""}
            components={tamboComponents}
            tools={tamboTools}
            contextHelpers={{
                currentSubject: () => ({
                    key: "currentSubject",
                    value: "The user is learning with Learnwise AI Tutor. Help them learn effectively by using appropriate visual components.",
                }),
                learningStyle: () => ({
                    key: "learningStyle",
                    value: "Prefer interactive visualizations, quizzes, and hands-on examples. Use generative components whenever appropriate. When using CodeDebugger, YOU MUST PROVIDE THE FULL CODE AND A COMPREHENSIVE LIST OF EXECUTION STEPS.",
                }),
            }}
        >
            {children}
        </TamboProvider>
    );
}
