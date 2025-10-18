import { getColorBySeverity } from "../utils/mapIcons";

export default function EventPopup({ ev }) {
    const { title, description, magnitude, severity, depth, verified, source, eventDate, coords } = ev;
    const [longitude, latitude] = coords?.coordinates ?? [0, 0];

    return (
        <div className="space-y-1 text-sm">
            <strong className="block text-base">{title}</strong>
            <p className="text-gray-700 !my-2">{description}</p>
            <p className="!my-2"><strong>Magnitude:</strong> {magnitude ?? "N/A"}</p>
            {depth != null && <p className="!my-2"><strong>Depth:</strong> {depth.toFixed(1)} km</p>}
            <p className="!my-2">
                <strong>Severity:</strong>{" "}
                <span className={`px-2 py-0.5 rounded text-white ${getColorBySeverity(severity)}`}>
                    {severity}
                </span>
            </p>
            <p className="!my-2"><strong>Verified:</strong> {verified ? "✅ Yes" : "❌ No"}</p>
            <p className="!my-2"><strong>Source:</strong> {source}</p>
            <p className="!my-2">
                <strong>Time:</strong>{" "}
                {new Date(eventDate).toLocaleString("en-US", {
                    hour12: true, hour: "2-digit", minute: "2-digit",
                    day: "2-digit", month: "short", year: "numeric",
                })}
            </p>
            <small className="text-gray-500">
                Lat: {latitude.toFixed(2)}, Lng: {longitude.toFixed(2)}
            </small>
        </div>
    );
}
