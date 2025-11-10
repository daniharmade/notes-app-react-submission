// src/contexts/LanguageContext.jsx
import { createContext, useState, useEffect } from "react";

export const LanguageContext = createContext({
    language: "id",
    toggleLanguage: () => { },
});

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState("id");

    useEffect(() => {
        const savedLang = localStorage.getItem("app-language");
        if (savedLang) setLanguage(savedLang);
    }, []);

    useEffect(() => {
        localStorage.setItem("app-language", language);
    }, [language]);

    const toggleLanguage = () => {
        setLanguage(prev => (prev === "id" ? "en" : "id"));
    };

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
}
