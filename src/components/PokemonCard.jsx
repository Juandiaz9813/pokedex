import './PokemonCard.css';

const PokemonCard = ({
  name,
  img,
  no,
  type,
  height,
  level,
  ability,
  weight,
}) => {
  return (
    <div className="pokemon-card-container">
      <div className="pokemon">
        <h1>{name}</h1>
        <div className="pokemon-image-container">
          <img src={img} alt="This a a shadow of the pokemon" />
        </div>
      </div>

      <div className="pokemon-main-content">
        <div className="stat">
          <h2>No.</h2>
          <p>{no}</p>
        </div>

        <div className="stat">
          <h2>LEVEL</h2>
          <p> {level} </p>
        </div>

        <div className="stat">
          <h2>TYPE</h2>
          <p>{type} </p>
        </div>

        <div className="stat">
          <h2>ABILITY</h2>
          <p>{ability}</p>
        </div>

        <div className="stat">
          <h2>HEIGHT</h2>
          <p>{height}</p>
        </div>

        <div className="stat">
          <h2>WEIGHT</h2>
          <p>{weight} </p>
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;
