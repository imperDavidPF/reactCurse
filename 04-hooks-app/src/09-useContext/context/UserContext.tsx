
//El useContext es una pieza que nos permite proveer algun tipo de comportamiento
//o edtado

import type { User } from "@/08-use-suspense/api/get-user-actions";

import { createContext, useEffect, useState, type PropsWithChildren } from "react"
import { users } from "../data/user-mock/data";


type AuthStatus = 'checking' | 'authenticated' | 'not-authenticated';

//Un provider es un HOC, Un hight order component, o un componente que recibe hijos
interface UserContextProps {

    //State
    authStatus: AuthStatus;
    user: User | null


    //Actions
    login: (userId: number) => boolean;
    logout: () => void;

}


export const UserContext = createContext({} as UserContextProps);

export const UserContextProvider = ({children}: PropsWithChildren) => {
  
    const [authStatus, setAuthStatus] = useState<AuthStatus>('checking');
    const [user, setUser] = useState<User | null>(null);

    const handleLogin =  (userId: number) => {
        
        const user = users.find(user => user.id === userId);
        if(!user){
            console.log(`User not found ${userId}`);
            setUser(null);
            setAuthStatus('not-authenticated');
            return false;
        }

        setUser(user);
        setAuthStatus('authenticated');
        localStorage.setItem('userId', userId.toString())
        return true;
    }

    const handleLogout = () => {
        setAuthStatus('not-authenticated');
        setUser(null);
        localStorage.removeItem('userId');
    }

    useEffect(() => {
        const storeUsrId = localStorage.getItem('userId')

        if(storeUsrId) {
            handleLogin(+storeUsrId)
            return
        }
        //Llamos el handleLogout
        handleLogout();
    }, [])




    return (
    <UserContext value={{
        authStatus: authStatus,
        user: user,
        login: handleLogin,
        logout: handleLogout
        
    }}>
        {children}
    </UserContext>
  )
}
