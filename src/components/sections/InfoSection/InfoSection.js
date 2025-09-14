export const InfoSection = () => {
  return (
    <section className="info-section">
      <div className="container">
        <div className="info-section__content">
          <h2 className="info-section__title">Embark on a space journey</h2>
          <p className="info-section__text">
            Travelling into space is one of the most exciting and unforgettable
            adventures that can change your life forever. And if you have ever
            dreamed of exploring stars, planets and galaxies, then our company
            is ready to help you realize this dream. We offer a unique
            experience that will allow you to go on a space journey and see all
            the secrets of the universe. We guarantee that every moment in space
            will be filled with incredible impressions, excitement and new
            discoveries. Our team of professionals takes care of your safety and
            comfort so that you can fully enjoy your adventure in space. We
            offer various options for space excursions.
          </p>

          <input
            type="checkbox"
            id="read-more-toggle"
            className="info-section__toggle"
          />
          <div className="info-section__expandable">
            <p className="info-section__text info-section__text--hidden">
              From short orbital flights to long expeditions to the Moon and
              Mars, we have something for every space enthusiast. Our spacecraft
              are equipped with the latest technology and safety systems to
              ensure your journey is not only exciting but also completely safe.
              You will have the opportunity to experience zero gravity, see
              Earth from space, and witness the beauty of the cosmos firsthand.
              Our experienced astronauts and guides will accompany you
              throughout the journey, sharing their knowledge and ensuring you
              make the most of this once-in-a-lifetime experience.
            </p>
          </div>
          <label htmlFor="read-more-toggle" className="info-section__button">
            <span className="info-section__button-text info-section__button-text--more">
              Read more
            </span>
            <span className="info-section__button-text info-section__button-text--less">
              Read less
            </span>
          </label>
        </div>
      </div>
    </section>
  );
};
