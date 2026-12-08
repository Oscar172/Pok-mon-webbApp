/* bootstrapping */
// TODO make a reactive model (application state), pass it as prop to the components used by App
import { createApp, reactive } from "vue";
import { model } from "./model/pokemonModel.js";
import { resolvePromise } from "./model/resolvePromiseModel.js";
import { getEvolutionChainForPokemon } from "./service/pokemonService.js";
import { EvolutionChainPresenter } from "./presenters/evolutionChainPresenter.jsx";
import { HomePagePresenter } from "./presenters/homePagePresenter.jsx";
import { GamePresenter } from "./presenters/gamePresenter.jsx";
import { HeaderPresenter } from "./presenters/headerPresenter.jsx";
import { AuthPresenter } from "./presenters/authPresenter.jsx";

import "./style.css";
import PrimeVue from "primevue/config";
import Aura from "@primeuix/themes/aura";

const reactiveModel = reactive(model);

import { TEST_CARDS } from "./model/testCardsModel.js";
reactiveModel.cards = TEST_CARDS[reactiveModel.difficulty]; // TEMPORARY

resolvePromise(getEvolutionChainForPokemon("bulbasaur"), reactiveModel.evolutionChainPromiseState);

function App() {
    return (
        <div>
            <HeaderPresenter model={reactiveModel} />

            {reactiveModel.screen === "home" && (
                <div>
                    <HomePagePresenter model={reactiveModel} />
                    <EvolutionChainPresenter model={reactiveModel} />
                </div>
            )}
            {reactiveModel.screen === "auth" && (
                <AuthPresenter model={reactiveModel} />
            )}
<<<<<<< HEAD
=======
            <EvolutionChainPresenter model={reactiveModel} />
            <GamePresenter model={reactiveModel} />
>>>>>>> origin/main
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