import { useState } from "react"
import { getlocalstorage, setlocalstorage } from "../utils/localStorage";
import { AuthContext } from "./AuthContext.jsx";

const AuthProvider = ({ children }) => {
    const [userData] = useState(() => {
        if (typeof window === "undefined") {
            return null;
        }

        if (!localStorage.getItem("employees")) {
            setlocalstorage();
        }

        return getlocalstorage();
    });

    return (
        <AuthContext.Provider value={userData}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider