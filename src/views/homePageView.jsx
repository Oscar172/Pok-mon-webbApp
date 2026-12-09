export function HomePageView(props) {

    function onNormalClickedACB() {
        props.onSelectDifficulty("normal");
    }

    function onExpertClickedACB() {
        props.onSelectDifficulty("expert");
    }

    function onStartClickedACB() {
        props.onStart();
    }

    const baseButton =
        "border-4 border-ink rounded-2xl cursor-pointer transition-all duration-150 " +
        "shadow-[0_6px_0_var(--color-ink)] " +
        "hover:-translate-y-0.5 hover:shadow-[0_8px_0_var(--color-ink)] " +
        "active:translate-y-1.5 active:shadow-none";

    function difficultyClass(level) {
        const layout = " w-full sm:w-60 px-6 py-4 text-center text-ink";
        const color = props.difficulty === level
            ? " bg-poke-yellow"
            : " bg-cream hover:bg-white";
        return baseButton + layout + color;
    }

    function renderDifficultyButton(level, title, description, onClickACB) {
        return (
            <button class={difficultyClass(level)} onClick={onClickACB}>
                <span class="block font-pixel text-lg sm:text-xl tracking-widest">{title}</span>
                <span class="block text-xs sm:text-sm">{description}</span>
            </button>
        );
    }

    return (
        <div class="min-h-screen bg-cream p-4 sm:p-6 font-body text-ink">

            {/* dark frame */}
            <div class="mx-auto max-w-5xl rounded-[2rem] bg-ink px-4 pt-4 pb-4 sm:px-8 sm:pt-8 shadow-[0_8px_0_var(--color-poke-red)]">

                {/* light green 'screen' */}
                <div class="flex flex-col items-center gap-6 sm:gap-8 rounded-2xl bg-screen px-4 py-10 sm:px-6 sm:py-16">

                    <h1 class="font-pixel text-4xl sm:text-5xl lg:text-6xl text-center leading-tight tracking-[0.2em]">
                        POKÉMON<br />MEMORY
                    </h1>

                    <div class="flex items-center gap-4 rounded-xl bg-ink px-6 py-3">
                        <span class="text-sm font-medium text-cream">Today's Generation:</span>
                        <span class="font-pixel text-lg text-poke-yellow">GEN {props.generation}</span>
                    </div>

                    <div class="flex w-full max-w-md flex-col gap-4 sm:w-auto sm:max-w-none sm:flex-row">
                        {renderDifficultyButton("normal", "NORMAL", "9 Pokémon · up to 1,000 points", onNormalClickedACB)}
                        {renderDifficultyButton("expert", "EXPERT", "12 Pokémon · up to 1,500 points", onExpertClickedACB)}
                    </div>

                    <button
                        class={baseButton + " w-full max-w-md sm:w-auto bg-poke-red text-cream px-6 py-3 sm:px-10 sm:py-4 font-pixel text-base sm:text-xl tracking-widest"}
                        onClick={onStartClickedACB}
                    >
                        {props.hasStarted ? "CONTINUE" : "START THE CHALLENGE"}
                    </button>
                </div>

                {/* lower border */}
                <div class="flex gap-2 px-1 pt-4">
                    <span class="h-3 w-3 rounded-full bg-poke-red"></span>
                    <span class="h-3 w-3 rounded-full bg-poke-yellow"></span>
                </div>
            </div>
        </div>
    );
}