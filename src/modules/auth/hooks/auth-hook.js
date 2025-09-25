// hook - talk to  firebase  and state in zustand store

import { signInWithGoogle } from "../services/auth"
import { useUserStore } from "../store/user-store";

export const useAuth = () => {
    const store  = useUserStore();
    const loginWithGoogle = async () => {
        // logic to login with google
        const user = await signInWithGoogle();
        // console.log("Logged in user: ", user);
        //STORE  THIS USER  IN ZUSTAND STORE
        store.setUser(user);
    }
    const logout = async () => {
        store.clearUser();
    }

    return { loginWithGoogle, logout };

}

