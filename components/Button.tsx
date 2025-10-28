import clsx from "clsx";
import React from "react";

type ButtonProps = {
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
};

export const Button = ({
  children = "Button",
  onClick,
  className,
}: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={clsx([
        "p-2 px-5 text-white bg-black font-semibold rounded-md",
        className,
      ])}
    >
      {children}
    </button>
  );
};
