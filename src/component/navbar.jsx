import { IoMenu, IoClose } from "react-icons/io5";
import { useState } from "react";
import DarkMode from "./DarkMode";
const Navbar = () => {
  const navLinks = ["home", "about", "project", "contacts"];
  const [navLinksMenuOpen, setNavlinksMenuOpen] = useState(false);
  return (
    <>
      <div className="flex flex-row items-center justify-between mt-5 md:w-300 sm:w-full h-20 p-2 rounded-full shadow shadow-sm shadow-white-100 bg-zinc-900 dark:bg-zinc-800 dark:shadow-black">
        <div className="flex items-center">
          <div className="bg-black rounded-full text-white md:h-12 md:w-42 m-2 p-4 md:text-lg/ font-[Manrope] dark:text-neutral-300 focus:bg-gray-950 cursor sm:text-sm sm:h-9 sm:w-21 ">
          <a href="https://drive.google.com/file/d/1J89jw9umqcfOCasmPNWpEyiTbeOcDlac/view?usp=drive_link">
            Download Resume
          </a>
          </div>
          <ul className="hidden md:flex flex-row text-white text-md gap-x-10 ml-8">
            {navLinks.map((d, idx) => (
              <li key={idx}>
                <a
                  href=""
                  className="text-[inter] text-white capitalize font-semibold hover:text-zinc-500"
                >
                  {d}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center">
          <nav className="md:hidden">
            <button
              className="block outline-none cursor-pointer border-0 p-2"
              onClick={() => setNavlinksMenuOpen((s) => !s)}
              aria-label="Toggle menu"
            >
              {navLinksMenuOpen ? <IoClose color="white" size={28} /> : <IoMenu color="white" size={28} />}
            </button>
            {navLinksMenuOpen && (
              <div className="absolute right-4 mt-16 bg-zinc-900 rounded-lg shadow-lg p-4 flex flex-col gap-2 z-50">
                {navLinks.map((d, idx) => (
                  <a
                    key={idx}
                    href=""
                    className="text-white capitalize font-semibold hover:text-zinc-400"
                    onClick={() => setNavlinksMenuOpen(false)}
                  >
                    {d}
                  </a>
                ))}
              </div>
            )}
          </nav>

          <DarkMode/>
        </div>
      </div>
    </>
  );
};
export default Navbar;
