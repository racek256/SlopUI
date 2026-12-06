export const TERMS_VERSION = "2026-12-06";
export const TERMS_SUMMARY = "Experimental AI demo. AI can be wrong. Use at your own risk — no warranties, no liability.";

export default function Terms({ onClose }) {
	return (
		<div className="fixed inset-0 z-120 flex items-center justify-center p-4">
			<div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
			<div className="relative bg-secondary text-text border border-accent rounded-xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-lg">
				<div className="flex items-center justify-between px-5 py-3 border-b border-accent/30">
					<h2 className="text-xl font-semibold">Terms of Service</h2>
					<button onClick={onClose} className="px-3 py-1 rounded-md bg-button hover:bg-hover cursor-pointer">Close</button>
				</div>
				<div className="overflow-y-auto px-5 py-4 text-sm leading-relaxed space-y-3">
					<p className="text-xs opacity-60">Effective: {TERMS_VERSION} · Full text: TERMS.md in the repo</p>
					<p className="font-medium">{TERMS_SUMMARY}</p>
					<p><strong>1. Experimental, "as is".</strong> SlopUI is a hobby/beta project. No warranties of any kind — accuracy, uptime, backups, or fitness for any purpose. It may break or shut down anytime.</p>
					<p><strong>2. AI can be wrong.</strong> Output may be incorrect or hallucinated. Not professional advice (medical, legal, financial, safety). Verify important things yourself. You act on output at your own risk.</p>
					<p><strong>3. Your responsibility.</strong> 13+ only. No illegal use, abuse, spam, hacking attempts, or harmful content. You are responsible for your account and what you do with the output.</p>
					<p><strong>4. Data.</strong> We store your username, password (hashed), and chats so the app works. Don't upload secrets or sensitive data. We don't sell data, but make no guarantees about retention or perfect security.</p>
					<p><strong>5. Third parties.</strong> Models, search, and fetched web pages are third-party content we don't control.</p>
					<p><strong>6. Liability.</strong> To the max extent allowed by law, operators/contributors are not liable for any damages from use of the Service. Your only remedy is to stop using it. Max liability: what you paid (€0/$0).</p>
					<p><strong>7. Changes & termination.</strong> We may change these terms or suspend accounts/instances that abuse the service, anytime, without notice.</p>
					<p className="text-xs opacity-60">By using SlopUI you agree to these terms. Not legal advice — consult a lawyer for full compliance.</p>
				</div>
				<div className="px-5 py-3 border-t border-accent/30 flex justify-end">
					<button onClick={onClose} className="bg-[#00288e] hover:bg-[#10389e] transition-all cursor-pointer text-white py-2 px-6 rounded-lg">I understand</button>
				</div>
			</div>
		</div>
	);
}
