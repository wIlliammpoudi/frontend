import { Request } from 'express';

// Based on users table
export interface User {
  id: number;
  email: string;
  password?: string; // Should not be sent to client
  first_name?: string;
  last_name?: string;
  avatar_url?: string;
  is_verified: boolean;
  created_at: Date;
  updated_at: Date;
}

// For authenticated requests
export interface AuthenticatedRequest extends Request {
  user?: User;
}

// Based on folders table
export interface Folder {
    id: number;
    name: string;
    parent_id?: number | null;
    user_id: number;
    is_shared: boolean;
    created_at: Date;
    updated_at: Date;
}

// Based on notes table
export interface Note {
    id: number;
    title: string;
    content?: string;
    folder_id?: number | null;
    owner_id: number;
    is_collaborative: boolean;
    last_modified_by?: number | null;
    version: number;
    created_at: Date;
    updated_at: Date;
}

// Based on note_collaborators table
export type Permission = 'read' | 'write' | 'admin';

export interface NoteCollaborator {
    id: number;
    note_id: number;
    user_id: number;
    permission: Permission;
    invited_by?: number | null;
    invited_at: Date;
    accepted_at?: Date | null;
}

// For updating a note
export interface NoteUpdateData {
  title?: string;
  content?: string;
  folder_id?: number | null;
}

// For updating a folder
export interface FolderUpdateData {
  name?: string;
  parent_id?: number | null;
}

// Based on comments table
export interface Comment {
  id: number;
  note_id: number;
  user_id: number;
  content: string;
  created_at: Date;
  updated_at: Date;
}
