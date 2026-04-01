import Image from './components/Image';
import './App.css';

// Official Pokemon.com full-art CDN — zero-padded IDs
const fighters = [
  {
    id: 1,
    src: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/106.png',
    width: 200,
    name: 'Hitmonlee',
    sport: 'Kickboxing',
    color: '#FF6B35',
    stat: 'Speed 87 · Power 120',
  },
  {
    id: 2,
    src: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/107.png',
    width: 200,
    name: 'Hitmonchan',
    sport: 'Boxing',
    color: '#FF3366',
    stat: 'Defense 79 · Power 105',
  },
  {
    id: 3,
    src: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/068.png',
    width: 200,
    name: 'Machamp',
    sport: 'Wrestling',
    color: '#A855F7',
    stat: 'Strength 130 · Grip 100',
  },
  {
    id: 4,
    src: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/062.png',
    width: 200,
    name: 'Poliwrath',
    sport: 'Swimming',
    color: '#00D4FF',
    stat: 'Stamina 90 · Speed 70',
  },
  {
    id: 5,
    src: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/057.png',
    width: 200,
    name: 'Primeape',
    sport: 'MMA',
    color: '#FFD700',
    stat: 'Rage 999 · Stamina 95',
  },
  {
    id: 6,
    src: 'https://assets.pokemon.com/assets/cms2/img/pokedex/full/701.png',
    width: 200,
    name: 'Hawlucha',
    sport: 'Lucha Libre',
    color: '#39FF14',
    stat: 'Agility 118 · Flair MAX',
  },
];

function App() {
  return (
    <div className="app">
      <div className="bg-orbs" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <header className="hero">
        <div className="league-tag">SEASON 2025</div>
        <h1 className="hero-title">
          <span className="line-1">FIGHTING</span>
          <span className="line-2">TYPE LEAGUE</span>
        </h1>
        <p className="hero-sub">Pokemon Sports Championship Edition</p>
        <div className="divider" />
      </header>

      <main className="grid">
        {fighters.map((fighter) => (
          <Image key={fighter.id} {...fighter} />
        ))}
      </main>

      <footer className="footer">
        <p>Built with React &bull; Images via PokeAPI</p>
      </footer>
    </div>
  );
}

export default App;
