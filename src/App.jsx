import { useState, useEffect } from "react";
import useEditorStore from "./stores/useEditorStore";
import PreviewPane from "./components/PreviewPane";
import EditModal from "./components/EditModal";

function App() {
	const {
		jsonData,
		importJson,
		getJsonString,
		setActiveSection,
		setActiveBlock,
	} = useEditorStore();
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [jsonInput, setJsonInput] = useState("");
	const [activeSectionId, setActiveSectionId] = useState(null);
	const [activeBlockId, setActiveBlockId] = useState(null);

	const handleImport = () => {
		if (jsonInput.trim()) {
			importJson(jsonInput);
		}
	};

	const handleFileUpload = (event) => {
		const file = event.target.files[0];
		if (!file) return;

		const reader = new FileReader();
		reader.onload = (e) => {
			try {
				const content = e.target.result;
				importJson(content);
				setJsonInput(content);
			} catch (error) {
				console.error("Error reading file:", error);
			}
		};
		reader.readAsText(file);
	};

	const handleExport = () => {
		const jsonString = getJsonString();
		const blob = new Blob([jsonString], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = "kajabi-template-edited.json";
		a.click();
		URL.revokeObjectURL(url);
	};

	const handleEditClick = (sectionId, blockId = null) => {
		setActiveSectionId(sectionId);
		setActiveBlockId(blockId);
		setActiveSection(sectionId);
		if (blockId) setActiveBlock(blockId);
		setIsModalOpen(true);
	};

	// Initialize with sample data
	useEffect(() => {
		if (!jsonData) {
			const emptyJson = {
				current: {
					sections: {},
					content_for_index: [],
				},
			};
			importJson(JSON.stringify(emptyJson));
		}
	}, []);

	return (
		<div className="min-h-screen bg-base-200">
			{/* Header */}
			<header className="navbar bg-base-100 shadow-lg sticky top-0 z-50">
				<div className="flex-1">
					<a className="btn btn-ghost text-xl">Kajabi Landing Page Editor</a>
				</div>
				<div className="flex-none gap-2">
					<div className="dropdown dropdown-end">
						<label tabIndex={0} className="btn btn-outline btn-sm">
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
							Import
						</label>
						<ul
							tabIndex={0}
							className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-64">
							<li>
								<div className="form-control">
									<input
										type="file"
										accept=".json"
										onChange={handleFileUpload}
										className="file-input file-input-bordered w-full max-w-xs"
									/>
								</div>
							</li>
							<li className="menu-title mt-2">Or Paste JSON</li>
							<li>
								<textarea
									className="textarea textarea-bordered text-sm font-mono h-32"
									placeholder="Paste your JSON here..."
									value={jsonInput}
									onChange={(e) => setJsonInput(e.target.value)}
								/>
								<button
									onClick={handleImport}
									className="btn btn-primary btn-sm mt-2">
									Load JSON
								</button>
							</li>
						</ul>
					</div>
					<button
						onClick={handleExport}
						className="btn btn-primary btn-sm"
						disabled={!jsonData}>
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
								d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
							/>
						</svg>
						Export
					</button>
				</div>
			</header>

			<div className="container mx-auto px-4 py-6">
				{/* JSON Import Area */}
				{!jsonData && (
					<div className="hero min-h-[80vh]">
						<div className="hero-content text-center">
							<div className="max-w-md">
								<h1 className="text-5xl font-bold">Kajabi Editor</h1>
								<p className="py-6">
									Import your Kajabi landing page JSON to start editing text and
									colors interactively.
								</p>
								<div className="space-y-4">
									<input
										type="file"
										accept=".json"
										onChange={handleFileUpload}
										className="file-input file-input-bordered file-input-lg w-full"
									/>
									<div className="divider">OR</div>
									<textarea
										className="textarea textarea-bordered w-full h-48 font-mono text-sm"
										placeholder="Paste your Kajabi JSON here..."
										value={jsonInput}
										onChange={(e) => setJsonInput(e.target.value)}
									/>
									<button
										onClick={handleImport}
										className="btn btn-primary btn-lg w-full">
										Start Editing
									</button>
								</div>
							</div>
						</div>
					</div>
				)}

				{/* Main Preview */}
				{jsonData && (
					<div className="space-y-6">
						<div className="text-center mb-8">
							<h1 className="text-3xl font-bold mb-2">Interactive Preview</h1>
							<p className="text-gray-600">
								Click on any section or element to edit text and colors
							</p>
						</div>

						<PreviewPane onEditClick={handleEditClick} />

						{/* Edit Modal */}
						{isModalOpen && (
							<EditModal
								sectionId={activeSectionId}
								blockId={activeBlockId}
								isOpen={isModalOpen}
								onClose={() => setIsModalOpen(false)}
							/>
						)}
					</div>
				)}
			</div>
		</div>
	);
}

export default App;
