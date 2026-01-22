import { useState, useEffect } from "react";
import useEditorStore from "../stores/useEditorStore";
import {
	X,
	Save,
	Type,
	Palette,
	Settings,
	Layout,
	Image as ImageIcon,
	Square,
} from "lucide-react";

const EditModal = ({ sectionId, blockId, editType, isOpen, onClose }) => {
	const { getSection, getBlock, updateSection, updateBlock } = useEditorStore();

	const section = getSection(sectionId);
	const block = blockId ? getBlock(sectionId, blockId) : null;

	const [activeTab, setActiveTab] = useState("content");
	const [formData, setFormData] = useState({});

	// Initialize form data
	useEffect(() => {
		if (editType === "section" && section) {
			const sectionData = {
				name: section.name || "",
				background_color: section.settings?.background_color || "#ffffff",
				padding_top: section.settings?.padding_desktop?.top || "",
				padding_bottom: section.settings?.padding_desktop?.bottom || "",
				padding_left: section.settings?.padding_desktop?.left || "",
				padding_right: section.settings?.padding_desktop?.right || "",
			};
			// eslint-disable-next-line react-hooks/set-state-in-effect
			setFormData(sectionData);
			setActiveTab("layout");
		} else if (editType === "block" && block) {
			const blockData = {
				name: block.name || "",
				text: block.settings?.text || "",
				color_body: block.settings?.color_body || "#000000",
				background_color: block.settings?.background_color || "",
				border_width: block.settings?.border_width || "",
				border_color: block.settings?.border_color || "",
				border_radius: block.settings?.border_radius || "",
				padding_top: block.settings?.padding_desktop?.top || "",
				padding_bottom: block.settings?.padding_desktop?.bottom || "",
				margin_top: block.settings?.margin_desktop?.top || "",
				margin_bottom: block.settings?.margin_desktop?.bottom || "",
				btn_text: block.settings?.btn_text || "",
				btn_background_color: block.settings?.btn_background_color || "#717400",
				btn_text_color: block.settings?.btn_text_color || "#ffffff",
				btn_border_radius: block.settings?.btn_border_radius || "",
			};
			setFormData(blockData);
			setActiveTab(block.type === "text" ? "content" : "settings");
		}
	}, [section, block, editType]);

	const handleInputChange = (field, value) => {
		setFormData((prev) => ({ ...prev, [field]: value }));
	};

	const handleSave = () => {
		if (editType === "section") {
			const updates = {
				name: formData.name,
				"settings.background_color": formData.background_color,
				"settings.padding_desktop.top": formData.padding_top,
				"settings.padding_desktop.bottom": formData.padding_bottom,
				"settings.padding_desktop.left": formData.padding_left,
				"settings.padding_desktop.right": formData.padding_right,
			};
			updateSection(sectionId, updates);
		} else if (editType === "block") {
			const updates = {
				name: formData.name,
				"settings.text": formData.text,
				"settings.color_body": formData.color_body,
				"settings.background_color": formData.background_color,
				"settings.border_width": formData.border_width,
				"settings.border_color": formData.border_color,
				"settings.border_radius": formData.border_radius,
				"settings.padding_desktop.top": formData.padding_top,
				"settings.padding_desktop.bottom": formData.padding_bottom,
				"settings.margin_desktop.top": formData.margin_top,
				"settings.margin_desktop.bottom": formData.margin_bottom,
				"settings.btn_text": formData.btn_text,
				"settings.btn_background_color": formData.btn_background_color,
				"settings.btn_text_color": formData.btn_text_color,
				"settings.btn_border_radius": formData.btn_border_radius,
			};
			updateBlock(sectionId, blockId, updates);
		}
		onClose();
	};

	if (!isOpen || !section) return null;

	const title =
		editType === "section"
			? `Edit Section: ${section.name}`
			: `Edit ${block?.type} Block`;

	const renderSectionEditor = () => (
		<div className="space-y-6">
			{/* Section Info */}
			<div className="card bg-base-200">
				<div className="card-body">
					<div className="form-control">
						<label className="label">
							<span className="label-text font-medium">Section Name</span>
						</label>
						<input
							type="text"
							className="input input-bordered"
							value={formData.name}
							onChange={(e) => handleInputChange("name", e.target.value)}
						/>
					</div>
				</div>
			</div>

			{/* Layout Settings */}
			{activeTab === "layout" && (
				<div className="space-y-4">
					<div className="card bg-base-200">
						<div className="card-body">
							<div className="flex items-center gap-2 mb-4">
								<Palette size={20} />
								<span className="font-medium">Background Color</span>
							</div>
							<div className="flex items-center gap-4">
								<input
									type="color"
									value={formData.background_color}
									onChange={(e) =>
										handleInputChange("background_color", e.target.value)
									}
									className="w-12 h-12 cursor-pointer rounded"
								/>
								<input
									type="text"
									value={formData.background_color}
									onChange={(e) =>
										handleInputChange("background_color", e.target.value)
									}
									className="input input-bordered flex-1 font-mono"
								/>
							</div>
						</div>
					</div>

					<div className="card bg-base-200">
						<div className="card-body">
							<div className="flex items-center gap-2 mb-4">
								<Layout size={20} />
								<span className="font-medium">Padding</span>
							</div>
							<div className="grid grid-cols-2 gap-4">
								<div className="form-control">
									<label className="label">
										<span className="label-text">Top</span>
									</label>
									<div className="flex items-center gap-2">
										<input
											type="number"
											className="input input-bordered w-full"
											value={formData.padding_top}
											onChange={(e) =>
												handleInputChange("padding_top", e.target.value)
											}
											placeholder="px"
										/>
									</div>
								</div>
								<div className="form-control">
									<label className="label">
										<span className="label-text">Bottom</span>
									</label>
									<input
										type="number"
										className="input input-bordered w-full"
										value={formData.padding_bottom}
										onChange={(e) =>
											handleInputChange("padding_bottom", e.target.value)
										}
										placeholder="px"
									/>
								</div>
								<div className="form-control">
									<label className="label">
										<span className="label-text">Left</span>
									</label>
									<input
										type="number"
										className="input input-bordered w-full"
										value={formData.padding_left}
										onChange={(e) =>
											handleInputChange("padding_left", e.target.value)
										}
										placeholder="px"
									/>
								</div>
								<div className="form-control">
									<label className="label">
										<span className="label-text">Right</span>
									</label>
									<input
										type="number"
										className="input input-bordered w-full"
										value={formData.padding_right}
										onChange={(e) =>
											handleInputChange("padding_right", e.target.value)
										}
										placeholder="px"
									/>
								</div>
							</div>
						</div>
					</div>
				</div>
			)}
		</div>
	);

	const renderBlockEditor = () => {
		if (!block) return null;

		return (
			<div className="space-y-6">
				{/* Block Info */}
				<div className="card bg-base-200">
					<div className="card-body">
						<div className="form-control">
							<label className="label">
								<span className="label-text font-medium">Block Name</span>
							</label>
							<input
								type="text"
								className="input input-bordered"
								value={formData.name}
								onChange={(e) => handleInputChange("name", e.target.value)}
								placeholder="Enter block name"
							/>
						</div>
					</div>
				</div>

				{/* Tabs */}
				<div className="tabs tabs-boxed">
					{block.type === "text" && (
						<button
							className={`tab ${activeTab === "content" ? "tab-active" : ""}`}
							onClick={() => setActiveTab("content")}>
							<Type size={16} />
							Content
						</button>
					)}
					<button
						className={`tab ${activeTab === "settings" ? "tab-active" : ""}`}
						onClick={() => setActiveTab("settings")}>
						<Settings size={16} />
						Settings
					</button>
					<button
						className={`tab ${activeTab === "layout" ? "tab-active" : ""}`}
						onClick={() => setActiveTab("layout")}>
						<Layout size={16} />
						Layout
					</button>
				</div>

				{/* Content Tab */}
				{activeTab === "content" && block.type === "text" && (
					<div className="card bg-base-200">
						<div className="card-body">
							<div className="form-control">
								<label className="label">
									<span className="label-text font-medium">Text Content</span>
								</label>
								<textarea
									className="textarea textarea-bordered h-64 font-mono"
									value={formData.text}
									onChange={(e) => handleInputChange("text", e.target.value)}
									placeholder="Enter your text content..."
								/>
							</div>
						</div>
					</div>
				)}

				{/* Settings Tab */}
				{activeTab === "settings" && (
					<div className="space-y-4">
						{/* CTA Button Settings */}
						{block.type === "cta" && (
							<div className="card bg-base-200">
								<div className="card-body">
									<div className="form-control">
										<label className="label">
											<span className="label-text font-medium">
												Button Text
											</span>
										</label>
										<input
											type="text"
											className="input input-bordered"
											value={formData.btn_text}
											onChange={(e) =>
												handleInputChange("btn_text", e.target.value)
											}
											placeholder="Call to Action"
										/>
									</div>
									<div className="grid grid-cols-2 gap-4 mt-4">
										<div className="form-control">
											<label className="label">
												<span className="label-text">Button Color</span>
											</label>
											<div className="flex items-center gap-2">
												<input
													type="color"
													value={formData.btn_background_color}
													onChange={(e) =>
														handleInputChange(
															"btn_background_color",
															e.target.value
														)
													}
													className="w-8 h-8 cursor-pointer"
												/>
												<input
													type="text"
													className="input input-bordered flex-1"
													value={formData.btn_background_color}
													onChange={(e) =>
														handleInputChange(
															"btn_background_color",
															e.target.value
														)
													}
												/>
											</div>
										</div>
										<div className="form-control">
											<label className="label">
												<span className="label-text">Text Color</span>
											</label>
											<div className="flex items-center gap-2">
												<input
													type="color"
													value={formData.btn_text_color}
													onChange={(e) =>
														handleInputChange("btn_text_color", e.target.value)
													}
													className="w-8 h-8 cursor-pointer"
												/>
												<input
													type="text"
													className="input input-bordered flex-1"
													value={formData.btn_text_color}
													onChange={(e) =>
														handleInputChange("btn_text_color", e.target.value)
													}
												/>
											</div>
										</div>
									</div>
									<div className="form-control mt-4">
										<label className="label">
											<span className="label-text">Border Radius</span>
										</label>
										<input
											type="number"
											className="input input-bordered"
											value={formData.btn_border_radius}
											onChange={(e) =>
												handleInputChange("btn_border_radius", e.target.value)
											}
											placeholder="px"
										/>
									</div>
								</div>
							</div>
						)}

						{/* Colors */}
						<div className="card bg-base-200">
							<div className="card-body">
								<div className="flex items-center gap-2 mb-4">
									<Palette size={20} />
									<span className="font-medium">Colors</span>
								</div>
								<div className="grid grid-cols-2 gap-4">
									<div className="form-control">
										<label className="label">
											<span className="label-text">Text Color</span>
										</label>
										<div className="flex items-center gap-2">
											<input
												type="color"
												value={formData.color_body}
												onChange={(e) =>
													handleInputChange("color_body", e.target.value)
												}
												className="w-8 h-8 cursor-pointer"
											/>
											<input
												type="text"
												className="input input-bordered flex-1"
												value={formData.color_body}
												onChange={(e) =>
													handleInputChange("color_body", e.target.value)
												}
											/>
										</div>
									</div>
									<div className="form-control">
										<label className="label">
											<span className="label-text">Background</span>
										</label>
										<div className="flex items-center gap-2">
											<input
												type="color"
												value={formData.background_color}
												onChange={(e) =>
													handleInputChange("background_color", e.target.value)
												}
												className="w-8 h-8 cursor-pointer"
											/>
											<input
												type="text"
												className="input input-bordered flex-1"
												value={formData.background_color}
												onChange={(e) =>
													handleInputChange("background_color", e.target.value)
												}
											/>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				)}

				{/* Layout Tab */}
				{activeTab === "layout" && (
					<div className="space-y-4">
						{/* Borders */}
						<div className="card bg-base-200">
							<div className="card-body">
								<div className="flex items-center gap-2 mb-4">
									<Square size={20} />
									<span className="font-medium">Borders</span>
								</div>
								<div className="grid grid-cols-3 gap-4">
									<div className="form-control">
										<label className="label">
											<span className="label-text">Width</span>
										</label>
										<input
											type="number"
											className="input input-bordered"
											value={formData.border_width}
											onChange={(e) =>
												handleInputChange("border_width", e.target.value)
											}
											placeholder="px"
										/>
									</div>
									<div className="form-control">
										<label className="label">
											<span className="label-text">Color</span>
										</label>
										<input
											type="color"
											value={formData.border_color}
											onChange={(e) =>
												handleInputChange("border_color", e.target.value)
											}
											className="w-full h-10 cursor-pointer"
										/>
									</div>
									<div className="form-control">
										<label className="label">
											<span className="label-text">Radius</span>
										</label>
										<input
											type="number"
											className="input input-bordered"
											value={formData.border_radius}
											onChange={(e) =>
												handleInputChange("border_radius", e.target.value)
											}
											placeholder="px"
										/>
									</div>
								</div>
							</div>
						</div>

						{/* Spacing */}
						<div className="card bg-base-200">
							<div className="card-body">
								<div className="flex items-center gap-2 mb-4">
									<Layout size={20} />
									<span className="font-medium">Spacing</span>
								</div>
								<div className="grid grid-cols-2 gap-4">
									<div className="form-control">
										<label className="label">
											<span className="label-text">Padding Top</span>
										</label>
										<input
											type="number"
											className="input input-bordered"
											value={formData.padding_top}
											onChange={(e) =>
												handleInputChange("padding_top", e.target.value)
											}
											placeholder="px"
										/>
									</div>
									<div className="form-control">
										<label className="label">
											<span className="label-text">Padding Bottom</span>
										</label>
										<input
											type="number"
											className="input input-bordered"
											value={formData.padding_bottom}
											onChange={(e) =>
												handleInputChange("padding_bottom", e.target.value)
											}
											placeholder="px"
										/>
									</div>
									<div className="form-control">
										<label className="label">
											<span className="label-text">Margin Top</span>
										</label>
										<input
											type="number"
											className="input input-bordered"
											value={formData.margin_top}
											onChange={(e) =>
												handleInputChange("margin_top", e.target.value)
											}
											placeholder="px"
										/>
									</div>
									<div className="form-control">
										<label className="label">
											<span className="label-text">Margin Bottom</span>
										</label>
										<input
											type="number"
											className="input input-bordered"
											value={formData.margin_bottom}
											onChange={(e) =>
												handleInputChange("margin_bottom", e.target.value)
											}
											placeholder="px"
										/>
									</div>
								</div>
							</div>
						</div>
					</div>
				)}
			</div>
		);
	};

	return (
		<div className={`modal ${isOpen ? "modal-open" : ""}`}>
			<div className="modal-box max-w-3xl max-h-[90vh] overflow-hidden p-0">
				{/* Header */}
				<div className="sticky top-0 bg-base-100 border-b p-6">
					<div className="flex items-center justify-between">
						<div>
							<h2 className="text-2xl font-bold">{title}</h2>
							<p className="text-sm text-base-content/60 mt-1">
								{editType === "section"
									? "Section settings"
									: `${block?.type} block settings`}
							</p>
						</div>
						<button
							onClick={onClose}
							className="btn btn-circle btn-sm btn-ghost">
							<X size={20} />
						</button>
					</div>
				</div>

				{/* Content */}
				<div
					className="p-6 overflow-y-auto"
					style={{ maxHeight: "calc(90vh - 180px)" }}>
					{editType === "section" ? renderSectionEditor() : renderBlockEditor()}
				</div>

				{/* Footer */}
				<div className="sticky bottom-0 bg-base-100 border-t p-6">
					<div className="flex items-center justify-end gap-3">
						<button onClick={onClose} className="btn btn-outline">
							Cancel
						</button>
						<button onClick={handleSave} className="btn btn-primary gap-2">
							<Save size={18} />
							Save Changes
						</button>
					</div>
				</div>
			</div>
			<div className="modal-backdrop" onClick={onClose} />
		</div>
	);
};

export default EditModal;
