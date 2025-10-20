'use client'
import { LanguageProvider } from "./contexts/LanguageContext"
import { ThemeProvider } from "./contexts/ThemeContext"

const GlobalProvider = ( {children}) => {
    return(
        <>
        <ThemeProvider>
            <LanguageProvider>
                {children}
            </LanguageProvider>
        </ThemeProvider>
        </>
    )
}

export default GlobalProvider