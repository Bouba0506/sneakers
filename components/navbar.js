"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Search, Heart, Store, User, Menu, X } from "lucide-react";

const navlinks = [
  { name: "Men", href: "#home" },
  { name: "Woman", href: "#women" },
  { name: "Children", href: "#children" },
  { name: "New Collection", href: "#new" },
  { name: "About", href: "#about" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScroll, setIsScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScroll(true);
      } else {
        setIsScroll(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleclick = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={`w-full fixed top-0 left-0 px-6 py-3 z-50 flex gap-3 items-center ${isScroll? "bg-[#a19f9fcc]": "bg-transparent"}`} >
      <div
        className="w-full md:flex hidden gap-12 items-center "
      >
        {navlinks.map((items, index) => (
          <div
            key={index}
            className="rounded-2xl  px-2 text-center text-black font-bold cursor-pointer hover:bg-amber-200 transition ease-in duration-300 text-xl py-2"
          >
            <Link href={items.href}>{items.name} </Link>
          </div>
        ))}
        <div className="lg:flex hidden relative items-center bg-amber-50 p-3 rounded-3xl">
          <input
            type="text"
            placeholder="Search"
            className="w-full  bg-transparent px-4  text-black outline-none focus:outline-none  "
          />
          <div>
            <Search className="w-4 h-4 text-black" />
          </div>
        </div>
        <div className="lg:flex hidden justify-between gap-4 items-center">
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
