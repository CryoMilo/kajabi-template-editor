import { useState, useEffect } from "react";
import useEditorStore from "./stores/useEditorStore";
import PreviewPane from "./components/PreviewPane";
import EditModal from "./components/EditModal";
import { Upload, FileJson, Download, FolderOpen } from "lucide-react";

function App() {
	const { jsonData, importJson, getJsonString } = useEditorStore();
	const [jsonInput, setJsonInput] = useState("");
	const [showImportModal, setShowImportModal] = useState(false);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingItem, setEditingItem] = useState({
		sectionId: null,
		blockId: null,
		type: null,
	});

	const handleImport = () => {
		if (jsonInput.trim()) {
			importJson(jsonInput);
			setShowImportModal(false);
			setJsonInput("");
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
			} catch (error) {
				console.error("Error reading file:", error);
				alert("Error reading JSON file. Please check the format.");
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
		a.download = "kajabi-landing-page-edited.json";
		a.click();
		URL.revokeObjectURL(url);
	};

	const handleEditClick = (sectionId, blockId = null, type = "block") => {
		setEditingItem({ sectionId, blockId, type });
		setIsModalOpen(true);
	};

	// Initialize with empty state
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
		<div className="min-h-screen bg-base-100">
			{/* Header */}
			<header className="navbar bg-base-200 border-b sticky top-0 z-50 px-4">
				<div className="flex-1">
					<div className="flex items-center gap-2">
						<FileJson className="text-primary" size={24} />
						<span className="font-bold text-xl">
							Kajabi Landing Page Editor
						</span>
					</div>
				</div>
				<div className="flex-none gap-2">
					{jsonData ? (
						<>
							<button
								onClick={() => setShowImportModal(true)}
								className="btn btn-outline btn-sm gap-2">
								<Upload size={16} />
								Import New
							</button>
							<button
								onClick={handleExport}
								className="btn btn-primary btn-sm gap-2">
								<Download size={16} />
								Export JSON
							</button>
						</>
					) : (
						<button
							onClick={() => setShowImportModal(true)}
							className="btn btn-primary gap-2">
							<FolderOpen size={20} />
							Import JSON
						</button>
					)}
				</div>
			</header>

			<div className="container mx-auto px-4 py-6">
				{/* Import Modal */}
				{showImportModal && (
					<div className="modal modal-open">
						<div className="modal-box max-w-2xl">
							<div className="flex items-center justify-between mb-6">
								<h3 className="text-xl font-bold flex items-center gap-2">
									<FileJson size={24} />
									Import Kajabi JSON
								</h3>
								<button
									onClick={() => setShowImportModal(false)}
									className="btn btn-circle btn-sm btn-ghost">
									✕
								</button>
							</div>

							<div className="space-y-4">
								{/* File Upload */}
								<div className="card bg-base-200">
									<div className="card-body">
										<div className="flex flex-col items-center justify-center p-8">
											<Upload size={48} className="text-base-content/50 mb-4" />
											<h4 className="font-medium mb-2">Upload JSON File</h4>
											<p className="text-sm text-base-content/60 mb-4">
												Upload your Kajabi landing page JSON file
											</p>
											<label className="btn btn-primary gap-2 cursor-pointer">
												<Upload size={18} />
												Choose File
												<input
													type="file"
													accept=".json"
													onChange={handleFileUpload}
													className="hidden"
												/>
											</label>
										</div>
									</div>
								</div>

								<div className="divider">OR</div>

								{/* Textarea for pasting JSON */}
								<div className="card bg-base-200">
									<div className="card-body">
										<h4 className="font-medium mb-4">Paste JSON Content</h4>
										<textarea
											className="textarea textarea-bordered w-full h-48 font-mono text-sm"
											placeholder="Paste your Kajabi JSON here..."
											value={jsonInput}
											onChange={(e) => setJsonInput(e.target.value)}
										/>
										<div className="mt-4 flex justify-end gap-2">
											<button
												onClick={() => setShowImportModal(false)}
												className="btn btn-outline">
												Cancel
											</button>
											<button
												onClick={handleImport}
												className="btn btn-primary"
												disabled={!jsonInput.trim()}>
												Load & Edit
											</button>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div
							className="modal-backdrop"
							onClick={() => setShowImportModal(false)}
						/>
					</div>
				)}

				{/* Main Content */}
				{!jsonData ? (
					<div className="hero min-h-[70vh]">
						<div className="hero-content text-center">
							<div className="max-w-md">
								<div className="mb-8">
									<FileJson size={64} className="text-primary mx-auto" />
								</div>
								<h1 className="text-3xl font-bold mb-4">
									Kajabi Landing Page Editor
								</h1>
								<p className="text-base-content/70 mb-8">
									Edit your Kajabi landing pages visually. Import your JSON to
									start editing content, styles, and layout.
								</p>
								<div className="space-y-4">
									<button
										onClick={() => setShowImportModal(true)}
										className="btn btn-primary btn-lg w-full gap-2">
										<Upload size={20} />
										Import JSON File
									</button>
									<div className="text-sm text-base-content/50">
										Supported: Sections, Text, Images, CTAs, and all Kajabi
										block types
									</div>
								</div>
							</div>
						</div>
					</div>
				) : (
					<div className="space-y-6">
						<div className="text-center mb-8">
							<h1 className="text-2xl font-bold mb-2">Landing Page Preview</h1>
							<p className="text-base-content/60">
								Hover over sections and blocks to edit. Changes save
								automatically.
							</p>
						</div>

						<PreviewPane onEditClick={handleEditClick} />

						{/* Edit Modal */}
						<EditModal
							sectionId={editingItem.sectionId}
							blockId={editingItem.blockId}
							editType={editingItem.type}
							isOpen={isModalOpen}
							onClose={() => setIsModalOpen(false)}
						/>
					</div>
				)}
			</div>

			{/* Floating Help Button */}
			{jsonData && (
				<div className="fixed bottom-6 right-6 z-50">
					<div className="dropdown dropdown-top dropdown-end">
						<label
							tabIndex={0}
							className="btn btn-circle btn-primary shadow-lg">
							?
						</label>
						<div
							tabIndex={0}
							className="dropdown-content card bg-base-100 w-64 p-4 shadow-xl">
							<div className="space-y-2">
								<h4 className="font-bold">How to Edit</h4>
								<ul className="text-sm space-y-1">
									<li>• Hover over any element to see edit button</li>
									<li>• Click edit button to modify</li>
									<li>• Changes save automatically</li>
									<li>• Export JSON when done</li>
								</ul>
							</div>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}

export default App;
