import { createContext, useState } from "react";
import { datal } from "../../json/json";

export const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [search, setSearch] = useState("");

  return (
    <MovieContext.Provider value={{ movies: datal, search, setSearch }}>
      {children}
    </MovieContext.Provider>
  );
};
