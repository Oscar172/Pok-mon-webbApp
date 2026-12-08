/* Information gathered from firebase */

import { loginUser } from "./authService";

export const userFeature = {
    user: null,
    errorMessage: null,

    setUser(user) {
        this.user = user;
    },

    async login(credentials) {
        this.errorMessage = null;

        try {
            const result = await loginUser(credentials);

            this.setUser(
                result.user.displayName || result.user.email
            );
            this.goHome();
        } catch {
            this.errorMessage = "Unable to sign in. Please try again.";
        }
    },
};