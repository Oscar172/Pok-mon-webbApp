/* Reactive model */

import {resolvePromise} from "./resolvePromiseModel.js";
import {getEvolutionChain} from"./pokemonService.js"


export const model = {
    evolutionChainPromiseState: {},


    /* Load daily puzzle */
    loadDailyPuzzle(date){
        //load fetch for 9 or 12 card puzzle
        //need to write the actual method in Service, could be an adaptive method for 9 or 12.
        const promise = getEvolutionChain(3);
        //pass promise, promisestate is set to pending by resolvePromiseModel
        resolvePromise(promise, this.evolutionChainPromiseState);
        
    } 
};