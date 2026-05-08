"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/public/Logo-icon.png";
import menuDot from "@/public/Menu-dot.svg";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

type NavLink = {
  label: string;
  href: string;
  dropdown?: { label: string; href: string }[];
};
const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  {
    label: "Episodes",
    href: "/pages/Episodes",
    dropdown: [
      { label: "Latest Episodes", href: "/pages/Episodes/LatestEpisode" },
      { label: "Favorite Episodes", href: "/pages/Episodes/FavoriteEpisode" },
      { label: "Episodes Details", href: "/pages/Episodes/2" },
    ],
  },
  {
    label: "Blogs",
    href: "/pages/Blogs",
  },
  {
    label: "Pages",
    href: "/pages/About",
    dropdown: [
      { label: "About", href: "/pages/About" },
      { label: "Host Profile", href: "/pages/HostProfile" },
      { label: "Pricing Plan", href: "/pages/Pricing" },

      { label: "Faq's", href: "/pages/Faqs" },

      { label: "Contact Us", href: "/pages/Contact" },
      { label: "Page404", href: "/pages/not-found" },
    ],
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDropdown = (label: string) => {
    setOpenDropdown((prev) => (prev === label ? null : label));
  };

  // Login & REgister Modal
  const [showModal, setshowModal] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  return (
    <>
      {/* Navbar */}
      <div
        className={`navbody px-[8%] lg:px-[16%] fixed top-0 left-0 w-full z-50 navbar transition-all duration-300 ${scrolled ? "bg-black/95 backdrop-blur-md shadow-lg" : "bg-transparent"}`}
      >
        <div className="flex justify-between items-center gap-5 py-3">
          <div className=" flex items-center gap-8">
            <Link href="/">
              <div className=" nav-logo flex items-center gap-2 overflow-hidden">
                <Image src={Logo} alt="Logo" className="object-cover w-8 h-8" />
                <h1 className="MetalMania md:text-4xl tracking-wider">
                  Wave<span className="text-(--prim)">Cast</span>
                </h1>
              </div>
            </Link>
          </div>
          <div className="hidden lg:flex items:center gap-3">
            <nav className="hidden lg:flex space-x-6 menu-link relative z-40">
              {navLinks.map((link) =>
                link.dropdown ? (
                  <div key={link.label} className="relative group">
                    <Link
                      href={link.href}
                      className={`flex Circular-font text-lg font-medium 
                                    ${
                                      pathname === link.href
                                        ? "text-white underline font-semibold"
                                        : "text-white"
                                    } items-center gap-1 hover:text-(--prim)`}
                    >
                      {link.label}{" "}
                      <Image
                        src={menuDot}
                        alt="MenuDot"
                        className="invert brightness-100 grayscale animate-pulse"
                      />
                    </Link>
                    <div className="absolute left-0 top-full hidden group-hover:block bg-amber-800 shadow-xl p-2 rounded-lg min-[230px] w-max ">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className={`block px-4 py-1 rounded-md font-medium 
                                        text-lg ${
                                          pathname === item.href
                                            ? "text-whiteunderline font-semibold"
                                            : "text-white"
                                        } hover:text-(--prim) hover:translate-x-1 transition-all duration-200`}
                        >
                          {" "}
                          <div className="flex gap-1">
                            <Image
                              src={menuDot}
                              alt="MenuDot"
                              className="invert brightness "
                            />
                            {item.label}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`flex gap-2 Circular-font text-lg font-medium 
                                    ${
                                      pathname === link.href
                                        ? "text-white font-semibold"
                                        : "text-white"
                                    } hover:text-(--prim)`}
                  >
                    {link.label}
                  </Link>
                ),
              )}
            </nav>
          </div>
          {/* Right section */}
          <div className="flex item-center gap-4 nav-right">
            <button
              className="btn btn1"
              onClick={() => {
                setIsLogin(true);
                setshowModal(true);
              }}
            >
              Login <i className="bi bi-arrow-right-short"></i>
            </button>
            <button
              className="btn btn2"
              onClick={() => {
                setIsLogin(false);
                setshowModal(true);
              }}
            >
              Register <i className="bi bi-arrow-right-short "></i>
            </button>

            {/* Mobile Hamburger */}
            <button
              className=" lg:hidden flex flex-col gap-[5px]"
              onClick={() => setOpen(!open)}
            >
              {""}
              <span
                className={`block w-6 h-[3px] bg-white transition-all ${open ? "rotate-45 translate-y-2" : ""}`}
              ></span>
              <span
                className={`block w-6 h-[3px] bg-white transition-all ${open ? "opacity-0" : ""}`}
              ></span>
              <span
                className={`block w-6 h-[3px] bg-white transition-all ${open ? "-rotate-45 -translate-y-2" : ""}`}
              ></span>
            </button>
          </div>

          {/* MOBILE MENUS */}
          <div
            className={`lg:hidden fixed top-[72px] left-0 w-full z-50 transition-all duration-300
                        ${open ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-6"}`}
          >
            <div className="mx-[5%] rounded-2xl bg-(--body) shadow-2xl border border-white/10">
              <nav className="flex flex-col px-6 py-6 gap-5">
                {navLinks.map((link) =>
                  link.dropdown ? (
                    <div
                      key={link.label}
                      className="border-b border-white/10 pb-3"
                    >
                      {/* Parent*/}
                      <button
                        onClick={() => toggleDropdown(link.label)}
                        className="flex justify-between items-center w-full text-white text-lg Circular-font"
                      >
                        <span>{link.label}</span>
                        <span
                          className={`transition-all duration-300 ${
                            openDropdown === link.label
                              ? "rotate-90 text-(--prim)"
                              : "opacity-100"
                          }`}
                        >
                          <Image
                            src={menuDot}
                            alt="menuDot"
                            className="invert brightness animate-pulse"
                          />
                        </span>
                        {/* DROPDown */}
                      </button>
                      <div
                        className={`overflow-hidden transition-all duration-300 ${openDropdown === link.label ? "max-h-96 mt-3" : "max-h-0"} `}
                      >
                        <div className="flex flex-col gap-3">
                          {link.dropdown.map((item) => (
                            <Link
                              key={item.label}
                              href={item.href}
                              onClick={() => setOpen(false)}
                              className="text-white/80 text-base hover:text-
                            (--prim) ps-3 pb-2 border-s border-e border-white/50 rounded-sm  hover:translate-x-1 translate-all"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between text-white border-b border-white/10 text-lg Circular-font tracking-wide hover:text-(--prim) transition-all"
                    >
                      {link.label}
                    </Link>
                  ),
                )}
              </nav>
            </div>
          </div>
        </div>
        {/* Login/Register Modal */}
        {showModal && (
          <div
            className="fixed inset-0 w-full h-screen z-50 flex items-center justify-center
           bg-black/80 backdrop-blur-sm"
          >
            <div className="relative bg-[#20333C] border border-white/10 rounded-3xl p-10 w-[450px] md:w-[500px] shadow-2xl animate-fadeIn">
              {/* Close modal */}
              <button
                className="absolute top-5 right-5 text-4xl cursor-pointer text-white hover:text-(--prim) transition-all"
                onClick={() => setshowModal(false)}
              >
                X
              </button>
              {/* Title */}
              <h2 className="text-3xl font-semibold mb-8 text-white ">
                {isLogin ? "Login to your account." : "Register your Account"}
              </h2>
              {/* Form */}
              <form className="flex flex-col gap-4">
                {!isLogin && (
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full bg-gray-800 border border-white/10 text-white px-4 
                       py-3 rounded-xl focus:border-(--prim) focus:outline-none transition-all"
                    required
                  />
                )}
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-gray-800 border border-white/10 text-white px-4  my-2
                      py-3 rounded-xl focus:border-(--prim) focus:outline-none  transition-all"
                  required
                />
                <input
                  type="password"
                  placeholder="Input Password"
                  className="w-full bg-gray-800 border border-white/10 text-white px-4  my-2
                      py-3 rounded-xl focus:border-(--prim) focus:outline-none  transition-all"
                  required
                />
                {/* Submit */}
                <button
                  type="submit"
                  className="w-full mt-3 bg-(--prim) text-black py-3 rounded-xl font-semibold hover:bg-orange-300 transition-all cursor-pointer"
                >
                  {isLogin ? "Login Now" : "Register now"}
                </button>
              </form>
              {/* Switch Auth */}
              <p className="text-center text-sm mt-4 text-white/70 font-semibold">
                {isLogin ? (
                  <>
                    Don't have an account{" "}
                    <button
                      type="button"
                      className="text-(--prim) cursor-pointer hover:underline"
                      onClick={() => setIsLogin(false)}
                    >
                      Register Here
                    </button>
                  </>
                ) : (
                  <>
                    Already have an accont{" "}
                    <button
                      type="button"
                      className="text-(--prim) cursor-pointer hover:underline"
                      onClick={() => setIsLogin(true)}
                    >
                      Login Here
                    </button>
                  </>
                )}
              </p>
              {/* Footer */}
              <p className="text-center text-sm text-white/50 pt-4 mt-6 border-t border-white/10">
                By Signing in and Signing up to <strong>WaveCast</strong>, you
                agree to our{" "}
                <Link href="/" className="text-(--prim) hover:underline">
                  {" "}
                  Term of Use
                </Link>{" "}
                and{" "}
                <Link href="/" className="text-(--prim) hover:underline"> 
                 {" "}Privacy Policy.
                </Link>
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
