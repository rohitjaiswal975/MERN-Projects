import { Outlet } from "react-router-dom"
import Footer from "../Common/Footer"
import Header from "../Common/Header"

const UserLayout = () => {
  return (
  <>
  {/* {"Header Section"} */}
  <Header />

  {/* {"Main Section"} */}
    <main>
      <Outlet />
    </main>
  {/* {"Footer Section"} */}
  <Footer />
  </>
  )

}

export default UserLayout
