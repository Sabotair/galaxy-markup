import { ReactComponent as LogoIcon } from "../../../assets/icons/logo.svg";
import { BurgerMenu } from "../../buttons/BurgerMenu/BurgerMenu";
import { CartIcon } from "../../buttons/CartIcon/CartIcon";

export const Header = () => {
  return (
    <header className="header">
      <div className="header__logo">
        <LogoIcon />
      </div>

      <nav className="header__nav">
        <ul className="header__nav-list">
          <li className="header__nav-item">
            <a href="#" className="header__nav-link">
              Home
            </a>
          </li>
          <li className="header__nav-item">
            <a href="#" className="header__nav-link">
              Product
            </a>
          </li>
          <li className="header__nav-item">
            <CartIcon />
          </li>
        </ul>
      </nav>

      <BurgerMenu />
    </header>
  );
};
