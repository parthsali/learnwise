"use server";

import { z } from "zod";

// Simulated knowledge base (could be a real database or vector store on the server)
const knowledgeBase = {
    tambo: {
        title: "Tambo SDK Overview",
        content: `
# Tambo SDK
The Tambo SDK enables developers to build generative UI applications with React.
**Key Concepts**:
1. **useTamboThread**: Hook for managing chat state and messages.
2. **TamboProvider**: Context provider required at the root layout.
3. **Generative Components**: Rich UI elements (like MathGraph, Quiz) that the AI can render dynamically.
4. **Local Tools**: Functions defined in your code that the AI can call to perform actions or retrieve data.
`.trim(),
        url: "https://tambo.ai/docs"
    },
    nextjs: {
        title: "Next.js App Router",
        content: `
# Next.js App Router
Next.js 14+ uses the App Router by default, leveraging React Server Components.
**Key Concepts**:
- **Server Components**: Default component type. Fetch data directly in the component.
- **Client Components**: Use 'use client' directive. needed for interactivity (useState, useEffect).
- **Server Actions**: Async functions that run on the server, callable from Client Components.
`.trim(),
        url: "https://nextjs.org/docs"
    },
    react: {
        title: "React 19 Features",
        content: `
# React 19
React 19 introduces new features for better performance and developer experience.
**Key Features**:
- **Actions**: Native support for async transitions and form handling.
- **useOptimistic**: Hook for managing optimistic UI updates.
- **use**: API to read resources like Promises or Context in render.
- **Compiler**: Automatic memoization (React Compiler) reducing need for useMemo/useCallback.
`.trim(),
        url: "https://react.dev/blog/2024/02/15/react-labs-what-we-have-been-working-on-february-2024"
    },
    tailwind: {
        title: "Tailwind CSS Configuration",
        content: `
# Tailwind CSS
A utility-first CSS framework.
**Best Practices**:
- **arbitrary values**: Use square brackets w-[10px] for one-off values.
- **@apply**: Use sparingly for reusable component classes.
- **Config**: tailwind.config.ts defines theme extensions.
- **Gradients**: New syntax in v4 uses 'bg-linear-to-r' instead of 'bg-gradient-to-r'.
`.trim(),
        url: "https://tailwindcss.com/docs"
    }
};

// Define the input schema for validation
const searchSchema = z.object({
    query: z.string(),
    library: z.enum(["tambo", "nextjs", "react", "tailwind"]),
});

export async function searchDocsAction(params: { query: string; library: "tambo" | "nextjs" | "react" | "tailwind" }) {
    // Validate input
    const validated = searchSchema.safeParse(params);

    if (!validated.success) {
        return {
            success: false,
            error: "Invalid parameters provided.",
        };
    }

    const { library, query } = validated.data;

    // Simulate server processing delay (like a database query)
    await new Promise(resolve => setTimeout(resolve, 500));

    const doc = knowledgeBase[library];

    if (!doc) {
        return {
            success: false,
            error: `Documentation not found for library: ${library}`,
        };
    }

    // specific query filtering could happen here (simple keyword match for now)
    // in a real app, this would be a vector search

    return {
        success: true,
        docTitle: doc.title,
        content: doc.content, // Returns full content for the AI to summarize
        source: doc.url,
        query: query
    };
}
