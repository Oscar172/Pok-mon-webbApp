import { GameView } from "../views/gameView.jsx";
import { DIFFICULTIES } from "../model/pokemonModel.js";

export function GamePresenter(props) {
    const model = props.model;
    const promiseState = model.evolutionChainPromiseState;

    function cardClickedACB(cardId) {
        model.flipCard(cardId);
    }

    /* id puzzle can't be loaded */
    if (promiseState.error) {
        return (
            <p role="alert">{String(promiseState.error)}</p>
        );
    }

    /* if puzzle is loading */
    if (promiseState.promise && !promiseState.data) {
        return // suspence view?
    }

    return (
        <GameView
            difficulty={model.difficulty}
            generation={model.generation}
            cards={model.cards}
            flippedIds={model.flippedIds}
            matchedIds={model.matchedIds}
            mismatch={model.mismatch}
            lives={model.lives}
            initialLives={model.initialLives}
            gameStatus={model.gameStatus}
            score={model.calculateScore()}
            maxScore={model.maxScore()}
            bonus={DIFFICULTIES[model.difficulty].bonus}
            onCardClick={cardClickedACB}   
        />
    );
}