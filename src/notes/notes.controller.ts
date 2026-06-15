import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Res,
} from '@nestjs/common';
import type { Note } from './interfaces/notes.interface';
import { NotesService } from './notes.service';
import type { Response } from 'express';
import { CreateNoteDto } from 'src/dto/create-note.dto';
import { UpdateNoteDto } from 'src/dto/update-note.dto';

@Controller('notes')
export class NotesController {
  constructor(private notesService: NotesService) {}

  @Get()
  getNotes(@Res({ passthrough: true }) response: Response): Note[] {
    response.status(200);
    return this.notesService.getNotes();
  }

  @Post()
  createNote(@Body() createNoteDto: CreateNoteDto): Note {
    return this.notesService.createNote(createNoteDto);
  }

  @Patch(':id')
  updateTitle(
    @Param('id') id: string,
    @Body() updateNoteDto: UpdateNoteDto,
  ): void {
    this.notesService.updatePartialNote(id, updateNoteDto);
  }

  @Delete(':id')
  deleteNote(@Param('id') id: string): void {
    this.notesService.deleteNote(id);
  }
}
