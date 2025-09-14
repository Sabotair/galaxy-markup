import rocketIcon from "../../../assets/icons/rocket.svg";

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__image">
        <img src={rocketIcon} alt="Rocket" />
      </div>
      <div className="footer__content">
        <h5 className="footer__content--text">Exciting space adventure!</h5>
      </div>
    </footer>
  );
};
