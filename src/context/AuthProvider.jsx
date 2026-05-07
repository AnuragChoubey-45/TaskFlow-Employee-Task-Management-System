import { useState, useCallback } from "react"
import { getlocalstorage, setlocalstorage } from "../utils/localStorage";
import { AuthContext } from "./AuthContext.jsx";

const AuthProvider = ({ children }) => {
    const [userData, setUserData] = useState(() => {
        if (typeof window === "undefined") {
            return null;
        }

        if (!localStorage.getItem("employees")) {
            setlocalstorage();
        }

        return getlocalstorage();
    });

    const refreshData = useCallback(() => {
        setUserData(getlocalstorage());
    }, []);

    const value = {
        ...userData,
        refreshData
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider