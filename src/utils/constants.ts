export const APP_CONFIG = {
  name: 'ColabNote',
  version: '1.0.0',
  api: {
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    timeout: 10000,
  },
  socket: {
    url: import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000',
  },
  storage: {
    accessToken: 'colabnote_access_token',
    refreshToken: 'colabnote_refresh_token',
    theme: 'colabnote_theme',
    sidebarState: 'colabnote_sidebar_collapsed',
  },
  limits: {
    maxFileSize: 10 * 1024 * 1024, // 10MB
    maxNoteTitle: 255,
    maxFolderName: 100,
  }
} as const;

export const ROUTES = {
  AUTH: '/auth',
  DASHBOARD: '/',
  NOTE: '/note/:id',
  FOLDER: '/folder/:id',
  SETTINGS: '/settings',
} as const;