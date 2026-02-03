"use client";

import { z } from "zod";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, X, StickyNote } from "lucide-react";
import { cn } from "@/lib/utils";

export const studyNotesSchema = z.object({
    title: z.string().optional().default("Notes"),
    notes: z.array(z.object({
        id: z.string().default("note-1"),
        content: z.string().default(""),
        topic: z.string().optional(),
    })).default([]),
});

type StudyNotesProps = z.infer<typeof studyNotesSchema>;

export function StudyNotesBase({ title, notes: initialNotes }: StudyNotesProps) {
    const [notes, setNotes] = useState(initialNotes);
    const [newNote, setNewNote] = useState("");
    const [isAdding, setIsAdding] = useState(false);

    const addNote = () => {
        if (!newNote.trim()) return;
        setNotes([...notes, { id: Date.now().toString(), content: newNote, topic: "general" }]);
        setNewNote("");
        setIsAdding(false);
    };

    const removeNote = (id: string) => {
        setNotes(notes.filter(n => n.id !== id));
    };

    return (
        <Card className="w-full border border-border">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-semibold">{title}</CardTitle>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsAdding(!isAdding)}
                        className="h-8 px-2"
                    >
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>
            </CardHeader>
            <CardContent className="space-y-3">
                {/* Add note */}
                {isAdding && (
                    <div className="flex gap-2">
                        <Input
                            value={newNote}
                            onChange={(e) => setNewNote(e.target.value)}
                            placeholder="Add a note..."
                            className="text-sm h-9"
                            onKeyDown={(e) => e.key === "Enter" && addNote()}
                        />
                        <Button size="sm" onClick={addNote} className="h-9 bg-[var(--accent-primary)] text-white">
                            Add
                        </Button>
                    </div>
                )}

                {/* Notes list */}
                {notes.length === 0 ? (
                    <div className="text-center py-6 text-muted-foreground">
                        <StickyNote className="h-8 w-8 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">No notes yet</p>
                    </div>
                ) : (
                    <div className="space-y-2">
                        {notes.map((note) => (
                            <div
                                key={note.id}
                                className="group flex items-start gap-2 p-2 rounded-lg bg-muted/50 text-sm"
                            >
                                <p className="flex-1 text-muted-foreground">{note.content}</p>
                                <button
                                    onClick={() => removeNote(note.id)}
                                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:text-red-500"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

export const studyNotesBaseSchema = studyNotesSchema;
