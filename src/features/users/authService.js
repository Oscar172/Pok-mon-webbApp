/* Information gathered from firebase */

import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../service/firebaseConfig";

export async function signupUser(credentials) {
    const result = await createUserWithEmailAndPassword(
        auth,
        credentials.email,
        credentials.password
    );

    await updateProfile(result.user, {
        displayName: credentials.username,
    });

    return result;
}

export function loginUser(credentials) {
    return signInWithEmailAndPassword(
        auth,
        credentials.email,
        credentials.password
    );
}

export function logoutUser() {
    return signOut(auth);
}

export function observeAuthUser(callback) {
    return onAuthStateChanged(auth, callback);
}