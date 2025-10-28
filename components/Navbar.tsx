"use client";
import clsx from "clsx";
import { Navlink } from "./Navlink";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  {
    href: "/",
    link: "Beranda",
  },
  {
    href: "/sistem-bilangan",
    link: "Sistem Bilangan",
  },
  {
    href: "/hash-generator",
    link: "Hash Generator",
  },
  {
    href: "/kalkulator-ip-address",
    link: "Kalkulator IP Address",
  },
  {
    href: "/naming-case-converter",
    link: "Naming Case Converter",
  },
  {
    href: "/qr-code-generator",
    link: "QR Code Generator",
  },
];

const Navbar = () => {
  const [active, setActive] = useState(false);
  return (
    <header>
      <nav className="fixed z-100 top-0 left-0 w-full p-5 border border-gray-200 bg-white flex justify-between shadow-sm">
        <h3 className="text-lg font-semibold text-neutral-600">Zi Toolkits</h3>
        <button
          onClick={() => setActive((prev) => !prev)}
          className="md:hidden"
        >
          {active ? <X /> : <Menu />}
        </button>
      </nav>

      <aside className="hidden md:block fixed top-16 left-0 w-60 bg-white border-r border-gray-200 shadow-sm h-screen z-40">
        <ul className="p-4 pt-5 w-full space-y-4">
          {links.map((e, i) => (
            <Navlink key={i} href={e.href}>
              {e.link}
            </Navlink>
          ))}
        </ul>
      </aside>
      <aside
        className={clsx([
          "md:hidden  fixed  top-16  w-80 bg-white border-r border-gray-200 shadow-sm h-screen z-60  ",
          "transition-transform ease-in duration-300",
          active ? "translate-x-0" : "-translate-x-full",
        ])}
      >
        <ul className="p-4 pt-5 w-full space-y-4">
          {links.map((e, i) => (
            <Navlink key={i} href={e.href}>
              {e.link}
            </Navlink>
          ))}
        </ul>
      </aside>
      {active && (
        <div
          onClick={() => setActive((prev) => !prev)}
          className="fixed w-full h-screen z-50 bg-black/20 md:hidden"
        ></div>
      )}
    </header>
  );
};

export default Navbar;
