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

/* Inställningar för respektive generation */
function getGenerationConfig(generation) {
    switch (generation) {
        case 1:
            return { generationId: 1,       // generationId: 1, vilken generation API:t ska hämta
                            maxId: 151 };   // högsta pokemon-art-id:t för generationen, behövs egentligen inte då den redan hämtar alla pokemon för generation 2

    /*  case 2: 
            return { generationId: 2, maxId: 251 }; 
        
            Fler generationer läggs till som nya case här 
        */

        default:
            throw new Error(
                `Generation ${generation} is not supported. Coming soon!` //error för om man valt en generation som inte stöds
            );
    }
}

/* combined fetching for the daily puzzle*/
export function getDailyPuzzle(date, cardCount, generation = 1){
    const config = getGenerationConfig(generation);
    
    return fetchJson (`${BASE_URL}/generation/${config.generationId}/`)
        .then(function gotGenerationACB(data) {
            return data.pokemon_species;
        });
    //Använd config.maxId och config.chainIds i pusselhämtningen. 
    //Använd date som seed.
}