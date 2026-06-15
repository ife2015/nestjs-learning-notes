export interface Note {
  id: string; // UUID — unique identifier
  title: string; // short label for the note
  content: string; // the body/main text of the note
  tags: string[]; // for categorizing/filtering notes
  isPinned: boolean; // lets users surface important notes
  createdDate: Date; // when the note was first saved
  updatedDate: Date; // when the note was last modified
}
