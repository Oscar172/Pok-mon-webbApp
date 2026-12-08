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
            <button key={card.id} onClick={onCardClickedACB} disabled={visible}>
                {visible
                    ?   <div>
                            <img src={card.sprite} alt={card.name} width="96" />
                            <p>{card.name}</p>
                        </div>
                    :   <p>{index + 1}</p>
                }                
            </button>
        );
    }

    return (
        <div>
            <h2>{props.difficulty.toUpperCase()}</h2>
            <p>Daily puzzle · Gen {props.generation}</p>
            <p>Lives: {props.lives} / {props.initialLives}</p>
            <p>Score: {props.score} / {props.maxScore} (+ {props.bonus} bonus)</p>

            {props.mismatch && <p>WRONG EVOLUTION!</p>}
            {props.gameStatus === "won" && <p>You won!</p>}
            {props.gameStatus === "lost" && <p>Game over!</p>}
            <div>
                {props.cards.map(renderCardCB)}
            </div>
        </div>
    );
}
