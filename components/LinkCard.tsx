import Link from "next/link";
import React from "react";

type LinkCardPropsType = {
  title: string;
  children: React.ReactNode;
  href: string;
};
export const LinkCard = ({ title, children, href }: LinkCardPropsType) => {
  return (
    <div className="p-5 rounded-md shadow-sm max-w-80 space-y-5 border border-black h-full">
      <h4 className="font-semibold text-lg">{title}</h4>
      <p className="text-sm">{children}</p>

      <Link
        className="block text-center p-2 w-full rounded-lg shadow-sm hover:bg-neutral-700 bg-black text-white"
        href={href}
      >
        Coba
      </Link>
    </div>
  );
};
