 import React from "react";

const MovieCard = ({
  movie: {
    Title,
    Poster,
    Year,
    imdbRating,
    Language,
    Director,
    imdbVotes,
  },
  onOpenTrailer,
}) => {
  return (
    <li>
      <div
        className="movie-card cursor-pointer hover:scale-105 transition-transform duration-300"
        onClick={() => onOpenTrailer(Title)}
      >
        <img
          src={Poster !== "N/A" ? Poster : "/no-movie.png"}
          alt={Title}
        />

        <div className="mt-4">
          <h3>{Title}</h3>

          <div className="content">
            <div className="rating">
              <img src="/star.svg" alt="Star Icon" />
              <p>{imdbRating || "N/A"}</p>
            </div>

            <span>•</span>

            <p className="lang">
              {Language?.split(",")[0] || "N/A"}
            </p>

            <span>•</span>

            <p className="year">{Year}</p>
          </div>

          <div className="mt-3 text-sm text-gray-300">
            <p>
              <strong>Director:</strong>{" "}
              {Director || "N/A"}
            </p>

            <p>
              <strong>Votes:</strong>{" "}
              {imdbVotes || "N/A"}
            </p>
          </div>

          <button
            className="mt-4 w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
            onClick={(e) => {
              e.stopPropagation();
              onOpenTrailer(Title);
            }}
          >
            ▶ Watch Trailer
          </button>
        </div>
      </div>
    </li>
  );
};

export default MovieCard;