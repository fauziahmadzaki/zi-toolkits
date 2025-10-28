"use client";
import clsx from "clsx";
import { ChevronDown, ChevronUp } from "lucide-react";
import React, { useState } from "react";

export const Select = ({
  values,
  onChange,
  defaultVal,
}: {
  values: string[];
  defaultVal?: string;
  onChange?: (e: string) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const handleValue = (value: string) => {
    onChange?.(value);
    setDefaultValue(value);
    setIsOpen(false);
  };
  const [defaultValue, setDefaultValue] = useState(defaultVal);
  return (
    <div className="relative  items-center p-2 border border-gray-200 rounded-md w-30">
      <button
        className="flex gap-2 w-full justify-between"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {defaultValue || "Pilih"} {isOpen ? <ChevronUp /> : <ChevronDown />}
      </button>

      <div
        className={clsx([
          " bg-white w-full z-100 absolute top-12 left-0 shadow-md rounded-md border border-gray-200 max-h-30 overflow-y-scroll",
          !isOpen && "hidden",
        ])}
      >
        <ul>
          {values.map((item: string, i: number) => (
            <li
              onClick={() => handleValue(item)}
              key={i}
              className="hover:bg-neutral-200 capitalize px-2 cursor-pointer"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
      {isOpen && (
        <div
          onClick={() => setIsOpen((prev) => !prev)}
          className="fixed w-full h-screen top-0 inset-0"
        ></div>
      )}
    </div>
  );
};
