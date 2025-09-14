import { ReactComponent as BurgerIcon } from "../../../assets/icons/burger.svg";
import { MobileMenu } from "../../layouts/MobileMenu/MobileMenu";
import { useState } from "react";

export const BurgerMenu = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleBurgerClick = () => {
    setIsMobileMenuOpen(true);
  };

  const handleMobileMenuClose = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <div className="header__burger">
        <button
          className="header__burger-btn"
          onClick={handleBurgerClick}
          aria-label="Open menu"
        >
          <BurgerIcon />
        </button>
      </div>

      <MobileMenu isOpen={isMobileMenuOpen} onClose={handleMobileMenuClose} />
    </>
  );
};