import { useParams } from "react-router-dom";
import { useContext, useState } from "react";
import { MovieContext } from "./MovieContext";
import Navbar from "./navbar";
import tsawr from "../../constant/images";
import { RiStarSFill } from "react-icons/ri";
import { FaPlay, FaDownload } from "react-icons/fa";
import TrailerModal from "./trailer";

function MovieDescription() {
  const { id } = useParams();
  const { movies } = useContext(MovieContext);
  const [showTrailer, setShowTrailer] = useState(false);

  const movie = movies.find((m) => m.id === Number(id));
  if (!movie) return <p className="text-white">Movie not found</p>;

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="flex flex-col md:flex-row gap-10 p-8">
        <div className="relative w-full md:w-1/3">
          <img
            src={tsawr[movie.img]}
            alt={movie.title}
            className="rounded-xl shadow-lg w-full h-105 object-cover"
          />

          {movie.posterUrl && (
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                onClick={() => setShowTrailer(true)}
                className="w-16 h-16 flex items-center justify-center
                           bg-white/30 hover:bg-white/50 text-black rounded-full
                           text-3xl transition duration-300 shadow-lg"
              >
                <FaPlay />
              </button>
            </div>
          )}
        </div>

        <div className="md:w-2/3">
          <div className="flex items-center gap-4">
            <h1 className="text-4xl font-bold">{movie.title}</h1>
            <span className="text-yellow-400 flex gap-2 font-semibold">
              <RiStarSFill className="text-xl" /> {movie.rating}
            </span>
          </div>

          <p className="text-gray-400 mt-2">
            {movie.year} <br /> {movie.duration} <br /> {movie.age}
          </p>

          <p className="mt-5 text-lg leading-relaxed text-gray-200">
            {movie.description}
          </p>

          <div className="mt-6 space-y-2 text-gray-300">
            <p>
              <span className="text-gray-500">Cast:</span> {movie.cast}
            </p>
            <p>
              <span className="text-gray-500">Creator:</span> {movie.creator}
            </p>
            <p>
              <span className="text-gray-500">Genre:</span> {movie.genre}
            </p>
            <p>
              <span className="text-gray-500">Reviews:</span> {movie.reviews}
            </p>
          </div>

          <div className="flex gap-4 mt-6">
            <button className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
              <FaPlay className="w-4 h-4" /> Play
            </button>

            <button className="flex items-center gap-2 bg-white/10 text-white px-6 py-3 rounded-full font-semibold hover:bg-white/20 transition">
              <FaDownload className="w-4 h-4" /> Télécharge
            </button>
          </div>
        </div>
      </div>

      <TrailerModal
        show={showTrailer}
        trailerUrl={movie.posterUrl}
        title={movie.title}
        onClose={() => setShowTrailer(false)}
      />
    </div>
  );
}

export default MovieDescription;
