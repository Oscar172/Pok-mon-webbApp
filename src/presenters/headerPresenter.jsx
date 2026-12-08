import { HeaderView } from "../views/HeaderView.jsx";

export function HeaderPresenter(props) {
    function homeACB() {
        props.model.goHome();
    }

    function openAuthACB() {
        props.model.goToAuth();
    }

    return (
        <HeaderView
            user={props.model.user}
            onHome={homeACB}
            onOpenAuth={openAuthACB}
        />
    );
}
