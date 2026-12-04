/* bootstrapping */
// TODO make a reactive model (application state), pass it as prop to the components used by App
import { createApp, reactive } from "vue";
import { model } from "./model/pokemonModel.js";
import { resolvePromise } from "./model/resolvePromiseModel.js";
import { getEvolutionChainForPokemon } from "./service/pokemonService.js";
import { EvolutionChainPresenter } from "./presenters/evolutionChainPresenter.jsx";

const reactiveModel = reactive(model);

resolvePromise(getEvolutionChainForPokemon("bulbasaur"), reactiveModel.evolutionChainPromiseState);

function App() {
    return <EvolutionChainPresenter model={reactiveModel} />;
}

createApp(App).mount("#root");

window.myModel = reactiveModel;