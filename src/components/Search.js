import React from "react";

const Search = ({ search, setSearch, handleSort }) => {
  return (
    <div className="Search">
      <div className="input-search">
        <input
          type="text"
          placeholder="Entrez le titre d'un film"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button>Rechercher</button>
      </div>
      <div className="input-classement">
        <button value="top" onClick={() => handleSort("top")}>
          Top <i className="fa fa-arrow-up"></i>
        </button>
        <button value="flop" onClick={() => handleSort("flop")}>
          Flop <i className="fa fa-arrow-down"></i>
        </button>
      </div>
    </div>
  );
};

export default Search;
