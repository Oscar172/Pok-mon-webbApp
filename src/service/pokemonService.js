/* 
API call 
Use dishSource.js from lab as guide
*/

const BASE_URL = "https://pokeapi.co/api/v2";

/* gathers fecth and response.ok in one place as a function isntead of writing
   in every function */
function fetchJson(url) {
    return fetch(url).then(function gotResponseACB(response) {
        if (!response.ok) {
            throw new Error(`Network error: ${response.status} ${response.statusText}`);
        }
        return response.json();
    });
}

/* Works sort of like getDishDetails from lab */
export function getEvolutionChain(id) {
    return fetchJson(`${BASE_URL}/evolution-chain/${id}`)
        .then(function gotChainACB(data) {
            return data.chain;
        });
}

export function getPokemonSpecies(idOrName) {
    return fetchJson(`${BASE_URL}/pokemon-species/${idOrName}`);
}

export function getEvolutionChainForPokemon(idOrName) {
    return getPokemonSpecies(idOrName)
        .then(function gotSpeciesACB(species) {
            return fetchJson(species.evolution_chain.url);
        })
        .then(function gotChainACB(data) {
            return data.chain;
        });
}

/* combined fetching for the daily puzzle*/
export function getDailyPuzzle(date, cardCount){
    //seed as date

}