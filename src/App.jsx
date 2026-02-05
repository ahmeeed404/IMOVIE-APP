import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./Components/MovieList/home";
import Navbar from "./Components/MovieList/navbar";
import { MovieProvider } from "./Components/MovieList/MovieContext";
import MovieDescription from "./Components/MovieList/movieDescription";
import TrailerModal from "./Components/MovieList/trailer";

function App() {
  return (
    <>
    <MovieProvider>
      <Routes>
        <Route path="/" element={<Home />} />  
        <Route path="/navbar" element={<Navbar/>} /> 
        <Route path="/movie/:id" element={<MovieDescription />} />
        <Route path="/trailer/:id" element={<TrailerModal />} />
      </Routes>
      </MovieProvider>
    </>
  );
}
export default App;
