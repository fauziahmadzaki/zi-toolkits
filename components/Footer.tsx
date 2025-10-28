import Link from "next/link";
import { Navlink } from "./Navlink";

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

const Footer = () => {
  return (
    <footer className="w-full p-10 md:pl-80 bg-white pb-10">
      <h4 className="text-lg font-semibold">Link Berguna</h4>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-2 mt-5">
        {links.map((e, i) => (
          <li key={i} className="">
            <Link
              className="font-semibold text-gray-500 hover:underline hover:text-gray-800"
              href={e.href}
            >
              {e.link}
            </Link>
          </li>
        ))}
      </ul>
      <p className="text-center mt-5">Copyright &copy; 2025 Fauzi Ahmad Zaki</p>
    </footer>
  );
};

export default Footer;
