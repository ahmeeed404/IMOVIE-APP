import { useContext } from "react";
import { MovieContext } from "./MovieContext";
import Navbar from "./navbar";
import { useNavigate } from "react-router-dom";
import tsawr from "../../constant/images"; 

function Home() {
  const { movies, search } = useContext(MovieContext);
  const nav = useNavigate();

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  const coming = filteredMovies.slice(0, 5);
  const trending = filteredMovies.slice(5);

  return (
    <div className="min-h-screen bg-linear-to-br from-[#0f0f1a] via-[#141420] to-[#0b0b12] text-white p-6">
      <Navbar />

      <h1 className="text-2xl font-bold mt-6 mb-5">Coming Soon</h1>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        {coming.map((movie) => (
          <div
            key={movie.id}
            onClick={() => nav(`/movie/${movie.id}`)}
            className="bg-[#1c1c2b] p-3 rounded-xl cursor-pointer hover:scale-105 transition"
          >
            <img
              src={tsawr[movie.img]}
              alt={movie.title}
              className="h-60 w-full object-cover rounded-lg"
            />
            <h2 className="mt-2 font-semibold">{movie.title}</h2>
            <p className="text-sm text-gray-400">{movie.year}</p>
          </div>
        ))}
      </div>

      <h1 className="text-2xl font-bold mt-10 mb-4">Trending Movies</h1>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        {trending.map((movie) => (
          <div
            key={movie.id}
            onClick={() => nav(`/movie/${movie.id}`)}
            className="bg-[#1c1c2b] p-3 rounded-xl cursor-pointer hover:scale-105 transition"
          >
            <img
              src={tsawr[movie.img]}
              alt={movie.title}
              className="h-52 w-full object-cover rounded-lg"
            />
            <h2 className="mt-2 font-semibold">{movie.title}</h2>
            <p className="text-sm text-gray-400">{movie.genre}</p>
          </div>
        ))}
      </div>

      {filteredMovies.length === 0 && (
        <p className="text-center mt-10 text-gray-400">
          No movie found 
        </p>
      )}
    </div>
  );
}

export default Home;
