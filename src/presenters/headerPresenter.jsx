import { HeaderView } from "../views/HeaderView.jsx";

export function HeaderPresenter(props) {
    function homeACB() {
        props.model.goHome();
    }

    return (
        <HeaderView
            user={props.model.user}
            onHome={homeACB}
        />
    );
}
