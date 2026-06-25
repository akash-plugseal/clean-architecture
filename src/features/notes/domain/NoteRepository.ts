import { Note } from "./Note";

export interface NoteRepository {
    getNotes(): Promise<Note[]>;
    getNoteById(id: string): Promise<Note>;
    createNotes(note: Omit<Note, "id">): Promise<Note>
}