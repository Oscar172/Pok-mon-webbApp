/* bootstrapping */
// TODO make a reactive model (application state), pass it as prop to the components used by App
import { createApp, reactive } from "vue";
import { model } from "./model/pokemonModel.js";
import { resolvePromise } from "./model/resolvePromiseModel.js";
import { getEvolutionChainForPokemon } from "./service/pokemonService.js";
import { EvolutionChainPresenter } from "./presenters/evolutionChainPresenter.jsx";
import { HomePagePresenter } from "./presenters/homePagePresenter.jsx";
import { GamePresenter } from "./presenters/gamePresenter.jsx";

import "./style.css";
import PrimeVue from "primevue/config";
import Aura from "@primeuix/themes/aura";
import { HeaderView } from "./views/HeaderView.jsx";

const reactiveModel = reactive(model);

/* TEMPORARY: test cards until getDailyPuzzle returns real cards */
function testCard(id, name, familyId, familySize) {
    return {
        id: id,
        name: name,
        sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
        familyId: familyId,
        familySize: familySize,
    };
}

reactiveModel.cards = [
    testCard(1, "bulbasaur", 1, 3),
    testCard(4, "charmander", 2, 3),
    testCard(16, "pidgey", 3, 3),
    testCard(2, "ivysaur", 1, 3),
    testCard(5, "charmeleon", 2, 3),
    testCard(17, "pidgeotto", 3, 3),
    testCard(3, "venusaur", 1, 3),
    testCard(6, "charizard", 2, 3),
    testCard(18, "pidgeot", 3, 3),
];

resolvePromise(getEvolutionChainForPokemon("bulbasaur"), reactiveModel.evolutionChainPromiseState);

function App() {
    return (
        <div>
            <HeaderView/>
            <HomePagePresenter model={reactiveModel} />
            <EvolutionChainPresenter model={reactiveModel} />
            <GamePresenter model={reactiveModel} />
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