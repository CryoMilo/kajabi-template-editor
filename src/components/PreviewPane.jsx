import { useState } from "react";
import useEditorStore from "../stores/useEditorStore";
import {
	Edit2,
	Image as ImageIcon,
	Video,
	Type,
	MousePointer,
} from "lucide-react";

const PreviewPane = ({ onEditClick }) => {
	const { getAllSections, isMobileView } = useEditorStore();
	const sections = getAllSections();
	const [hoveredSection, setHoveredSection] = useState(null);
	const [, setHoveredBlock] = useState(null);

	const renderSectionPreview = (section) => {
		const settings = section.settings || {};
		const blocks = section.blocks || {};

		return (
			<div
				key={section.id}
				className={`relative rounded-xl border-2 transition-all duration-200 mb-6 ${
					hoveredSection === section.id
						? "border-primary shadow-lg scale-[1.005]"
						: "border-gray-300 shadow"
				}`}
				style={{
					backgroundColor: settings.background_color || "transparent",
					backgroundImage:
						settings.bg_type === "image" && settings.bg_image
							? `url(${settings.bg_image})`
							: undefined,
					backgroundSize: "cover",
					backgroundPosition: settings.bg_position || "center",
					minHeight: "200px",
					padding: `${settings.padding_desktop?.top || 40}px 0`,
				}}
				onMouseEnter={() => setHoveredSection(section.id)}
				onMouseLeave={() => setHoveredSection(null)}>
				{/* Section Overlay Controls */}
				<div className="absolute top-4 right-4 z-20 flex gap-2 opacity-0 hover:opacity-100 transition-opacity">
					<button
						onClick={(e) => {
							e.stopPropagation();
							onEditClick(section.id);
						}}
						className="btn btn-sm btn-primary shadow-lg flex items-center gap-1">
						<Edit2 size={14} />
						Edit Background
					</button>
				</div>

				{/* Section Content */}
				<div className="p-6">
					<div className="grid grid-cols-1 md:grid-cols-12 gap-4">
						{section.block_order &&
							section.block_order.map((blockId) => {
								const block = blocks[blockId];
								if (!block) return null;

								return (
									<div
										key={blockId}
										className="relative"
										style={{
											gridColumn: `span ${block.settings?.width || 12}`,
										}}
										onMouseEnter={() => setHoveredBlock(blockId)}
										onMouseLeave={() => setHoveredBlock(null)}>
										{renderBlockPreview(block, section.id, blockId)}
									</div>
								);
							})}
					</div>
				</div>

				{/* Section Footer */}
				<div className="absolute bottom-4 left-4 text-xs text-gray-500 flex items-center gap-2">
					<div className="badge badge-sm badge-outline">{section.name}</div>
					<div className="badge badge-sm">{section.type}</div>
					<div className="badge badge-sm badge-primary">
						{Object.keys(blocks).length} blocks
					</div>
				</div>
			</div>
		);
	};

	const renderBlockPreview = (block, sectionId, blockId) => {
		const settings = block.settings || {};

		// Get appropriate icon for block type
		const getBlockIcon = () => {
			switch (block.type) {
				case "text":
					return <Type size={16} />;
				case "cta":
					return <MousePointer size={16} />;
				case "image":
					return <ImageIcon size={16} />;
				case "video":
					return <Video size={16} />;
				default:
					return <Edit2 size={16} />;
			}
		};

		const getBlockTypeName = () => {
			switch (block.type) {
				case "text":
					return "Text";
				case "cta":
					return "Button";
				case "image":
					return "Image";
				case "video":
					return "Video";
				default:
					return block.type;
			}
		};

		const renderContent = () => {
			switch (block.type) {
				case "text":
					return (
						<div className="min-h-[60px]">
							<div
								className="prose max-w-none"
								dangerouslySetInnerHTML={{
									__html:
										settings.text ||
										"<p class='text-gray-400 italic'>Empty text block - click to edit</p>",
								}}
								style={{
									color: settings.color_body || "#000000",
								}}
							/>
						</div>
					);

				case "cta":
					return (
						<div className="text-center py-2">
							<button
								className="btn btn-lg transform transition-transform hover:scale-105 active:scale-95"
								style={{
									backgroundColor: settings.btn_background_color || "#717400",
									color: settings.btn_text_color || "#ffffff",
									borderRadius: settings.btn_border_radius
										? `${settings.btn_border_radius}px`
										: undefined,
								}}>
								{settings.btn_text || "Call to Action"}
							</button>
						</div>
					);

				case "image":
					return (
						<div className="text-center">
							{settings.image ? (
								<div className="relative overflow-hidden rounded-lg">
									<img
										src={settings.image}
										alt={settings.image_alt || ""}
										className="mx-auto rounded-lg max-w-full transition-transform duration-300 hover:scale-105"
										style={{
											borderRadius: settings.image_border_radius
												? `${settings.image_border_radius}px`
												: undefined,
										}}
									/>
									{settings.image_caption && (
										<div className="mt-2 text-sm text-gray-600">
											{settings.image_caption}
										</div>
									)}
								</div>
							) : (
								<div className="w-full h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex flex-col items-center justify-center border-2 border-dashed border-gray-300">
									<ImageIcon size={48} className="text-gray-400 mb-2" />
									<span className="text-gray-500">Click to add image</span>
								</div>
							)}
						</div>
					);

				case "video":
					return (
						<div className="text-center">
							<div className="w-full h-48 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center relative overflow-hidden group">
								{settings.image ? (
									<>
										<img
											src={settings.image}
											alt="Video thumbnail"
											className="absolute inset-0 w-full h-full object-cover rounded-lg transition-transform duration-300 group-hover:scale-110"
										/>
										<div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300" />
									</>
								) : null}
								<div className="relative z-10">
									<div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white/30 transition-all duration-300 group-hover:scale-110">
										<div className="w-0 h-0 border-t-[14px] border-b-[14px] border-l-[24px] border-transparent border-l-white ml-2"></div>
									</div>
									{!settings.image && (
										<div className="mt-4 text-white/80">Click to add video</div>
									)}
								</div>
							</div>
						</div>
					);

				default:
					return (
						<div className="text-center p-4 border border-dashed border-gray-300 rounded-lg bg-gray-50">
							<div className="text-sm font-medium text-gray-700">
								{block.name || block.type}
							</div>
							<div className="text-xs text-gray-500 mt-1">
								{block.type} block - click to edit
							</div>
						</div>
					);
			}
		};

		return (
			<div className="group relative p-2">
				{/* Edit Overlay - Only shows on hover */}
				<div
					className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-200 rounded-lg z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer"
					onClick={(e) => {
						e.stopPropagation();
						onEditClick(sectionId, blockId);
					}}>
					<div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-200">
						<button className="btn btn-sm btn-primary shadow-lg flex items-center gap-2 min-w-[140px]">
							{getBlockIcon()}
							Edit {getBlockTypeName()}
						</button>
					</div>
				</div>

				{/* Block Content */}
				<div className="relative z-0 p-4 bg-white rounded-lg border border-gray-200 min-h-[100px] transition-all duration-200 group-hover:shadow-md">
					{/* Block Header */}
					<div className="absolute -top-2 left-4 z-20">
						<div className="badge badge-sm badge-outline bg-white flex items-center gap-1 px-2 py-1">
							{getBlockIcon()}
							<span className="text-xs font-medium">{getBlockTypeName()}</span>
						</div>
					</div>

					{/* Content Container */}
					<div className="mt-2">{renderContent()}</div>

					{/* Block Footer - Shows on hover */}
					<div className="absolute -bottom-2 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
						<div className="badge badge-xs badge-primary bg-primary/20 text-primary border-none">
							Width: {settings.width || 12}/12
						</div>
					</div>

					{/* Hover Border Effect */}
					<div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-primary/30 transition-all duration-200 pointer-events-none" />
				</div>

				{/* Click Instruction (only for empty blocks) */}
				{!settings.text && block.type === "text" && (
					<div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
						<div className="text-center bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg border border-primary/20 shadow-sm">
							<div className="text-sm text-primary font-medium flex items-center gap-2">
								<Edit2 size={14} />
								Click to add text
							</div>
						</div>
					</div>
				)}
			</div>
		);
	};

	return (
		<div className="relative">
			{/* Mobile/Desktop Toggle */}
			<div className="fixed top-20 right-4 z-50">
				<div className="flex flex-col items-center gap-2">
					<div className="text-xs font-medium text-gray-600 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
						{isMobileView ? "📱 Mobile View" : "🖥️ Desktop View"}
					</div>
					<label className="swap swap-flip">
						<input
							type="checkbox"
							checked={!isMobileView}
							onChange={(e) =>
								useEditorStore.getState().setMobileView(!e.target.checked)
							}
						/>
						<div className="swap-on">
							<div className="tooltip tooltip-left" data-tip="Switch to Mobile">
								<div className="w-14 h-10 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow duration-200 cursor-pointer">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										className="h-6 w-6"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor">
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
										/>
									</svg>
								</div>
							</div>
						</div>
						<div className="swap-off">
							<div
								className="tooltip tooltip-left"
								data-tip="Switch to Desktop">
								<div className="w-10 h-14 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow duration-200 cursor-pointer">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										className="h-6 w-6"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor">
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
										/>
									</svg>
								</div>
							</div>
						</div>
					</label>
				</div>
			</div>

			{/* Preview Container */}
			<div
				className={`bg-base-100 rounded-2xl shadow-2xl mx-auto overflow-auto border-8 border-gray-800 transition-all duration-300 ${
					isMobileView ? "max-w-[375px] shadow-2xl" : "max-w-full shadow-xl"
				}`}
				style={{
					minHeight: "80vh",
					boxShadow: isMobileView
						? "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
						: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
				}}>
				{/* Preview Content */}
				<div className="p-4 lg:p-8">
					{sections.length > 0 ? (
						sections.map((section) => renderSectionPreview(section))
					) : (
						<div className="text-center py-20">
							<div className="text-6xl mb-6 animate-bounce">🎨</div>
							<h3 className="text-2xl font-bold mb-4 text-gray-800">
								Welcome to Kajabi Editor
							</h3>
							<p className="text-gray-600 mb-8 max-w-md mx-auto">
								Import your Kajabi landing page JSON to start editing text and
								colors interactively. Hover over elements to see edit buttons.
							</p>
							<div className="flex flex-col sm:flex-row gap-4 justify-center">
								<button
									className="btn btn-primary btn-lg gap-2"
									onClick={() =>
										document.querySelector('input[type="file"]')?.click()
									}>
									<svg
										xmlns="http://www.w3.org/2000/svg"
										className="h-5 w-5"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor">
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
										/>
									</svg>
									Import JSON File
								</button>
								<button
									className="btn btn-outline btn-lg gap-2"
									onClick={() => {
										const input = document.querySelector(".json-textarea");
										if (input) input.focus();
									}}>
									<Type size={20} />
									Paste JSON Text
								</button>
							</div>
						</div>
					)}
				</div>
			</div>

			{/* Floating Action Button for Quick Edit */}
			{sections.length > 0 && (
				<div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
					<div className="bg-white/90 backdrop-blur-sm rounded-full shadow-xl px-4 py-2 flex items-center gap-4">
						<div className="flex items-center gap-2">
							<div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
							<span className="text-sm font-medium text-gray-700">
								Live Preview
							</span>
						</div>
						<div className="h-4 w-px bg-gray-300"></div>
						<div className="text-sm text-gray-500">
							Hover over any element to edit
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default PreviewPane;
