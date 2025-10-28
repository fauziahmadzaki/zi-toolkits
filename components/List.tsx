import React from "react";

export const List = ({
  label,
  content,
}: {
  label: string;
  content: React.ReactNode;
}) => {
  return (
    <p className="block w-full text-left">
      <span className="font-bold w-30 inline-block">{label}</span> : {content}
    </p>
  );
};
