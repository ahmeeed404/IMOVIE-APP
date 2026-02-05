import { useContext } from "react";
import { Link } from "react-router-dom";
import { IoSearch } from "react-icons/io5";
import { MovieContext } from "./MovieContext";
import images from "../../constant/images";
function Navbar() {
  const { search, setSearch } = useContext(MovieContext);

  return (
    <div className="flex items-center justify-between mb-10">
      <div className="flex items-center gap-10">
        <div className="text-xl font-bold tracking-widest">IMOVIE</div>

        <div className="flex gap-6 text-sm text-gray-300">
          <Link to="/" className="hover:text-white transition">
            Home
          </Link>
          <Link to="/tv" className="hover:text-white transition">
            TV Shows
          </Link>
          <Link to="/movies" className="hover:text-white transition">
            Movies
          </Link>
          <Link to="/new" className="hover:text-white transition">
            New & Popular
          </Link>
          <Link to="/list" className="hover:text-white transition">
            My List
          </Link>
        </div>
      </div>

      <div className="flex items-center gap-5 relative w-64">
        <IoSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white/10 pl-11 pr-4 py-2 rounded-full outline-none 
       text-sm placeholder-gray-400 focus:bg-white/20"
        />

        <img
          src={images.profile}
          className="w-9 h-9 rounded-full bg-white/20 cursor-pointer"
        />
      </div>
    </div>
  );
}

export default Navbar;
