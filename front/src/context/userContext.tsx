'use client'

import { createContext, useEffect, useState } from "react";
import { IUser } from "@/interfaces/IUser";

interface IUserContext {
    user: IUser | null;
    setUser: (user: IUser | null) => void;
    isLoading: boolean;
    logOut: () => void
}

export const UserContext = createContext<IUserContext>({
    user: null,
    setUser: () => {},
    isLoading: true,
    logOut : () => {}

});

const UserProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<IUser | null>(null);
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const localUser = localStorage.getItem("user");
        if (localUser) {
            setUser(JSON.parse(localUser));
        }
        setIsLoading(false)
    }, []);

    useEffect(() => {
        if (user) {
            localStorage.setItem("user", JSON.stringify(user));
        } else {
            localStorage.removeItem("user");
        }
    }, [user]);


    //+ CERRAR SESION 
    const logOut = () => {
        setUser(null);
        localStorage.removeItem("token");
        localStorage.removeItem("login");
        localStorage.removeItem("cart");
        localStorage.removeItem("orders")
    }

    return (
        <UserContext.Provider value={{ user, setUser, isLoading, logOut }}>
            {children}
        </UserContext.Provider>
    );
};

export default UserProvider;
