/* Information gathered from firebase */

import { AuthView } from "../views/authView.jsx";

export function AuthPresenter(props) {
    function loginACB(credentials) {
        return props.model.login(credentials);
    }
    
    return ( 
        <AuthView 
            user={props.model.user}
            errorMessage={props.model.errorMessage} 
            onLogin={loginACB}
            />
    );
}