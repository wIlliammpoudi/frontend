'use client';

import { useState } from 'react';
import { api } from '@/services/api';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { useQuery, useMutation } from '@tanstack/react-query';
import type { NoteCollaborator, SearchedUser } from '@/types/api';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Trash2 } from 'lucide-react';
import { AxiosError } from 'axios';
import { UserSearchInput } from '@/components/ui/user-search-input';

interface ShareDialogProps {
  isOpen: boolean;
  onClose: () => void;
  noteId: number;
}

export function ShareDialog({ isOpen, onClose, noteId }: ShareDialogProps) {
    const [selectedUser, setSelectedUser] = useState<SearchedUser | null>(null);
  const [inputKey, setInputKey] = useState(Date.now());
  const [permission, setPermission] = useState<'read' | 'write' | 'admin'>('write');
  const { toast } = useToast();

  const { data: collaborators, isLoading: isCollaboratorsLoading, refetch: refetchCollaborators } = useQuery<NoteCollaborator[]>({
    queryKey: ['noteCollaborators', noteId],
    queryFn: async () => {
        const response = await api.get(`/notes/${noteId}/collaborators`);
        return response.data.data || []; // Ensure it always returns an array
    },
    enabled: isOpen,
  });

  const inviteCollaboratorMutation = useMutation({
    mutationFn: async ({ userId, permission }: { userId: number; permission: 'read' | 'write' | 'admin' }) => {
      return api.post(`/notes/${noteId}/collaborators/invite`, {
        userId: String(userId),
        permission,
      });
    },
    onSuccess: () => {
      toast({
        title: 'Invitation envoyée',
        description: `Une invitation a été envoyée.`,
      });
      setSelectedUser(null);
      setInputKey(Date.now());
      refetchCollaborators();
    },
    onError: (error: unknown) => {
      console.error('Failed to invite collaborator:', error);
      let errorMessage = "Impossible d'envoyer l'invitation. Réessayez.";
      if (error instanceof AxiosError && error.response) {
        errorMessage = error.response.data?.error || errorMessage;
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }
      toast({
        title: 'Erreur',
        description: errorMessage,
        variant: 'destructive',
      });
    },
  });

  const updatePermissionMutation = useMutation({
      mutationFn: async ({ collaboratorId, newPermission }: { collaboratorId: number; newPermission: 'read' | 'write' | 'admin' }) => {
          await api.put(`/notes/${noteId}/collaborators/${collaboratorId}`, { permission: newPermission });
      },
      onSuccess: () => {
          toast({ title: 'Permission mise à jour', description: 'La permission du collaborateur a été modifiée.' });
          refetchCollaborators();
      },
      onError: (error) => {
          console.error('Failed to update permission:', error);
          toast({ title: 'Erreur', description: 'Impossible de modifier la permission.', variant: 'destructive' });
      },
  });

  const removeCollaboratorMutation = useMutation({
      mutationFn: async (collaboratorId: number) => {
          await api.delete(`/notes/${noteId}/collaborators/${collaboratorId}`);
      },
      onSuccess: () => {
          toast({ title: 'Collaborateur supprimé', description: 'Le collaborateur a été retiré de la note.' });
          refetchCollaborators();
      },
      onError: (error) => {
          console.error('Failed to remove collaborator:', error);
          toast({ title: 'Erreur', description: 'Impossible de supprimer le collaborateur.', variant: 'destructive' });
      },
  });

  const handleInvite = () => {
    if (!selectedUser) return;
    inviteCollaboratorMutation.mutate({ userId: selectedUser.id, permission });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Partager la note</DialogTitle>
          <DialogDescription>
            Invitez d'autres utilisateurs à voir et modifier cette note.
          </DialogDescription>
        </DialogHeader>
        
        <div className="py-4 space-y-4">
          <div className="flex items-center gap-2">
            <UserSearchInput key={inputKey} onUserSelect={setSelectedUser} />
            <Button onClick={handleInvite} disabled={inviteCollaboratorMutation.isPending || !selectedUser}>
              {inviteCollaboratorMutation.isPending ? 'Envoi...' : 'Inviter'}
            </Button>
          </div>
          {selectedUser && (
            <div className="flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="w-[120px]" disabled={inviteCollaboratorMutation.isPending}>
                    {permission === 'read' ? 'Lecture' : permission === 'write' ? 'Écriture' : 'Admin'}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => setPermission('read')}>Lecture</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setPermission('write')}>Écriture</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setPermission('admin')}>Admin</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}
        </div>

        {/* Section pour la liste des collaborateurs */}
        <div className="mt-4">
            <h3 className="text-sm font-medium text-muted-foreground">Personnes avec accès</h3>
            <div className="mt-2 space-y-2">
                {isCollaboratorsLoading ? (
                    <p className="text-xs text-muted-foreground">Chargement des collaborateurs...</p>
                ) : collaborators && collaborators.length > 0 ? (
                    collaborators.map((collaborator) => (
                        <div key={collaborator.id} className="flex items-center justify-between text-sm py-1">
                            <span>{collaborator.user.email}</span>
                            <div className="flex items-center gap-2">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline" className="w-[100px] h-8" disabled={updatePermissionMutation.isPending}>
                                            {collaborator.permission === 'read' ? 'Lecture' : collaborator.permission === 'write' ? 'Écriture' : 'Admin'}
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        <DropdownMenuItem onClick={() => updatePermissionMutation.mutate({ collaboratorId: collaborator.id, newPermission: 'read' })}>Lecture</DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => updatePermissionMutation.mutate({ collaboratorId: collaborator.id, newPermission: 'write' })}>Écriture</DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => updatePermissionMutation.mutate({ collaboratorId: collaborator.id, newPermission: 'admin' })}>Admin</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => removeCollaboratorMutation.mutate(collaborator.id)}
                                    disabled={removeCollaboratorMutation.isPending}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-xs text-muted-foreground">Aucun collaborateur pour cette note.</p>
                )}
            </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Fermer</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
