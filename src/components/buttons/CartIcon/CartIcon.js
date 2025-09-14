import { ReactComponent as CartIconSvg } from "../../../assets/icons/cart.svg";
import { ReactComponent as HoverCartIcon } from "../../../assets/icons/hover-cart.svg";
import { useState } from "react";

export const CartIcon = ({ asLink = true, className = "", onClick }) => {
  const [isCartHovered, setIsCartHovered] = useState(false);

  const content = (
    <div className="cart-icon-container">
      <CartIconSvg
        className={`cart-icon ${!isCartHovered ? "visible" : "hidden"}`}
      />
      <HoverCartIcon
        className={`cart-icon cart-icon--hover ${
          isCartHovered ? "visible" : "hidden"
        }`}
      />
    </div>
  );

  const hoverProps = {
    onMouseEnter: () => setIsCartHovered(true),
    onMouseLeave: () => setIsCartHovered(false),
  };

  if (asLink) {
    return (
      <a
        href="#"
        className={`header__nav-icon header__cart-icon ${className}`}
        onClick={onClick}
        {...hoverProps}
      >
        {content}
      </a>
    );
  }

  return (
    <div className={`cart-icon-wrapper ${className}`} onClick={onClick}>
      {content}
    </div>
  );
};
