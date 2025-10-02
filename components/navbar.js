"use client";
import Link from "next/link";
import React, { useState } from "react";
import { Search, Heart, Store, User, Menu, X } from "lucide-react";

const navlinks = [
  { name: "Men", href: "/" },
  { name: "Woman", href: "/women" },
  { name: "Children", href: "/children" },
  { name: "New Collection", href: "/new" },
  { name: "About", href: "/about" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleclick = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="w-full relative px-6 flex gap-3 items-center">
      <div className="w-full md:flex hidden gap-12 items-center">
        {navlinks.map((items, index) => (
          <div
            key={index}
            className="rounded-2xl px-2 text-center text-black bg-amber-50 hover:bg-amber-200 transition ease-in duration-300 text-xl py-2"
          >
            <Link href={items.href}>{items.name} </Link>
          </div>
        ))}
        <div className="flex relative items-center bg-amber-50 p-3 rounded-3xl">
          <input
            type="text"
            placeholder="Search"
            className="w-full  bg-transparent px-4  text-black outline-none focus:outline-none  "
          />
          <div>
            <Search className="w-4 h-4 text-black" />
          </div>
        </div>
        <div className="flex justify-between gap-4 items-center">
          <div className="w-8 h-8 rounded-4xl flex items-center justify-center bg-amber-50 p-1">
            <Heart className="w-4 h-4 text-black" />
          </div>
          <div className="w-8 h-8 rounded-4xl flex items-center justify-center bg-amber-50 p-1">
            <Store className="w-4 h-4 text-black" />
          </div>
          <div className="w-8 h-8 rounded-4xl flex items-center justify-center bg-amber-50 p-1">
            <User className="w-4 h-4 text-black" />
          </div>
        </div>
      </div>
      {/* icons burger menu */}
      <div
        className="relative md:hidden block items-end justify-end"
        onClick={handleclick}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </div>

      {/*navbar responsive   */}
      <div
        className={`absolute top-8 left-0 w-full flex flex-col items-center justify-center py-4 bg-black text-white space-y-4 transform transition-transform ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        style={{ transition: "transform 0.5s ease, opacity 0.5s ease" }}
      >
        {navlinks.map((items, index) => (
          <div key={index} className="text-xl py-2">
            <Link href={items.href}>{items.name} </Link>
          </div>
        ))}
      </div>
    </div>
  );
};
