import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { NewNoteForm } from "@/components/notes/new-note-form";
import { FilePlus2 } from "lucide-react";
import { useAppStore } from "@/stores/appStore";
import { BackButton } from "@/components/ui/backbutton";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import type { Note } from "@/types/api";
import { NoteCard } from "@/components/note-card";
import Empty from "@/components/ui/empty";

export default function Notes() {
  const { folderId } = useParams<{ folderId: string }>();
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const { notes, loadNotes, currentFolder, setCurrentFolder, folders, searchQuery, deleteNote, toggleFavorite } = useAppStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const folderIdInt = folderId ? parseInt(folderId) : undefined;
    if (folderIdInt) {
      const folder = folders.find(f => f.id === folderIdInt);
      if (folder) {
        setCurrentFolder(folder);
      }
      loadNotes(folderIdInt);
    } else {
      setCurrentFolder(null);
      loadNotes();
    }
    setIsLoading(false);
  }, [folderId, folders, loadNotes, setCurrentFolder]);

  const handleDeleteClick = (note: Note) => {
    setSelectedNote(note);
    setIsDeleteDialogOpen(true);
  };

  const handleFavoriteClick = (note: Note) => {
    toggleFavorite(note.id, !note.isFavorite);
  };

  const handleConfirmDelete = () => {
    if (selectedNote) {
      deleteNote(selectedNote.id);
    }
  };

  const filteredNotes = (notes || []).filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (note.content && note.content.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (folderId && !currentFolder) {
    return <div>Error: Folder not found or could not be loaded.</div>;
  }


  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {currentFolder && <BackButton />}
          <h1 className="text-2xl font-bold">{currentFolder ? currentFolder.name : "Notes"}</h1>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button><FilePlus2 /></Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Créer une nouvelle note</DialogTitle>
              <DialogDescription>
                Entrez un titre pour votre nouvelle note. Elle sera ajoutée au dossier actuel.
              </DialogDescription>
            </DialogHeader>
            <NewNoteForm
              folderId={folderId ? folderId : undefined}
              onClose={() => setIsCreateDialogOpen(false)}
              onNoteCreated={() => loadNotes(folderId ? parseInt(folderId) : undefined)}
            />
          </DialogContent>
        </Dialog>
      </div>
      {filteredNotes.length === 0 && searchQuery === '' ? (
        <div className="text-center py-10">
          <Empty size="large" />
          <Button onClick={() => setIsCreateDialogOpen(true)}><FilePlus2 />Créer une note</Button>
        </div>
      ) : filteredNotes.length === 0 && searchQuery !== '' ? (
        <div className="text-center py-10">
          <Empty size="small" />
          <p className="text-gray-500 mb-4">Aucune note ne correspond à votre recherche.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredNotes.map((note) => (
            <Link key={note.id} to={`/app/notes/${note.id}`} className="block">
              <NoteCard note={note} handleDelete={handleDeleteClick} handleFavorite={handleFavoriteClick} />
            </Link>
          ))}
        </div>
      )}
      <ConfirmationDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Supprimer la note"
        description={`Êtes-vous sûr de vouloir supprimer la note "${selectedNote?.title}" ? Cette action est irréversible.`}
      />
    </div>
  );
}
