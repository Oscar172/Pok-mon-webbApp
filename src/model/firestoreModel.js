/*firestoreModel skeleton imported from dinnerPlanner.js*/
import {doc, setDoc, getDoc} from "firebase/firestore";
import { db } from "../service/firebaseConfig.js";
import { observeAuthUser } from "../features/users/authService.js";

window.db= db
const USERS_COLLECTION = "users";

/* Make doc and setDoc available at the Console for testing */
window.doc= doc        
window.setDoc= setDoc

export function connectToPersistence(model, watchFunction){

    function getUserDoc(){
        return doc(db, USERS_COLLECTION, model.userId);

    }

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
            model.generation
        ];
    }

    //save the relevant model parts to firestore
    //need th FS databse, see db object already setup
    function saveToCloudACB(){
        /* Requires both model ready and an userID*/
        if(!model.ready || !model.userId){
            return;
        }
        /* could store score as well if not stored in leaderboard*/
        const dataForCloud={
            difficulty: model.difficulty,
            generation: model.generation,
            savedGames: model.savedGames,
            currentGame: model.getCurrentGame(),
        };

        setDoc(getUserDoc(), dataForCloud, { merge:true }).catch(console.error);
    }

    watchFunction(returnModelACB, saveToCloudACB);

    model.ready = false;

    function catchErrorACB(error){
        console.error(error);
        model.ready = true;
    };

    //for testing below
    //getDoc(theDoc).then(getDocSideEffectACB).catch(catchErrorACB(error));

    function getDocSideEffectACB(snapshot){ //snapshot parameter
        const dataFromCloud= snapshot.data();
        model.difficulty = dataFromCloud?.difficulty ?? "normal";
        model.generation = dataFromCloud?.generation ?? 1;
        model.savedGames = dataFromCloud?.savedGames ?? {};

        if (dataFromCloud?.currentGame) {
            model.loadGame(dataFromCloud.currentGame);
        } 
        else {
            model.cards = [];
            model.restartGame(null);
        }

        model.ready = true;
    }

   function authStateChangedACB(firebaseUser) {
        model.userId = firebaseUser ? firebaseUser.uid : null;
        model.setUser(
            firebaseUser ? firebaseUser.displayName || firebaseUser.email : null
        );

        if (!firebaseUser) {
            model.difficulty = "normal";
            model.generation = 1;
            model.savedGames = {};
            model.cards = [];
            model.restartGame(null);
            model.ready = true;
            return;
        }

        model.ready = false;
        
        getDoc(getUserDoc())
            .then(getDocSideEffectACB)
            .catch(catchErrorACB);
    }

    observeAuthUser(authStateChangedACB);
}







