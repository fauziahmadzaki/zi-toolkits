"use client";
import { Copy, CopyCheck } from "lucide-react";
import { useState } from "react";

export const CopyButton = ({ text }: { text: string }) => {
  const [isCopy, setIsCopy] = useState(false);
  const handleCopy = async (payload: string) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(payload);
    } else {
      const textArea = document.createElement("textarea");
      textArea.value = payload;
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
    }
    setIsCopy(true);
    setTimeout(() => setIsCopy(false), 5000);
  };
  return (
    <button onClick={() => handleCopy(text)}>
      {isCopy ? <CopyCheck /> : <Copy />}
    </button>
  );
};
