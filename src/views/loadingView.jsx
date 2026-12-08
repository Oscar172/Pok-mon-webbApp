export function LoadingView(props) {
    return (
        <div class="loading-view" role="status" aria-live="polite">
            <div class="loading-pokeball" aria-hidden="true" />
            <p>{props.label ?? "Loading..."}</p>
        </div>
    );
}