import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <header className="w-full p-5">
      <nav className="flex row justify-between w-full">
        <p>Next.js</p>
        <ul className="flex justify-between max-w-4/12 gap-3">
          <Link href="/">
            <li className="p-2">Home</li>
          </Link>
          <Link href="/about">
            <li className="p-2">About</li>
          </Link>
          <Link href="/contact">
            <li className="p-2">Contact</li>
          </Link>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
