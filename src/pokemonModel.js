/* Reactive model */

import {resolvePromise} from "./resolvePromiseModel.js";
import {getDailyPuzzle} from"./pokemonService.js"


export const model = {
    evolutionChainPromiseState: {},


    /* Load daily puzzle */
    loadDailyPuzzle(date, cardCount){
        //load fetch for 9 or 12 card puzzle
        //need to write the actual method in Service, could be an adaptive method for 9 or 12.
        const promise = getDailyPuzzle(date, cardCount) //needs to be created
        //pass promise, promisestate is set to pending by resolvePromiseModel
        resolvePromise(promise, this.evolutionChainPromiseState);
        
    } 
};