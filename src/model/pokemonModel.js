
/* Reactive model */

import {resolvePromise} from "./resolvePromiseModel.js";
import {getDailyPuzzle} from"../service/pokemonService.js"

export const model = {
    evolutionChainPromiseState: {},

    cards: [],                  /* Typ id, name, familyId, familySize */
    flippedIds: [],             /* id på vända kort */
    matchedIds: [],             /* id på kort som är lösta */
    isBoardLocked: false,       /* resolveTurn() låser upp */
    gameStatus: "playing",      /* typ "playing", "won", "lost" ... */
    failedChecks: 0,            /* vet ej hur denna ska räknas exakt */

    initialLives: 6, //antal liv vid starten av en spelomgång
    lives: 6, //antal återstående liv
    seed: null, //värdet som används för att skapa ett "spel"

    /* Load daily puzzle 
        difficulty could be "normal" or "expert"
        devSeed for loading a daily puzzle based on other things than date
        
        ev call on this function daily, not by user choice. less API calls? or does the pictures and data be save on our server first?
        
        create a dev caller with devSeed */
    loadDailyPuzzle(date, difficulty, generation, devSeed) {
        const promise = getDailyPuzzle(date, difficulty, generation, devSeed);
        resolvePromise(promise, this.evolutionChainPromiseState);

        // retrun set this.cards to = promise?
    },

    /* avslutar turen genom att tömma valda kort och låsa upp spelplanen */
    resolveTurn() {
        this.flippedIds = [];
        this.isBoardLocked = false;
    },

    /* ger 100 poäng per matchat kort och drar av 50 per misstag */
    /* poängen kan aldrig bli lägre än 0 */
    calculateScore() {
        return Math.max(
            0,
            this.matchedIds.length * 100 - this.failedChecks * 50
        );
    },

    /* återställer spelomgångens framsteg och liv */
    /* behåller nuvarande seed om ingen ny anges */
    restartGame(newSeed = this.seed) {
        this.seed = newSeed;
        this.flippedIds = [];
        this.matchedIds = [];
        this.failedChecks = 0;
        this.lives = this.initialLives;
        this.isBoardLocked = false;
        this.gameStatus = "playing";
    },

    /* samplar poäng och statistik och skickar dem till den angivna lagringsfunktionen (inte implementerad än!) */
    async saveResult(persistResult) {
        const result = {
            seed: this.seed,
            score: this.calculateScore(),
            matchedCards: this.matchedIds.length,
            mistakes: this.failedChecks,
            lives: this.lives,
        };

        /* returnerar lagringsgfunktionens resultat och vidarebefordrar eventuella fel */
        return persistResult(result);
    },

        flipCard(pokemonId) {

        /* om gameStatus inte är playing ska det inte gå att spela om isBoardLocked är true ska det inte gå att spela */
        if (this.gameStatus !== "playing") {
            return;
        }
        if (this.isBoardLocked) {
            return;
        }

        /* om kortet redan är matchat ska det inte gå att vända om kortet redan är flipped ska det inte gå att vända */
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

        /* kolla om kortet som vänds är i samma chain/familj som andra kort som redan är vända */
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
        /* om gameStatus inte är playing ska det inte gå att checka om brädet är låst har missen redan räknats i flipCard */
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

        /* är det en hel familj? alla samma familj och rätt antal kort */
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
    }
};