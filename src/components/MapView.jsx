import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import useEarthquakes from "../hooks/useEarthquakes";
import useWildfire from "../hooks/useWildfire";
import { createEventIcon } from "../utils/mapIcons";
import EventPopup from "./EventPopup";

export default function MapView({ filter = "live" }) {
    // Fetch both datasets in parallel
    const {
        events: quakeEvents,
        loading: quakeLoading,
        error: quakeError,
    } = useEarthquakes(filter);

    const {
        events: fireEvents,
        loading: fireLoading,
        error: fireError,
    } = useWildfire(filter);

    // Combined states
    const loading = quakeLoading || fireLoading;
    const error = quakeError || fireError;
    const events = [...(quakeEvents || []), ...(fireEvents || [])];

    // Conditional UI
    if (loading)
        return <div className="text-center py-6 text-gray-500">Loading {filter} events...</div>;

    if (error)
        return <div className="text-center py-6 text-red-500">Error: {error}</div>;

    if (!events.length)
        return <div className="text-center py-6 text-gray-400">No {filter} events found.</div>;

    return (
        <MapContainer
            center={[20, 0]}
            zoom={2}
            scrollWheelZoom
            className="h-screen w-full"
        >
            <TileLayer
                url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="© OpenStreetMap contributors"
            />

            {events.map((ev, i) => {
                const [lng, lat] = ev.coords?.coordinates ?? [0, 0];
                if (!lat || !lng) return null;

                // Pass different icon logic for fire vs quake
                const icon = createEventIcon(ev.type || "default", ev.magnitude || ev.intensity, ev.severity);

                return (
                    <Marker
                        key={`${ev._id || ev.title}-${lat}-${lng}-${i}`}
                        position={[lat, lng]}
                        icon={icon}
                    >
                        <Popup>
                            <EventPopup ev={ev} />
                        </Popup>
                    </Marker>
                );
            })}
        </MapContainer>
    );
}
