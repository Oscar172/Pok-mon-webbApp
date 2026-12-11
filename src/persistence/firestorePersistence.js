
/*firestoreModel skeleton imported from dinnerPlanner.js*/
import {doc, setDoc, getDoc, collection, addDoc} from "firebase/firestore";
import { db } from "../service/firebaseConfig.js";
import { observeAuthUser } from "../features/users/authService.js";


const USERS_COLLECTION = "users";
const LEADERBOARD_COLLECTION = "leaderboard";

/* Make doc and setDoc available at the Console for testing */
window.doc= doc        
window.setDoc= setDoc
window.db= db

/* Get todays date as a string, similar for seed */
function getTodayDateString() {
    return new Date().toISOString().slice(0, 10); //"2026-12-09" excludes "-normal" etc
}

/* To be able to check if the saved seed is from today */
function isFromToday(game) {
    const today = getTodayDateString();
    return Boolean(game?.seed && game.seed.startsWith(today));
}

export function connectToPersistence(model, watchFunction){

    function getUserDoc(){
        return doc(db, USERS_COLLECTION, model.userId);

    }
    /* For watchFunction */
    function returnModelACB(){
        
        return [
            model.cards,
            model.difficulty,
            model.failedChecks,
            model.gameStatus,
            model.lives,
            model.seed,
            model.savedGames,
            model.matchedIds,
        ];
    }

    //need th FS databse, see db object already setup
    /* Saves relevant data to cloud on watchEffect */
    function saveToCloudACB(){
        /* Requires both model ready and an userID*/
        if(!model.ready || !model.userId){
            return;
        }

        /* Updates savedGames in a way to avoid conflicts with currentGame
        The difficulty level becomes the key, IE one row (savedGame) per difficulty */
        const updatedSavedGames = {
            ...model.savedGames,
            [model.difficulty]: model.getCurrentGame(),
        };

        /* What is saved*/
        const dataForCloud={
            difficulty: model.difficulty,
            savedGames: updatedSavedGames,
        };

        setDoc(getUserDoc(), dataForCloud, { merge:true }).catch(console.error);
    }

    watchFunction(returnModelACB, saveToCloudACB);

    model.ready = false;

    function catchErrorACB(error){
        console.error(error);
        model.ready = true;
    };


    function getDocSideEffectACB(snapshot){ //snapshot parameter
        const dataFromCloud= snapshot.data();
        /* keeps latest difficulty choice, even if accessed the day after */
        model.difficulty = dataFromCloud?.difficulty ?? "normal";

        
        const cloudSavedGames = dataFromCloud?.savedGames ?? {};

        /* Check if the savedGames are from today */
        /* Empty first parameter is an unused parameter from Object.entries */
        function isTodayEntryCB([, game]) {
            return isFromToday(game);
        }

        /* Filters the savedGames for today results*/
        model.savedGames = Object.fromEntries(
            Object.entries(cloudSavedGames).filter(isTodayEntryCB)
        );

       const activeGame = model.savedGames[model.difficulty];

        /* Loads activeGame if it exists, otherwise restarts */
        if (activeGame) {
            model.loadGame(activeGame);
        } else {
            model.cards = [];
            model.restartGame(null);
        }

        model.ready = true;
    }

   function authStateChangedACB(firebaseUser) {
        /* Checks userID*/
        model.userId = firebaseUser ? firebaseUser.uid : null;
        /* Updates logged in user*/
        model.setUser(
            firebaseUser ? firebaseUser.displayName || firebaseUser.email : null
        );

        /* If not logged in resets */
        if (!firebaseUser) {
            model.difficulty = "normal";
            model.savedGames = {};
            model.cards = [];
            model.restartGame(null);
            model.ready = true;
            return;
        }

        /* Sets to false while getdoc gets the saved data */
        model.ready = false;
        
        getDoc(getUserDoc())
            .then(getDocSideEffectACB)
            .catch(catchErrorACB);
    }

    observeAuthUser(authStateChangedACB);
}

/* Saving results to leaderboard when called*/
export function saveLeaderboardResult(model, result) {
    /* Only saves when logged in, IE authenticated user */
    if (!model.userId) {
        return Promise.resolve(null);
    }

    /* What is saved */
    const entry = {
        userId: model.userId,
        userName: model.user,
        date: getTodayDateString(),     // For filtering todays leaderboard
        seed: result.seed,              //could be unneeded. Could be used for recreating a game setup.
        generation: model.generation,   //Can be used for filtering for generation if evolving leaderboard
        difficulty: model.difficulty,   //Can be used for filtering for difficulty if evolving leaderboard
        score: result.score,
        matchedCards: result.matchedCards, // Can be used for later player statistics
        mistakes: result.mistakes,          // Can be used for later player statistics, perhaps can be derived from lives
        lives: result.lives,                // Can be used for later player statistics, perhaps can be derived from mistakes
        createdAt: Date.now(),              // Timestamp. If player scores are the same it can decide, or could possibly decide by userID instead
    };

    return addDoc(collection(db, LEADERBOARD_COLLECTION), entry);
}






