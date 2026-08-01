import Hero from "../components/Layout/Hero"
import GenderCollectionsSection from "../components/Products/GenderCollectionsSection"
import NewArrivals from "../components/Products/NewArrivals"

const Home = () => {
  return (
    <div>
      <Hero />
      <GenderCollectionsSection />
      <NewArrivals />
      
      {/* Best Seller  */}
      <h2 className="text-3xl text-center font-bold mb-4">Best Seller</h2>
      
    </div>
  )
}

export default Home
