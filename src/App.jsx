 import React, { useEffect, useState } from "react";
import Search from "./components/Search";
import Spinner from "./components/Spinner";
import MovieCard from "./components/MovieCard";
import TrailerModal from "./components/TrailerModal";

const API_BASE_URL = "https://www.omdbapi.com/";
const API_KEY = import.meta.env.VITE_OMDB_KEY;
const YOUTUBE_KEY = import.meta.env.VITE_YOUTUBE_KEY;

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  

  const [selectedTrailer, setSelectedTrailer] = useState(null);

  const fetchMovies = async (query = "") => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const searchEndpoint = `${API_BASE_URL}?apikey=${API_KEY}&s=${
        query || "batman"
      }`;

      const searchResponse = await fetch(searchEndpoint);

      if (!searchResponse.ok) {
        throw new Error("Failed to fetch movies");
      }

      const searchData = await searchResponse.json();

      if (searchData.Response === "False") {
        setErrorMessage(searchData.Error);
        setMovieList([]);
        return;
      }

      const detailedMovies = await Promise.all(
        searchData.Search.map(async (movie) => {
          const detailResponse = await fetch(
            `${API_BASE_URL}?apikey=${API_KEY}&i=${movie.imdbID}`
          );

          return detailResponse.json();
        })
      );

      setMovieList(detailedMovies);
    } catch (error) {
      console.error(error);

      setErrorMessage(
        "An error occurred while fetching movies. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const openTrailer = async (title) => {
    try {
      const query = encodeURIComponent(
        `${title} official telugu trailer`
      );

      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${query}&type=video&maxResults=1&key=${YOUTUBE_KEY}`
      );

      const data = await response.json();

      if (data.items?.length > 0) {
        const videoId = data.items[0].id.videoId;
        setSelectedTrailer(videoId);
      } else {
        alert("Trailer not found");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to load trailer");
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchMovies(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  return (
    <main>
      <div className="pattern" />

      <div className="wrapper">
        <header>
          <img
            src="./hero.png"
            alt="hero"
            className="hero"
          />

          <h1>
            Find <span className="text-gradient">movies</span>
            {" "}you'll Enjoy without the Hassle
          </h1>

          <Search
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />
        </header>

        <section className="all-movies">
          <h2 className="mt-[40px]">All Movies</h2>

          {isLoading ? (
            <Spinner />
          ) : errorMessage ? (
            <p className="text-red-500">
              {errorMessage}
            </p>
          ) : (
            <ul>
              {movieList.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  onOpenTrailer={openTrailer}
                />
              ))}
            </ul>
          )}
        </section>
      </div>

      <TrailerModal
        videoId={selectedTrailer}
        onClose={() => setSelectedTrailer(null)}
      />
    </main>
   
  );
};

export default App;