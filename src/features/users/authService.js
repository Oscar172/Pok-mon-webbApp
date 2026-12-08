/* Information gathered from firebase */

import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../service/firebaseConfig";

export function loginUser(credentials) {
    return signInWithEmailAndPassword(
        auth,
        credentials.email,
        credentials.password
    );
}