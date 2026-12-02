import { EvolutionChainView } from "../views/evolutionChainView";

/**
 * Displays loading status, an error, or the Pokémon evolution chain.
 * 
 * @param {Object} props - The components properties.
 * @param {Object} props.model - The reactive application model.
 * @returns {import("vue").VNode} The content for the current promise state.
 */

export function EvolutionChainPresenter(props) {
    const promiseState = props.model.evolutionChainPromiseState;

    if (!promiseState.promise){
        return <p>No data requested</p>;
    }

    if (promiseState.error) {
        return <p role="alert">{String(promiseState.error)}</p>;
    }

    if (!promiseState.data) {
        return (
            <img 
                src="https://tenor.com/sv/view/pikachu-pokemon-go-gif-22362761"
                alt="Loading evolution chain..."
            />
        );
    }

    return <EvolutionChainView chain={promiseState.data} />;

}