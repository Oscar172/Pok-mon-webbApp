import { HomePageView } from "../views/homePageView.jsx";

export function HomePagePresenter(props) {
    const model = props.model;

    function selectDifficultyACB(level) {
        model.chooseDifficulty(level);
    }

    function startACB() {
        model.startGame(); 
    }

    return (
        <HomePageView 
            difficulty={model.difficulty}
            hasStarted={model.hasSavedGame(model.difficulty)}
            onSelectDifficulty={selectDifficultyACB}
            onStart={startACB}
            generation={model.getTodaysGeneration()}
        />
    );
}