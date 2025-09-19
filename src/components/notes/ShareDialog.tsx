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

interface ShareDialogProps {
  isOpen: boolean;
  onClose: () => void;
  noteId: number;
}

export function ShareDialog({ isOpen, onClose, noteId }: ShareDialogProps) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleInvite = async () => {
    if (!email) return;

    setIsLoading(true);
    try {
      // Note: L'endpoint et la structure des données sont hypothétiques
      // et devront être alignés avec votre API backend.
      await api.post(`/notes/${noteId}/collaborators`, {
        email,
        permission: 'write', // Permission par défaut
      });

      toast({
        title: 'Invitation envoyée',
        description: `${email} a été invité à collaborer.`,
      });
      setEmail('');
      // Ici, nous devrions aussi rafraîchir la liste des collaborateurs
    } catch (error) {
      console.error('Failed to invite collaborator:', error);
      toast({
        title: 'Erreur',
        description: "Impossible d'envoyer l'invitation. Vérifiez l'e-mail et réessayez.",
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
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
        
        <div className="py-4">
          <div className="flex items-center gap-2">
            <Input
              id="email"
              placeholder="nom@exemple.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
            />
            <Button onClick={handleInvite} disabled={isLoading}>
              {isLoading ? 'Envoi...' : 'Inviter'}
            </Button>
          </div>
        </div>

        {/* Section pour la liste des collaborateurs (à implémenter) */}
        <div className="mt-4">
            <h3 className="text-sm font-medium text-muted-foreground">Personnes avec accès</h3>
            <div className="mt-2 space-y-2">
                {/* La liste des collaborateurs sera affichée ici */}
                <p className="text-xs text-muted-foreground">La liste des collaborateurs apparaîtra ici.</p>
            </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Fermer</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
