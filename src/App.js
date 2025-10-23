import { BrowserRouter, Routes, Route } from "react-router-dom";
import React, { useState } from "react";
import Home from "./Pages/Home";
import Favorites from "./Pages/Favorites";
import Header from "./components/Header";
import "../src/style/style.scss";

function App() {
  const [favorites, setFavorites] = useState([]);
  const addToFavorites = (movie) => {
    if (!favorites.some((fav) => fav.id === movie.id)) {
      setFavorites([...favorites, movie]);
    }
  };
  const removeFromFavorites = (movieId) => {
    setFavorites(favorites.filter((fav) => fav.id !== movieId));
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Home addToFavorites={addToFavorites} favorites={favorites} />
          }
        />
        <Route
          path="/favorites"
          element={
            <Favorites
              favorites={favorites}
              removeFromFavorites={removeFromFavorites}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
