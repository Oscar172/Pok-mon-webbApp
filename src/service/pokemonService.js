/* 
API call 
Use dishSource.js from lab as guide
*/

const BASE_URL = "https://pokeapi.co/api/v2";

/* Gathers fecth and response.ok in one place as a function instead of writing
   in every function */
function fetchJson(url) {
    return fetch(url).then(function gotResponseACB(response) {
        if (!response.ok) {
            throw new Error(`Network error: ${response.status} ${response.statusText}`);
        }
        return response.json();
    });
}

/* NEEDED FOR MOCK-PRESENTER, can be used later for more interaction.
Works sort of like getDishDetails from lab */
export function getEvolutionChain(id) {
    return fetchJson(`${BASE_URL}/evolution-chain/${id}`)
        .then(function gotChainACB(data) {
            return data.chain;
        });
}

/* Extracting ID from URL to avoid calling API */
function extractIDfromURL(url) {
    const parts = url.split("/").filter(Boolean); //creating array with the url parts
    return Number(parts[parts.length - 1]); //only returning the next to last part, the id number
}

export function getPokemonSpecies(idOrName) {
    return fetchJson(`${BASE_URL}/pokemon-species/${idOrName}`);
}

/* Getter that filter for maxID, by setting to infinity here it doesnt filter unless provided a maxId */
export function getEvolutionChainForPokemon(idOrName, maxId = Infinity) {
    return getPokemonSpecies(idOrName)
        .then(function gotSpeciesACB(species) {
            return fetchJson(species.evolution_chain.url);
        })
        .then(function gotChainACB(data) {
            return removeLaterEvolutions(data.chain, maxId, data.id);
        });
}


/* Config for the decided generation
more generations can be added as a case her or custom options */
export function getGenerationConfig(generation) {
    switch (generation) {
        /* generationId: 1, which generation the API should get */
        /* maxID, the highest Pokémon species ID for the generation, 
        needed since there are evolutions steps added in later generations */
        case 1:
            return { generationId: 1, maxId: 151 };
        case 2: 
            return { generationId: 2, maxId: 251 };
        case 3: 
            return { generationId: 3, maxId: 386 };
        case 4: 
            return { generationId: 4, maxId: 493 };
        case 5: 
            return { generationId: 5, maxId: 649 };
        case 6: 
            return { generationId: 6, maxId: 721 };
        case 7: 
            return { generationId: 7, maxId: 809 };
        case 8: 
            return { generationId: 8, maxId: 905 };
        case 9: 
            return { generationId: 9, maxId: 1025 };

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
    /* Goes through the complete evochain. */
    for (let i = 0; i < queue.length; i++) {
        const currentNode = queue[i];
        const id = extractIDfromURL(currentNode.species.url); //extracting id from URL to save API-calls

        if (id <= maxId) {  // Adds to family if the ID is less or equal than maxID for the current generation.
            family.push({ // Adds all the information needed for the gameMode, inlcuding picture "sprite"
                id: id,
                name: currentNode.species.name,
                sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
                familyId: chainId
            });
        }

        /* Due to evolution being a nested tree and multiple levels, this goes through 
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

/* Due to seed not having a species object */
function speciesIdFromUrlCB(species) {
    return extractIDfromURL(species.url);
}

function getCardIdCB(card) {
    return card.id;
}
    
/* Seed function using mathsin*/
function seededRandom(seed, step = 0) {
    let sum = step;
    for (let i = 0; i < seed.length; i++) {
        sum += seed.charCodeAt(i) * (i + 1);
    }
    const x = Math.sin(sum) * 10000;
    return x - Math.floor(x);
}

/* Shuffles an array deterministically based on a seed to acheive same results for the same seed */
function shuffleWithSeed(array, seed, extractSeedKeyCB) {
    function compareSeedCB(a, b) {
        return seededRandom(seed, extractSeedKeyCB(a)) - seededRandom(seed, extractSeedKeyCB(b));
    }
    return [...array].sort(compareSeedCB);
}


/* Combined creation of the daily puzzle, gen 1 unless specified otherwise
devseed is optional and takes precedence if provided*/
export function getDailyPuzzle(date, difficulty, generation = 1, devSeed){
    const numberOfCards = getCardCountForDifficulty(difficulty)
    /*config for genSelection */
    const genConfig = getGenerationConfig(generation);
    /*seeding, devSeed option if needed */
    const seed = devSeed ?? `${date}-${difficulty}`;

    function gotGenerationACB(data){
        const shuffledSpecies = shuffleWithSeed(data.pokemon_species, seed, speciesIdFromUrlCB);
        const collectedCards = [];
        const usedPokemonIds = new Set(); //Set only allows unique values, allows for .has search O(1) instead of .includes O(n).
        
        /* Recursively picks evolution chains to the puzzle */
        function pickNextChain(index) {
                /* Checks if total is complete or the list is ended, for example if numberOfcards is greater than shuffledSpecies*/
            if (collectedCards.length === numberOfCards || index >= shuffledSpecies.length) {
                return shuffleWithSeed(collectedCards, seed, getCardIdCB);
            }

            const speciesId = speciesIdFromUrlCB(shuffledSpecies[index]);

            /* Checks if the pokemon already exists in the Set*/
            if (usedPokemonIds.has(speciesId)) {
                    return pickNextChain(index + 1);
            }

            /* Adds the chain to the collectedCards if conditions are met */
            return getEvolutionChainForPokemon(speciesId, genConfig.maxId)
                .then(function gotFamilyACB(family) {
                    /* If the family size is within the numberOfCards its added */
                    if (collectedCards.length + family.length <= numberOfCards) {
                        family.forEach(function addCardCB(card) {
                            usedPokemonIds.add(card.id);
                            collectedCards.push(card);
                        });
                    }
                    /* If more than the numberOfCards left it is skipped*/
                    return pickNextChain(index + 1);
                });
            }
            return pickNextChain(0);
        }

    return fetchJson(`${BASE_URL}/generation/${genConfig.generationId}/`)
        .then(gotGenerationACB);
}

/* in order to test the dailypuzzzle*/
window.getDailyPuzzle = getDailyPuzzle;
