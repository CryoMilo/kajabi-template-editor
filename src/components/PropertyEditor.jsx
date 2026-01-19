import { useState } from "react";

const PropertyEditor = ({ label, value, onChange, path }) => {
	const [isEditing, setIsEditing] = useState(false);
	const [tempValue, setTempValue] = useState(value);

	const handleSave = () => {
		onChange(tempValue);
		setIsEditing(false);
	};

	const handleCancel = () => {
		setTempValue(value);
		setIsEditing(false);
	};

	const isColor =
		label.toLowerCase().includes("color") ||
		path.toLowerCase().includes("color");
	const isSize =
		label.toLowerCase().includes("size") ||
		path.toLowerCase().includes("font_size");
	const isPaddingMargin =
		label.toLowerCase().includes("padding") ||
		label.toLowerCase().includes("margin") ||
		label.toLowerCase().includes("top") ||
		label.toLowerCase().includes("bottom") ||
		label.toLowerCase().includes("left") ||
		label.toLowerCase().includes("right");

	const renderValue = () => {
		if (isEditing) {
			return (
				<div className="flex items-center gap-2">
					{isColor ? (
						<>
							<input
								type="color"
								value={tempValue || "#000000"}
								onChange={(e) => setTempValue(e.target.value)}
								className="w-8 h-8"
							/>
							<input
								type="text"
								value={tempValue || ""}
								onChange={(e) => setTempValue(e.target.value)}
								className="input input-bordered input-sm flex-1"
								placeholder={label}
							/>
						</>
					) : (
						<input
							type={isSize || isPaddingMargin ? "text" : "text"}
							value={tempValue || ""}
							onChange={(e) => setTempValue(e.target.value)}
							className="input input-bordered input-sm flex-1"
							placeholder={label}
						/>
					)}
					<button onClick={handleSave} className="btn btn-success btn-xs">
						✓
					</button>
					<button onClick={handleCancel} className="btn btn-error btn-xs">
						✗
					</button>
				</div>
			);
		}

		return (
			<div
				className="flex justify-between items-center cursor-pointer group"
				onClick={() => {
					setTempValue(value);
					setIsEditing(true);
				}}>
				<div className="flex items-center gap-2">
					{isColor && value && (
						<div
							className="w-4 h-4 rounded border"
							style={{ backgroundColor: value }}
							title={value}
						/>
					)}
					<span className="text-sm">
						{typeof value === "string" || typeof value === "number"
							? String(value)
							: JSON.stringify(value)}
					</span>
					{!value && <span className="text-gray-400 italic">(empty)</span>}
				</div>
				<span className="text-gray-400 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
					Click to edit
				</span>
			</div>
		);
	};

	return (
		<div className="py-2 border-b border-gray-100 last:border-b-0">
			<div className="flex justify-between items-start mb-1">
				<label className="text-sm font-medium text-gray-700">{label}</label>
				<span className="text-xs text-gray-400 font-mono">
					{path.split(".").slice(-2).join(".")}
				</span>
			</div>
			{renderValue()}
		</div>
	);
};

export default PropertyEditor;
