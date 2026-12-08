import ProfileIcon from '../Assets/profile.svg?react'
import Settings from '../Assets/settings.svg?react'
export default function Terms({ onClose }) {

	return (
		<div className="fixed inset-0 z-120 flex items-center justify-center p-4">
			<div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
			<div className="relative bg-secondary text-text border border-accent rounded-xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-lg">
				<div className="flex items-center justify-between px-5 py-3 border-b border-accent/30">
					<h2 className="text-xl font-semibold">Profile configuration</h2>
					<button onClick={onClose} className="px-3 py-1 rounded-md bg-button hover:bg-hover cursor-pointer">Close</button>
				</div>
				<div className="overflow-y-auto  text-sm leading-relaxed flex ">
					<section className="flex flex-col  w-48 h-90">
						<div className="hover:bg-background/50 transition-all user-select-none cursor-pointer text-xl px-4 w-full p-2 flex items-center rounded-md m-1">
							<ProfileIcon className />
							<p className='text-xl px-2'>Profile</p>
						</div>
						<div className="hover:bg-background/50 transition-all user-select-none cursor-pointer text-xl px-4 w-full p-2 flex items-center rounded-md m-1">
							<Settings className />
							<p className='text-xl px-2'>ussage</p>
						</div>
						<div className="hover:bg-background/50 transition-all user-select-none cursor-pointer text-xl px-4 w-full p-2 flex items-center rounded-md m-1">
							<Settings className />
							<p className='text-xl px-2'>MCPs</p>
						</div>
					</section>
					<section className='p-2 h-90 w-full '>


					</section>

				</div>

			</div>
		</div>
	);
}
