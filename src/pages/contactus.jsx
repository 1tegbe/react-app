import { IoMailOutline } from "react-icons/io5";
import { BiLogoFacebookCircle } from "react-icons/bi";
import { FaInstagram } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import { FaCopyright } from "react-icons/fa";

const Contactus = () => {
  return (
    <section className="px-4 md:px-20 py-16">

      <h1 className="text-3xl md:text-4xl font-bold text-white mb-10">
        Contact Me
      </h1>

      <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">

        {/* Email */}
        
         <a href="mailto:itegbe.akinlade@gmail.com"
          className="flex items-center gap-2 bg-zinc-900 rounded-md px-4 py-3 w-full sm:w-auto hover:bg-zinc-800 transition-colors"
        >
          <IoMailOutline className="h-6 w-6 text-white shrink-0" />
          <span className="text-white text-sm md:text-base truncate">
            itegbe.akinlade@gmail.com
          </span>
        </a>

        {/* Social icons */}
        <div className="flex flex-row items-center gap-4">
          <a href="" aria-label="Facebook" className="text-white hover:text-zinc-400 transition-colors">
            <BiLogoFacebookCircle size={30} />
          </a>
          <a href="https://www.instagram.com/akinlade_divine/" aria-label="Instagram" className="text-white hover:text-zinc-400 transition-colors">
            <FaInstagram size={30} />
          </a>
          <a href="" aria-label="Twitter" className="text-white hover:text-zinc-400 transition-colors">
            <BsTwitterX size={30} />
          </a>
          <a href="" aria-label="LinkedIn" className="text-white hover:text-zinc-400 transition-colors">
            <FaLinkedin size={30} />
          </a>
          <a href="https://github.com/itegbe" aria-label="GitHub" className="text-white hover:text-zinc-400 transition-colors">
            <FaGithub size={30} />
          </a>
        </div>

      </div>

      {/* Footer */}
      <div className="flex items-center justify-center gap-1 mt-16 text-zinc-500 text-sm">
        <FaCopyright />
        <span>2026 Akinlade Divine. All rights reserved.</span>
      </div>

    </section>
  );
};

export default Contactus;