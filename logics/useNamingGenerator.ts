import { useState } from "react";

export const useNamingGenerator = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState({
    kebabCase: "",
    snakeCase: "",
    camelCase: "",
    pascalCase: "",
    upperSnakeCase: "",
  });

  const handleGenerate = () => {
    if (input === "") {
      setResult({
        kebabCase: "",
        snakeCase: "",
        camelCase: "",
        pascalCase: "",
        upperSnakeCase: "",
      });
      return;
    }
    const kebabCase = input.replace(" ", "-").toLowerCase();
    const snakeCase = input
      .split(" ")
      .map((word) => word.toLocaleLowerCase())
      .join("_");
    const camelCase = input
      .split(" ")
      .map((word, i) =>
        i === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)
      )
      .join("");
    const pascalCase = input
      .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => {
        return index === 0 ? word.toUpperCase() : word.toUpperCase();
      })
      .replace(/\s+/g, "");
    const upperSnakeCase = input
      .split(" ")
      .map((word) => word[0].toUpperCase() + word.slice(1))
      .join("_");

    setResult({ kebabCase, snakeCase, camelCase, pascalCase, upperSnakeCase });
  };

  return { result, input, setInput, handleGenerate };
};
