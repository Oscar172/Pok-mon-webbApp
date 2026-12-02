/* bootstrapping */
// TODO make a reactive model (application state), pass it as prop to the components used by App
import { createApp, reactive } from "vue";
import { model } from "./pokemonModel.js";
import { resolvePromise } from "./resolvePromiseModel.js";
import { getEvolutionChainForPokemon } from "./pokemonService.js";
import { MockPresenter } from "./presenters/mockPresenter.jsx";

const reactiveModel = reactive(model);

resolvePromise(getEvolutionChainForPokemon("eevee"), reactiveModel.evolutionChainPromiseState);

function App() {
    return <MockPresenter model={reactiveModel} />;
}

createApp(App).mount("#root");

window.myModel = reactiveModel;