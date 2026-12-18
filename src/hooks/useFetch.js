import { useCallback, useEffect, useState } from "react";

export function useFetch(fetcher) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        let ignore = false;

        fetcher()
            .then((result) => {
                if (!ignore) setData(result);
            })
            .catch((err) => {
                if (!ignore) setError(err.message);
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });
        return () => {
            ignore = true;
        };
    }, [fetcher, attempt]);
    const retry = useCallback(() => {
        setLoading(true);
        setError(null);
        setAttempt((n) => n + 1);
    }, []);
    return { data, loading, error, retry }
}