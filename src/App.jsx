import PokemonCard from './components/PokemonCard';
import './App.css';

const App = () => {
  const pokemones = [
    {
      id: 1,
      name: 'PIKACHU',
      type: 'ELECTRICO',
      level: 25,
      img: 'https://...', // URL de Pikachu
      no: '025',
      height: 0.4,
      weight: 6,
      ability: 'ELECTRICIDAD ESTATICA',
    },
    /**{
      id: 2,
      name: 'Charmander',
      type: 'Fuego',
      level: 12,
      img: 'https://...', // URL de Charmander
      no: '004',
      height: 0.6,
      weight: 8.5,
      ability: 'Mar Llamas',
    },*/
  ];
  return (
    <div className="app-container">
      <header>
        <h1>Pokedex_</h1>
      </header>

      <main>
        {pokemones.map((pokemon) => {
          return (
            <PokemonCard
              key={pokemon.id}
              name={pokemon.name}
              img={pokemon.img}
              no={pokemon.no}
              type={pokemon.type}
              height={pokemon.height}
              level={pokemon.level}
              ability={pokemon.ability}
              weight={pokemon.weight}
            />
          );
        })}
      </main>

      <footer></footer>
    </div>
  );
};

export default App;
