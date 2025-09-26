// API Response wrapper
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// User types
export interface User {
  id: number;
  email: string;
  firstName: string | null;
  lastName: string | null;
  avatarUrl: string | null;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateUserData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface UpdatePasswordData {
  currentPassword: string;
  newPassword: string;
}

// Auth Response
export interface AuthResponse {
  data: {
    user: User;
    token: string;
  };
}

// Folder types
export interface Folder {
  id: number;
  name: string;
  parent_id?: number;
  user_id: number;
  is_shared: boolean;
  created_at: string;
  updated_at: string;
  children?: Folder[]; // Pour l'arbre hiérarchique
  notes_count?: number;
}

export interface CreateFolderData {
  name: string;
  parent_id?: number;
}

// Note types
export interface Note {
  id: number;
  title: string;
  content: string;
  folder_id?: number;
  owner_id: number;
  is_collaborative: boolean;
  last_modified_by?: number;
  version: number;
  created_at: string;
  updated_at: string;
  isFavorite: boolean;
}

export interface CreateNoteData {
  title: string;
  content?: string;
  folder_id?: number;
}

export interface UpdateNoteData {
  title?: string;
  content?: string;
  folder_id?: number;
}

// Collaboration types
export interface NoteCollaborator {
  id: number;
  note_id: number;
  user_id: number;
  user: User;
  permission: 'read' | 'write' | 'admin';
  invited_by: number;
  invited_at: string;
  accepted_at?: string;
}

export interface InviteCollaboratorData {
  email: string;
  permission: 'read' | 'write' | 'admin';
}

// Search types
export interface SearchResult {
  type: 'note' | 'folder';
  id: number;
  title: string;
  content_preview?: string;
  folder_path?: string;
  highlighted_content?: string;
}

export interface SearchedUser {
    id: number;
    name: string;
    email: string;
}