/* Taken from lab */

export function resolvePromise(prms, promiseState) {
    if (!prms) {
        promiseState.promise = null;
        promiseState.data = null;
        promiseState.error = null;
        return;
    }

    promiseState.promise = prms;
    promiseState.data = null;
    promiseState.error = null;

    prms.then(
        function promiseResolvedACB(result) {
            if (promiseState.promise === prms) {
                promiseState.data = result;
            }
        },
        function promiseRejectedACB(error) {
            if (promiseState.promise === prms) {
                promiseState.error = error;
            }
        }
    );
}