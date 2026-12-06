export default function Terms({ onClose }) {

	return (
		<div className="fixed inset-0 z-120 flex items-center justify-center p-4">
			<div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
			<div className="relative bg-secondary text-text border border-accent rounded-xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-lg">
				<div className="flex items-center justify-between px-5 py-3 border-b border-accent/30">
					<h2 className="text-xl font-semibold">Profile configuration</h2>
					<button onClick={onClose} className="px-3 py-1 rounded-md bg-button hover:bg-hover cursor-pointer">Close</button>
				</div>
				<div className="overflow-y-auto px-5 py-4 text-sm leading-relaxed space-y-3">
				<h1 className="text-2xl font-bold">Slopping sooon</h1>
				<div className="h-90"/>
				</div>
				<div className="px-5 py-3 border-t border-accent/30 flex justify-end">
				</div>
			</div>
		</div>
	);
}
