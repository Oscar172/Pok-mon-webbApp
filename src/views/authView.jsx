/* Information gathered from firebase */

export function AuthView(props) {
    
    function loginACB(event) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        props.onLogin({
            email: formData.get("email").trim(),
            password: formData.get("password"),
        });
    }

    return (
        <section class="mx-auto my-8 max-w-md rounded-xl border-2 border-black bg-white p-6 text-black">
            <h2 class="text-2xl font-bold">
                {props.user ? "Your profile" : "Sign in"}
            </h2>

            {props.errorMessage && (
                <p role="alert" class="mt-4 text-red-700">
                    {props.errorMessage}
                </p>
            )}

            {!props.user && (
                <form
                    class="mt-4 flex flex-col gap-4"
                    onSubmit={loginACB}
                >
                    <label>
                        Email
                        <input
                            type="email"
                            name="email"
                            autoComplete="username"
                            required
                            class="mt-1 block w-full rounded border-2 border-black p-2"
                        />
                    </label>

                    <label>
                        Password
                        <input
                            type="password"
                            name="password"
                            autoComplete="current-password"
                            required
                            class="mt-1 block w-full rounded border-2 border-black p-2"
                        />
                    </label>
                    <button
                        type="submit"
                        class="rounded-lg border-2 border-black bg-yellow-400 px-4 py-2 font-semibold text-black"
                        >
                            Sign in
                    </button>
                </form>
            )}
        </section>
    );
}