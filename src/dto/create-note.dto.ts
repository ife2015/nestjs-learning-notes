/* eslint-disable */
import {
  ArrayNotEmpty,
  IsArray,
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateNoteDto {
  @IsString()
  @IsNotEmpty()
  title: string; // short label for the note

  @IsString()
  @IsNotEmpty()
  content: string; // the body/main text of the note

  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  tags: string[]; // for categorizing/filtering notes

  @IsBoolean()
  isPinned: boolean; // lets users surface important notes
}
