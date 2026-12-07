
/* Reactive model */

import {resolvePromise} from "./resolvePromiseModel.js";
import {getDailyPuzzle} from "../service/pokemonService.js"

export const DIFFICULTIES = {
    normal: {cards: 9, bonus: 100},
    expert: {cards: 12, bonus: 300},
};

export const model = {
    evolutionChainPromiseState: {},

    cards: [],                  /* Typ id, name, familyId, familySize */
    flippedIds: [],             /* id på vända kort */
    matchedIds: [],             /* id på kort som är lösta */
    isBoardLocked: false,       /* resolveTurn() låser upp */
    gameStatus: "playing",      /* typ "playing", "won", "lost" ... */
    failedChecks: 0,            /* antal felaktiga flips*/

    initialLives: 6, //antal liv vid starten av en spelomgång
    lives: 6, //antal återstående liv
    seed: null, //värdet som används för att skapa ett "spel"

    difficulty: "normal", /* vald svårighetsgrad normal/expert */
    savedGames: {}, /* sparade omgångar per svårighetsgrad */

    /* Load daily puzzle */
    loadDailyPuzzle(date, cardCount) {
        const promise = getDailyPuzzle(date, cardCount);
        resolvePromise(promise, this.evolutionChainPromiseState);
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

        /* Fel familj */
        if (isMismatch) {
            this.isBoardLocked = true;
            this.lives = this.lives - 1;
            this.failedChecks = this.failedChecks + 1;
            if (this.lives <= 0) {
                this.gameStatus = "lost";
            }
            return;
        }

        /* Rätt familj, kolla om familj är komplett */
        const isFamilyComplete = this.flippedIds.length === clickedCard.familySize;

        if (isFamilyComplete) {
            this.matchedIds = [...this.matchedIds, ...this.flippedIds];
            this.flippedIds = [];

            if (this.matchedIds.length === this.cards.length) {
                this.gameStatus = "won";
            }
        }

        /* Rätt familj men det är fler kort kvar, inget händer */
    },

    /* samlar infon i nuvarande omgång i ett objekt så att den kan sparas i savedGames
       om spelaren byter svårighetsgrad under en omgång */
    getCurrentGame() {
        return {
            seed: this.seed,
            cards: this.cards,
            flippedIds: [],
            matchedIds: this.matchedIds,
            failedChecks: this.failedChecks,
            lives: this.lives,
            gameStatus: this.gameStatus,
        };
    },

    /* läser in en sparad omgång så att spelaren kan fortsätta från där den var*/
    loadGame(game) {
        this.seed = game.seed;
        this.cards = game.cards;
        this.flippedIds = game.flippedIds;
        this.matchedIds = game.matchedIds;
        this.failedChecks = game.failedChecks;
        this.lives = game.lives;
        this.gameStatus = game.gameStatus;
        this.isBoardLocked = false;
    },

    /* om spelaren byter svårighetsgrad sparas nuvarande omgång så att spelaren kan 
       gå tillbaka till vilken svårighetsgrad som helst utan att vara färdig med en omgång */
    chooseDifficulty(difficulty) {
        /* "normal" och "expert" är det enda tillåtna alternativen 
           behövs denna dock nu när jag tänker efter, kan det ens bli något annat?*/
        if (!(difficulty in DIFFICULTIES)) {
            return;
        }

        /* om spelaren inte byter så gör vi inget */
        if (difficulty === this.difficulty) {
            return;
        }

        /* spara den nuvarande omgången under rätt svårighetsgrad */
        this.savedGames = {
            ...this.savedGames,
            [this.difficulty]: this.getCurrentGame(),
        };
        
        this.difficulty = difficulty;

        /* om en sparad omgång finns för denna svårighetsgrad ska vi ladda in den omgången */
        const savedGame = this.savedGames[difficulty];

        if (savedGame) {
            this.loadGame(savedGame);
        } else {
            /* om det inte finns en sparad omgång så startas en ny */
            this.cards = [];
            this.restartGame(null);
        }
    },
};