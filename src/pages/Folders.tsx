import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { NewFolderForm } from "@/components/folders/new-folder-form";
import { FolderPlus } from "lucide-react";
import { useAppStore } from "@/stores/appStore";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import type { Folder } from "@/types/api";
import PageLayout from "@/components/page-layout";
import { FolderCard } from "@/components/folder-card";
import { EmptyData } from "@/components/empty-data";

export default function Folders() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedFolder, setSelectedFolder] = useState<Folder | null>(null);
  const { folders, loadFolders, searchQuery, deleteFolder } = useAppStore();

  useEffect(() => {
    loadFolders();
  }, [loadFolders]);

  const handleDeleteClick = (folder: Folder) => {
    setSelectedFolder(folder);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (selectedFolder) {
      deleteFolder(selectedFolder.id);
    }
  };

  const filteredFolders = (folders || []).filter((folder) =>
    folder.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {filteredFolders && filteredFolders.length > 0 ? (
        <PageLayout
          pageTitle="Dossiers"
          actions={
            <Button onClick={() => setIsCreateDialogOpen(true)}>
              <FolderPlus className="h-4 w-4" />
            </Button>
          }
        >
          {filteredFolders.map((folder) => (
            <Link
              to={`/app/folders/${folder.id}`}
              className="block"
              key={folder.id}
            >
              <FolderCard
                folder={folder}
                handleDeleteClick={handleDeleteClick}
              />
            </Link>
          ))}
        </PageLayout>
      ) : (
        <div className="text-center">
          <EmptyData
            title="Dossiers"
            actions={
              <Button onClick={() => setIsCreateDialogOpen(true)}>
                <FolderPlus className="h-4 w-4" />
              </Button>
            }
          />
        </div>
      )}

      <ConfirmationDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Supprimer le dossier"
        description={`Êtes-vous sûr de vouloir supprimer le dossier \"${selectedFolder?.name}\"? Cette action est irréversible.`}
      />
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Créer un nouveau dossier</DialogTitle>
            <DialogDescription>
              Entrez un nom pour votre nouveau dossier.
            </DialogDescription>
          </DialogHeader>
          <NewFolderForm
            onClose={() => setIsCreateDialogOpen(false)}
            onFolderCreated={loadFolders}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}