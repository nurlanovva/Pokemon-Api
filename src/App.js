import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=12")
      .then((res) => res.json())
      .then(async (data) => {
        const detailedPokemons = await Promise.all(
          data.results.map(async (pokemon) => {
            const res = await fetch(pokemon.url);
            const details = await res.json();
            return {
              name: pokemon.name,
              image: details.sprites.front_default,
            };
          })
        );
        setPokemons(detailedPokemons);
      });
  }, []);

  return (
    <div className="container">
      <h1>Pokemon</h1>
      <div className="pokemon-grid">
        {pokemons.map((pokemon) => (
          <div key={pokemon.name} className="pokemon-card">
            <img src={pokemon.image} alt={pokemon.name} />
            <h3>{pokemon.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

// 2 вариант с axios
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./App.css";

// function App() {
//   const [pokemons, setPokemons] = useState([]);

//   useEffect(() => {
//     const fetchPokemons = async () => {
//       try {
//         const response = await axios.get(
//           "https://pokeapi.co/api/v2/pokemon?limit=12"
//         );
//         const results = response.data.results;

//         const detailedPokemons = await Promise.all(
//           results.map(async (pokemon) => {
//             const res = await axios.get(pokemon.url);
//             return {
//               name: pokemon.name,
//               image: res.data.sprites.front_default,
//             };
//           })
//         );

//         setPokemons(detailedPokemons);
//       } catch (error) {
//         console.error("Ошибка при загрузке покемонов:", error);
//       }
//     };

//     fetchPokemons();
//   }, []);

//   return (
//     <div className="container">
//       <h1>Pokemon</h1>
//       <div className="pokemon-grid">
//         {pokemons.map((pokemon) => (
//           <div key={pokemon.name} className="pokemon-card">
//             <img src={pokemon.image} alt={pokemon.name} />
//             <h3>{pokemon.name}</h3>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;
