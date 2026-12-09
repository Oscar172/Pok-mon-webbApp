/* Third party Vue component */
import ConfettiExplosion from "vue-confetti-explosion";

/* pixel pattern for the hearts, X = pixel, . = empty */
const HEART_PIXELS = [
    ".XX.XX.",
    "XXXXXXX",
    "XXXXXXX",
    ".XXXXX.",
    "..XXX..",
    "...X...",
];

export function GameView(props) {

    /* a card is shown if it is flipped right now or already matched */
    function isCardShown(card) {
        return (
            props.flippedIds.includes(card.id) ||
            props.matchedIds.includes(card.id)
        );
    }

     /* same button style as the buttons on the home page */
    const baseCard =
        "relative flex aspect-square flex-col items-center justify-center gap-2 " +
        "rounded-2xl border-4 transition-all duration-150";

    /* classes for hidden cards, lifts on hover and is pressed down on click */
    const pressable =
        " cursor-pointer shadow-[0_6px_0_var(--color-ink)] " +
        "hover:-translate-y-0.5 hover:shadow-[0_8px_0_var(--color-ink)] " +
        "active:translate-y-1.5 active:shadow-none";

    /* returns classes for a card depending on state, wrong guess= red, matched = green
       flipped = white, not flipped = pressable */
    function cardClass(card) {
        const isWrong = props.mismatch && props.flippedIds.includes(card.id);
        const isMatched = props.matchedIds.includes(card.id);

        if (isWrong) {
            return baseCard + " border-poke-red bg-white shadow-[0_6px_0_var(--color-poke-red)]";
        }
        if (isMatched) {
            return (
                baseCard + " border-match-green bg-white shadow-[0_6px_0_var(--color-match-green)]" 
            );
        }
        if (isCardShown(card)) {
            return baseCard + " border-ink bg-white shadow-[0_6px_0_var(--color-ink)]";
        }
        return baseCard + " border-ink bg-cream hover:bg-poke-yellow" + pressable;
    }

    /* backside of the cards, pokeball build with divs*/
    function renderPokeball() {
        return (
            <div class="relative h-12 w-12 sm:h-16 sm:w-16 overflow-hidden rounded-full border-4 border-ink">
                {/* red top half */}
                <div class="h-1/2 bg-poke-red"></div>
                {/* white bottom half */}
                <div class="h-1/2 bg-cream"></div>
                {/* black band in the middle */}
                <div class="absolute left-0 top-1/2 h-1 w-full -translate-y-1/2 bg-ink"></div>
                {/* round thing in the center */}
                <div class="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-ink bg-cream"></div>
            </div>
        );
    }

    /* renders a card, once for every card */
    function renderCardCB(card, index) {

        /* click handler, informs presenter which card was clicked */
        function onCardClickedACB() {
            props.onCardClick(card.id);
        }

        const visible = isCardShown(card);
        const isMatched = props.matchedIds.includes(card.id);

        return (
            /* cards that are already shown can't be clicked again */
            <button
                key={card.id}
                onClick={onCardClickedACB}
                disabled={visible}
                class={cardClass(card)}
            >
                {visible /* front, picture and name of the pokemon */
                    ?   <>
                            <img src={card.sprite} alt={card.name} class="h-2/3 w-2/3 object-contain" />
                            <span class="text-sm sm:text-base font-semibold capitalize">{card.name}</span>
                        </> /* back, pokeball and card number */
                    :   <>
                            {renderPokeball()}
                            <span class="font-pixel text-xs sm:text-sm">{String(index + 1).padStart(2, "0")}</span>
                        </>
                }
                {/* small confetti from the card when it is matched */}
                {isMatched && (
                    <div class="pointer-events-none absolute left-1/2 top-1/2">
                        <ConfettiExplosion
                            particleCount={30}
                            force={0.3}
                            duration={1500}
                            colors={["#c1152f", "#ecb318", "#3f9142"]}
                        />
                    </div>
                )}

            </button>
        );
    }

    /* draws pixel heart, red if life left, faded if life lost */
    function renderPixelHeart(isFilled, key) {
        const pixels = [];

        /* one 1x1 square for every X in the pattern */
        for (let row = 0; row < HEART_PIXELS.length; row++) {
            for (let col = 0; col < HEART_PIXELS[row].length; col++) {
                if (HEART_PIXELS[row][col] === "X") {
                    pixels.push(<rect key={row + "-" + col} x={col} y={row} width="1" height="1" />);
                }
            }
        }

        const color = isFilled ? "text-poke-red" : "text-ink/20";

        /* crispEdges keeps heart pixels sharp when scaled up */
        return (
            <svg
                key={key}
                viewBox="0 0 7 6"
                class={"h-5 w-6 sm:h-6 sm:w-7 " + color}
                fill="currentColor"
                shape-rendering="crispEdges"
            >
                {pixels}
            </svg>
        );
    }

    /* one heart per life at the start, filles in all lives that are left */
    function renderHearts() {
        const hearts = [];
        for (let i = 0; i < props.initialLives; i++) {
            hearts.push(renderPixelHeart(i < props.lives, i));
        }
        return hearts;
    }

    /* message above the cards, won or lost, on wrong guess pokemon quote */
    function renderStatus() {
        if (props.gameStatus === "won") {
            return <p class="rounded-xl bg-ink px-6 py-3 text-center font-pixel tracking-widest text-poke-yellow">YOU WON!</p>;
        }
        if (props.gameStatus === "lost") {
            return <p class="rounded-xl bg-poke-red px-6 py-3 text-center font-pixel tracking-widest text-cream">GAME OVER!</p>;
        }
        return null;
    }

    /* normal = 3x3 grid, expert = 4x3 grid */
    const gridColumns = props.difficulty === "expert" ? "grid-cols-4" : "grid-cols-3";
    const gridWidth = props.difficulty === "expert" ? "max-w-3xl" : "max-w-xl";
    
    return (
        <div class="min-h-screen bg-cream p-4 sm:p-6 font-body text-ink">

            {/* big confetti in the middle of the screen when the game is won */}
            {props.gameStatus === "won" && (
                <div class="pointer-events-none fixed left-1/2 top-1/3 z-50">
                    <ConfettiExplosion
                        particleCount={200}
                        force={0.7}
                        duration={3500}
                        colors={["#c1152f", "#ecb318", "#3ba9e6", "#d8e8c8", "#fdf6e7"]}
                    />
                </div>
            )}

            {/* dark frame, same as on the home page */}
            <div class="mx-auto max-w-5xl rounded-[2rem] bg-ink px-4 pt-4 pb-4 sm:px-8 sm:pt-8 shadow-[0_8px_0_var(--color-poke-red)]">

                {/* light green 'screen' */}
                <div class="flex flex-col items-center gap-5 sm:gap-6 rounded-2xl bg-screen px-4 py-6 sm:px-6 sm:py-10">

                    {/* top row, difficulty and generation */}
                    <div class={"flex w-full items-center gap-3 " + gridWidth}>
                        <span class="rounded-lg border-4 border-ink bg-poke-yellow px-3 py-1 font-pixel text-sm tracking-widest">
                            {props.difficulty.toUpperCase()}
                        </span>
                        <span class="text-sm font-medium">Daily puzzle · Gen {props.generation}</span>
                    </div>

                    {/* lives and score */}
                    <div class={"grid w-full grid-cols-1 gap-3 sm:grid-cols-[auto_1fr] " + gridWidth}>
                        <div class="flex items-center gap-3 rounded-xl border-4 border-ink bg-cream px-4 py-2">
                            <span class="font-pixel text-xs tracking-widest">LIVES</span>
                            <div class="flex gap-1">{renderHearts()}</div>
                        </div>
                        <div class="flex items-center justify-between gap-3 rounded-xl bg-ink px-4 py-2 text-cream">
                            <span class="font-pixel text-xs tracking-widest">SCORE</span>
                            {/* current score / max score + bonus for solving the whole board */}
                            <span class="font-pixel whitespace-nowrap">
                                <span class="text-lg sm:text-xl text-poke-yellow">{props.score}</span>
                                <span class="text-xs"> / {props.maxScore} </span>
                                <div class="text-xs text-poke-yellow">+{props.bonus} FINISH BONUS</div>
                            </span>
                        </div>
                    </div>

                    {renderStatus()}

                    {/* cards with the quote on top */}
                    <div class={"relative w-full " + gridWidth}>
                        <div class={"grid w-full gap-3 sm:gap-4 " + gridColumns}>
                            {props.cards.map(renderCardCB)}
                        </div>

                        {/* quote shown in front of the cards on wrong guess */}
                        {props.mismatch && (
                            <div class="pointer-events-none absolute inset-0 z-10 flex items-center justify-center p-4">
                                <p class="max-w-sm rounded-xl border-4 border-ink bg-poke-red px-6 py-4 text-center font-pixel text-sm sm:text-base tracking-wide text-cream shadow-[0_6px_0_var(--color-ink)]">
                                    {props.mismatchQuote}
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* lower border with the dots */}
                <div class="flex gap-2 px-1 pt-4">
                    <span class="h-3 w-3 rounded-full bg-poke-red"></span>
                    <span class="h-3 w-3 rounded-full bg-poke-yellow"></span>
                </div>
            </div>
        </div>
    );
}
