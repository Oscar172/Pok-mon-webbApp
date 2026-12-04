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
    cards: [], /* Typ id, name, familyId, familySize */
    flippedIds: [], /* id på vända kort */
    matchedIds: [], /* id på kort som är lösta */
    isBoardLocked: false, /* resolveTurn() låser upp */
    gameStatus: "playing", /* typ "playing", "won", "lost" ... */
    lives: 6,
    failedChecks: 0, /* vet ej hur denna ska räknas exakt */

    flipCard(pokemonId) {

        /* om gameStatus inte är playing ska det inte gå att spela
           om isBoardLocked är true ska det inte gå att spela */
        if (this.gameStatus !== "playing") {
            return;
        }
        if (this.isBoardLocked) {
            return;
        }

        /* om kortet redan är matchat ska det inte gå att vända
           om kortet redan är flipped ska det inte gå att vända */
        if (this.matchedIds.includes(pokemonId)) {
            return;
        }
        if (this.flippedIds.includes(pokemonId)) {
            return;
        }

        function isClickedCardCB(card) {
            return (
                card.id === pokemonId
            );
        }

        /* find returnerar första kortet som matchar */
        const clickedCard = this.cards.find(isClickedCardCB);
        if (!clickedCard) {
            return;
        }

        /* kolla om kortet som vänds är i samma chain/familj som
           andra kort som redan är vända */
        const firstFlippedId = this.flippedIds[0];

        function isFirstFlippedCB(card) {
            return (
                card.id === firstFlippedId
            );
        }

        /* find returnerar första kortet som matchar */
        const firstFlippedCard = this.cards.find(isFirstFlippedCB);

        const isMismatch = 
            firstFlippedCard !== undefined &&
            firstFlippedCard.familyId !== clickedCard.familyId;

        /* uppdatera state */
        this.flippedIds = [...this.flippedIds, pokemonId];

        if (isMismatch) {
            this.isBoardLocked = true;
            this.lives = this.lives - 1;
            this.failedChecks = this.failedChecks + 1;
            if (this.lives <= 0) {
                this.gameStatus = "lost";
            }
        }
    },

    checkGroup() {
        /* om gameStatus inte är playing ska det inte gå att checka
           om brädet är låst har missen redan räknats i flipCard */
        if (this.gameStatus !== "playing") {
            return;
        }
        if (this.isBoardLocked) {
            return;
        }

        /* minst ett kort måste vara vänt */
        if (this.flippedIds.length === 0) {
            return;
        }

        /* hämta korten som är vända */
        const flippedIds = this.flippedIds;

        function isFlippedCB(card) {
            return (
                flippedIds.includes(card.id)
            );
        }

        /* filter returnerar en array med alla kort som matchar */
        const flippedCards = this.cards.filter(isFlippedCB);

        /* är det en hel familj?
           alla samma familj och rätt antal kort */
        const firstCard = flippedCards[0];

        function isSameFamilyCB(card) {
            return (
                card.familyId === firstCard.familyId
            );
        }
        const isCompleteFamily =
            flippedCards.every(isSameFamilyCB) &&
            flippedCards.length === firstCard.familySize;

        /* uppdatera state */
        if (isCompleteFamily) {
            this.matchedIds = [...this.matchedIds, ...this.flippedIds];
            this.flippedIds = [];

            if (this.matchedIds.length === this.cards.length) {
                this.gameStatus = "won";
            }
        } else {
            this.failedChecks = this.failedChecks + 1;
            this.lives = this.lives - 1;
            this.isBoardLocked = true; /* resolveTurn() vänder tillbaka korten */

            if (this.lives <= 0) {
                this.gameStatus = "lost";
            }
        }
    },
};