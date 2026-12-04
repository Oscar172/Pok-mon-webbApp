
/* Reactive model */

export const model = {
    evolutionChainPromiseState: {},

    flippedCards: [], //tillfälligt uppvända kort
    matchedCards: [], //kort som redan har matchats
    mistakes: 0, //antal misslyckade kontroller
    isBoardFrozen: false, 

    initialLives: 3, //antal liv vid starten av en spelomgång
    lives: 3, //antal återstående liv
    seed: null, //värdet som används för att skapa ett "spel"

    //avslutar turen genom att tömma valda kort och låsa upp spelplanen
    resolveTurn() {
        this.flippedCards = [];
        this.isBoardFrozen = false; //anger om spelaren får vända fler kort, true = nya kortval blockeras, false = spelaren får välja kort
    },

    //ger 100 poäng per matchat kort och drar av 50 per misstag
    //poängen kan aldrig bli lägre än 0
    calculateScore() {
        return Math.max(
            0,
            this.matchedCards.length * 100 - this.mistakes * 50 //matchedCards.length (antalet kort som har matchats)
        );
    },

    //återställer spelomgångens framsteg och liv
    //behåller nuvarande seed om ingen ny anges
    restartGame(newSeed = this.seed) {
        this.seed = newSeed;
        this.flippedCards = [];
        this.matchedCards = [];
        this.mistakes = 0;
        this.lives = this.initialLives;
        this.isBoardFrozen = false;
    },

    //samplar poäng och statistik och skickar dem till den angivna lagringsfunktionen (inte implementerad än!)
    async saveResult(persistResult) {
        const result = {
            seed: this.seed,
            score: this.calculateScore(),
            matchedCards: this.matchedCards.length,
            mistakes: this.mistakes,
            lives: this.lives,
        };

        //returnerar lagringsgfunktionens resultat och vidarebefordrar eventuella fel
        return persistResult(result);
    },
};

//resolveTurn() tömmer den tillfälliga markeringen och låser upp spelplanen. Den ska inte tömma matchedCards, eftersom redan matchade kort ska fortsätta vara synliga.
//calculateScore() returnerar poängen utan att ändra modellen. Varje matchat kort räknas som 100 poäng.

/*
this.matchedCards = ["bulbasaur", "ivysaur"];

this.matchedCards.length; //2

I poängberäkningen blir det då:

this.matchedCards.length * 100 // 2 * 100 = 200 poäng */