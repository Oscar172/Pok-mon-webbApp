/* Information gathered from firebase */

import { loginUser, logoutUser, signupUser, observeAuthUser } from "./authService";

export const userFeature = {
    user: null,
    errorMessage: null,
    authMode: "login",

    setUser(user) {
        this.user = user;
    },

    setAuthMode(mode) {
        this.authMode = mode;
        this.errorMessage = null;
    },

    async signup(credentials) {
        this.errorMessage = null;

        try {
            const result = await signupUser(credentials);

            this.setUser(
                result.user.displayName || result.user.email
            );

            this.goHome();
        } catch {
            this.errorMessage =
                "Unable to create account. Please try again.";
        }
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

    async logout() {
        this.errorMessage = null;

        try {
            await logoutUser();
            this.setUser(null);
            this.goHome();
        } catch {
            this.errorMessage = "Unable to sign out. Please try again.";
        }
    },

    initAuth() {
        return observeAuthUser((user) => {
            this.setUser(
                user ? user.displayName || user.email : null
            );
        });
    },
};