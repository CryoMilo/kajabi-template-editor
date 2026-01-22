import { create } from "zustand";

const useEditorStore = create((set, get) => ({
	jsonData: null,
	isMobileView: false,

	setJsonData: (data) => set({ jsonData: data }),

	importJson: (jsonString) => {
		try {
			const data = JSON.parse(jsonString);
			set({ jsonData: data });
		} catch (error) {
			console.error("Invalid JSON:", error);
		}
	},

	// Focused actions for text and color editing
	updateText: (path, newText) => {
		const { jsonData } = get();
		if (!jsonData) return;

		const newData = JSON.parse(JSON.stringify(jsonData));
		const keys = path.split(".");
		let current = newData;

		for (let i = 0; i < keys.length - 1; i++) {
			if (!current[keys[i]]) {
				current[keys[i]] = {};
			}
			current = current[keys[i]];
		}

		current[keys[keys.length - 1]] = newText;
		set({ jsonData: newData });
	},

	updateColor: (path, newColor) => {
		const { jsonData } = get();
		if (!jsonData) return;

		const newData = JSON.parse(JSON.stringify(jsonData));
		const keys = path.split(".");
		let current = newData;

		for (let i = 0; i < keys.length - 1; i++) {
			if (!current[keys[i]]) {
				current[keys[i]] = {};
			}
			current = current[keys[i]];
		}

		current[keys[keys.length - 1]] = newColor;
		set({ jsonData: newData });
	},

	updateSectionBackground: (sectionId, newColor) => {
		const { jsonData } = get();
		if (!jsonData?.current?.sections?.[sectionId]) return;

		const newData = JSON.parse(JSON.stringify(jsonData));
		newData.current.sections[sectionId].settings.background_color = newColor;
		set({ jsonData: newData });
	},

	updateBlockText: (sectionId, blockId, newText) => {
		const { jsonData } = get();
		if (!jsonData?.current?.sections?.[sectionId]?.blocks?.[blockId]) return;

		const newData = JSON.parse(JSON.stringify(jsonData));
		newData.current.sections[sectionId].blocks[blockId].settings.text = newText;
		set({ jsonData: newData });
	},

	updateBlockColor: (sectionId, blockId, colorType, newColor) => {
		const { jsonData } = get();
		const block = jsonData?.current?.sections?.[sectionId]?.blocks?.[blockId];
		if (!block) return;

		const newData = JSON.parse(JSON.stringify(jsonData));
		const colorKey =
			colorType === "text"
				? "color_body"
				: colorType === "background"
				? "background_color"
				: colorType;
		newData.current.sections[sectionId].blocks[blockId].settings[colorKey] =
			newColor;
		set({ jsonData: newData });
	},

	setMobileView: (isMobile) => set({ isMobileView: isMobile }),
	setActiveSection: (sectionId) => set({ activeSection: sectionId }),
	setActiveBlock: (blockId) => set({ activeBlock: blockId }),

	getJsonString: () => {
		const { jsonData } = get();
		return JSON.stringify(jsonData, null, 2);
	},

	getSection: (sectionId) => {
		const { jsonData } = get();
		return jsonData?.current?.sections?.[sectionId] || null;
	},

	getBlock: (sectionId, blockId) => {
		const { jsonData } = get();
		return jsonData?.current?.sections?.[sectionId]?.blocks?.[blockId] || null;
	},

	getAllSections: () => {
		const { jsonData } = get();
		if (!jsonData?.current?.sections) return [];
		return Object.entries(jsonData.current.sections).map(([id, data]) => ({
			id,
			...data,
		}));
	},
}));

export default useEditorStore;
