export const OfferCard = ({
  title,
  subtitle,
  backgroundImage,
  size = "medium",
}) => {
  // Handle subtitle as object with main and hidden parts, or as string
  const renderSubtitle = () => {
    if (typeof subtitle === 'object' && subtitle.main && subtitle.hidden) {
      return (
        <>
          <span className="offer-card__subtitle-main">{subtitle.main}</span>
          <span className="offer-card__subtitle-hidden">{subtitle.hidden}</span>
        </>
      );
    }
    return subtitle;
  };

  return (
    <div
      className={`offer-card offer-card--${size} offer-card--with-background`}
      style={{
        "--background-image": `url(${backgroundImage})`,
      }}
    >
      <div className="offer-card__content">
        <h3 className="offer-card__title">{title}</h3>
        <p className="offer-card__subtitle">{renderSubtitle()}</p>
        <button className="offer-card__button">Learn more</button>
      </div>
    </div>
  );
};
