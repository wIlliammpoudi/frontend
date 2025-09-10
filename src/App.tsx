
import { AppLayout } from './components/layout/applayout'
import { ThemeProvider } from './components/theme-provider'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Notes from './pages/Notes';
import Note from './pages/Note';
import { Settings } from './pages/settings';
import Register from './pages/Register';


function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Router>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Home />} />
            <Route path="notes" element={<Notes />} />
            <Route path='notes/:noteId' element={<Note />} />
            <Route path="settings" element={<Settings />} />
            <Route path='sign-in' element={<Register />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  )
}

export default App
