/* Information gathered from firebase */

import { AuthView } from "../views/authView.jsx";

export function AuthPresenter(props) {
    
    function signupACB(credentials) {
        return props.model.signup(credentials);
    }

    function loginACB(credentials) {
        return props.model.login(credentials);
    }

    function logoutACB() {
        return props.model.logout();
    }

    function changeAuthModeACB(mode) {
        props.model.setAuthMode(mode);
    }
    
    return ( 
        <AuthView 
            user={props.model.user}
            errorMessage={props.model.errorMessage} 
            authMode={props.model.authMode}
            onChangeAuthMode={changeAuthModeACB}
            onSignup={signupACB}
            onLogin={loginACB}
            onLogout={logoutACB}
            />
    );
}