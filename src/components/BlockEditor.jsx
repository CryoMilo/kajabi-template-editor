import { useState } from "react";
import useEditorStore from "../stores/useEditorStore";
import PropertyEditor from "./PropertyEditor";

const BlockEditor = () => {
	const {
		activeSection,
		activeBlock,
		setActiveBlock,
		getCurrentSection,
		updateBlockProperty,
	} = useEditorStore();

	const section = getCurrentSection();
	const [expanded, setExpanded] = useState({});

	if (!activeSection || !section?.blocks) {
		return null;
	}

	const blocks = section.blocks;
	const currentBlock = activeBlock ? blocks[activeBlock] : null;

	const toggleExpand = (key) => {
		setExpanded((prev) => ({
			...prev,
			[key]: !prev[key],
		}));
	};

	const renderSettings = (settings, path = "settings") => {
		if (!settings) return null;

		return Object.entries(settings).map(([key, value]) => {
			const currentPath = `${path}.${key}`;

			if (
				typeof value === "object" &&
				value !== null &&
				!Array.isArray(value)
			) {
				return (
					<div key={key} className="collapse collapse-arrow">
						<input
							type="checkbox"
							checked={expanded[key]}
							onChange={() => toggleExpand(key)}
						/>
						<div className="collapse-title font-medium">{key}</div>
						<div className="collapse-content pl-4 border-l-2 border-gray-200">
							{renderSettings(value, currentPath)}
						</div>
					</div>
				);
			}

			return (
				<PropertyEditor
					key={key}
					label={key}
					value={value}
					onChange={(newValue) =>
						updateBlockProperty(
							activeSection,
							activeBlock,
							currentPath,
							newValue
						)
					}
					path={currentPath}
				/>
			);
		});
	};

	return (
		<div className="card bg-base-100 shadow-xl">
			<div className="card-body">
				<h2 className="card-title">Block Editor</h2>

				{/* Block Selector */}
				<div className="overflow-x-auto mb-4">
					<div className="flex gap-2 flex-wrap">
						{Object.entries(blocks).map(([id, block]) => (
							<button
								key={id}
								className={`btn btn-sm ${
									activeBlock === id ? "btn-primary" : "btn-outline"
								}`}
								onClick={() => setActiveBlock(id)}>
								{block.name || block.type}
								{block.hidden === "true" && (
									<span className="badge badge-xs ml-1">Hidden</span>
								)}
							</button>
						))}
					</div>
				</div>

				{/* Block Editor */}
				{currentBlock && (
					<div className="space-y-4">
						<div className="flex justify-between items-center">
							<h3 className="text-lg font-semibold">
								{currentBlock.name} ({currentBlock.type})
							</h3>
							{currentBlock.hidden === "true" && (
								<span className="badge badge-warning">Hidden</span>
							)}
						</div>

						<div className="form-control">
							<label className="label cursor-pointer">
								<span className="label-text">Hidden</span>
								<input
									type="checkbox"
									className="toggle toggle-primary"
									checked={currentBlock.hidden === "true"}
									onChange={(e) =>
										updateBlockProperty(
											activeSection,
											activeBlock,
											"hidden",
											e.target.checked ? "true" : "false"
										)
									}
								/>
							</label>
						</div>

						<div className="divider">Settings</div>
						<div className="space-y-2 max-h-96 overflow-y-auto p-2">
							{renderSettings(currentBlock.settings)}
						</div>
					</div>
				)}

				{!currentBlock && (
					<p className="text-gray-500 text-center py-4">
						Select a block to edit
					</p>
				)}
			</div>
		</div>
	);
};

export default BlockEditor;
