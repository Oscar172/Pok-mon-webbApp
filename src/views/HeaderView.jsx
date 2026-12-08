import Button from "primevue/button";
import Slider from "primevue/slider";
import ToggleSwitch from "primevue/toggleswitch";
import Carousel from "primevue/carousel";
import Popover from "primevue/popover";
import Dialog from "primevue/dialog";
import AutoComplete from "primevue/autocomplete";


//import DataTable from "primevue/datatable";
//import Column from "primevue/column";

export function HeaderView(props) {
    return (
        <header style={{ borderBottom: "4px solid black", backgroundColor: "#c1152f", }}>
            <div
                style={{
                    maxWidth: "1100px",
                    margin: "0 auto",
                    padding: "16px 24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "24px",
                    flexWrap: "wrap",
                }}
            >
                <h1 
                    style={{ 
                        margin: 0, 
                        fontSize: "22px",
                        fontFamily: '"Silkscreen", monospace',
                        fontWeight: 400,
                    }}
                >
                    <button
                        type="button"
                        onClick={props.onHome}
                        style={{
                            background: "transparent",
                            border: "none",
                            padding: 0,
                            font: "inherit",
                            color: "inherit",
                            cursor: "pointer",
                        }}
                    >
                        POKÉMON MEMORY
                    </button>
                </h1>

                <nav
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "24px",
                    }}
                >
                    <button 
                        type="button"
                        class="rounded-lg border-2 border-black bg-yellow-400 px-4 py-2 font-semibold text-black shadow-[0_4px_0_black] transition-transform active:translate-y-0.5"
                    >
                        Leaderboard
                    </button>
                    <button 
                        type="button"
                        onClick={props.onOpenAuth}
                        class="rounded-lg border-2 border-black bg-yellow-400 px-4 py-2 font-semibold text-black shadow-[0_4px_0_black] transition-transform active:translate-y-0.5"
                    >
                            {props.user ?? "Sign in"}
                    </button>
                </nav>
            </div>
        </header>
    );
}
