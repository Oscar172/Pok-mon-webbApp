/*firestoreModel skeleton imported from dinnerPlanner.js*/
import {getFirestore, doc, setDoc, getDoc} from "firebase/firestore";
import { db } from "../service/firebaseConfig.js";
import { observeAuthUser } from "../features/users/authService.js";

export const db= getFirestore(app);
window.db= db
const USERS_COLLECTION = "users";

/* Make doc and setDoc available at the Console for testing */
window.doc= doc        
window.setDoc= setDoc


const theDoc= doc(db, USERS_COLLECTION, model.user.uid);


export function connectToPersistence(model, watchFunction){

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
        
        const dataForCloud={
            difficulty: model.difficulty,
            generation: model.generation,
            savedGames: model.savedGames,
            currentGame: model.getCurrentGame(),
        }

        setDoc(theDoc, dataForCloud, { merge:true }).catch(console.error);
    }

    watchFunction(returnModelACB, saveToCloudACB);

    model.ready = false;

    getDoc(theDoc).then(getDocSideEffectACB).catch(function catchErrorACB(error){
        console.error(error)
    });

    function getDocSideEffectACB(snapshot){ //snapshot parameter
        const dataFromCloud= snapshot.data();
            model.difficulty = dataFromCloud?.numberOfGuests || 2;
            model.generation = dataFromCloud?.currentDishId || null;
            model.savedGames = dataFromCloud?.dishes || [];


        model.ready = true;
    }
}








