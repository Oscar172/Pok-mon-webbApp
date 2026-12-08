/* 
API call 
Use dishSource.js from lab as guide
*/

const BASE_URL = "https://pokeapi.co/api/v2";

/* gathers fecth and response.ok in one place as a function instead of writing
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

/* extracting ID from URL to avoid calling API */
function extractIDfromURL(url) {
    const parts = url.split("/").filter(Boolean); //creating array with the url parts
    return Number(parts[parts.length - 1]); //only returning the next to last part, the id number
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



/* Config for the decided generation */
function getGenerationConfig(generation) {
    switch (generation) {
        case 1:
            return { generationId: 1,       // generationId: 1, which generation the API should get
                            maxId: 151 };   // the highest Pokémon species ID for the generation, needed since there are evolutions added in later generations

    /* more generations can be added as a case her. 
            case 2: 
            return { generationId: 2, maxId: 251 };*/
        default:
            throw new Error(
                `Generation ${generation} is not supported. Coming soon!` //error for unsupported generation
            );
    }
}

/* Removing any evolutions from the evolution chain that was added later
    than the selected generation */
function removeLaterEvolutions(chainNode, maxId, chainId) {
    const family = [];
    const queue = [chainNode]; //the complete unmodded evolutionchain (all generations)

    /* Adds how large each "family" or modded chain is to later know how many slots will be needed of the grid.
     */
    function addFamilySizeCB(card){
        return { ...card, familySize: family.length }; 

    }
    /*goes through the complete evochain. */
    for (let i = 0; i < queue.length; i++) {
        const currentNode = queue[i];
        const id = extractIDfromURL(currentNode.species.url); //extracting id from URL to save API-calls

        if (id <= maxId) {  //adds to family if the ID is less or equal than maxID for the current generation.
            family.push({ //adds all the information needed for the gameMode, inlcuding picture "sprite"
                id: id,
                name: currentNode.species.name,
                sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
                familyId: chainId
            });
        }

        /*due to evolution being a nested tree and multiple levels, this goes through 
        each level of the tree. First loop above Charmander, then goes to Charmeleon etc  */
        for (let j = 0; j < currentNode.evolves_to.length; j++) { 
                queue.push(currentNode.evolves_to[j]);
        }
    }
    return family.map(addFamilySizeCB); //returns cards and family.length with CB-function
}

/* The difficulty decides the number of cards presented*/
function getCardCountForDifficulty(difficulty) {
    switch (difficulty) {
        case "expert":
            return 12;
        case "normal":
        default:
            return 9;
    }
}

/* seed function using mathsin*/
function seededRandom(text, step = 0) {
    let sum = step;
    for (let i = 0; i < text.length; i++) {
        sum += text.charCodeAt(i) * (i + 1);
    }
    const x = Math.sin(sum) * 10000;
    return x - Math.floor(x);
}


/* combined creation of the daily puzzle*/
export function getDailyPuzzle(date, difficulty, generation, devSeed){
    
    function gotGenerationACB(data){
        return data.pokemon_species;
    }

    const numberOfCards = getCardCountForDifficulty(difficulty)
    /*config for genSelection */
    const genConfig = getGenerationConfig(generation);
    /*seeding, devSeed option if needed */
    const seed = devSeed ?? `${date}-${difficulty}`;

    /* function that randomizes the order for the cards */

    /* function for checking if a pokemon exists in todays game*/

    /* check remainining card slots out of 9 or 12 */

    
    return fetchJson(`${BASE_URL}/generation/${genConfig.generationId}/`)
        .then(gotGenerationACB);
    
    
}

