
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
    // mismatch: false,
    // submitted: false,
    // mismatchTimeoutId: null,

    initialLives: 6, //antal liv vid starten av en spelomgång
    lives: 6, //antal återstående liv
    seed: null, //värdet som används för att skapa ett "spel"

    /* Load daily puzzle */
    loadDailyPuzzle(date, cardCount) {
        const promise = getDailyPuzzle(date, cardCount);
        resolvePromise(promise, this.evolutionChainPromiseState);
    },

    /* avslutar turen genom att tömma valda kort och låsa upp spelplanen */
    resolveTurn() {
        // clearTimeout(this.mismatchTimeoutId);
        // this.mismatchTimeoutId = null;
        this.flippedIds = [];
        // this.mismatch = false;
        this.isBoardLocked = false;

        // if (this.failedChecks >= 6) {
        //     this.submitted = true;
        //     this.gameStatus = "lost";
        // }
    },

    /* räknar missen direkt och låter korten ligga kvar i en sekund */
    // resolveMismatch() {
    //     if (this.gameStatus !== "playing" || this.mismatch) {
    //         return;
    //     }
    //
    //     this.mismatch = true;
    //     this.isBoardLocked = true;
    //     this.failedChecks = this.failedChecks + 1;
    //     this.lives = Math.max(0, this.lives - 1);
    //     this.mismatchTimeoutId = setTimeout(() => this.resolveTurn(), 1000);
    // },

    /* ger 100 poäng per matchat kort och drar av 50 per misstag */
    /* poängen kan aldrig bli lägre än 0 */
    calculateScore() {
        // 100 poäng per matchat kort, utan poängavdrag vid misstag.
        // Bonus endast för ett helt löst bräde: Normal (9 kort) / Expert (12 kort).
        // const basePoints = this.matchedIds.length * 100;
        // const isBoardSolved = this.cards.length > 0 &&
        //     this.cards.every(card => this.matchedIds.includes(card.id));
        // const finishBonus = this.cards.length === 12 ? 300 : 100;
        //
        // return basePoints + (isBoardSolved ? finishBonus : 0);

        return Math.max(
            0,
            this.matchedIds.length * 100 - this.failedChecks * 50
        );
    },

    /* återställer spelomgångens framsteg och liv */
    /* behåller nuvarande seed om ingen ny anges */
    restartGame(newSeed = this.seed) {
        // clearTimeout(this.mismatchTimeoutId);
        // this.mismatchTimeoutId = null;
        this.seed = newSeed;
        this.flippedIds = [];
        this.matchedIds = [];
        this.failedChecks = 0;
        // this.mismatch = false;
        // this.submitted = false;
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
            // this.resolveMismatch();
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
                // this.submitted = true;
                this.gameStatus = "won";
            }
        } else {
            // this.resolveMismatch();
            this.failedChecks = this.failedChecks + 1;
            this.lives = this.lives - 1;
            this.isBoardLocked = true; /* resolveTurn() vänder tillbaka korten */

            if (this.lives <= 0) {
                this.gameStatus = "lost";
            }
        }
    }
};
