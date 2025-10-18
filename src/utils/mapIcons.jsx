import L from "leaflet";

export const getColorBySeverity = (severity) => {
	switch (severity) {
		case "extreme": return "bg-red-800";
		case "severe": return "bg-red-600";
		case "moderate": return "bg-orange-500";
		case "minor": return "bg-yellow-400";
		default: return "bg-green-500";
	}
};

export const getSizeByMagnitude = (mag) => Math.min(20, Math.max(8, mag * 3));


const eventStyles = {
	earthquake: { baseColor: "bg-rose-600", emoji: "🌋" },
	wildfire: { baseColor: "bg-orange-500", emoji: "🔥", text: "MKB...AAG" },
	volcano: { baseColor: "bg-red-700", emoji: "🌋" },
	storm: { baseColor: "bg-blue-500", emoji: "🌪️" },
	flood: { baseColor: "bg-cyan-600", emoji: "🌊" },
	default: { baseColor: "bg-green-500", emoji: "📍" },
};

export const createEventIcon = (eventType, mag = 0, severity = "default") => {
	const { baseColor, emoji, text } = eventStyles[eventType] || eventStyles.default;
	const size = getSizeByMagnitude(mag);
	const colorClass = getColorBySeverity(severity);

	return L.divIcon({
		className: "",
		html: `
      <div class="relative flex items-center justify-center"
           style="width:${size}px; height:${size}px;">
        <span class="absolute w-full h-full ${baseColor} rounded-full animate-ping opacity-70"></span>
        <span class="relative text-xs ${colorClass} rounded-full shadow-md flex items-center justify-center"
              style="width:${size / 2}px; height:${size / 2}px;">
          ${emoji} ${text ? text : ""}
        </span>
      </div>
    `,
		iconSize: [size, size],
		iconAnchor: [size / 2, size / 2],
	});
};
