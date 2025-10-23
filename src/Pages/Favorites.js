import React from "react";
import Cards from "../components/Cards";
import Header from "../components/Header";

const Favorites = ({ favorites, removeFromFavorites }) => {
  if (!favorites || favorites.length === 0) {
    return (
      <div>
        <Header />
        <p>Aucun favori sélectionné</p>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <div className="favoris">
        {favorites.map((movie) => (
          <div key={movie.id}>
            <Cards
              movie={movie}
              addToFavorites={() => {}} // On ne ré-ajoute pas ici
              isFavorite={true} // Tous sont déjà favoris
            />
            <button
              onClick={() => removeFromFavorites(movie.id)}
              className="remove"
            >
              Retirer des favoris
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
