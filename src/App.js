import React, { useState } from "react";

function App() {

  const [search, setSearch] = useState("");

  const movies = [
    "Avatar",
    "Titanic",
    "Avengers",
    "Joker",
    "Inception"
  ];

  const filteredMovies = movies.filter((movie) =>
    movie.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Streamify – Student Demo</h1>

      <input
        type="text"
        placeholder="Search movie"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredMovies.map((movie, index) => (
          <li key={index}>{movie}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;