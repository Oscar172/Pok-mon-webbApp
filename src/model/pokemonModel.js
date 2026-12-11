/* Reactive model */

import {resolvePromise} from "./resolvePromiseModel.js";
import {getDailyPuzzle} from "../service/pokemonService.js"
import { userFeature } from "../features/users/userModel.js";

export const DIFFICULTIES = {
    normal: {cards: 9, bonus: 100},
    expert: {cards: 12, bonus: 300},
};

export const NUMBER_OF_GENERATIONS = 9; /* how many generations do we want to rotate? */
/* kan fixa detta senare generation.generationId getGenerationConfig check vilka genreationer vi har*/

export const MISMATCH_QUOTES = [ /* add more funny quotes */
    "Psyduck is confused... and so are you!",
    "That's not how evolution works!",
    "Even Magikarp knows those don't match!",
    "Professor Oak shakes his head slowly.",
    "A wild MISMATCH appeared!",
    "Snorlax is blocking the right answer.",
    "Your Pokédex says: not related.",
    "Who's that Pokémon? ... It's Clefairy! F*!",
    "Wait a second! Is this really right?!",
    "Looks like Team Rocket's blasting off again!",
    "A mistake is only a mistake if you don't learn from it.",
    "Player's attack missed!",
    "My brain is completely fried...",
    "Something tells me we're way off track.",
    "I'm a genius! ... Oh, wait.",
    "Ditto tried to transform, but even it couldn't make those match.",
    "Slowpoke is still processing that guess...",
    "You threw a Pokéball, and it didn't even wobble.",
    "Brock opens his eyes in shock at that guess.",
    "Jigglypuff sang your brain to sleep.",
    "Error 404: Evolution line not found.",
    "Calling the Garbage Collector Crew, that guess is pure trash!",
    "Memory leak detected! Calling the Garbodor Collector Crew...",
    "Garbodor joined the Garbage Collector Crew just to remove that guess.",
    "Not even the Garbage Collector Crew wants to claim that match!",
    "Alert! Garbage Collector Crew needed on aisle Pokédex!",

];

export const model = {
    evolutionChainPromiseState: {},

    cards: [],                 /* Card properties: id, name, familyId, familySize */
    flippedIds: [],            /* IDs of flipped cards */
    matchedIds: [],            /* IDs of matched cards */
    isBoardLocked: false,      /* resolveTurn() unlocks the board */
    gameStatus: "playing",     /* For example: "playing", "won", "lost" */
    failedChecks: 0,           /* Not yet sure exactly how this should be counted */

    mismatch: false,
    submitted: false,
    mismatchTimeoutId: null,

    initialLives: 6, // Number of lives at the start of a game
    lives: 6,        // Number of remaining lives
    seed: null,      // Value used to generate a game
    difficulty: "normal",
    savedGames: {},
    generation: 1,
    mismatchQuote: "",

    ...userFeature,

    screen: "home",

    goHome() {
        this.screen = "home";
    },

    goToAuth() {
    this.screen = "auth";
    },

    /* Load daily puzzle 
        difficulty could be "normal" or "expert"
        devSeed for loading a daily puzzle based on other things than date
        
        ev call on this function daily, not by user choice. less API calls? or does the pictures and data be save on our server first?
        
        need to create a dev caller with devSeed */
    loadDailyPuzzle(date, difficulty = this.difficulty, generation = 1, devSeed) {
        const activeSeed = devSeed ?? `${date}-${difficulty}`;
        const modelRef = this;

        this.difficulty = difficulty;
        this.cards = [];
        this.restartGame(activeSeed);

        function gotCardsACB(cards) {
            modelRef.cards = cards;
            return cards;
        }

        const promise = getDailyPuzzle(date, difficulty, generation, devSeed)
            .then(gotCardsACB);

        resolvePromise(promise, this.evolutionChainPromiseState);
        return promise;
    },

    /* End the turn by clearing the selected cards and unlocking the board */
    resolveTurn() {
        clearTimeout(this.mismatchTimeoutId);
        this.mismatchTimeoutId = null;
        this.flippedIds = [];
        this.mismatch = false;
        this.isBoardLocked = false;

        if (this.failedChecks >= 6) {
            this.submitted = true;
            this.gameStatus = "lost";
        }
    },

    /* returns a random quote that is shown when user guesses wrong. Makes sure it's never
       same quote two times in a row.  */
    getRandomQuote() {
        let quote = this.mismatchQuote;
        while (quote === this.mismatchQuote) {
            quote = MISMATCH_QUOTES[Math.floor(Math.random() * MISMATCH_QUOTES.length)];
        }
        return quote;
    },

    /* Count the mistake immediately and leave the cards face up for one second */
    resolveMismatch() {
        if (this.gameStatus !== "playing" || this.mismatch) {
            return;
        }
        this.mismatch = true;
        this.mismatchQuote = this.getRandomQuote();
        this.isBoardLocked = true;
        this.failedChecks = this.failedChecks + 1;
        this.lives = Math.max(0, this.lives - 1);
        this.mismatchTimeoutId = setTimeout(() => this.resolveTurn(), 1000);
    },

    /* The score can never be less than 0 */
    calculateScore() {
        // Award 100 points per matched card, with no deduction for mistakes.
        // Award a bonus only for a fully solved board: Normal (9 cards) / Expert (12 cards).
        const basePoints = this.matchedIds.length * 100;
        const isBoardSolved =
            this.cards.length > 0 &&
            this.cards.every(card => this.matchedIds.includes(card.id));
        const finishBonus = this.cards.length === 12 ? 300 : 100; // change 12 to difficulty, check length

        return basePoints + (isBoardSolved ? finishBonus : 0);
    },

    /* calculates the max score per difficulty */
    maxScore() {
        return DIFFICULTIES[this.difficulty].cards * 100;
    },

    /* Reset game progress and lives */
    /* Keep the current seed if no new seed is provided */
    restartGame(newSeed = this.seed) {
        clearTimeout(this.mismatchTimeoutId);
        this.mismatchTimeoutId = null;
        this.seed = newSeed;
        this.flippedIds = [];
        this.matchedIds = [];
        this.failedChecks = 0;
        this.mismatch = false;
        this.submitted = false;
        this.lives = this.initialLives;
        this.isBoardLocked = false;
        this.gameStatus = "playing";
    },

    /* Collect the score and statistics and pass them to the provided storage function (not implemented yet!) */
    async saveResult(persistResult) {
        const result = {
            seed: this.seed,
            score: this.calculateScore(),
            matchedCards: this.matchedIds.length,
            mistakes: this.failedChecks,
            lives: this.lives,
        };

        /* Return the storage function's result and propagate any errors */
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
            return card.id === pokemonId;
        }

        /* find returns the first card that matches */
        const clickedCard = this.cards.find(isClickedCardCB);

        if (!clickedCard) {
            return;
        }

        /* check if the flipped card is in the same chain/family as the cards that are already flipped */
        const firstFlippedId = this.flippedIds[0];

        function isFirstFlippedCB(card) {
            return card.id === firstFlippedId;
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
            this.resolveMismatch();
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

    /* a function startGame() */
    startGame() {
        this.screen = "game";

        if (this.hasSavedGame(this.difficulty)) {
            return;
        }
        const today = new Date().toISOString().slice(0, 10); // String to todays date/seed
        this.generation = 1; //this.getTodaysGeneration();
        this.loadDailyPuzzle(today, this.difficulty, this.generation);
    },

    /* returns what generation is used for a given date, rotates daily */
    getGenerationForDate(date) {
        const dayNumber = Math.floor(new Date(date).getTime() / (1000 * 60 * 60 * 24));
        return (dayNumber % NUMBER_OF_GENERATIONS) + 1;
    },

    /* returns todays generation, used by home page */
    getTodaysGeneration() {
        const today = new Date().toISOString().slice(0, 10);
        return this.getGenerationForDate(today);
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