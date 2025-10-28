import { useEffect, useState } from "react";

export const useNumberSystem = () => {
  const [value, setValue] = useState({
    desimal: "",
    biner: "",
    octal: "",
    hexa: "",
  });
  const [error, setError] = useState({
    desimal: "",
    biner: "",
    octal: "",
    hexa: "",
  });

  useEffect(() => {
    console.log(value);
  }, [value]);

  const validateInput = (
    type: "biner" | "octal" | "desimal" | "hexa",
    value: string
  ): boolean => {
    switch (type) {
      case "biner":
        return /^-?[01]+$/.test(value);
      case "octal":
        return /^-?[0-7]+$/.test(value);
      case "desimal":
        return /^-?[0-9]+(\.\d+)?$/.test(value);
      case "hexa":
        return /^-?[0-9a-fA-F]+$/.test(value);
      default:
        return false;
    }
  };

  const handleChange = (
    type: "biner" | "octal" | "desimal" | "hexa",
    inputValue: string
  ) => {
    setValue((prev) => ({ ...prev, [type]: inputValue }));

    if (inputValue === "") {
      setValue({ biner: "", octal: "", desimal: "", hexa: "" });
      setError({ biner: "", octal: "", desimal: "", hexa: "" });
      return;
    }

    if (!validateInput(type, inputValue)) {
      setError((prev) => ({
        ...prev,
        [type]: `Input ${type} tidak valid`,
      }));
      return;
    }

    setError((prev) => ({ ...prev, [type]: "" }));

    const isNegative = inputValue.startsWith("-");
    const cleanValue = inputValue.replace("-", "");

    let decimalValue: number;
    try {
      switch (type) {
        case "biner":
          decimalValue = parseInt(cleanValue, 2);
          break;
        case "octal":
          decimalValue = parseInt(cleanValue, 8);
          break;
        case "hexa":
          decimalValue = parseInt(cleanValue, 16);
          break;
        default:
          decimalValue = parseInt(cleanValue, 10);
          break;
      }

      if (isNaN(decimalValue)) {
        setError((prev) => ({
          ...prev,
          [type]: `Input ${type} tidak valid`,
        }));
        return;
      }

      if (isNegative) decimalValue *= -1;

      setValue({
        biner:
          (isNegative ? "-" : "") +
            Math.abs(decimalValue)
              .toString(2)
              .match(/.{1,4}/g)
              ?.join(" ") || "",
        octal: (isNegative ? "-" : "") + Math.abs(decimalValue).toString(8),
        desimal: decimalValue.toString(10),
        hexa:
          (isNegative ? "-" : "") +
          Math.abs(decimalValue).toString(16).toUpperCase(),
      });
    } catch (error) {
      setError((prev) => ({
        ...prev,
        [type]: `Terjadi kesalahan saat konversi`,
      }));
    }
  };

  const resetAll = () => {
    setValue({ biner: "", octal: "", desimal: "", hexa: "" });
    setError({ biner: "", octal: "", desimal: "", hexa: "" });
  };

  return { value, error, handleChange, resetAll };
};
