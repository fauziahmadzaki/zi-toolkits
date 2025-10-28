"use client";
import { useState } from "react";
import CryptoJS from "crypto-js";

export const useHash = () => {
  const hashType = ["SHA-1", "SHA-256", "SHA-512", "MD5"];
  const [input, setInput] = useState("");
  const [type, setType] = useState("SHA-256");
  const [hash, setHash] = useState("");

  const handleHash = (value: string) => {
    let hashHex = "";
    switch (type) {
      case "SHA-1":
        hashHex = CryptoJS.SHA1(value).toString(CryptoJS.enc.Hex);
        break;
      case "SHA-256":
        hashHex = CryptoJS.SHA256(value).toString(CryptoJS.enc.Hex);
        break;
      case "SHA-512":
        hashHex = CryptoJS.SHA512(value).toString(CryptoJS.enc.Hex);
        break;
      case "MD5":
        hashHex = CryptoJS.MD5(value).toString(CryptoJS.enc.Hex);
        break;
      default:
        hashHex = CryptoJS.SHA256(value).toString(CryptoJS.enc.Hex);
    }

    setHash(hashHex);
  };

  return {
    input,
    setInput,
    type,
    setType,
    hash,
    handleHash,
    hashType,
  };
};
