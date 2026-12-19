import "./heroSection.css";

export default function HeroSection({
  image,
  title,
  description,
  children,
}) {
  return (
    <div className="hero">
      <div className="hero-image">
        <img src={image} alt={title} />
      </div>

      <div className="hero-content container">
        <h1>{title}</h1>
        <p>{description}</p>
        {children}
      </div>
    </div>
  );
}