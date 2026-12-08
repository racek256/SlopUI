export default function Profile({ username, toggleProfile }) {
	return (
		<div className="w-full">
			
			<div className="m-2 overflow-hidden  p-2 flex  items-center h-16 bg-background hover:bg-background/50 transition-all cursor-pointer  rounded-md" onClick={()=>{
				toggleProfile()
			}}>
				<div className='flex'>
					<div className="rounded-full aspect-square h-10 bg-linear-to-br  from-accent to-accent/50" />
					<div className='flex-col flex mx-2'>
						<p className=" w-full text-md truncate text-text">{username}</p>
						<p className='text-xs text-text/60'>Free</p>
					</div>
				</div>

			</div>
		</div>
	)
}
