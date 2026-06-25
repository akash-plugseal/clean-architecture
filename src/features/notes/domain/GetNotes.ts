import { NoteRepository } from "./NoteRepository";

export class GetNotes {
    constructor(private repo: NoteRepository) {}

    execute () {
        return this.repo.getNotes();
    }
}
