import { useState, useEffect, useRef } from "react";
import useEditorStore from "../stores/useEditorStore";
import { X, Save, Eye, Type, Palette } from "lucide-react";

const EditModal = ({ sectionId, blockId, isOpen, onClose }) => {
	const {
		getSection,
		getBlock,
		updateSectionBackground,
		updateBlockText,
		updateBlockColor,
	} = useEditorStore();

	const section = getSection(sectionId);
	const block = blockId ? getBlock(sectionId, blockId) : null;

	const [localText, setLocalText] = useState("");
	const [localBgColor, setLocalBgColor] = useState("#ffffff");
	const [localTextColor, setLocalTextColor] = useState("#000000");
	const [localBtnColor, setLocalBtnColor] = useState("#717400");
	const [activeTab, setActiveTab] = useState("text");
	const modalRef = useRef(null);

	// Close modal on Escape key
	useEffect(() => {
		const handleEscape = (e) => {
			if (e.key === "Escape" && isOpen) {
				onClose();
			}
		};

		window.addEventListener("keydown", handleEscape);
		return () => window.removeEventListener("keydown", handleEscape);
	}, [isOpen, onClose]);

	// Focus trap for accessibility
	useEffect(() => {
		if (isOpen && modalRef.current) {
			const focusableElements = modalRef.current.querySelectorAll(
				'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
			);
			const firstElement = focusableElements[0];
			const lastElement = focusableElements[focusableElements.length - 1];

			if (firstElement) firstElement.focus();

			const handleTab = (e) => {
				if (e.key === "Tab") {
					if (e.shiftKey) {
						if (document.activeElement === firstElement) {
							lastElement.focus();
							e.preventDefault();
						}
					} else {
						if (document.activeElement === lastElement) {
							firstElement.focus();
							e.preventDefault();
						}
					}
				}
			};

			modalRef.current.addEventListener("keydown", handleTab);
			return () => modalRef.current?.removeEventListener("keydown", handleTab);
		}
	}, [isOpen]);

	useEffect(() => {
		if (block) {
			setLocalText(block.settings?.text || "");
			setLocalTextColor(block.settings?.color_body || "#000000");
			setLocalBtnColor(block.settings?.btn_background_color || "#717400");
			setActiveTab("text");
		} else if (section) {
			setLocalBgColor(section.settings?.background_color || "#ffffff");
		}
	}, [section, block]);

	const handleSave = () => {
		if (block) {
			if (activeTab === "text") {
				updateBlockText(sectionId, blockId, localText);
			} else if (activeTab === "colors") {
				updateBlockColor(sectionId, blockId, "color_body", localTextColor);
				if (block.settings?.btn_background_color) {
					updateBlockColor(
						sectionId,
						blockId,
						"btn_background_color",
						localBtnColor
					);
				}
			}
		} else if (section) {
			updateSectionBackground(sectionId, localBgColor);
		}
		onClose();
	};

	const handleBackdropClick = (e) => {
		if (e.target === e.currentTarget) {
			onClose();
		}
	};

	if (!isOpen || !section) return null;

	const isEditingBlock = Boolean(block);
	const title = isEditingBlock
		? `Edit ${block.name || block.type}`
		: `Edit ${section.name}`;

	// Common color presets
	const colorPresets = [
		{ name: "Primary Green", value: "#717400" },
		{ name: "Dark Teal", value: "#39695d" },
		{ name: "Blue", value: "#0072EF" },
		{ name: "Red", value: "#c54e45" },
		{ name: "Black", value: "#000000" },
		{ name: "White", value: "#ffffff" },
		{ name: "Light Gray", value: "#f3f4f6" },
		{ name: "Light Blue", value: "#c7dbe2" },
		{ name: "Peach", value: "#fdf5f3" },
		{ name: "Orange", value: "#eea83b" },
	];

	// Quick action buttons
	const quickActions = [
		{ label: "Bold", html: "<strong>Bold Text</strong>" },
		{ label: "Italic", html: "<em>Italic Text</em>" },
		{ label: "Heading 1", html: "<h1>Heading 1</h1>" },
		{ label: "Heading 2", html: "<h2>Heading 2</h2>" },
		{ label: "Paragraph", html: "<p>Paragraph text</p>" },
		{ label: "List", html: "<ul><li>List item</li></ul>" },
	];

	return (
		<div
			className={`modal ${isOpen ? "modal-open" : ""}`}
			onClick={handleBackdropClick}
			role="dialog"
			aria-modal="true"
			aria-labelledby="modal-title">
			<div
				ref={modalRef}
				className="modal-box max-w-4xl p-0 overflow-hidden bg-base-100 transform transition-all duration-300 scale-95"
				style={{ maxHeight: "90vh" }}>
				{/* Modal Header */}
				<div className="sticky top-0 z-10 bg-base-100 border-b border-base-300 px-6 py-4">
					<div className="flex items-center justify-between">
						<div>
							<h2
								id="modal-title"
								className="text-2xl font-bold flex items-center gap-2">
								{isEditingBlock && block.type === "text" && <Type size={24} />}
								{isEditingBlock && block.type === "cta" && (
									<Palette size={24} />
								)}
								{title}
							</h2>
							<p className="text-sm text-base-content/60 mt-1">
								{isEditingBlock
									? `Section: ${section.name} • Type: ${block.type}`
									: `Edit section background color`}
							</p>
						</div>
						<button
							onClick={onClose}
							className="btn btn-circle btn-sm btn-ghost"
							aria-label="Close modal">
							<X size={20} />
						</button>
					</div>
				</div>

				{/* Modal Content - Scrollable */}
				<div
					className="p-6 overflow-y-auto"
					style={{ maxHeight: "calc(90vh - 140px)" }}>
					{isEditingBlock ? (
						<div className="space-y-6">
							{/* Tabs */}
							<div className="tabs tabs-boxed tabs-lg bg-base-200">
								<button
									className={`tab flex items-center gap-2 ${
										activeTab === "text" ? "tab-active" : ""
									}`}
									onClick={() => setActiveTab("text")}>
									<Type size={18} />
									Text Content
								</button>
								<button
									className={`tab flex items-center gap-2 ${
										activeTab === "colors" ? "tab-active" : ""
									}`}
									onClick={() => setActiveTab("colors")}>
									<Palette size={18} />
									Colors
								</button>
								<button
									className={`tab flex items-center gap-2 ${
										activeTab === "preview" ? "tab-active" : ""
									}`}
									onClick={() => setActiveTab("preview")}>
									<Eye size={18} />
									Preview
								</button>
							</div>

							{/* Text Editor */}
							{activeTab === "text" && (
								<div className="space-y-4">
									{/* Quick Actions */}
									<div className="bg-base-200 rounded-lg p-4">
										<label className="label">
											<span className="label-text font-medium">
												Quick Formatting
											</span>
										</label>
										<div className="flex flex-wrap gap-2">
											{quickActions.map((action, index) => (
												<button
													key={index}
													onClick={() => {
														const textarea =
															document.querySelector(".text-editor");
														const start = textarea.selectionStart;
														const end = textarea.selectionEnd;
														const selectedText = localText.substring(
															start,
															end
														);
														const newText =
															localText.substring(0, start) +
															action.html.replace(
																"Text",
																selectedText || "Text"
															) +
															localText.substring(end);
														setLocalText(newText);
													}}
													className="btn btn-sm btn-outline">
													{action.label}
												</button>
											))}
										</div>
									</div>

									{/* Text Editor */}
									<div className="form-control">
										<label className="label">
											<span className="label-text font-medium">
												HTML Content
											</span>
											<span className="label-text-alt">
												Supports basic HTML tags
											</span>
										</label>
										<div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
											<div>
												<textarea
													className="textarea textarea-bordered h-64 w-full font-mono text-sm text-editor"
													value={localText}
													onChange={(e) => setLocalText(e.target.value)}
													placeholder="<h1>Your Heading</h1>
<p>Your paragraph text here...</p>"
												/>
											</div>
											<div className="bg-base-100 border rounded-lg p-4 overflow-auto">
												<div className="text-sm text-base-content/60 mb-2">
													Live Preview:
												</div>
												<div
													className="prose prose-sm max-w-none"
													dangerouslySetInnerHTML={{
														__html:
															localText ||
															'<p class="text-base-content/40">Preview will appear here...</p>',
													}}
												/>
											</div>
										</div>
									</div>
								</div>
							)}

							{/* Color Editor */}
							{activeTab === "colors" && (
								<div className="space-y-6">
									{/* Text Color */}
									<div className="card bg-base-200">
										<div className="card-body p-4">
											<label className="label">
												<span className="label-text font-medium">
													Text Color
												</span>
											</label>
											<div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
												<div className="flex items-center gap-4">
													<div className="relative">
														<input
															type="color"
															value={localTextColor}
															onChange={(e) =>
																setLocalTextColor(e.target.value)
															}
															className="w-16 h-16 cursor-pointer rounded-lg border-2 border-base-300"
															aria-label="Text color picker"
														/>
														<div
															className="absolute inset-0 rounded-lg border-4 border-base-100 pointer-events-none"
															style={{
																boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.1)",
															}}
														/>
													</div>
													<div className="form-control flex-1">
														<div className="label">
															<span className="label-text-alt">HEX Color</span>
														</div>
														<input
															type="text"
															value={localTextColor}
															onChange={(e) =>
																setLocalTextColor(e.target.value)
															}
															className="input input-bordered font-mono"
															placeholder="#000000"
														/>
													</div>
												</div>
												<div className="flex-1">
													<div className="label">
														<span className="label-text-alt">Preview</span>
													</div>
													<div
														className="p-3 rounded-lg bg-base-100 border"
														style={{ color: localTextColor }}>
														This is how your text will look
													</div>
												</div>
											</div>
										</div>
									</div>

									{/* Button Color (if applicable) */}
									{block.settings?.btn_background_color && (
										<div className="card bg-base-200">
											<div className="card-body p-4">
												<label className="label">
													<span className="label-text font-medium">
														Button Color
													</span>
												</label>
												<div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
													<div className="flex items-center gap-4">
														<div className="relative">
															<input
																type="color"
																value={localBtnColor}
																onChange={(e) =>
																	setLocalBtnColor(e.target.value)
																}
																className="w-16 h-16 cursor-pointer rounded-lg border-2 border-base-300"
																aria-label="Button color picker"
															/>
															<div
																className="absolute inset-0 rounded-lg border-4 border-base-100 pointer-events-none"
																style={{
																	boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.1)",
																}}
															/>
														</div>
														<div className="form-control flex-1">
															<div className="label">
																<span className="label-text-alt">
																	HEX Color
																</span>
															</div>
															<input
																type="text"
																value={localBtnColor}
																onChange={(e) =>
																	setLocalBtnColor(e.target.value)
																}
																className="input input-bordered font-mono"
																placeholder="#717400"
															/>
														</div>
													</div>
													<div className="flex-1">
														<div className="label">
															<span className="label-text-alt">Preview</span>
														</div>
														<button
															className="btn btn-lg min-w-[120px]"
															style={{
																backgroundColor: localBtnColor,
																color: "#ffffff",
																borderRadius: block.settings.btn_border_radius
																	? `${block.settings.btn_border_radius}px`
																	: undefined,
															}}>
															{block.settings.btn_text || "Button"}
														</button>
													</div>
												</div>
											</div>
										</div>
									)}

									{/* Color Presets */}
									<div className="card bg-base-200">
										<div className="card-body p-4">
											<label className="label">
												<span className="label-text font-medium">
													Color Presets
												</span>
											</label>
											<div className="grid grid-cols-5 lg:grid-cols-10 gap-2">
												{colorPresets.map((color) => (
													<button
														key={color.value}
														className="group relative w-10 h-10 rounded-lg border-2 border-base-300 transition-transform hover:scale-110 focus:scale-110 focus:outline-none focus:ring-2 focus:ring-primary"
														style={{ backgroundColor: color.value }}
														onClick={() => {
															if (block.settings?.btn_background_color) {
																setLocalBtnColor(color.value);
															} else {
																setLocalTextColor(color.value);
															}
														}}
														aria-label={`Select ${color.name} color`}
														title={`${color.name}: ${color.value}`}>
														<div className="absolute inset-0 rounded-lg border-2 border-base-100 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity" />
													</button>
												))}
											</div>
										</div>
									</div>
								</div>
							)}

							{/* Preview Tab */}
							{activeTab === "preview" && (
								<div className="card bg-base-100 border-2 border-dashed border-base-300">
									<div className="card-body">
										<div className="flex items-center justify-between mb-4">
											<h3 className="font-medium">Live Preview</h3>
											<div className="text-sm text-base-content/60">
												{block.type === "text" ? "Text Block" : "Button"}
											</div>
										</div>
										<div className="p-6 rounded-lg bg-base-200">
											<div
												className="prose max-w-none"
												dangerouslySetInnerHTML={{
													__html:
														localText ||
														"<p>Your content will appear here...</p>",
												}}
												style={{ color: localTextColor }}
											/>
											{block.settings?.btn_background_color && (
												<div className="mt-6 text-center">
													<button
														className="btn btn-lg"
														style={{
															backgroundColor: localBtnColor,
															color: "#ffffff",
															borderRadius: block.settings.btn_border_radius
																? `${block.settings.btn_border_radius}px`
																: undefined,
														}}>
														{block.settings.btn_text || "Call to Action"}
													</button>
												</div>
											)}
										</div>
									</div>
								</div>
							)}
						</div>
					) : (
						// Section Background Color Editor
						<div className="space-y-6">
							<div className="card bg-base-200">
								<div className="card-body">
									<label className="label">
										<span className="label-text font-medium">
											Section Background Color
										</span>
										<span className="label-text-alt">
											This color will be applied to the entire section
										</span>
									</label>
									<div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center">
										<div className="flex-1">
											<div className="flex items-center gap-4">
												<div className="relative">
													<input
														type="color"
														value={localBgColor}
														onChange={(e) => setLocalBgColor(e.target.value)}
														className="w-20 h-20 cursor-pointer rounded-lg border-2 border-base-300"
														aria-label="Background color picker"
													/>
													<div
														className="absolute inset-0 rounded-lg border-4 border-base-100 pointer-events-none"
														style={{
															boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.1)",
														}}
													/>
												</div>
												<div className="form-control flex-1">
													<div className="label">
														<span className="label-text-alt">HEX Color</span>
													</div>
													<input
														type="text"
														value={localBgColor}
														onChange={(e) => setLocalBgColor(e.target.value)}
														className="input input-bordered input-lg font-mono"
														placeholder="#ffffff"
													/>
												</div>
											</div>
										</div>
										<div className="flex-1">
											<div className="label">
												<span className="label-text-alt">Preview</span>
											</div>
											<div
												className="h-20 rounded-lg border-2 border-base-300 flex items-center justify-center"
												style={{ backgroundColor: localBgColor }}>
												<span
													className="font-medium px-4 py-2 rounded"
													style={{
														backgroundColor: "rgba(255,255,255,0.2)",
														backdropFilter: "blur(10px)",
													}}>
													Section Preview
												</span>
											</div>
										</div>
									</div>
								</div>
							</div>

							{/* Color Presets for Section */}
							<div className="card bg-base-200">
								<div className="card-body">
									<label className="label">
										<span className="label-text font-medium">
											Recommended Colors
										</span>
									</label>
									<div className="grid grid-cols-5 lg:grid-cols-10 gap-2">
										{colorPresets.map((color) => (
											<button
												key={color.value}
												className="group relative w-10 h-10 rounded-lg border-2 border-base-300 transition-transform hover:scale-110 focus:scale-110 focus:outline-none focus:ring-2 focus:ring-primary"
												style={{ backgroundColor: color.value }}
												onClick={() => setLocalBgColor(color.value)}
												aria-label={`Select ${color.name} background color`}
												title={`${color.name}: ${color.value}`}>
												<div className="absolute inset-0 rounded-lg border-2 border-base-100 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity" />
											</button>
										))}
									</div>
								</div>
							</div>
						</div>
					)}
				</div>

				{/* Modal Footer */}
				<div className="sticky bottom-0 z-10 bg-base-100 border-t border-base-300 px-6 py-4">
					<div className="flex items-center justify-between">
						<div className="text-sm text-base-content/60">
							Changes are saved automatically when you close
						</div>
						<div className="flex gap-2">
							<button
								onClick={onClose}
								className="btn btn-outline"
								aria-label="Cancel changes">
								Cancel
							</button>
							<button
								onClick={handleSave}
								className="btn btn-primary gap-2"
								aria-label="Save changes">
								<Save size={18} />
								Save Changes
							</button>
						</div>
					</div>
				</div>
			</div>

			{/* Backdrop */}
			<div
				className="modal-backdrop bg-black/50 backdrop-blur-sm transition-opacity duration-300"
				onClick={onClose}
				aria-hidden="true"
			/>
		</div>
	);
};

export default EditModal;
