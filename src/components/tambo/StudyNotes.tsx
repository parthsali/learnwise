"use client";

import { z } from "zod";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, X, StickyNote, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export const studyNotesSchema = z.object({
    title: z.string().optional().default("Notes"),
    notes: z.array(z.object({
        id: z.string().default("note-1"),
        content: z.string().default(""),
        topic: z.string().optional(),
    })).default([]),
});

export const studyNotesBaseSchema = studyNotesSchema;

type StudyNotesProps = z.infer<typeof studyNotesSchema>;

// Import hook for interaction
import { useTamboThreadInput } from "@tambo-ai/react";

export function StudyNotesBase({ title, notes: initialNotes }: StudyNotesProps) {
    const [notes, setNotes] = useState(initialNotes);
    const [newNote, setNewNote] = useState("");
    const [isAdding, setIsAdding] = useState(false);
    const { submit } = useTamboThreadInput(); // Access chat input

    const addNote = () => {
        if (!newNote.trim()) return;
        setNotes([...notes, { id: Date.now().toString(), content: newNote, topic: "general" }]);
        setNewNote("");
        setIsAdding(false);
    };

    const removeNote = (id: string) => {
        setNotes(notes.filter(n => n.id !== id));
    };

    const handleSync = () => {
        const text = `I've updated my study notes. Here is the current list:\n${notes.map(n => `- ${n.content}`).join("\n")}`;
        navigator.clipboard.writeText(text);
        // Could show a toast here
    };

    return (
        <Card className="w-full border border-border bg-background/50 backdrop-blur-sm">
            <CardHeader className="pb-3 border-b border-border/50">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-md bg-amber-500/10">
                            <StickyNote className="h-4 w-4 text-amber-500" />
                        </div>
                        <CardTitle className="text-base font-semibold">{title}</CardTitle>
                    </div>
                    <div className="flex gap-1">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsAdding(!isAdding)}
                            className="h-8 w-8 hover:bg-amber-500/10 hover:text-amber-600"
                            title="Add Note"
                        >
                            <Plus className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
                {/* Add note input */}
                {isAdding && (
                    <div className="flex gap-2 animate-in fade-in slide-in-from-top-2 duration-200">
                        <Input
                            value={newNote}
                            onChange={(e) => setNewNote(e.target.value)}
                            placeholder="Type your note here..."
                            className="text-sm h-9 bg-background"
                            onKeyDown={(e) => e.key === "Enter" && addNote()}
                            autoFocus
                        />
                        <Button
                            size="sm"
                            onClick={addNote}
                            className="h-9 bg-amber-500 text-white hover:bg-amber-600"
                        >
                            Add
                        </Button>
                    </div>
                )}

                {/* Notes list */}
                {notes.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground border-2 border-dashed border-border/50 rounded-xl">
                        <StickyNote className="h-8 w-8 mx-auto mb-2 opacity-20" />
                        <p className="text-sm font-medium">No notes yet</p>
                        <p className="text-xs text-muted-foreground/60 mt-1">
                            Click + to add a note or ask Learnwise to create one.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-border">
                        {notes.map((note) => (
                            <div
                                key={note.id}
                                className="group relative flex items-start gap-3 p-3 rounded-lg border border-border/50 bg-card hover:border-amber-500/30 hover:shadow-sm transition-all"
                            >
                                <div className="mt-0.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                                <p className="flex-1 text-sm text-foreground/90 leading-relaxed">{note.content}</p>
                                <button
                                    onClick={() => removeNote(note.id)}
                                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-md absolute top-2 right-2"
                                    title="Delete note"
                                >
                                    <X className="h-3.5 w-3.5" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
            {notes.length > 0 && (
                <div className="px-4 py-2 bg-muted/20 border-t border-border/50 text-[10px] text-muted-foreground flex justify-between items-center">
                    <span>{notes.length} note{notes.length !== 1 ? 's' : ''} saved</span>
                    <button
                        onClick={handleSync}
                        className="flex items-center gap-1 hover:text-emerald-500 transition-colors cursor-pointer"
                        title="Copy notes to clipboard to paste in chat"
                    >
                        <Copy className="h-3 w-3" />
                        Copy for AI
                    </button>
                </div>
            )}
        </Card>
    );
}

// Export the component
export const StudyNotes = StudyNotesBase;
