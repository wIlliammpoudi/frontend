import type { Note } from "@/types/api";
import { Button } from "./ui/button";
import { Trash2, Star, FileText } from "lucide-react";

interface NoteCardProps {
    note: Note
    handleDelete: (note: Note) => void
    handleFavorite: (note: Note) => void
}

export function NoteCard({ note, handleDelete, handleFavorite }: NoteCardProps) {
  return (
    <div className="flex flex-start group relative p-4 border rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
      <span><FileText className="inline-block mr-2 text-gray-400 h-4 w-4" /> </span>
      <span className="wordbreak wrap-break-word whitespace-normal">{note.title}</span>
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-2 right-10 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={(e) => { e.preventDefault(); handleFavorite(note); }}
      >
        <Star className={`h-4 w-4 ${note.isFavorite ? 'fill-yellow-500 text-yellow-400' : 'text-gray-400'}`} />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 hover:text-red-400 transition-opacity"
        onClick={(e) => { e.preventDefault(); handleDelete(note); }}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}