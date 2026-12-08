export function GameView(props) {

    /* is the card flipped rigth now or already matched, then it's shown */
    function isCardShown(card) {
        return (
            props.flippedIds.includes(card.id) ||
            props.matchedIds.includes(card.id)
        );
    }

    function renderCardCB(card, index) {

        /* click handler */
        function onCardClickedACB() {
            props.onCardClick(card.id);
        }

        const visible = isCardShown(card);

        return (
            <button
                key={card.id}
                onClick={onCardClickedACB}
                disabled={visible}
                class="flex aspect-square flex-col items-center justify-center rounded-lg border-2 border-black bg-gray-100 cursor-pointer hover:bg-gray-200 disabled:cursor-default disabled:bg-white"
            >
                {visible
                    ?   <div class="flex flex-col items-center">
                            <img src={card.sprite} alt={card.name} class="w-24" />
                            <p class="capitalize">{card.name}</p>
                        </div>
                    :   <p class="text-2xl font-bold">{index + 1}</p>
                }
            </button>
        );
    }

    const gridColumns = props.difficulty === "expert" ? "grid-cols-4" : "grid-cols-3";
    
    return (
        <div class="mx-auto max-w-xl p-4">
            <h2 class="text-xl font-bold">{props.difficulty.toUpperCase()}</h2>
            <p>Daily puzzle · Gen {props.generation}</p>
            <div class="my-3 flex justify-between">
                <p>Lives: {props.lives} / {props.initialLives}</p>
                <p>Score: {props.score} / {props.maxScore} (+ {props.bonus} bonus)</p>
            </div>
        
            {props.mismatch && <p class="font-bold text-red-600">WRONG EVOLUTION!</p>}
            {props.gameStatus === "won" && <p class="font-bold text-green-600">You won!</p>}
            {props.gameStatus === "lost" && <p class="font-bold text-red-600">Game over!</p>}
            <div class={"mt-3 grid gap-3 " + gridColumns}>
                {props.cards.map(renderCardCB)}
            </div>
        </div>
    );
}
