// UI State types
export interface SidebarState {
  isCollapsed: boolean;
  width: number;
}

export interface ThemeState {
  mode: 'light' | 'dark' | 'system';
}

// Navigation types
export interface BreadcrumbItem {
  id?: number;
  label: string;
  href?: string;
  type: 'folder' | 'note' | 'root';
}

// Editor types
export interface EditorState {
  content: string;
  isDirty: boolean;
  lastSaved: Date | null;
  isAutoSaving: boolean;
}

// Collaboration real-time types
export interface ConnectedUser {
  id: number;
  name: string;
  avatar_url?: string;
  color: string;
  cursor_position?: number;
}

export interface SocketEvents {
  // Outgoing events
  'join-note': { noteId: number; userId: number };
  'leave-note': { noteId: number; userId: number };
  'note-edit': { noteId: number; content: string; position: number };
  'cursor-position': { noteId: number; position: number };
  
  // Incoming events
  'invitation-received': { noteId: number; noteTitle: string; invitedBy: string };
  'user-joined': ConnectedUser;
  'user-left': { userId: number };
  'note-updated': { content: string; updatedBy: number };
  'cursor-update': { userId: number; position: number };
  'users-presence': ConnectedUser[];
}