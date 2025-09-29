import Navbar from "./components/navbar"
import Home from "./pages/home"

function App() {
  
  return (
    <>
			<div class='bg-[#222831] h-screen w-screen'>
				<Navbar/>
				<div class='bg-black w-5/10 mx-auto'>
					<Home/>
				</div>
			</div>
			
    </>
  )
}

export default App
