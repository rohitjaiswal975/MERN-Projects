import { Link } from "react-router-dom";
import menCollectionsImage from "../../assets/mens-collection.webp";
import womenCollectionsImage from "../../assets/womens-collection.webp";

const GenderCollectionsSection = () => {
  return (
    <section className="py-16 px-4 lg:px-0">
      <div className="container mx-auto flex flex-col md:flex-row gap-8">
        {/* Women Collcetions */}
        <div className="relative flex-1">
          <img
            src={womenCollectionsImage}
            alt="womens collections"
            className="w-full h-[700px] object-cover"
          />
          <div className="absolute bottom-8 left-8 bg-white/90 p-4">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">Women Collections</h2>
                <Link to="/collections/all?gender=Women" className="text-gray-900 underline">Shop Now</Link>
          </div>
        </div>
        {/* Mens Collections */}
        <div className="relative flex-1">
          <img
            src={menCollectionsImage}
            alt="mens collections"
            className="w-full h-[700px] object-cover"
          />
          <div className="absolute bottom-8 left-8 bg-white/90 p-4">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">Men Collections</h2>
                <Link to="/collections/all?gender=Men" className="text-gray-900 underline">Shop Now</Link>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default GenderCollectionsSection;
