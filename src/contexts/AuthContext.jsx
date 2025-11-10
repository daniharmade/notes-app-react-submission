import { createContext, useState, useEffect } from "react";
import { getUser } from "../api/api";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true); // optional: untuk menunggu fetch user

    useEffect(() => {
        const token = localStorage.getItem("accessToken");
        if (token) {
            // Ambil data user dari API
            getUser(token)
                .then((res) => {
                    if (res.status === "success") {
                        setUser({ ...res.data, token });
                    } else {
                        localStorage.removeItem("accessToken");
                        setUser(null);
                    }
                })
                .finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, []);

    const loginUser = (userData, token) => {
        localStorage.setItem("accessToken", token);
        setUser({ ...userData, token });
    };

    const logout = () => {
        localStorage.removeItem("accessToken");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loginUser, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
}
