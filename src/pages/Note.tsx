import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef, useCallback } from "react";
import { api } from "@/services/api";
import { Input } from "@/components/ui/input";
import { BackButton } from "@/components/ui/backbutton";
import { Button } from "@/components/ui/button";
import { Trash2, UserPlus } from "lucide-react"; // Importer l'icône UserPlus
import { useAppStore } from "@/stores/appStore";
import { NotionEditor } from "@/components/tiptap-templates/notion-like/notion-like-editor";
import { ShareDialog } from "@/components/notes/ShareDialog";
import type { Note as NoteData } from "@/types/api";

const Note = () => {
    const { noteId } = useParams<{ noteId: string }>();
    const navigate = useNavigate();
    const { deleteNote } = useAppStore();

    // États pour la gestion des données et de l'UI
    const [note, setNote] = useState<NoteData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isEditingTitle, setIsEditingTitle] = useState(false);
    const [isShareDialogOpen, setIsShareDialogOpen] = useState(false); // Nouvel état pour la modale de partage

    const debounceTimeout = useRef<NodeJS.Timeout | null>(null);

    // Chargement des détails de la note au montage
    useEffect(() => {
        const fetchNoteDetails = async () => {
            if (!noteId) return;
            setIsLoading(true);
            try {
                const response = await api.get<{ data: NoteData }>(`/notes/${noteId}`);
                setNote(response.data.data);
            } catch (error) {
                console.error("Failed to fetch note details:", error);
                setNote(null); // Gérer le cas où la note n'est pas trouvée
            } finally {
                setIsLoading(false);
            }
        };

        fetchNoteDetails();
    }, [noteId]);

    // Gérer le changement du titre dans l'input
    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (note) {
            setNote({ ...note, title: e.target.value });
        }
    };

    // Sauvegarder le titre quand l'utilisateur quitte le champ
    const handleSaveTitle = async () => {
        if (note && noteId) {
            try {
                await api.put(`/notes/${noteId}`, { title: note.title });
                setIsEditingTitle(false);
            } catch (error) {
                console.error("Failed to save title:", error);
            }
        }
    };

    // Sauvegarde automatique du contenu de l'éditeur
    const saveContent = useCallback(async (newContent: string) => {
        if (noteId) {
            try {
                await api.put(`/notes/${noteId}`, { content: newContent });
            } catch (error) {
                console.error("Failed to save content:", error);
            }
        }
    }, [noteId]);

    const handleContentChange = useCallback((newContent: string) => {
        if (debounceTimeout.current) {
            clearTimeout(debounceTimeout.current);
        }
        debounceTimeout.current = setTimeout(() => {
            saveContent(newContent);
        }, 2000); // Délai de 2 secondes
    }, [saveContent]);

    // Gérer la suppression de la note
    const handleConfirmDelete = async () => {
        if (note) {
            await deleteNote(note.id);
            navigate(note.folder_id ? `/app/folders/${note.folder_id}` : '/app/notes');
        }
    };

    // Affichage pendant le chargement
    if (isLoading) {
        return <div>Loading...</div>;
    }

    // Affichage si la note n'a pas été trouvée
    if (!note) {
        return <div>Error: Note not found or could not be loaded.</div>;
    }

    return (
        <div className="flex flex-col h-full w-full">
            {/* Barre de titre éditable */}
            <div className="flex items-center justify-between w-full px-4 py-2 border-b shrink-0">
                <div className="flex items-center gap-2 flex-grow">
                    <BackButton />
                    {isEditingTitle ? (
                        <Input
                            value={note.title}
                            onChange={handleTitleChange}
                            onBlur={handleSaveTitle}
                            onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
                            className="text-2xl font-bold border-none focus:ring-0 shadow-none p-0 h-auto"
                            autoFocus
                        />
                    ) : (
                        <h1
                            className="text-2xl font-bold cursor-pointer p-0"
                            onClick={() => setIsEditingTitle(true)}
                        >
                            {note.title}
                        </h1>
                    )}
                </div>
                <div className="flex items-center">
                    <Button variant="ghost" onClick={() => setIsShareDialogOpen(true)}>
                        <UserPlus className="h-4 w-4 mr-2" />
                        Partager
                    </Button>
                    <Button variant="ghost" size="icon" onClick={handleConfirmDelete}>
                        <Trash2 className="h-5 w-5" />
                    </Button>
                </div>
            </div>

            {/* Éditeur Tiptap pour le contenu */}
            <div className="w-full h-full overflow-y-auto">
                <NotionEditor
                    room={`note-content-${noteId}`}
                    placeholder="Écrivez le contenu de votre note ici..."
                    content={note.content}
                    onContentChange={handleContentChange}
                />
            </div>

            {/* Dialogue de partage */}
            <ShareDialog 
                isOpen={isShareDialogOpen} 
                onClose={() => setIsShareDialogOpen(false)} 
                noteId={note.id} 
            />
        </div>
    );
}

export default Note;