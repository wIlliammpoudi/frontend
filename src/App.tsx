
import { AppLayout } from './components/layout/applayout'
import { ThemeProvider } from './components/theme-provider'

function App() {
 

  return (
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <AppLayout />
      </ThemeProvider>
  )
}

export default App
