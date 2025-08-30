'use client'

import { Moon, Sun } from "lucide-react"
import { Button } from "../ui/button"
import { useThemeState } from "@/store/theme-store"
import { useTheme } from "next-themes"
import { useEffect } from "react"


export default function ThemeToggle () {
    
    const { isDarkMode, toggleTheme } = useThemeState()
    
    const { theme, setTheme } = useTheme()

    useEffect(() => {
        
        if (theme === 'dark' && !isDarkMode) {
           
            useThemeState.setState({ isDarkMode: true })
            
        } else if (theme === 'light' && isDarkMode) {
            useThemeState.setState({isDarkMode : false})
        }
    },[theme , isDarkMode])

    const handleClickToggleTheme = () => {
        toggleTheme()

        setTheme(isDarkMode ? 'light' : 'dark')
    }

    return (
        <Button variant='ghost' size={'icon'} onClick={handleClickToggleTheme}>
            <Sun className="w-8 h-8 -rotate-90 scale-100 transition-all dark:rotate-0 dark:scale-0" />
            <Moon className="absolute h-8 w-8 rotate-0 scale-0 transition-all dark:-rotate-90 dark:scale-100"/>
         </Button>
     )
}