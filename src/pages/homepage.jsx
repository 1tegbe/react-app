import { useState, useEffect } from "react";
import Navbar from "../component/navbar";
import { BiLogoFacebookCircle } from "react-icons/bi";
import { FaInstagram } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import pics from "../picture/WhatsApp Image 2026-03-14 at 09.42.55.jpeg";
import Aboutus from "../component/aboutus.jsx";
import Projectcomponent from "../component/projectcomponent";
import Contactus from "./contactus";

const ROLES = ["Frontend Developer.", "Backend Developer.", "Full Stack Developer."];
const TYPING_SPEED = 80;
const DELETING_SPEED = 40;
const PAUSE_MS = 1800;

const Homepage = () => {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[wordIndex % ROLES.length];

    const timeout = setTimeout(() => {
      setText((prev) =>
        isDeleting
          ? current.substring(0, prev.length - 1)
          : current.substring(0, prev.length + 1)
      );

      if (!isDeleting && text === current) {
        setTimeout(() => setIsDeleting(true), PAUSE_MS);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setWordIndex((i) => i + 1);
      }
    }, isDeleting ? DELETING_SPEED : TYPING_SPEED);
  
    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex]);

  return (
    <div>
      <nav className="md:justify-center md:flex md:item-center sm:justify-center sm:flex sm:item-center">
        <Navbar />
      </nav>
      <div className="md:px-8 px-4 md:flex lg:flex-row sm:flex sm:flex-col justify-center item-center">
        <div className="text-white my-20">
          <h1 className="font-bold text-4xl dark:text-neutral-100 dark:text-shadow-black dark:text-shadow-sm sm:text-md">
            <span className="text-zinc-800 dark:text-zinc-700">MR.</span> AKINLADE DIVINE
          </h1>

          {/* Typing effect line */}
          <p className="md:text-2xl sm:text-sm font-[manrope] text-gray-500 dark:text-gray-400 lg:text-xl mt-4 min-h-[2rem]">
            A{" "}
            <span className="text-white dark:text-white font-semibold">
              {text}
              <span className="animate-pulse text-white dark:text-white text-2xl font-bold">|</span>
            </span>
          </p>

          <p className="md:text-2xl sm:text-sm font-[manrope] text-gray-500 dark:text-gray-400 lg:text-xl mt-4">
            Passionate about building responsive <br /> and modern web
            interfaces. <br />
            I specialize in creating clean, interactive, and <br />
            user-friendly websites <br /> that work seamlessly across all
            devices.
          </p>

          <br />
          
           <a className="bg-zinc-900 px-20 py-5 rounded-md outline outline-white my-2 focus:bg-gray-950"
            href="https://docs.google.com/forms/d/e/1FAIpQLSfOjDIFccHPa3c_Bs2pX217i7_zEOwOncl-q0pv6oBT6j44YA/viewform?usp=publish-editor"
          >
            Hire me
          </a>

          <div className="flex my-10">
            <a href="" className="hover:text-neutral-600">
              <BiLogoFacebookCircle size={35} className="mx-4 dark:text-white dark:hover:text-zinc-500" />
            </a>
            <a href="https://www.instagram.com/akinlade_divine/" className="hover:text-neutral-600">
              <FaInstagram size={35} className="mx-4 dark:text-white dark:hover:text-zinc-500" />
            </a>
            <a href="" className="hover:text-neutral-600">
              <BsTwitterX size={35} className="mx-4 dark:text-white dark:hover:text-zinc-500" />
            </a>
            <a href="" className="hover:text-neutral-600">
              <FaLinkedin size={35} className="mx-4 dark:text-white dark:hover:text-zinc-500" />
            </a>
            <a href="https://github.com/itegbe" className="hover:text-neutral-600">
              <FaGithub size={35} className="mx-4 dark:text-white dark:hover:text-zinc-500" />
            </a>
          </div>
        </div>

        <img
          src={pics}
          alt="Divine"
          className="rounded-full  hover:shadow-zinc-700 md:mx-30 mt-10 grayscale drop-shadow-zinc-800 shadow shadow-xl ring-zinc-800 shadow-zinc-800 dark:shadow-black sm:mx-5 mb-20 md:w-100 md:h-100 sm:w-30 sm:h-30"
        />
      </div>
        <Aboutus />
        <Projectcomponent />
        <Contactus />
      </div>
  )};

export default Homepage;