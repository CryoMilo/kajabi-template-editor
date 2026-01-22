import useEditorStore from "../stores/useEditorStore";
import {
	Edit2,
	Image as ImageIcon,
	Settings,
	Layout,
	Smartphone,
	Monitor,
} from "lucide-react";

const PreviewPane = ({ onEditClick }) => {
	const { getAllSections, isMobileView, getContentOrder } = useEditorStore();
	const sections = getAllSections();
	const contentOrder = getContentOrder();

	// Order sections according to content_for_index
	const orderedSections = sections
		.filter((section) => contentOrder.includes(section.id))
		.sort((a, b) => contentOrder.indexOf(a.id) - contentOrder.indexOf(b.id));

	const getWidthClass = (width) => {
		const w = parseInt(width) || 12;
		// Return CSS grid column span class
		if (w <= 12) {
			return `col-span-${w}`;
		}
		return "col-span-12";
	};

	const renderSection = (section) => {
		const settings = section.settings || {};
		const blocks = section.blocks || {};

		// Get section styling
		const sectionStyle = {
			backgroundColor: settings.background_color || "transparent",
			backgroundImage:
				settings.bg_type === "image" && settings.bg_image
					? `url(${settings.bg_image})`
					: undefined,
			backgroundSize: settings.bg_type === "image" ? "cover" : undefined,
			backgroundPosition: settings.bg_position || "center",
			backgroundAttachment: settings.background_fixed ? "fixed" : "scroll",
			paddingTop: settings.padding_desktop?.top
				? `${settings.padding_desktop.top}px`
				: "40px",
			paddingBottom: settings.padding_desktop?.bottom
				? `${settings.padding_desktop.bottom}px`
				: "40px",
			paddingLeft: settings.padding_desktop?.left
				? `${settings.padding_desktop.left}px`
				: "0",
			paddingRight: settings.padding_desktop?.right
				? `${settings.padding_desktop.right}px`
				: "0",
		};

		return (
			<div
				key={section.id}
				className="relative group mb-8"
				style={sectionStyle}>
				{/* Section Edit Button */}
				<button
					onClick={() => onEditClick(section.id, null, "section")}
					className="absolute top-4 right-4 btn btn-sm btn-primary shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center gap-1">
					<Settings size={14} />
					Edit Section
				</button>

				{/* Section Content Container */}
				<div className={`container mx-auto ${isMobileView ? "px-4" : "px-8"}`}>
					<div className="grid grid-cols-12 gap-4">
						{section.block_order?.map((blockId) => {
							const block = blocks[blockId];
							if (!block) return null;

							return (
								<div
									key={blockId}
									className={getWidthClass(block.settings?.width)}>
									{renderBlock(block, section.id, blockId)}
								</div>
							);
						})}
					</div>
				</div>

				{/* Section Label */}
				<div className="absolute bottom-2 left-4">
					<div className="text-xs text-gray-500 bg-white/80 backdrop-blur-sm px-2 py-1 rounded">
						{section.name} • {Object.keys(blocks).length} blocks
					</div>
				</div>
			</div>
		);
	};

	const renderBlock = (block, sectionId, blockId) => {
		const settings = block.settings || {};

		const blockStyle = {
			backgroundColor: settings.background_color || "transparent",
			borderWidth: settings.border_width
				? `${settings.border_width}px`
				: undefined,
			borderColor: settings.border_color || undefined,
			borderRadius: settings.border_radius
				? `${settings.border_radius}px`
				: undefined,
			marginTop: settings.margin_desktop?.top
				? `${settings.margin_desktop.top}px`
				: "0",
			marginBottom: settings.margin_desktop?.bottom
				? `${settings.margin_desktop.bottom}px`
				: "0",
			marginLeft: settings.margin_desktop?.left
				? `${settings.margin_desktop.left}px`
				: "0",
			marginRight: settings.margin_desktop?.right
				? `${settings.margin_desktop.right}px`
				: "0",
			padding: settings.padding_desktop?.top
				? `${settings.padding_desktop.top}px 0`
				: undefined,
		};

		return (
			<div className="group relative mb-4" style={blockStyle}>
				{/* Block Edit Button */}
				<button
					onClick={() => onEditClick(sectionId, blockId, "block")}
					className="absolute -top-3 right-2 btn btn-xs btn-primary shadow-md opacity-0 group-hover:opacity-100 transition-opacity z-10">
					<Edit2 size={12} />
				</button>

				{/* Block Label */}
				<div className="absolute -top-2 left-2 z-10">
					<div className="badge badge-xs badge-primary bg-primary/20 text-primary border-none px-2">
						{block.type}
					</div>
				</div>

				{/* Block Content */}
				<div className="p-4 rounded-lg border border-gray-200 bg-white/95 backdrop-blur-sm">
					{renderBlockContent(block, sectionId, blockId)}
				</div>
			</div>
		);
	};

	const renderBlockContent = (block) => {
		const settings = block.settings || {};

		switch (block.type) {
			case "text":
				return (
					<div
						className="prose max-w-none"
						style={{ color: settings.color_body || "#161E2A" }}
						dangerouslySetInnerHTML={{
							__html:
								settings.text ||
								'<p class="text-gray-400 text-sm">Click to add text content</p>',
						}}
					/>
				);

			case "cta":
				return (
					<div className="text-center">
						<button
							className="btn"
							style={{
								backgroundColor: settings.btn_background_color || "#39695d",
								color: settings.btn_text_color || "#ffffff",
								borderRadius: settings.btn_border_radius
									? `${settings.btn_border_radius}px`
									: "4px",
								padding:
									settings.btn_size === "small"
										? "0.5rem 1rem"
										: settings.btn_size === "large"
										? "1rem 2rem"
										: "0.75rem 1.5rem",
							}}>
							{settings.btn_text || "Call to Action"}
						</button>
						{!settings.btn_text && (
							<p className="text-gray-400 text-xs mt-2">
								Click to edit button text
							</p>
						)}
					</div>
				);

			case "image":
				if (!settings.image) {
					return (
						<div className="flex flex-col items-center justify-center h-48 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300">
							<ImageIcon className="text-gray-400 mb-2" size={32} />
							<span className="text-gray-500 text-sm">Click to add image</span>
						</div>
					);
				}

				return (
					<div className="overflow-hidden rounded-lg">
						<img
							src={settings.image}
							alt={settings.image_alt || ""}
							className="w-full h-auto"
							style={{
								borderRadius: settings.image_border_radius
									? `${settings.image_border_radius}px`
									: "4px",
							}}
						/>
					</div>
				);

			case "video":
				return (
					<div className="relative bg-gray-900 rounded-lg overflow-hidden aspect-video">
						{settings.image ? (
							<img
								src={settings.image}
								alt="Video thumbnail"
								className="w-full h-full object-cover"
							/>
						) : (
							<div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900" />
						)}
						<div className="absolute inset-0 flex items-center justify-center">
							<div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:scale-110 transition-transform">
								<div className="w-0 h-0 border-t-[12px] border-b-[12px] border-l-[20px] border-transparent border-l-white ml-1"></div>
							</div>
						</div>
					</div>
				);

			case "countdown":
				return (
					<div className="text-center p-4">
						<div className="text-lg font-bold mb-4">Countdown Timer</div>
						<div className="flex justify-center gap-2">
							{["Days", "Hours", "Mins", "Secs"].map((label) => (
								<div key={label} className="flex flex-col items-center">
									<div className="bg-base-200 px-3 py-2 rounded-lg font-mono">
										00
									</div>
									<div className="text-xs text-gray-500 mt-1">{label}</div>
								</div>
							))}
						</div>
					</div>
				);

			case "feature":
				return (
					<div className="text-center p-4">
						{settings.image && (
							<img
								src={settings.image}
								alt={settings.image_alt || ""}
								className="w-24 h-24 mx-auto mb-4 rounded-full object-cover"
							/>
						)}
						<div
							className="prose prose-sm max-w-none"
							dangerouslySetInnerHTML={{ __html: settings.text || "" }}
						/>
					</div>
				);

			case "card":
				return (
					<div className="card bg-base-100 shadow border">
						{settings.image && (
							<figure className="px-4 pt-4">
								<img
									src={settings.image}
									alt={settings.image_alt || ""}
									className="rounded-xl h-48 w-full object-cover"
								/>
							</figure>
						)}
						<div className="card-body p-4">
							<div
								className="prose prose-sm max-w-none"
								dangerouslySetInnerHTML={{ __html: settings.description || "" }}
							/>
						</div>
					</div>
				);

			case "pricing":
				return (
					<div className="card bg-base-100 shadow-lg border border-gray-200">
						<div className="card-body">
							<h3 className="card-title text-lg">
								{settings.heading || "Pricing Plan"}
							</h3>
							<div className="text-2xl font-bold my-3">
								{settings.price || "$0"}
							</div>
							<div
								className="prose prose-sm max-w-none mb-4"
								dangerouslySetInnerHTML={{ __html: settings.text || "" }}
							/>
							{settings.show_cta && (
								<button className="btn btn-primary w-full">
									{settings.btn_text || "Get Started"}
								</button>
							)}
						</div>
					</div>
				);

			default:
				return (
					<div className="text-center p-6 border border-dashed border-gray-300 rounded-lg">
						<div className="text-sm font-medium text-gray-600">
							{block.type} Block
						</div>
						<div className="text-xs text-gray-400 mt-1">Click to edit</div>
					</div>
				);
		}
	};

	return (
		<div className="relative">
			{/* View Toggle */}
			<div className="fixed top-24 right-4 z-50">
				<div className="flex flex-col items-center gap-2">
					<div className="text-xs font-medium text-gray-600 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm border">
						{isMobileView ? "Mobile View" : "Desktop View"}
					</div>
					<button
						onClick={() =>
							useEditorStore.getState().setMobileView(!isMobileView)
						}
						className="btn btn-sm btn-outline gap-2">
						{isMobileView ? <Monitor size={16} /> : <Smartphone size={16} />}
						Switch
					</button>
				</div>
			</div>

			{/* Preview Container */}
			<div
				className={`bg-base-100 mx-auto transition-all duration-300 ${
					isMobileView
						? "max-w-[375px] border-x-4 border-gray-800 rounded-xl shadow-2xl overflow-hidden"
						: "max-w-full"
				}`}
				style={{
					minHeight: "60vh",
					backgroundColor: "#f9fafb", // Light gray background for preview area
				}}>
				{/* Preview Content */}
				<div className={isMobileView ? "p-2" : ""}>
					{orderedSections.length > 0 ? (
						orderedSections.map(renderSection)
					) : (
						<div className="flex flex-col items-center justify-center min-h-[60vh] p-8">
							<Layout size={64} className="text-gray-300 mb-4" />
							<h3 className="text-xl font-semibold text-gray-600 mb-2">
								No Sections Found
							</h3>
							<p className="text-gray-500 text-center mb-6">
								Import your Kajabi JSON file to see the preview
							</p>
							<div className="text-sm text-gray-400">
								Sections will appear here after import
							</div>
						</div>
					)}
				</div>
			</div>

			{/* Editing Instructions */}
			{orderedSections.length > 0 && (
				<div className="mt-6 p-4 bg-base-200 rounded-lg">
					<div className="flex items-center gap-2 mb-2">
						<Edit2 size={16} className="text-primary" />
						<span className="font-medium">How to Edit:</span>
					</div>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
						<div className="flex items-start gap-2">
							<div className="badge badge-primary badge-xs mt-0.5">1</div>
							<span>Hover over any section or block</span>
						</div>
						<div className="flex items-start gap-2">
							<div className="badge badge-primary badge-xs mt-0.5">2</div>
							<span>Click the edit button that appears</span>
						</div>
						<div className="flex items-start gap-2">
							<div className="badge badge-primary badge-xs mt-0.5">3</div>
							<span>Make changes in the modal and save</span>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default PreviewPane;
