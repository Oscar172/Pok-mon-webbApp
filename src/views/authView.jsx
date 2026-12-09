/* Information gathered from firebase */

export function AuthView(props) {
    
    function submitACB(event) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        
        const credentials = {
            email: formData.get("email").trim(),
            password: formData.get("password"),
        };

        if (props.authMode === "signup") {
            credentials.username = formData.get("username").trim();
            props.onSignup(credentials);
        } else {
            props.onLogin(credentials);
        }
    }

    return (
        <section 
            class={
                "mx-auto my-8 max-w-md rounded-[36px] " +
                "border-[20px] border-ink bg-white p-6 text-black " +
                "shadow-[0_8px_0_var(--color-poke-red)]"
            }
        >
            {!props.user && (
                <div class="mt-4 flex w-full gap-1 rounded-[18px] bg-[#f3e7d2] p-1">
                    <button
                        type="button"
                        onClick={() => props.onChangeAuthMode("login")}
                        aria-pressed={props.authMode === "login"}
                        class={
                            "h-10 flex-1 cursor-pointer rounded-[14px] font-pixel text-sm tracking-widest transition-colors " +
                            (props.authMode === "login" ? "bg-[#c1152f] text-white" : "bg-transparent text-black")
                        }
                    >
                        SIGN IN
                    </button>

                    <button
                        type="button"
                        onClick={() => props.onChangeAuthMode("signup")}
                        aria-pressed={props.authMode === "signup"}
                        class={
                            "h-10 flex-1 cursor-pointer rounded-[14px] font-pixel text-sm tracking-widest transition-colors " +
                            (props.authMode ==="signup" ? "bg-[#c1152f] text-white" : "bg-transparent text-black")
                        }
                    >
                        SIGN UP
                    </button>
                </div>
            )}

            {props.errorMessage && (
                <p role="alert" class="mt-4 text-red-700">
                    {props.errorMessage}
                </p>
            )}

            {props.user && (
                <div class="mt-4 flex flex-col gap-4">
                    <button
                        type="button"
                        onClick={props.onLogout}
                        class="rounded-lg border-2 border-black bg-yellow-400 px-4 py-2 font-semibold text-black"
                    >
                        Sign out
                    </button>
                </div>
            )}

            {!props.user && (
                <form
                    class="mt-4 flex flex-col gap-4"
                    onSubmit={submitACB}
                >
                    <label>
                        Email
                        <input
                            type="email"
                            name="email"
                            placeholder="you@example.com"
                            autoComplete="username"
                            required
                            class="mt-1 block w-full rounded-xl border-[3px] border-black bg-[#fdf5e5] p-2 focus:border-poke-red focus:outline-none"
                        />
                    </label>

                    <label>
                        Password
                        <input
                            type="password"
                            name="password"
                            autoComplete="current-password"
                            required
                            minLength={props.authMode === "signup" ? 6 : undefined}
                            class="mt-1 block w-full rounded-xl border-[3px] border-black bg-[#fdf5e5] p-2 focus:border-poke-red focus:outline-none"
                        />
                    </label>

                    {props.authMode === "signup" && (
                        <label>
                            Username
                            <input
                                type="text"
                                name="username"
                                autoComplete="username"
                                required
                                pattern={".*\\S.*"}
                                class="mt-1 block w-full rounded-xl border-[3px] border-black bg-[#fdf5e5] p-2"
                            />
                        </label>
                    )}

                    <button
                        type="submit"
                        class={
                            "border-4 border-ink rounded-2xl cursor-pointer transition-all duration-150 " +
                            "shadow-[0_6px_0_var(--color-ink)] " +
                            "hover:-translate-y-0.5 hover:shadow-[0_8px_0_var(--color-ink)] " +
                            "active:translate-y-1.5 active:shadow-none " +
                            "w-full bg-poke-red text-cream px-6 py-3 sm:px-10 sm:py-4 " +
                            "font-pixel text-base sm:text-xl tracking-widest"
                            }
                        >
                            {props.authMode === "signup" ? "Create Account" : "Sign in"}
                    </button>
                </form>
            )}
        </section>
    );
}