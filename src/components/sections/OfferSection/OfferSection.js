import { OfferCard } from "../../cards/OfferCard/OfferCard";
import item1Bg from "../../../assets/images/item-1-bg.webp";
import item2Bg from "../../../assets/images/item-2-bg.webp";
import item3Bg from "../../../assets/images/item-3-bg.webp";
import item4Bg from "../../../assets/images/item-4-bg.webp";

const offerData = [
  {
    id: 1,
    title: "Move the borders of reality!",
    subtitle: {
      main: "Go on a space adventure",
      hidden: " - it's possible with us!"
    },
    backgroundImage: item1Bg,
    size: "large",
  },
  {
    id: 2,
    title: "Space is not just stars and planets",
    subtitle: "Go on a space adventure",
    backgroundImage: item2Bg,
    size: "medium",
  },
  {
    id: 3,
    title: "For those who dream of stars",
    subtitle: "Our offer: make your dream come true",
    backgroundImage: item3Bg,
    size: "medium",
  },
  {
    id: 4,
    title: "Fulfill your fantastic dreams",
    subtitle: "Space has never been so close",
    backgroundImage: item4Bg,
    size: "large",
  },
];

export const OfferSection = () => {
  return (
    <div className="offer-section">
      <div className="offer-section__header">
        <h3 className="offer-section__title">Offers</h3>
      </div>

      <div className="offer-section__grid">
        {offerData.map((offer) => (
          <OfferCard
            key={offer.id}
            title={offer.title}
            subtitle={offer.subtitle}
            backgroundImage={offer.backgroundImage}
            size={offer.size}
          />
        ))}
      </div>
    </div>
  );
};
