import { useState } from "react";
import useEditorStore from "../stores/useEditorStore";
import PropertyEditor from "./PropertyEditor";

const SectionEditor = () => {
	const { activeSection, getCurrentSection, updateSectionProperty } =
		useEditorStore();

	const section = getCurrentSection();
	const [expanded, setExpanded] = useState({});

	if (!activeSection || !section) {
		return (
			<div className="card bg-base-100 shadow-xl">
				<div className="card-body">
					<h2 className="card-title">Section Editor</h2>
					<p className="text-gray-500">Select a section to edit</p>
				</div>
			</div>
		);
	}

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

			if (typeof value === "object" && value !== null) {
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
						updateSectionProperty(activeSection, currentPath, newValue)
					}
					path={currentPath}
				/>
			);
		});
	};

	return (
		<div className="card bg-base-100 shadow-xl">
			<div className="card-body">
				<div className="flex justify-between items-center">
					<h2 className="card-title">
						Section: {section.name}
						{section.hidden === "true" && (
							<span className="badge badge-warning ml-2">Hidden</span>
						)}
					</h2>
					<div className="badge badge-info">{section.type}</div>
				</div>

				<div className="space-y-4 mt-4">
					{/* Basic Properties */}
					<div className="form-control">
						<label className="label">
							<span className="label-text">Section Name</span>
						</label>
						<input
							type="text"
							className="input input-bordered"
							value={section.name || ""}
							onChange={(e) =>
								updateSectionProperty(activeSection, "name", e.target.value)
							}
						/>
					</div>

					<div className="form-control">
						<label className="label cursor-pointer">
							<span className="label-text">Hidden</span>
							<input
								type="checkbox"
								className="toggle toggle-primary"
								checked={section.hidden === "true"}
								onChange={(e) =>
									updateSectionProperty(
										activeSection,
										"hidden",
										e.target.checked ? "true" : "false"
									)
								}
							/>
						</label>
					</div>

					{/* Settings */}
					<div className="divider">Settings</div>
					<div className="space-y-2">{renderSettings(section.settings)}</div>
				</div>
			</div>
		</div>
	);
};

export default SectionEditor;
