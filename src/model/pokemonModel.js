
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
    difficulty: "normal",
    savedGames: {},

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

        /* it should not be possible to play if gameStatus is not playing or if isBoardLocked is true */
        if (this.gameStatus !== "playing") {
            return;
        }
        if (this.isBoardLocked) {
            return;
        }

        /* a card that is already matched or already flipped cannot be flipped */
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

        /* find returns the first card that matches */
        const clickedCard = this.cards.find(isClickedCardCB);
        if (!clickedCard) {
            return;
        }

        /* check if the flipped card is in the same chain/family as the cards that are already flipped */
        const firstFlippedId = this.flippedIds[0];

        function isFirstFlippedCB(card) {
            return (
                card.id === firstFlippedId
            );
        }

        /* find returns the first card that matches */
        const firstFlippedCard = this.cards.find(isFirstFlippedCB);

        const isMismatch = 
            firstFlippedCard !== undefined &&
            firstFlippedCard.familyId !== clickedCard.familyId;

        /* update state */
        this.flippedIds = [...this.flippedIds, pokemonId];

        /* Wrong family */
        if (isMismatch) {
            this.isBoardLocked = true;
            this.lives = this.lives - 1;
            this.failedChecks = this.failedChecks + 1;
            if (this.lives <= 0) {
                this.gameStatus = "lost";
            }
            return;
        }

        /* Right family, check if the family is complete */
        const isFamilyComplete = this.flippedIds.length === clickedCard.familySize;

        if (isFamilyComplete) {
            this.matchedIds = [...this.matchedIds, ...this.flippedIds];
            this.flippedIds = [];

            if (this.matchedIds.length === this.cards.length) {
                this.gameStatus = "won";
            }
        }

        /* Right family but there are more cards left to match, nothing happens */
    },

    /* collects the information of the current game in an object so that it can be saved
       in savedGames if the player switches difficulty during a game */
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

    /* loads a saved game so that the player can continue from where they left off */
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

    /* checks if there is a started game that is not finished for a difficulty,
       can be used by the presenter to show "Continue" instead of "Start the challenge"
       in the view */
    hasSavedGame(difficulty) {
        let game;

        /* the chosen difficulty is in the model, the others are in savedGames */
        if (difficulty === this.difficulty) {
            game = this.getCurrentGame();
        } else {
            game = this.savedGames[difficulty];
        }

        /* no game has been played for this difficulty */
        if (!game) {
            return false;
        }

        /* the player has done something in this game */
        const hasProgress = 
            game.matchedIds.length > 0 ||
            game.failedChecks > 0;

        /* the game can only be continued if it is not finished */
        return hasProgress && game.gameStatus === "playing";
    },

    /* if the player switches difficulty the current game is saved so that the player can
       go back to any difficulty without having finished a game */
    chooseDifficulty(difficulty) {
        /* protects against invalid values from the view, e.g. "Normal" or "Expert" */
        if (!(difficulty in DIFFICULTIES)) {
            return;
        }

        /* if the player does not switch we do nothing */
        if (difficulty === this.difficulty) {
            return;
        }

        /* save the current game under the right difficulty */
        this.savedGames = {
            ...this.savedGames,
            [this.difficulty]: this.getCurrentGame(),
        };
        
        this.difficulty = difficulty;

        /* if there is a saved game for this difficulty we load that game */
        const savedGame = this.savedGames[difficulty];

        if (savedGame) {
            this.loadGame(savedGame);
        } else {
            /* if there is no saved game a new one is started */
            this.cards = [];
            this.restartGame(null);
        }
    },
};