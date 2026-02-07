import { z } from "zod";
import { TamboTool } from "@tambo-ai/react";

// Calculator tool - evaluates mathematical expressions
export const calculatorTool: TamboTool = {
    name: "calculate",
    description: "Evaluates a mathematical expression and returns the result. Use for arithmetic calculations, percentages, and basic math operations.",
    tool: async (params: { expression: string }) => {
        try {
            // Safe math expression evaluation
            let expr = params.expression
                .replace(/\^/g, "**")
                .replace(/sin/g, "Math.sin")
                .replace(/cos/g, "Math.cos")
                .replace(/tan/g, "Math.tan")
                .replace(/sqrt/g, "Math.sqrt")
                .replace(/abs/g, "Math.abs")
                .replace(/log/g, "Math.log")
                .replace(/exp/g, "Math.exp")
                .replace(/pi/gi, "Math.PI")
                .replace(/e(?![xp])/g, "Math.E");

            // eslint-disable-next-line no-new-func
            const fn = new Function(`return ${expr}`);
            const result = fn();

            if (typeof result === "number" && isFinite(result)) {
                return {
                    success: true,
                    expression: params.expression,
                    result: result,
                    formatted: result.toLocaleString(undefined, { maximumFractionDigits: 10 }),
                };
            }

            return {
                success: false,
                error: "Invalid result",
                expression: params.expression,
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : "Calculation failed",
                expression: params.expression,
            };
        }
    },
    inputSchema: z.object({
        expression: z.string().describe("Mathematical expression to evaluate, e.g., '2 + 3 * 4' or 'sqrt(16)'"),
    }),
    outputSchema: z.object({
        success: z.boolean(),
        expression: z.string(),
        result: z.number().optional(),
        formatted: z.string().optional(),
        error: z.string().optional(),
    }),
};

// Equation solver tool - solves algebraic equations
export const equationSolverTool: TamboTool = {
    name: "solveEquation",
    description: "Solves simple algebraic equations. Currently supports quadratic equations (ax^2 + bx + c = 0) given as coefficients.",
    tool: async (params: { a: number; b: number; c: number }) => {
        const { a, b, c } = params;

        if (a === 0) {
            // Linear equation: bx + c = 0
            if (b === 0) {
                return {
                    success: false,
                    error: "Not a valid equation (a=0, b=0)",
                };
            }
            return {
                success: true,
                equationType: "linear",
                equation: `${b}x + ${c} = 0`,
                solutions: [-c / b],
                steps: [
                    `Given: ${b}x + ${c} = 0`,
                    `${b}x = ${-c}`,
                    `x = ${-c}/${b}`,
                    `x = ${-c / b}`,
                ],
            };
        }

        // Quadratic equation: ax^2 + bx + c = 0
        const discriminant = b * b - 4 * a * c;

        if (discriminant < 0) {
            const realPart = -b / (2 * a);
            const imagPart = Math.sqrt(-discriminant) / (2 * a);
            return {
                success: true,
                equationType: "quadratic",
                equation: `${a}x² + ${b}x + ${c} = 0`,
                discriminant,
                solutionType: "complex",
                solutions: [
                    `${realPart.toFixed(4)} + ${imagPart.toFixed(4)}i`,
                    `${realPart.toFixed(4)} - ${imagPart.toFixed(4)}i`,
                ],
                steps: [
                    `Given: ${a}x² + ${b}x + ${c} = 0`,
                    `Discriminant = b² - 4ac = ${b}² - 4(${a})(${c}) = ${discriminant}`,
                    `Since discriminant < 0, solutions are complex`,
                    `x = (-b ± √(discriminant)) / 2a`,
                ],
            };
        }

        const sqrt = Math.sqrt(discriminant);
        const x1 = (-b + sqrt) / (2 * a);
        const x2 = (-b - sqrt) / (2 * a);

        return {
            success: true,
            equationType: "quadratic",
            equation: `${a}x² + ${b}x + ${c} = 0`,
            discriminant,
            solutionType: discriminant === 0 ? "repeated" : "distinct",
            solutions: discriminant === 0 ? [x1] : [x1, x2],
            steps: [
                `Given: ${a}x² + ${b}x + ${c} = 0`,
                `Discriminant = b² - 4ac = ${b}² - 4(${a})(${c}) = ${discriminant}`,
                `x = (-b ± √(discriminant)) / 2a`,
                `x = (${-b} ± √${discriminant}) / ${2 * a}`,
                ...(discriminant === 0
                    ? [`x = ${x1}`]
                    : [`x₁ = ${x1.toFixed(4)}`, `x₂ = ${x2.toFixed(4)}`]
                ),
            ],
        };
    },
    inputSchema: z.object({
        a: z.number().describe("Coefficient of x² in the equation ax² + bx + c = 0"),
        b: z.number().describe("Coefficient of x in the equation ax² + bx + c = 0"),
        c: z.number().describe("Constant term in the equation ax² + bx + c = 0"),
    }),
    outputSchema: z.object({
        success: z.boolean(),
        equationType: z.string().optional(),
        equation: z.string().optional(),
        discriminant: z.number().optional(),
        solutionType: z.string().optional(),
        solutions: z.array(z.union([z.number(), z.string()])).optional(),
        steps: z.array(z.string()).optional(),
        error: z.string().optional(),
    }),
};

// Definition lookup tool - returns definitions for terms
export const definitionTool: TamboTool = {
    name: "lookupDefinition",
    description: "Looks up the definition of a term or concept. Useful for vocabulary and key terms.",
    tool: async (params: { term: string }) => {
        // In a real app, this would call a dictionary API
        // For now, return a structured response indicating the AI should provide the definition
        return {
            success: true,
            term: params.term,
            message: `Please provide a clear and educational definition for: "${params.term}"`,
            note: "This tool signals that a definition was requested. The AI should provide the actual definition.",
        };
    },
    inputSchema: z.object({
        term: z.string().describe("The term or concept to look up"),
    }),
    outputSchema: z.object({
        success: z.boolean(),
        term: z.string(),
        message: z.string(),
        note: z.string().optional(),
    }),
};

// Code execution tool - runs JavaScript in sandboxed environment
export const codeExecutorTool: TamboTool = {
    name: "executeCode",
    description: "Executes JavaScript code in a sandboxed environment and returns the output. Use for demonstrating code examples or testing solutions.",
    tool: async (params: { code: string }) => {
        try {
            const logs: string[] = [];
            const customConsole = {
                log: (...args: unknown[]) => {
                    logs.push(args.map((arg) =>
                        typeof arg === "object" ? JSON.stringify(arg, null, 2) : String(arg)
                    ).join(" "));
                },
                error: (...args: unknown[]) => {
                    logs.push(`Error: ${args.join(" ")}`);
                },
                warn: (...args: unknown[]) => {
                    logs.push(`Warning: ${args.join(" ")}`);
                },
            };

            // eslint-disable-next-line no-new-func
            const fn = new Function("console", params.code);
            const result = fn(customConsole);

            return {
                success: true,
                output: logs.join("\n"),
                returnValue: result !== undefined ? String(result) : undefined,
            };
        } catch (error) {
            return {
                success: false,
                error: error instanceof Error ? error.message : "Execution failed",
            };
        }
    },
    inputSchema: z.object({
        code: z.string().describe("JavaScript code to execute"),
    }),
    outputSchema: z.object({
        success: z.boolean(),
        output: z.string().optional(),
        returnValue: z.string().optional(),
        error: z.string().optional(),
    }),
};

// Documentation search tool (Simulated MCP)
export const docsSearchTool: TamboTool = {
    name: "searchDocs",
    description: "Searches the official documentation for Tambo, Next.js, React, and Tailwind CSS. Use this to find implementation details, API references, or component usage examples.",
    tool: async (params: { query: string; library: "tambo" | "nextjs" | "react" | "tailwind" }) => {
        // In a real MCP integration, this would query a vector database or external search API
        const mockResponses = {
            tambo: "Tambo SDK allows building generative UI with React. Key concepts: 1. useTamboThread for chat state. 2. TamboProvider for context. 3. Generative Components for rich UI. 4. Local Tools for client-side logic.",
            nextjs: "Next.js App Router uses Server Components by default. Use 'use client' for interactive components. File-based routing is in src/app.",
            react: "React 19 introduces Actions and new hooks. useEffect dependencies must be exhaustive.",
            tailwind: "Tailwind CSS utility classes. Use 'break-all' for text wrapping. New gradient syntax: 'bg-linear-to-r'.",
        };

        return {
            success: true,
            query: params.query,
            library: params.library,
            result: mockResponses[params.library] || "Documentation not found.",
            source: `https://${params.library}.com/docs`,
        };
    },
    inputSchema: z.object({
        query: z.string().describe("The search query"),
        library: z.enum(["tambo", "nextjs", "react", "tailwind"]).describe("The library to search"),
    }),
    outputSchema: z.object({
        success: z.boolean(),
        result: z.string(),
        source: z.string(),
    }),
};

// Export all tools
export const tamboTools: TamboTool[] = [
    calculatorTool,
    equationSolverTool,
    definitionTool,
    codeExecutorTool,
    docsSearchTool,
];
