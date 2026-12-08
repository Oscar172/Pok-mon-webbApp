/* Reactive model */

import { resolvePromise } from "./resolvePromiseModel.js";
import { getDailyPuzzle } from "../service/pokemonService.js";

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

    /* Load the daily puzzle */
    loadDailyPuzzle(date, cardCount) {
        const promise = getDailyPuzzle(date, cardCount);
        resolvePromise(promise, this.evolutionChainPromiseState);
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

    /* Count the mistake immediately and leave the cards face up for one second */
    resolveMismatch() {
        if (this.gameStatus !== "playing" || this.mismatch) {
            return;
        }
        this.mismatch = true;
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
        /* Prevent play if gameStatus is not "playing" or the board is locked */
        if (this.gameStatus !== "playing") {
            return;
        }

        if (this.isBoardLocked) {
            return;
        }

        /* Prevent flipping a card that is already matched or flipped */
        if (this.matchedIds.includes(pokemonId)) {
            return;
        }

        if (this.flippedIds.includes(pokemonId)) {
            return;
        }

        function isClickedCardCB(card) {
            return card.id === pokemonId;
        }

        /* find returns the first matching card */
        const clickedCard = this.cards.find(isClickedCardCB);

        if (!clickedCard) {
            return;
        }

        /* Check whether the clicked card belongs to the same evolution chain/family as the cards already flipped */
        const firstFlippedId = this.flippedIds[0];

        function isFirstFlippedCB(card) {
            return card.id === firstFlippedId;
        }

        /* find returns the first matching card */
        const firstFlippedCard = this.cards.find(isFirstFlippedCB);

        const isMismatch =
            firstFlippedCard !== undefined &&
            firstFlippedCard.familyId !== clickedCard.familyId;

        /* Update state */
        this.flippedIds = [...this.flippedIds, pokemonId];

        if (isMismatch) {
            this.resolveMismatch();
            this.isBoardLocked = true;
            this.lives = this.lives - 1;
            this.failedChecks = this.failedChecks + 1;

            if (this.lives <= 0) {
                this.gameStatus = "lost";
            }
        }
    },
};