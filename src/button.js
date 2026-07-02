import React from "react";

function Button({ children, onClick, className = "" }) {
  return (
    <button type="button" className={className} onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;
