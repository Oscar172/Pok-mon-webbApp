import { LoadingView } from "../views/loadingView.jsx";

export function LoadingPresenter(props) {
    if (!props.model.ready) {
        return <LoadingView />;
    }

    return null;
}