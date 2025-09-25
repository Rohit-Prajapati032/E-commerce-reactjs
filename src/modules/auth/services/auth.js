import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { firebaseConfig } from "../../../shared/config/firebase-config.js";

const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider()

export const signInWithGoogle = async () => {
   try{
     const result = await signInWithPopup(auth, provider);
    const token = await result.user.getIdToken();
    // console.log("User token: ", token);
    localStorage.setItem('user-access-token', token);
    return result.user;
   } catch (error) {
     console.error("Error signing in with Google: ", error);
     return error;
   }

}
export const signOutUser = async () => {
   try {
     await signOut(auth);
      localStorage.removeItem('user-access-token');
      return true;

    } catch (error) {
      console.error("Error signing out: ", error);
      return false;
    }
}

export { signOutUser as signOut };