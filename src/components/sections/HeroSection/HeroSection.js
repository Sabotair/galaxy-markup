import { ReactComponent as EarthIcon } from "../../../assets/icons/earth.svg";

export const HeroSection = () => {
  return (
    <div className="hero-section">
      <div className="container">
        <div className="hero-section__content">
          <h1 className="hero-section__title">
            Discover the vast expanses of{" "}
            <span className="hero-section__title-span">space</span>
          </h1>
          <h3 className="hero-section__subtitle">
            Where the possibilities are{" "}
            <span className="hero-section__subtitle-span">endless!</span>
          </h3>

          <button className="hero-section__button">Learn more</button>
        </div>

        <div className="hero-section__image">
          <EarthIcon />
        </div>
      </div>
    </div>
  );
};
