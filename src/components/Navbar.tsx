import { useState } from "react";
import { Link } from "react-router-dom";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "Contact", href: "/contact" },
  { name: "Enquire", href: "/enquire" },
];

//{ name: "Hobbies", href: "/hobbies" }, add this to above arrray

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-[20px] w-full z-[999] px-4 ">
      {/* Desktop navbar - centered */}
      <div className="hidden sm:flex justify-center ">
        <nav className="flex items-center gap-1.5 tracking-[-0.06em]">
          {/* Left side with links */}
          <div className="flex items-center overflow-hidden bg-white rounded-[15px]">
            <div className="flex items-center">
              {navLinks.slice(0, 2).map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-[#7a7a7a] font-medium text-[15px] font-inter px-6 py-2"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="px-6 py-2 font-black text-[30px] font-mont tracking-[-0.06em]">
              curelle
            </div>

            <div className="flex items-center">
              {navLinks.slice(2).map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-[#7a7a7a] font-medium text-[15px] font-inter px-6 py-2"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile Hamburger Button */}
      <nav className="mx-16 sm:hidden backdrop-blur-lg h-full bg-[#5050501A] border border-white/30 rounded-l px-2 py-1">
        <div className="sm:hidden flex justify-between ">
          <button onClick={() => setIsOpen(!isOpen)}>
            <img
              src={isOpen ? "close.svg" : "menu.svg"}
              alt="menu toggle"
              className={isOpen ? "w-8 h-8" : "w-6 h-6"}
            />
          </button>
        </div>
      </nav>

      {/* Mobile nav dropdown */}
      {isOpen && (
        <div className="sm:hidden mx-16 mt-3 bg-[#5050501A] rounded-l px-6 py-4 text-center border border-white/30 backdrop-blur">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className="text-[#eeeeee] font-inter text-sm hover:text-[#cacaca] transition-all duration-300"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
};

export default Navbar;
