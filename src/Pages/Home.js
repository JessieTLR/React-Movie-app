import React, { useEffect, useState } from "react";
import axios from "axios";
import Cards from "../components/Cards";
import Header from "../components/Header";

const API_KEY = "11b4902d5e20bb2e5dfe99dc048ffb1b";

const Home = ({ addToFavorites, favorites }) => {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("none");
  const [genres, setGenres] = useState([]);

  // 🔹 Récupérer les genres
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const res = await axios.get(
          `https://api.themoviedb.org/3/genre/movie/list`,
          {
            params: { api_key: API_KEY, language: "fr-FR" },
          }
        );
        setGenres(res.data.genres);
      } catch (err) {
        console.error("Erreur genres :", err);
      }
    };
    fetchGenres();
  }, []);

  // 🔹 Récupérer les films selon la recherche
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        let url = "";
        if (search.trim() === "") {
          url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=fr-FR&page=1`;
        } else {
          url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=fr-FR&query=${encodeURIComponent(
            search
          )}&page=1`;
        }
        const res = await axios.get(url);
        setMovies(res.data.results);
      } catch (err) {
        console.error("Erreur films :", err);
      }
    };
    fetchMovies();
  }, [search]);

  // 🔹 Obtenir les noms des genres d’un film
  const getGenreNames = (ids) => {
    return ids
      .map((id) => genres.find((g) => g.id === id)?.name)
      .filter(Boolean)
      .join(", ");
  };

  // 🔹 Gestion du tri
  const handleSort = (order) => setSortOrder(order);

  const sortedMovies = [...movies].sort((a, b) => {
    if (sortOrder === "top") return b.vote_average - a.vote_average;
    if (sortOrder === "flop") return a.vote_average - b.vote_average;
    return 0;
  });

  return (
    <div>
      <Header />

      {/* Barre de recherche et tri */}
      <div className="home">
        <input
          type="text"
          placeholder="Rechercher un film..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-home"
        />
        <button onClick={() => handleSort("top")} className="button-top">
          Top
        </button>
        <button onClick={() => handleSort("flop")} className="button-flop">
          Flop
        </button>
        <button onClick={() => handleSort("none")} className="button-flop">
          Aucun tri
        </button>
      </div>

      {/* Affichage des films */}
      {sortedMovies.length === 0 ? (
        <p className="notFilm">Aucun film trouvé.</p>
      ) : (
        <div className="movie">
          {sortedMovies.map((movie) => (
            <Cards
              key={movie.id}
              movie={{ ...movie, genre_names: getGenreNames(movie.genre_ids) }}
              addToFavorites={addToFavorites}
              isFavorite={favorites?.some((fav) => fav.id === movie.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
