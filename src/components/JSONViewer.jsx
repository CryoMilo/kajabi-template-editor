import { useState } from "react";
import useEditorStore from "../stores/useEditorStore";

const JSONViewer = () => {
	const { getJsonString } = useEditorStore();
	const [isExpanded, setIsExpanded] = useState(false);

	const jsonString = getJsonString();

	return (
		<div className="card bg-base-100 shadow-xl">
			<div className="card-body">
				<div className="flex justify-between items-center mb-4">
					<h2 className="card-title">JSON Output</h2>
					<div className="flex gap-2">
						<button
							className="btn btn-sm"
							onClick={() => setIsExpanded(!isExpanded)}>
							{isExpanded ? "Collapse" : "Expand"}
						</button>
						<button
							className="btn btn-sm btn-outline"
							onClick={() => navigator.clipboard.writeText(jsonString)}>
							Copy
						</button>
					</div>
				</div>

				<div
					className={`bg-gray-900 text-gray-100 rounded-lg overflow-auto font-mono text-sm ${
						isExpanded ? "max-h-200" : "max-h-50"
					}`}>
					<pre className="p-4">{jsonString}</pre>
				</div>

				<div className="text-sm text-gray-500 mt-2">
					<p>
						Changes made in the editor are automatically reflected in this JSON.
					</p>
					<p>Copy this JSON and import it back into Kajabi.</p>
				</div>
			</div>
		</div>
	);
};

export default JSONViewer;
