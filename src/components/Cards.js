import React, { useEffect, useState } from "react";
import dayjs from "dayjs";

const Card = ({ movie, addToFavorites, isFavorite }) => {
  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/200x300?text=Pas+d'image";

  const releaseDate = movie.release_date
    ? dayjs(movie.release_date).format("DD/MM/YYYY")
    : "Date inconnue";

  const [expanded, setExpanded] = useState(false);

  return (
    <div className="card">
      <img
        src={imageUrl}
        alt={`Affiche du film : ${movie.title}`}
        style={{ width: "200px" }}
        className="affiche-film"
      />

      <h2 className="title">{movie.title}</h2>
      <h4 className="date">Sorti le : {releaseDate}</h4>
      <h3 className="Vote">
        {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"} /10{" "}
        <i className="i"></i>
      </h3>

      {movie.genre_names && (
        <ul className="liste-genres">
          <li className="genres">{movie.genre_names}</li>
        </ul>
      )}

      <h2 className="synopsis">Synopsis</h2>
      <p className={`résumé ${expanded ? "expanded" : ""}`}>
        {movie.overview || "Pas de synopsis disponible."}
      </p>
      <button className="toggle-resume" onClick={() => setExpanded(!expanded)}>
        {expanded ? "▲ Lire moins" : "▼ Lire plus"}
      </button>

      {!isFavorite ? (
        <button onClick={() => addToFavorites(movie)} className="card-btn">
          Ajouter aux favoris
        </button>
      ) : (
        <span className="card-span">Déjà ajouté ❤️</span>
      )}
    </div>
  );
};

export default Card;
