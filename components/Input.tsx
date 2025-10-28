import { strict } from "assert";
import clsx from "clsx";
import React from "react";

export type InputProps = {
  error?: string;
  value?: string;
  placeholder?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  id?: string;
};
export const Input = ({
  value,
  error,
  placeholder,
  onChange,
  id,
  disabled = false,
}: InputProps) => {
  return (
    <input
      id={id}
      name={id}
      type="text"
      className={clsx(
        ["border-2  block w-full p-2 rounded-md shadow-sms"],
        error
          ? "focus:outline-red-500 border-red-500"
          : "focus:outline-gray-500 border-gray-300"
      )}
      placeholder={placeholder}
      value={value}
      disabled={disabled}
      onChange={onChange}
    />
  );
};
