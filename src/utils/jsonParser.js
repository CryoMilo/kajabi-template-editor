export const parseKajabiJSON = (jsonData) => {
	if (!jsonData?.current) return null;

	const result = {
		globalSettings: {},
		sections: [],
		contentOrder: jsonData.current.content_for_index || [],
	};

	// Extract global settings
	const excludeKeys = ["sections", "content_for_index"];
	Object.keys(jsonData.current).forEach((key) => {
		if (!excludeKeys.includes(key)) {
			result.globalSettings[key] = jsonData.current[key];
		}
	});

	// Parse sections
	if (jsonData.current.sections) {
		result.sections = Object.entries(jsonData.current.sections).map(
			([id, section]) => ({
				id,
				name: section.name,
				type: section.type,
				hidden: section.hidden === "true",
				settings: section.settings || {},
				blocks: section.blocks
					? Object.entries(section.blocks).map(([blockId, block]) => ({
							id: blockId,
							name: block.name,
							type: block.type,
							hidden: block.hidden === "true",
							settings: block.settings || {},
					  }))
					: [],
				blockOrder: section.block_order || [],
			})
		);
	}

	return result;
};

export const generateKajabiJSON = (parsedData) => {
	const newJson = {
		current: {
			...parsedData.globalSettings,
			sections: {},
			content_for_index: parsedData.contentOrder,
		},
	};

	// Reconstruct sections
	parsedData.sections.forEach((section) => {
		newJson.current.sections[section.id] = {
			name: section.name,
			type: section.type,
			hidden: section.hidden ? "true" : "false",
			settings: section.settings,
			blocks: {},
			block_order: section.blockOrder,
		};

		// Reconstruct blocks
		section.blocks.forEach((block) => {
			newJson.current.sections[section.id].blocks[block.id] = {
				id: block.id,
				name: block.name,
				type: block.type,
				hidden: block.hidden ? "true" : "false",
				settings: block.settings,
			};
		});
	});

	return newJson;
};
