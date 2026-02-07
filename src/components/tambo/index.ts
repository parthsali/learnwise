import { TamboComponent } from "@tambo-ai/react";

// Import all generative components
import { MathGraph, mathGraphSchema } from "./MathGraph";
import { Quiz, quizSchema } from "./Quiz";
import { CodePlayground, codePlaygroundSchema } from "./CodePlayground";
import { FlashCard, flashCardSchema } from "./FlashCard";
import { ConceptCard, conceptCardSchema } from "./ConceptCard";
import { Timeline, timelineSchema } from "./Timeline";

// Import new 3D and enhanced components
import { Molecule3D, molecule3DSchema } from "./Molecule3D";
import { GeometryVisualizer, geometryVisualizerSchema } from "./GeometryVisualizer";
import { StepByStep, stepByStepSchema } from "./StepByStep";
import { ComparisonTable, comparisonTableSchema } from "./ComparisonTable";
import { DiagramBoard, diagramBoardSchema } from "./DiagramBoard";
import { FormulaRenderer, formulaRendererSchema } from "./FormulaRenderer";
import { CodeDebugger, codeDebuggerSchema } from "./CodeDebugger";
import { StudyNotes, studyNotesSchema } from "./StudyNotes";
import { ProgressTracker, progressTrackerSchema } from "./ProgressTracker";

// Export all Tambo components registration
export const tamboComponents: TamboComponent[] = [
  // Original components
  {
    name: "MathGraph",
    description: "Interactive mathematical graph plotter. Use for visualizing equations, functions, and mathematical concepts. Supports linear, quadratic, trigonometric, and custom equations. Can plot multiple functions on the same graph with different colors.",
    component: MathGraph,
    propsSchema: mathGraphSchema,
  },
  {
    name: "Quiz",
    description: "Dynamic interactive quiz component for testing knowledge. Use when the user wants to be tested on a topic. Supports multiple choice and true/false question types. Shows score and feedback after completion.",
    component: Quiz,
    propsSchema: quizSchema,
  },
  {
    name: "CodePlayground",
    description: "Interactive code editor with syntax highlighting and live execution. Use when explaining programming concepts, showing code examples, or letting users experiment with code. Supports JavaScript and Python.",
    component: CodePlayground,
    propsSchema: codePlaygroundSchema,
  },
  {
    name: "FlashCard",
    description: "Animated flashcard deck for memorization and studying. Use for vocabulary, key terms, formulas, or any front/back learning content. Cards flip with smooth 3D animation.",
    component: FlashCard,
    propsSchema: flashCardSchema,
  },
  {
    name: "ConceptCard",
    description: "Rich explanation card for teaching concepts. Use when explaining a topic, theory, or idea. Includes title, summary, key points, and subject categorization. Beautiful glassmorphism design.",
    component: ConceptCard,
    propsSchema: conceptCardSchema,
  },
  {
    name: "Timeline",
    description: "Visual timeline for historical events, sequences, or step-by-step processes. Use for history topics, project timelines, or any sequential information. Events appear with smooth animations.",
    component: Timeline,
    propsSchema: timelineSchema,
  },
  // New 3D components
  {
    name: "Molecule3D",
    description: "3D molecule visualization for chemistry. Use when explaining molecular structures, chemical compounds, or molecular bonds. Renders atoms as colored spheres with bonds as cylinders. Interactive rotation and zoom. Provide atom positions and bond connections.",
    component: Molecule3D,
    propsSchema: molecule3DSchema,
  },
  {
    name: "GeometryVisualizer",
    description: "Interactive 3D geometry shape visualizer. Use for teaching geometry concepts like cubes, spheres, cylinders, cones, pyramids, and torus. Shows volume and surface area formulas. Supports wireframe mode and auto-rotation.",
    component: GeometryVisualizer,
    propsSchema: geometryVisualizerSchema,
  },
  // New enhanced components
  {
    name: "StepByStep",
    description: "Step-by-step solution walkthrough with progress tracking. Use when explaining how to solve a problem, derive a formula, or complete a process. Each step can have hints and formulas. Shows final answer when all steps are completed.",
    component: StepByStep,
    propsSchema: stepByStepSchema,
  },
  {
    name: "ComparisonTable",
    description: "Side-by-side comparison table for comparing multiple items. Use when comparing concepts, technologies, historical figures, or any items with multiple features. Supports boolean, text, and numeric values with visual indicators.",
    component: ComparisonTable,
    propsSchema: comparisonTableSchema,
  },
  {
    name: "DiagramBoard",
    description: "Flowchart and diagram visualizer. Use for showing processes, workflows, decision trees, or hierarchical structures. Supports different node types (start, end, decision, process) and connection labels.",
    component: DiagramBoard,
    propsSchema: diagramBoardSchema,
  },
  {
    name: "FormulaRenderer",
    description: "Beautiful math formula renderer. Use when presenting mathematical formulas, equations, or scientific notation. Supports common math symbols, superscripts, subscripts, Greek letters, and special characters. Can show derivation steps.",
    component: FormulaRenderer,
    propsSchema: formulaRendererSchema,
  },
  {
    name: "CodeDebugger",
    description: "Step-by-step code debugger and dry-run visualizer. Use when explaining how code executes, showing variable states at each step, or doing a dry run of an algorithm. Highlights current line, tracks variable values, shows console output. Great for debugging tutorials and algorithm walkthroughs.",
    component: CodeDebugger,
    propsSchema: codeDebuggerSchema,
  },
  // Interactive Components
  {
    name: "StudyNotes",
    description: "Interactive study notes application. Use when the user wants to take notes, summarize a topic, or create a study guide. The AI can pre-populate notes based on the conversation.",
    component: StudyNotes,
    propsSchema: studyNotesSchema,
  },
  {
    name: "ProgressTracker",
    description: "Visual progress tracker with XP and streaks. Use to show the user's learning progress on a topic, gamify the experience, or track completion of a curriculum. AI can update progress and award badges.",
    component: ProgressTracker,
    propsSchema: progressTrackerSchema,
  },
];

// Export individual components for direct use
export { MathGraph, mathGraphSchema } from "./MathGraph";
export { Quiz, quizSchema } from "./Quiz";
export { CodePlayground, codePlaygroundSchema } from "./CodePlayground";
export { FlashCard, flashCardSchema } from "./FlashCard";
export { ConceptCard, conceptCardSchema } from "./ConceptCard";
export { Timeline, timelineSchema } from "./Timeline";

// Export new components
export { Molecule3D, molecule3DSchema } from "./Molecule3D";
export { GeometryVisualizer, geometryVisualizerSchema } from "./GeometryVisualizer";
export { StepByStep, stepByStepSchema } from "./StepByStep";
export { ComparisonTable, comparisonTableSchema } from "./ComparisonTable";
export { DiagramBoard, diagramBoardSchema } from "./DiagramBoard";
export { FormulaRenderer, formulaRendererSchema } from "./FormulaRenderer";
export { CodeDebugger, codeDebuggerSchema } from "./CodeDebugger";

// Export interactable components (these are registered differently via withInteractable)
export { StudyNotesBase, studyNotesBaseSchema } from "./StudyNotes";
export { ProgressTrackerBase, progressTrackerBaseSchema } from "./ProgressTracker";

