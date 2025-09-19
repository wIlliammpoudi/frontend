import { useEffect } from 'react';
import { AppLayout } from './components/layout/applayout';
import { ThemeProvider } from './components/theme-provider';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Folders from './pages/Folders';
import Notes from './pages/Notes';
import Note from './pages/Note';
import Favorites from './pages/Favorites';
import { Settings } from './pages/settings';
import Register from './pages/Register';
import Login from './pages/Login';
import { ProtectedRoute } from './components/auth/protected-route';
import { useAuthStore } from './stores/authStore';
import { Toaster } from "./components/ui/toaster";

function App() {
  const { checkAuth, isAuthLoading } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isAuthLoading) {
    return <div>Loading...</div>; // Ou un spinner de chargement
  }

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/app" element={<AppLayout />}>
              <Route index element={<Folders />} />
              <Route path="folders" element={<Folders />} />
              <Route path="folders/:folderId" element={<Notes />} />
              <Route path="notes" element={<Notes />} />
              <Route path="notes/:noteId" element={<Note />} />
              <Route path="favorites" element={<Favorites />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Route>
          <Route path='register' element={<Register />} />
          <Route path='login' element={<Login />} />
        </Routes>
        <Toaster />
      </Router>
    </ThemeProvider>
  );
}
export default App;