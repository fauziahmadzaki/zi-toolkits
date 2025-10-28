"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const Navlink = ({
  children = "Link",
  href = "/",
}: {
  children: React.ReactNode;
  href: string;
}) => {
  const pathname = usePathname();
  return (
    <li
      className={clsx([
        "text font-semibold  p-2 rounded-lg",
        pathname == href ? "bg-zinc-700 text-white" : "",
      ])}
    >
      <Link href={href}>{children}</Link>
    </li>
  );
};
