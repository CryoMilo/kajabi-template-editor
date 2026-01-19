import { useState, useEffect } from "react";
import useEditorStore from "./stores/useEditorStore";
import SectionEditor from "./components/SectionEditor";
import BlockEditor from "./components/BlockEditor";
import PreviewPane from "./components/PreviewPane";
import JSONViewer from "./components/JSONViewer";
import MobileToggle from "./components/MobileToggle";

function App() {
	const { jsonData, importJson, setActiveSection, getJsonString } =
		useEditorStore();
	const [jsonInput, setJsonInput] = useState("");
	const [viewMode, setViewMode] = useState("split"); // 'split', 'preview', 'editor'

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

	// Initialize with sample data
	useEffect(() => {
		if (!jsonData) {
			// You can load a sample JSON here
			fetch("/sample-kajabi.json")
				.then((res) => res.json())
				.then((data) => importJson(JSON.stringify(data)))
				.catch(() => {
					// Fallback empty state
					const emptyJson = {
						current: {
							sections: {},
							content_for_index: [],
						},
					};
					importJson(JSON.stringify(emptyJson));
				});
		}
	}, []);

	return (
		<div className="min-h-screen bg-base-200">
			{/* Header */}
			<header className="navbar bg-base-100 shadow-lg">
				<div className="flex-1">
					<a className="btn btn-ghost text-xl">Kajabi JSON Editor</a>
				</div>
				<div className="flex-none gap-2">
					<div className="form-control">
						<input
							type="file"
							accept=".json"
							onChange={handleFileUpload}
							className="file-input file-input-bordered file-input-sm"
						/>
					</div>
					<button
						onClick={handleExport}
						className="btn btn-primary btn-sm"
						disabled={!jsonData}>
						Export JSON
					</button>
				</div>
			</header>

			<div className="container mx-auto px-4 py-6">
				{/* JSON Import Area */}
				{!jsonData && (
					<div className="card bg-base-100 shadow-xl mb-6">
						<div className="card-body">
							<h2 className="card-title">Import Kajabi JSON</h2>
							<div className="form-control">
								<label className="label">
									<span className="label-text">Paste your JSON data</span>
								</label>
								<textarea
									className="textarea textarea-bordered h-64 font-mono text-sm"
									placeholder="Paste your Kajabi JSON here..."
									value={jsonInput}
									onChange={(e) => setJsonInput(e.target.value)}
								/>
							</div>
							<div className="card-actions justify-end mt-4">
								<button onClick={handleImport} className="btn btn-primary">
									Import JSON
								</button>
							</div>
						</div>
					</div>
				)}

				{/* Main Editor */}
				{jsonData && (
					<>
						{/* View Mode Toggle */}
						<div className="tabs tabs-boxed mb-6 justify-center">
							<button
								className={`tab ${viewMode === "split" ? "tab-active" : ""}`}
								onClick={() => setViewMode("split")}>
								Split View
							</button>
							<button
								className={`tab ${viewMode === "preview" ? "tab-active" : ""}`}
								onClick={() => setViewMode("preview")}>
								Preview Only
							</button>
							<button
								className={`tab ${viewMode === "editor" ? "tab-active" : ""}`}
								onClick={() => setViewMode("editor")}>
								Editor Only
							</button>
						</div>

						{/* Mobile Toggle */}
						<div className="mb-6">
							<MobileToggle />
						</div>

						<div
							className={`grid gap-6 ${
								viewMode === "split"
									? "grid-cols-1 lg:grid-cols-2"
									: "grid-cols-1"
							}`}>
							{/* Preview Pane */}
							{(viewMode === "split" || viewMode === "preview") && (
								<div
									className={`${viewMode === "preview" ? "col-span-2" : ""}`}>
									<PreviewPane />
								</div>
							)}

							{/* Editor Pane */}
							{(viewMode === "split" || viewMode === "editor") && (
								<div className={`${viewMode === "editor" ? "col-span-2" : ""}`}>
									<div className="space-y-6">
										{/* Section List */}
										<div className="card bg-base-100 shadow-xl">
											<div className="card-body">
												<h2 className="card-title">Sections</h2>
												<div className="overflow-x-auto">
													<table className="table table-zebra">
														<thead>
															<tr>
																<th>Name</th>
																<th>Type</th>
																<th>Blocks</th>
																<th>Actions</th>
															</tr>
														</thead>
														<tbody>
															{Object.entries(
																jsonData.current.sections || {}
															).map(([id, section]) => (
																<tr key={id}>
																	<td>{section.name}</td>
																	<td>
																		<span className="badge badge-info">
																			{section.type}
																		</span>
																	</td>
																	<td>
																		<span className="badge">
																			{Object.keys(section.blocks || {}).length}
																		</span>
																	</td>
																	<td>
																		<button
																			onClick={() => setActiveSection(id)}
																			className="btn btn-sm btn-outline">
																			Edit
																		</button>
																	</td>
																</tr>
															))}
														</tbody>
													</table>
												</div>
											</div>
										</div>

										{/* Section Editor */}
										<SectionEditor />

										{/* Block Editor */}
										<BlockEditor />

										{/* JSON Viewer */}
										<JSONViewer />
									</div>
								</div>
							)}
						</div>
					</>
				)}
			</div>
		</div>
	);
}

export default App;
