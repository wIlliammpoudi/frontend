import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { io, type Socket } from 'socket.io-client';
import { useToast } from '@/components/ui/use-toast';
import { APP_CONFIG } from '@/utils/constants';
import { type SocketEvents } from '@/types/app';
import { useAuth } from '@/context/AuthContext';

interface SocketContextType {
  socket: Socket | null;
}

const SocketContext = createContext<SocketContextType>({ socket: null });

export const useSocket = (): SocketContextType => {
  const context = useContext(SocketContext);
  if (context === undefined) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};

export const SocketProvider = ({ children }: { children: ReactNode }) => {
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    if (isAuthenticated) {
      const newSocket = io(APP_CONFIG.socket.url, {
        auth: {
          token: localStorage.getItem(APP_CONFIG.storage.accessToken),
        },
      });

      setSocket(newSocket);

      newSocket.on('connect', () => {
        console.log('Socket connected:', newSocket.id);
      });

      newSocket.on('disconnect', () => {
        console.log('Socket disconnected');
      });

      newSocket.on('invitation-received', (data: SocketEvents['invitation-received']) => {
        toast({
          title: 'Nouvelle invitation de collaboration',
          description: `Vous avez été invité par ${data.invitedBy} à rejoindre la note : ${data.noteTitle}`,
        });
      });

      return () => {
        newSocket.off('connect');
        newSocket.off('disconnect');
        newSocket.off('invitation-received');
        newSocket.disconnect();
      };
    }
  }, [isAuthenticated, toast]);

  return (
    <SocketContext.Provider value={{ socket }}>
      {children}
    </SocketContext.Provider>
  );
};