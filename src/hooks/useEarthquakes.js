import { useEffect, useState } from "react";
const API_BASE_URI = import.meta.env.VITE_APP_SERVER_API_BASE_URI;

export default function useEarthquakes(filter = "live") {

    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;
        (async () => {
            setLoading(true); setError(null);
            try {
                const res = await fetch(`${API_BASE_URI}/events/earthquakes/${filter}`);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data = await res.json();
                if (isMounted) setEvents(data?.events || data || []);
            } catch (err) {
                if (isMounted) setError(err.message);
            } finally {
                if (isMounted) setLoading(false);
            }
        })();

        return () => { isMounted = false }
    }, [filter]);

    return { events, loading, error }
}
