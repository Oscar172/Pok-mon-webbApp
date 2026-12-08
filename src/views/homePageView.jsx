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
            ? "px-4 py-2 rounded bg-blue-600 text-white" // Tailwind 
            : "px-4 py-2 rounded bg-gray-200"; // Tailwind 
    }

    function difficultyStyle(level) {
        if (props.difficulty === level) {
            return { ...buttonStyle, backgroundColor: "#d99b14", color: "white" };
        }
        return buttonStyle;
    }

    const buttonStyle = { fontSize: "20px", padding: "12px 28px" };

    return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "12px", minHeight: "100vh" }}>
            <div style={{ display: "flex", gap: "12px" }}>
                <button style={difficultyStyle("normal")} class={difficultyClass("normal")} onClick={onNormalClickedACB}>NORMAL</button>
                <button style={difficultyStyle("expert")} class={difficultyClass("expert")} onClick={onExpertClickedACB}>EXPERT</button>
            </div>
            <button onClick={onStartClickedACB}>
                {props.hasStarted ? "CONTINUE" : "START THE CHALLENGE"}
            </button>
        </div>
    );
}