import { useState, useEffect } from 'react';
import './App.css';

// Composant pour la barre de recherche
function Search({ value, onChange, onClear }) {
  return (
    <div className="search-container">
      <label htmlFor="search" className="search-label">
        🔍 Rechercher un Pokémon :
      </label>
      <div className="input-group">
        <input
          id="search"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Ex: Pikachu"
          className="search-input"
        />
        <button onClick={onClear} className="clear-button" title="Effacer la recherche">
          ×
        </button>
      </div>
    </div>
  );
}

// Composant pour afficher la liste des résultats
function List({ items }) {
  if (items.length === 0) {
    return (
      <div className="no-results">
        <p>Aucun Pokémon trouvé</p>
      </div>
    );
  }

  return (
    <div className="results-container">
      <h3>Résultats :</h3>
      <ul className="pokemon-list">
        {items.map((pokemon, index) => (
          <li key={index} className="pokemon-item">
            <span className="pokemon-name">{pokemon.name}</span>
            <span className="pokemon-type">{pokemon.type}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Composant principal
function App() {
  const [searchTerm, setSearchTerm] = useState(() => {
    // Récupération de la dernière recherche depuis le localStorage
    const savedSearch = localStorage.getItem('pokemonSearch');
    return savedSearch || 'Pikachu';
  });

  // Liste des Pokémon disponibles
  const pokemons = [
    { name: 'Pikachu', type: 'Électrik' },
    { name: 'Bulbizarre', type: 'Plante' },
    { name: 'Salamèche', type: 'Feu' },
    { name: 'Carapuce', type: 'Eau' },
    { name: 'Rattata', type: 'Normal' },
    { name: 'Pidgey', type: 'Normal/Vol' },
    { name: 'Aspicot', type: 'Insecte/Poison' },
    { name: 'Roucool', type: 'Normal/Vol' },
    { name: 'Mystherbe', type: 'Plante/Poison' },
  ];

  // Sauvegarde de la recherche dans le localStorage à chaque changement
  useEffect(() => {
    localStorage.setItem('pokemonSearch', searchTerm);
  }, [searchTerm]);

  // Filtrage des Pokémon selon le terme de recherche
  const filteredPokemons = pokemons.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Gestionnaire pour effacer la recherche
  const handleClear = () => {
    setSearchTerm('');
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Pokédex du Professeur Chen</h1>
        <p>Recherchez un Pokémon par son nom</p>
      </header>
      
      <main className="app-main">
        <Search value={searchTerm} onChange={setSearchTerm} onClear={handleClear} />
        <List items={filteredPokemons} />
      </main>
      
      <footer className="app-footer">
        <p>POKEDEX</p>
      </footer>
    </div>
  );
}

export default App;