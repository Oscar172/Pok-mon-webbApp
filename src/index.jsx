/* bootstrapping */
// TODO make a reactive model (application state), pass it as prop to the components used by App
import { createApp, reactive, watch } from "vue";
import { model } from "./model/pokemonModel.js";
import { HomePagePresenter } from "./presenters/homePagePresenter.jsx";
import { GamePresenter } from "./presenters/gamePresenter.jsx";
import { HeaderPresenter } from "./presenters/headerPresenter.jsx";
import { AuthPresenter } from "./presenters/authPresenter.jsx";
import { connectToPersistence } from "./persistence/firestorePersistence.js";
import { LoadingPresenter } from "./presenters/loadingPresenter.jsx";

import "./style.css";
import PrimeVue from "primevue/config";
import Aura from "@primeuix/themes/aura";

const reactiveModel = reactive(model);

connectToPersistence(reactiveModel, watch);

function App(props) {
    if(!props.model.ready){
        return <LoadingPresenter model={props.model} />;
    }
    return (
        <div>
            <HeaderPresenter model={props.model} />

            {props.model.screen === "home" && (
                    <HomePagePresenter model={props.model} />
            )}
            {props.model.screen === "game" && (
                <GamePresenter model={props.model} />
            )}
            {props.model.screen === "auth" && (
                <AuthPresenter model={props.model} />
            )}
        </div>
    );
}

const app = createApp(function render() {
    return <App model={reactiveModel}/>;
});

app.use(PrimeVue, {
    theme: {
        preset: Aura,
    },
});

app.mount("#root");

window.myModel = reactiveModel;