import { Moon, Sun, Monitor } from "lucide-react"
import { useTheme } from "../context/ThemeContext"
import { cn } from "../lib/utils"

export function ThemeToggle({ className }) {
    const { theme, setTheme } = useTheme()

    const rotateTheme = () => {
        if (theme === 'system') setTheme('light')
        if (theme === 'light') setTheme('dark')
        if (theme === 'dark') setTheme('system')
    }

    return (
        <button
            onClick={rotateTheme}
            className={cn(
                "relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent/50 hover:bg-accent transition-colors focus:outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                className
            )}
            title={`Current theme: ${theme}`}
        >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
        </button>
    )
}

export function ThemeToggleSelect({ className }) {
    const { theme, setTheme } = useTheme()

    return (
        <div className={cn("flex items-center gap-1 border border-input rounded-full p-1 bg-background/50 backdrop-blur-sm", className)}>
            <button
                onClick={() => setTheme('light')}
                className={cn("p-1.5 rounded-full transition-colors", theme === 'light' ? "bg-primary text-primary-foreground" : "hover:bg-accent")}
            >
                <Sun size={16} />
            </button>
            <button
                onClick={() => setTheme('dark')}
                className={cn("p-1.5 rounded-full transition-colors", theme === 'dark' ? "bg-primary text-primary-foreground" : "hover:bg-accent")}
            >
                <Moon size={16} />
            </button>
            <button
                onClick={() => setTheme('system')}
                className={cn("p-1.5 rounded-full transition-colors", theme === 'system' ? "bg-primary text-primary-foreground" : "hover:bg-accent")}
            >
                <Monitor size={16} />
            </button>
        </div>
    )
}
