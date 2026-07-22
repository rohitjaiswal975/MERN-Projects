import { useState } from "react";
import { HiMagnifyingGlass, HiMiniXMark } from "react-icons/hi2";

const Searchbar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isopen, setisOpen] = useState(false);

  const handleSearchToggle = () => {
    setisOpen(!isopen);
  };

  const handelSearch = (e) => {
    e.preventDefault();
    console.log("Search Term:-", searchTerm);
    setisOpen(false)
  };

  return (
    <div
      className={`flex items-center justify-center w-full transition-all duration-300 ${isopen ? "absolute top-0 left-0 w-full bg-white h-24 z-50" : "w-auto"}  `}
    >
      {isopen ? (
        <form
          onSubmit={handelSearch}
          className="relative flex items-center justify-center w-full"
        >
          <div className="relative w-1/2">
            <input
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-gray-200 px-4 py-2 pl-2 pr-12"
            />
            {/* Search icon */}
            <button
              type="submit"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800"
            >
              <HiMagnifyingGlass className="h-6 w-6" />
            </button>
          </div>
          {/* Close Button */}
          <button onClick={handleSearchToggle}>
            {" "}
            {/*className="absolute right-2 top-1/2 transform -translate-y-1/2" */}
            <HiMiniXMark className="h-6 w-6" />
          </button>
        </form>
      ) : (
        <button onClick={handleSearchToggle}>
          <HiMagnifyingGlass />
        </button>
      )}
    </div>
  );
};

export default Searchbar;
