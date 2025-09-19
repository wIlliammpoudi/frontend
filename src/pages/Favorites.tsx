import { EmptyData } from "@/components/empty-data";
import { NoteCard } from "@/components/note-card";
import PageLayout from "@/components/page-layout";
import { useAppStore } from "@/stores/appStore";
import { Link } from "react-router-dom";

export default function Favorites() {
  const { notes, deleteNote, toggleFavorite } = useAppStore();

  const favoriteNotes = notes.filter(note => note.isFavorite)

  if (!favoriteNotes || favoriteNotes.length === 0) {
    return (
      <EmptyData title="Favoris" />
    )
  }

  return (
    <PageLayout pageTitle="Favorites">
        {favoriteNotes.map(note => (
          <Link key={note.id} to={`/app/notes/${note.id}`} className="block">
            <NoteCard note={note} handleDelete={() => deleteNote(note.id)} handleFavorite={() => toggleFavorite(note.id, !note.isFavorite)} />
          </Link>
        ))}
    </PageLayout>
  );
}
