import { HomePageView } from "../views/homePageView.jsx";

export function HomePagePresenter(props) {

    function selectDifficultyACB(level) {
        props.model.chooseDifficulty(level);
    }

    function startACB() {
        props.model.startGame();
    }

    return (
        <HomePageView 
            difficulty={props.model.difficulty}
            hasStarted={props.model.hasSavedGame(props.model.difficulty)}
            onSelectDifficulty={selectDifficultyACB}
            onStart={startACB}
        />
    );
}