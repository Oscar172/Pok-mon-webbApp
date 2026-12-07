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

    function difficultyClass(level) {
        return props.difficulty === level
            ? "px-4 py-2 rounded bg-blue-600 text-white"
            : "px-4 py-2 rounded bg-gray-200";
    }

    return (
        <div>
            <div>
                <button class={difficultyClass("normal")} onClick={onNormalClickedACB}>Normal</button>
                <button class={difficultyClass("expert")} onClick={onExpertClickedACB}>Expert</button>
            </div>
            <button onClick={onStartClickedACB}>
                {props.hasStarted ? "Continue" : "Start Challenge"}
            </button>
        </div>
    );
}