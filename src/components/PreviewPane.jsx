import useEditorStore from "../stores/useEditorStore";

const PreviewPane = () => {
	const { jsonData, isMobileView } = useEditorStore();

	if (!jsonData) return null;

	const previewWidth = isMobileView ? "375px" : "100%";
	const previewScale = isMobileView ? 0.8 : 1;

	const renderContent = () => {
		// This is a simplified preview renderer
		// You'll need to expand this based on your actual rendering needs
		return Object.entries(jsonData.current.sections || {}).map(
			([id, section]) => (
				<div
					key={id}
					className="border border-gray-300 rounded-lg p-4 mb-4"
					style={{
						backgroundColor:
							section.settings?.background_color || "transparent",
						padding: section.settings?.padding_desktop?.top
							? `${section.settings.padding_desktop.top}px 0`
							: undefined,
					}}>
					<h3 className="font-bold text-lg mb-2">{section.name}</h3>
					<div className="text-sm text-gray-500 mb-3">
						Type: {section.type} | Blocks:{" "}
						{Object.keys(section.blocks || {}).length}
					</div>

					{section.blocks &&
						Object.entries(section.blocks).map(([blockId, block]) => (
							<div
								key={blockId}
								className="bg-base-200 p-3 rounded mb-2"
								style={{
									border: block.settings?.border_width
										? `${block.settings.border_width}px solid #ddd`
										: undefined,
									borderRadius: block.settings?.border_radius
										? `${block.settings.border_radius}px`
										: undefined,
								}}>
								<div className="flex justify-between items-center mb-2">
									<span className="font-medium">{block.name}</span>
									<span className="badge badge-sm">{block.type}</span>
								</div>

								{block.settings?.text && (
									<div
										className="prose prose-sm max-w-none"
										dangerouslySetInnerHTML={{
											__html: block.settings.text.slice(0, 200) + "...",
										}}
									/>
								)}

								{block.settings?.btn_text && (
									<button
										className="btn btn-sm mt-2"
										style={{
											backgroundColor: block.settings.btn_background_color,
											color: block.settings.btn_text_color,
											borderRadius: block.settings.btn_border_radius
												? `${block.settings.btn_border_radius}px`
												: undefined,
										}}>
										{block.settings.btn_text}
									</button>
								)}
							</div>
						))}
				</div>
			)
		);
	};

	return (
		<div className="card bg-base-100 shadow-xl">
			<div className="card-body">
				<div className="flex justify-between items-center mb-4">
					<h2 className="card-title">Preview</h2>
					<div className="badge badge-outline">
						{isMobileView ? "Mobile View" : "Desktop View"}
					</div>
				</div>

				<div
					className="bg-base-300 rounded-lg overflow-auto p-4 mx-auto border-4 border-gray-400"
					style={{
						width: previewWidth,
						transform: `scale(${previewScale})`,
						transformOrigin: "top center",
					}}>
					<div className="bg-base-100 min-h-screen p-4">{renderContent()}</div>
				</div>
			</div>
		</div>
	);
};

export default PreviewPane;
