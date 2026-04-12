import { createContext, useState, useEffect } from "react";
import API from "../api/axios";

export const SearchContext = createContext();

export const SearchProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [loadingMovies, setLoadingMovies] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    // Single source of truth fetch for entire application
    API.get("/movies/")
      .then(res => {
        setMovies(res.data);
        setLoadingMovies(false);
      })
      .catch(err => {
        console.error("Failed to fetch movies", err);
        setLoadingMovies(false);
      });
  }, []);

  return (
    <SearchContext.Provider value={{ movies, loadingMovies, searchQuery, setSearchQuery }}>
      {children}
    </SearchContext.Provider>
  );
};
