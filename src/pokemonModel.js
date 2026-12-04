/* Reactive model */
export const model = {
    evolutionChainPromiseState: {},

    flippedCards: [], //tillfälligt uppvända kort
    matchedCards: [], //kort som redan har matchats
    mistakes: 0, //antal misslyckade kontroller
    isBoardFrozen: false, 

    resolveTurn() {
        this.flippedCards = [];
        this.isBoardFrozen = false;
    },

    calculateScore() {
        return Math.max(
            0,
            this.matchedCards.length * 100 - this.mistakes * 50
        );
    },
};

//resolveTurn() tömmer den tillfälliga markeringen och låser upp spelplanen. Den ska inte tömma matchedCards, eftersom redan matchade kort ska fortsätta vara synliga.
//calculateScore() returnerar poängen utan att ändra modellen. Varje matchat kort räknas som 100 poäng.