import { create } from 'zustand';
import type { Folder, Note, CreateFolderData, CreateNoteData, UpdateNoteData } from '@/types/api';
import type { SidebarState, ThemeState } from '@/types/app';
import { api, handleApiError } from '@/services/api';


interface AppState {
  // UI State
  sidebar: SidebarState;
  theme: ThemeState;
  searchQuery: string; // Nouvelle propriété pour la recherche
  
  // Data State
  folders: Folder[];
  notes: Note[];
  currentFolder: Folder | null;
  currentNote: Note | null;
  
  // Loading states
  isLoadingFolders: boolean;
  isLoadingNotes: boolean;
  
  // UI Actions
  toggleSidebar: () => void;
  setSidebarWidth: (width: number) => void;
  setTheme: (mode: 'light' | 'dark' | 'system') => void;
  setSearchQuery: (query: string) => void; // Nouvelle action pour la recherche
  
  // Data Actions
  loadFolders: () => Promise<void>;
  loadNotes: (folderId?: number) => Promise<void>;
  createFolder: (data: CreateFolderData) => Promise<Folder>;
  updateFolder: (id: number, data: Partial<CreateFolderData>) => Promise<void>;
  deleteFolder: (id: number) => Promise<void>;
  createNote: (data: CreateNoteData) => Promise<Note>;
  updateNote: (id: number, data: UpdateNoteData) => Promise<void>;
  deleteNote: (id: number) => Promise<void>;
  toggleFavorite: (noteId: number, isFavorite: boolean) => Promise<void>;
  setCurrentFolder: (folder: Folder | null) => void;
  setCurrentNote: (note: Note | null) => void;
}

export const useAppStore = create<AppState>()(
    (set) => ({
      // Initial UI state
      sidebar: {
        isCollapsed: false,
        width: 280,
      },
      theme: {
        mode: 'system',
      },
      searchQuery: '', // Initialiser la requête de recherche
      
      // Initial data state
      folders: [],
      notes: [],
      currentFolder: null,
      currentNote: null,
      isLoadingFolders: false,
      isLoadingNotes: false,

      // UI Actions
      toggleSidebar: () =>
        set((state) => ({
          sidebar: {
            ...state.sidebar,
            isCollapsed: !state.sidebar.isCollapsed,
          },
        })),

      setSidebarWidth: (width: number) =>
        set((state) => ({
          sidebar: {
            ...state.sidebar,
            width: Math.max(200, Math.min(400, width)),
          },
        })),

      setTheme: (mode: 'light' | 'dark' | 'system') => {
        set((state) => ({
          theme: { ...state.theme, mode },
        }));
        
        // Appliquer le thème au DOM
        const root = document.documentElement;
        if (mode === 'dark') {
          root.classList.add('dark');
        } else if (mode === 'light') {
          root.classList.remove('dark');
        } else {
          // System mode
          const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
          root.classList.toggle('dark', isDark);
        }
      },

      setSearchQuery: (query: string) => set({ searchQuery: query }), // Implémenter l'action de recherche

      // Data Actions
      loadFolders: async () => {
        set({ isLoadingFolders: true });
        try {
          const response = await api.get<{ data: Folder[] }>('/folders');
          set({ 
            folders: response.data.data, 
            isLoadingFolders: false 
          });
        } catch (error) {
          console.error('Failed to load folders:', error);
          set({ isLoadingFolders: false });
        }
      },

      loadNotes: async (folderId?: number) => {
        set({ isLoadingNotes: true });
        try {
          const url = folderId ? `/folders/${folderId}/notes` : '/notes';
          const response = await api.get<{ data: Note[] }>(url);
          set({ 
            notes: response.data.data, 
            isLoadingNotes: false 
          });
        } catch (error) {
          console.error('Failed to load notes:', error);
          set({ isLoadingNotes: false });
        }
      },

      createFolder: async (data: CreateFolderData) => {
        try {
          const response = await api.post<{ data: Folder }>('/folders', data);
          const newFolder = response.data.data;
          
          set((state) => ({
            folders: [...state.folders, newFolder],
          }));
          
          return newFolder;
        } catch (error) {
          throw new Error(handleApiError(error));
        }
      },

      updateFolder: async (id: number, data: Partial<CreateFolderData>) => {
        try {
          const response = await api.put<{ data: Folder }>(`/folders/${id}`, data);
          const updatedFolder = response.data.data;
          
          set((state) => ({
            folders: state.folders.map((folder) =>
              folder.id === id ? updatedFolder : folder
            ),
          }));
        } catch (error) {
          throw new Error(handleApiError(error));
        }
      },

      deleteFolder: async (id: number) => {
        try {
          await api.delete(`/folders/${id}`);
          set((state) => ({
            folders: state.folders.filter((folder) => folder.id !== id),
            currentFolder: state.currentFolder?.id === id ? null : state.currentFolder,
          }));
        } catch (error) {
          throw new Error(handleApiError(error));
        }
      },

      createNote: async (data: CreateNoteData) => {
        try {
          const response = await api.post<{ data: Note }>('/notes', data);
          const newNote = response.data.data;
          
          set((state) => ({
            notes: [...state.notes, newNote],
          }));
          
          return newNote;
        } catch (error) {
          throw new Error(handleApiError(error));
        }
      },

      updateNote: async (id: number, data: UpdateNoteData) => {
        try {
          const response = await api.put<{ data: Note }>(`/notes/${id}`, data);
          const updatedNote = response.data.data;
          
          set((state) => ({
            notes: state.notes.map((note) =>
              note.id === id ? updatedNote : note
            ),
            currentNote: state.currentNote?.id === id ? updatedNote : state.currentNote,
          }));
        } catch (error) {
          throw new Error(handleApiError(error));
        }
      },

      deleteNote: async (id: number) => {
        try {
          await api.delete(`/notes/${id}`);
          set((state) => ({
            notes: state.notes.filter((note) => note.id !== id),
            currentNote: state.currentNote?.id === id ? null : state.currentNote,
          }));
        } catch (error) {
          throw new Error(handleApiError(error));
        }
      },

      toggleFavorite: async (noteId: number, isFavorite: boolean) => {
        try {
          const response = await api.patch<{ data: Note }>(`/notes/${noteId}/favorite`, { is_favorite: isFavorite });
          const updatedNote = response.data.data;

          set((state) => ({
            notes: state.notes.map((note) =>
              note.id === noteId ? updatedNote : note
            ),
          }));
        } catch (error) {
          throw new Error(handleApiError(error));
        }
      },

      setCurrentFolder: (folder: Folder | null) => set({ currentFolder: folder }),
      setCurrentNote: (note: Note | null) => set({ currentNote: note }),
    })
);