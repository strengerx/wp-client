import { useState } from "react";
import MapView from "./components/MapView";

export default function App() {
	const [filter, setFilter] = useState("live");

	return (
		<div>
			<div className="flex justify-center gap-3 py-3">
				{["live", "all", "recent"].map(f => (
					<button
						key={f}
						onClick={() => setFilter(f)}
						className={`px-3 py-1 rounded ${filter === f ? "bg-blue-600 text-white" : "bg-gray-200"}`}
					>
						{f.toUpperCase()}
					</button>
				))}
			</div>

			<MapView filter={filter} />
		</div>
	);
}
