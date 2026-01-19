import { create } from "zustand";

const useEditorStore = create((set, get) => ({
	// Current JSON data
	jsonData: null,

	// UI state
	isMobileView: false,
	activeSection: null,
	activeBlock: null,
	isEditing: false,

	// Actions
	setJsonData: (data) => set({ jsonData: data }),

	importJson: (jsonString) => {
		try {
			const data = JSON.parse(jsonString);
			set({
				jsonData: data,
				activeSection: Object.keys(data.current?.sections || {})[0],
			});
		} catch (error) {
			console.error("Invalid JSON:", error);
		}
	},

	updateProperty: (path, value) => {
		const { jsonData } = get();
		if (!jsonData) return;

		const newData = { ...jsonData };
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

	updateSectionProperty: (sectionId, path, value) => {
		const { jsonData } = get();
		if (!jsonData?.current?.sections?.[sectionId]) return;

		const newData = { ...jsonData };
		const keys = path.split(".");
		let current = newData.current.sections[sectionId];

		for (let i = 0; i < keys.length - 1; i++) {
			if (!current[keys[i]]) {
				current[keys[i]] = {};
			}
			current = current[keys[i]];
		}

		current[keys[keys.length - 1]] = value;
		set({ jsonData: newData });
	},

	updateBlockProperty: (sectionId, blockId, path, value) => {
		const { jsonData } = get();
		const block = jsonData?.current?.sections?.[sectionId]?.blocks?.[blockId];
		if (!block) return;

		const newData = { ...jsonData };
		const keys = path.split(".");
		let current = newData.current.sections[sectionId].blocks[blockId];

		for (let i = 0; i < keys.length - 1; i++) {
			if (!current[keys[i]]) {
				current[keys[i]] = {};
			}
			current = current[keys[i]];
		}

		current[keys[keys.length - 1]] = value;
		set({ jsonData: newData });
	},

	setMobileView: (isMobile) => set({ isMobileView: isMobile }),
	setActiveSection: (sectionId) => set({ activeSection: sectionId }),
	setActiveBlock: (blockId) => set({ activeBlock: blockId }),
	setIsEditing: (editing) => set({ isEditing: editing }),

	getCurrentSection: () => {
		const { jsonData, activeSection } = get();
		return jsonData?.current?.sections?.[activeSection] || null;
	},

	getCurrentBlock: () => {
		const { jsonData, activeSection, activeBlock } = get();
		return (
			jsonData?.current?.sections?.[activeSection]?.blocks?.[activeBlock] ||
			null
		);
	},

	getJsonString: () => {
		const { jsonData } = get();
		return JSON.stringify(jsonData, null, 2);
	},
}));

export default useEditorStore;
