import { useEffect, useState, useId } from "react";

function Swapi() {
  const [films, setFilms] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`https://swapi.info/api/films`)
      .then((res) => res.json())
      .then((data) => setFilms(data))
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return <div style={{ color: "red" }}>There was an error {error}</div>;
  }

  if (films.length === 0) {
    return <div>Loading....</div>;
  }

  return (
    <div>
      <h1>Films</h1>
      {films.map((film) => (
        <div key={film.url}>
          <p>{film.title}</p>
          <p>{film.release_date}</p>
        </div>
      ))}
    </div>
  );
}

export default Swapi;
