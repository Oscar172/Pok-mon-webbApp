/* bootstrapping */
// TODO make a reactive model (application state), pass it as prop to the components used by App
import { createApp, reactive } from "vue";
import { model } from "./model/pokemonModel.js";
import { resolvePromise } from "./model/resolvePromiseModel.js";
import { getEvolutionChainForPokemon } from "./service/pokemonService.js";
import { EvolutionChainPresenter } from "./presenters/evolutionChainPresenter.jsx";

import "./style.css";
import PrimeVue from "primevue/config";
import Aura from "@primeuix/themes/aura";
import { HeaderView } from "./views/HeaderView.jsx";

const reactiveModel = reactive(model);

resolvePromise(getEvolutionChainForPokemon("bulbasaur"), reactiveModel.evolutionChainPromiseState);

function App() {
    return (
        <div>
            <HeaderView/>
            <EvolutionChainPresenter model={reactiveModel} />
        </div>
    );
}

const app = createApp(App);

app.use(PrimeVue, {
    theme: {
        preset: Aura,
    },
});

app.mount("#root");

window.myModel = reactiveModel;