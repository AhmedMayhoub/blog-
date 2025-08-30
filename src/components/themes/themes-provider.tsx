'use client'

import { cn } from "@/lib/utils"
import { ThemeProvider as NextThemeProvider, ThemeProviderProps } from "next-themes"
import Header from "../layout/Header"

interface ExtendedThemeProviderProps extends ThemeProviderProps {
    containerClassName? :string
}
    
    
export default function ThemeProvider({
    children,
    containerClassName,
    ...props
}:ExtendedThemeProviderProps) {
    return (

        <NextThemeProvider {...props}>
            <Header />

            <main className={cn(`container mx-auto px-4`, containerClassName)}>
                {children}
            </main> 
       </NextThemeProvider>
       
    )
}