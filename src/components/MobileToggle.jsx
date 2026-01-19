import useEditorStore from "../stores/useEditorStore";

const MobileToggle = () => {
	const { isMobileView, setMobileView } = useEditorStore();

	return (
		<div className="flex justify-center items-center gap-4">
			<span className="text-sm font-medium">Desktop</span>
			<input
				type="checkbox"
				className="toggle toggle-lg toggle-primary"
				checked={isMobileView}
				onChange={(e) => setMobileView(e.target.checked)}
			/>
			<span className="text-sm font-medium">Mobile</span>
		</div>
	);
};

export default MobileToggle;
