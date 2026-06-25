
import { Note } from "../domain/Note";
import { NoteRepository } from "../domain/NoteRepository";

export class NoteRepositoryImpl implements NoteRepository {
    async getNotes(): Promise<Note[]> {
        const res = await fetch("https://api.example.com/notes");
        return (await res.json());
    }

    async getNoteById(id: string): Promise<Note> {
        const res = await fetch(`https://api.example.com/notes/${id}`);
        return res.json();
    }

    async createNotes(note: Omit<Note, "id">): Promise<Note> {
        const res = await fetch("https://api.example.com/notes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(note),
        });
        return res.json();
    }

}