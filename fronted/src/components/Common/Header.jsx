import TopBar from "../Layout/TopBar"
import Navbar from "./Navbar"

const Header = () => {
  return (
   <>
   <header className="border-b-3 border-gray-200">
    {/* {"TopBar"} */}
    <TopBar />

    {/* {"NavBar"} */}
    <Navbar />

    {/* {"Cart Drawer"} */}
   </header>
   </>
  )
}

export default Header
