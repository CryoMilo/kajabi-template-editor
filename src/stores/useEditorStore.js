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

	// Update any property by path
	updateProperty: (path, value) => {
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

		current[keys[keys.length - 1]] = value;
		set({ jsonData: newData });
	},

	// Section editing
	updateSection: (sectionId, updates) => {
		const { jsonData } = get();
		if (!jsonData?.current?.sections?.[sectionId]) return;

		const newData = JSON.parse(JSON.stringify(jsonData));
		const section = newData.current.sections[sectionId];

		Object.keys(updates).forEach((key) => {
			if (key.includes(".")) {
				const keys = key.split(".");
				let current = section;
				for (let i = 0; i < keys.length - 1; i++) {
					if (!current[keys[i]]) current[keys[i]] = {};
					current = current[keys[i]];
				}
				current[keys[keys.length - 1]] = updates[key];
			} else {
				section[key] = updates[key];
			}
		});

		set({ jsonData: newData });
	},

	// Block editing
	updateBlock: (sectionId, blockId, updates) => {
		const { jsonData } = get();
		const block = jsonData?.current?.sections?.[sectionId]?.blocks?.[blockId];
		if (!block) return;

		const newData = JSON.parse(JSON.stringify(jsonData));
		const targetBlock = newData.current.sections[sectionId].blocks[blockId];

		Object.keys(updates).forEach((key) => {
			if (key.includes(".")) {
				const keys = key.split(".");
				let current = targetBlock;
				for (let i = 0; i < keys.length - 1; i++) {
					if (!current[keys[i]]) current[keys[i]] = {};
					current = current[keys[i]];
				}
				current[keys[keys.length - 1]] = updates[key];
			} else {
				targetBlock[key] = updates[key];
			}
		});

		set({ jsonData: newData });
	},

	setMobileView: (isMobile) => set({ isMobileView: isMobile }),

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

		// Filter out unwanted sections
		return Object.entries(jsonData.current.sections)
			.filter(
				([, section]) =>
					section.type !== "exit_pop" &&
					section.type !== "two_step" &&
					section.type !== "header" &&
					section.type !== "footer"
			)
			.map(([id, data]) => ({
				id,
				...data,
			}));
	},

	getContentOrder: () => {
		const { jsonData } = get();
		return jsonData?.current?.content_for_index || [];
	},
}));

export default useEditorStore;
