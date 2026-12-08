import Sidebar from './components/Sidebar'
import Background from './components/Background'
import Chat from './components/Chat'
import SearchChat from './components/SearchChat'
import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Login from './components/Login'
import { useEffect } from 'react'
import Cookies from 'js-cookie'
import ProfileSettings from './components/ProfileSettings.jsx'



function App() {
	const [expanded, setExpanded] = useState(false)
	const [search, setSearch] = useState(false)
	const [loginWindow, toggleLoginWindow] = useState(false)
	const [chat_id, setChatId] = useState(undefined)
	const [chats, updateChats] = useState([])
	const [username, setUsername] = useState("anonymous")
	const [showProfile, setShowProfile] = useState(false)


	async function loadChats(limit) {
		const data = await fetch('/api/chat/')
		if (data.ok) {
			const result = await data.json()
			console.log(result)
			updateChats(JSON.parse(result.chats))
		}
	}


	useEffect(() => {
		console.log("Adding conv url")
		if (chat_id) {
			history.pushState({ page: "home" }, "", `/?conv_id=${chat_id}`);
		}else{
			history.pushState({ page: "home" }, "", `/`);
		}
		loadChats()

	}, [chat_id])








	useEffect(() => {
		const token = Cookies.get("token")
		// Verify Token validity
		async function verifyToken(token) {
			try {
				const response = await fetch(`/api/auth/verify`, {
					method: "POST",
					headers: { "Content-Type": "application/json", },
					body: JSON.stringify({ token })
				})
				if (!response.ok) {
					toggleLoginWindow(true)
				} else {
					const data = await response.json()
					console.log("username data:")
					console.log(data)
					setUsername(data.username)
					// We are chill lets load conv
					const url = new URL(window.location.href)
					if (url.searchParams.get("conv_id")) {
						setChatId(url.searchParams.get("conv_id"))
					}

				}
			}
			catch {
				toggleLoginWindow(true)
			}
		}

		if (!token) {
			requestAuth()

			async function requestAuth() {
				const url = new URL(window.location.href)
				if (url.searchParams.get("code")) {
					let code = url.searchParams.get("code")
					console.log(code)
					// Ask backend nicely for authentication
					const response = await fetch("/api/auth/discord", {
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({ code: code })
					})
					if (response.ok) {
						location.reload()
					}
				}
			}

			toggleLoginWindow(true)
		} else {
			verifyToken(token)
		}
	}, [])


	return (
		<div className='flex h-dvh sm:p-0 dark:bg-background overflow-hidden'>
			{showProfile && <ProfileSettings onClose={() => { setShowProfile(false) }} />}
			<Sidebar username={username} search={() => { setSearch(true) }} chats={chats} loadChat={(i) => setChatId(i)} newChat={() => { setChatId(null) }} loadChats={loadChats} toggleProfile={() => { setShowProfile(!showProfile) }} />
			<section className='flex relative justify-center  w-full min-w-0'>
				{loginWindow && <Login finishLogin={() => { location.reload() }} />}
				<Background expanded={expanded} />
				<Chat expanded={expanded} setExpanded={setExpanded} chat_id={chat_id} setChatID={setChatId} />
				<AnimatePresence>
					{search && <SearchChat chats={chats} loadChat={(i) => setChatId(i)} remove={() => { setSearch(false) }} />}
				</AnimatePresence>
			</section>

		</div>
	)
}

export default App
