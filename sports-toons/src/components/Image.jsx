function Image({ src, width, alt, name, sport, color, stat }) {
  return (
    <div className="card" style={{ '--accent': color }}>
      <div className="card-glass">
        <div className="sport-badge">{sport}</div>
        <div className="img-wrapper">
          <div className="glow-ring" />
          <img
            src={src}
            width={width}
            alt={alt || name}
            className="pokemon-img"
          />
        </div>
        <div className="card-footer">
          <h3 className="poke-name">{name}</h3>
          <span className="poke-stat">{stat}</span>
        </div>
      </div>
    </div>
  );
}

export default Image;
