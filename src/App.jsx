import { ThemeProvider } from "./context/ThemeContext"
import Navbar from "./components/Navbar"
import { plugins } from "./config/plugins"

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <div className="min-h-screen bg-background text-foreground transition-colors duration-300 overflow-x-hidden">
        <Navbar />
        <main className="relative">
          {plugins.map((plugin) => {
            const Component = plugin.component
            return <Component key={plugin.id} />
          })}
        </main>

        {/* Footer could go here */}
        <footer className="py-6 text-center text-sm text-muted-foreground border-t">
          <p>© {new Date().getFullYear()} Nithika Murali. All rights reserved.</p>
        </footer>
      </div>
    </ThemeProvider>
  )
}

export default App
