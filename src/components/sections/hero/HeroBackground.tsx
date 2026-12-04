import "./Hero.css";

const particles = [
  { id: 1, x: 8, y: 18, delay: 0 },
  { id: 2, x: 18, y: 78, delay: 2 },
  { id: 3, x: 35, y: 12, delay: 4 },
  { id: 4, x: 48, y: 85, delay: 1 },
  { id: 5, x: 65, y: 20, delay: 3 },
  { id: 6, x: 82, y: 72, delay: 5 },
  { id: 7, x: 92, y: 35, delay: 2 },
  { id: 8, x: 72, y: 90, delay: 4 },
];

function HeroBackground() {
  return (
    <div aria-hidden="true" className="hero-background">
      <div className="hero-background__grid" />

      <div
        className="
          hero-background__glow
          hero-background__glow--purple
        "
      />

      <div
        className="
          hero-background__glow
          hero-background__glow--cyan
        "
      />

      <div className="hero-background__particles">
        {particles.map(({ id, x, y, delay }) => (
          <span
            key={id}
            className="hero-background__particle"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              animationDelay: `${delay}s`,
            }}
          />
        ))}
      </div>

      <div className="hero-background__vignette" />
    </div>
  );
}

export default HeroBackground;
