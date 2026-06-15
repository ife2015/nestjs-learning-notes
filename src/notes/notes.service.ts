import { Injectable } from '@nestjs/common';
import { Note } from './interfaces/notes.interface';
import { v4 as uuid } from 'uuid';
import { CreateNoteDto } from 'src/dto/create-note.dto';
import { UpdateNoteDto } from 'src/dto/update-note.dto';

@Injectable()
export class NotesService {
  private notes: Note[] = [];

  getNotes(): Note[] {
    return this.notes;
  }

  createNote(createNoteDto: CreateNoteDto): Note {
    const { title, content, tags, isPinned } = createNoteDto;
    const dateString = new Date();

    const note: Note = {
      id: uuid(),
      title,
      content,
      tags,
      isPinned,
      updatedDate: dateString,
      createdDate: dateString,
    };

    this.notes.push(note);
    return note;
  }

  updatePartialNote(id: string, updateNoteDto: UpdateNoteDto): void {
    const updatedDate = new Date();
    const updatedNotes = this.notes.map((note: Note) =>
      note.id === id
        ? {
            ...note,
            ...updateNoteDto,
            updatedDate,
          }
        : note,
    );

    this.notes = updatedNotes;
  }

  deleteNote(id: string): void {
    const updateNotes = this.notes.filter((note: Note) => note.id !== id);
    this.notes = updateNotes;
  }
}
