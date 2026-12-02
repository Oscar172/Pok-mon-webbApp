export function EvolutionChainView(props) {
    function renderEvolutionCB(evolution) {
        return (
            <li key={evolution.species.name}>{evolution.species.name}</li>
        );
    }

    return (
        <div>
            <h2>{props.chain.species.name}</h2>
            <p>Evolves to:</p>
            <ul>
                {props.chain.evolves_to.map(renderEvolutionCB)}
            </ul>
        </div>
    );
}