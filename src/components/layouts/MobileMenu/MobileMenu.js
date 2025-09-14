import React, { useEffect } from "react";
import { ReactComponent as LogoIcon } from "../../../assets/icons/logo.svg";
import { ReactComponent as CloseIcon } from "../../../assets/icons/close.svg";
import { CartIcon } from "../../buttons/CartIcon/CartIcon";

export const MobileMenu = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("mobile-menu-open");
    } else {
      document.body.classList.remove("mobile-menu-open");
    }

    return () => {
      document.body.classList.remove("mobile-menu-open");
    };
  }, [isOpen]);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleLinkClick = () => {
    onClose();
  };

  return (
    <>
      <div
        className={`mobile-menu-overlay ${
          isOpen ? "mobile-menu-overlay--open" : ""
        }`}
        onClick={handleOverlayClick}
      />

      <div className={`mobile-menu ${isOpen ? "mobile-menu--open" : ""}`}>
        <div className="mobile-menu__header">
          <div className="mobile-menu__logo">
            <LogoIcon />
          </div>
          <button
            className="mobile-menu__close"
            onClick={onClose}
            aria-label="Close menu"
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="mobile-menu__nav">
          <ul className="mobile-menu__nav-list">
            <li className="mobile-menu__nav-item">
              <a
                href="#"
                className="mobile-menu__nav-link"
                onClick={handleLinkClick}
              >
                Home
              </a>
            </li>
            <li className="mobile-menu__nav-item">
              <a
                href="#"
                className="mobile-menu__nav-link"
                onClick={handleLinkClick}
              >
                Product
              </a>
            </li>
            <li className="mobile-menu__nav-item mobile-menu__cart-item">
              <div
                className="mobile-menu__cart-wrapper"
                onClick={handleLinkClick}
              >
                <CartIcon asLink={false} />
                <span className="mobile-menu__cart-text">Cart</span>
              </div>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
};
