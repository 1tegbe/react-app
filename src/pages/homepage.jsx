 import Navbar from "../component/navbar";
 import { BiLogoFacebookCircle } from "react-icons/bi";
 import { FaInstagram } from "react-icons/fa";
 import { BsTwitterX } from "react-icons/bs";
 import { FaLinkedin } from "react-icons/fa";
 import { FaGithub } from "react-icons/fa6";
import pics from '../picture/WhatsApp Image 2026-03-14 at 09.42.55.jpeg';
import Aboutus from "../component/aboutus.jsx";
import Projectcomponent from "../component/projectcomponent";
import Contactus from "./contactus";
const Homepage = () => {
 return(
        <> 
      <div className='md:justify-center md:flex  md:item-center sm:justify-center sm:flex  sm:item-center'>
            <Navbar/> 
            </div>
            <div className="md:flex lg:flex-row sm:flex justify-center item-center">
        <div className="text-white  my-20 ">
            <h1 className="font-bold text-4xl dark:text-neutral-100 dark:text-shadow-black dark:text-shadow-sm sm:text-md"> <span className=" text-zinc-800 dark:text-zinc-700">MR.</span> AKINLADE DIVINE </h1>
          <p className="text- text-2xl font-[manrope] text-gray-500 dark:text-gray-400 sm:text-sm "><br />A Frontend developer. <br />
            Passionate about building responsive <br /> and modern web interfaces. <br />
    I specialize in creating clean, interactive, and <br /> user-friendly websites <br /> that work seamlessly across all devices.</p> 
    <button className="w-40 bg-zinc-900 px-3 py-5 rounded-md my-15 focus:bg-gray-950">Hire me</button>
    <div className="flex hover:text-neutral-200">
   <a href=""> <BiLogoFacebookCircle size={35} className="mx-4 dark:text-white dark:hover:text-zinc-500" /></a>
    <a href="https://www.instagram.com/akinlade_divine/"> <FaInstagram  size={35} className="mx-4 dark:text-white dark:hover:text-zinc-500"/></a>
    <a href=""> <BsTwitterX size={35} className="mx-4 dark:text-white dark:hover:text-zinc-500" /></a>
     <a href=""> <FaLinkedin size={35} className="mx-4 dark:text-white dark:hover:text-zinc-500"/></a>
     <a href="https://github.com/itegbe"> <FaGithub size={35} className="mx-4 dark:text-white dark:hover:text-zinc-500"/></a>
    </div>
    </div>
    <img src={pics} alt="picture of divine"   className=" md:h-120 md:w-120 rounded-full md:mx-20 mt-10  grayscale drop-shadow-zinc-800 shadow shadow-xl ring-zinc-800 shadow-zinc-800 dark:shadow-black sm:h-60 sm:w-60 sm:mx-10 "/>
        </div>
   <div></div>
      <Aboutus/>
      <Projectcomponent/>
      <Contactus/>
        </>
 )
} 
export default Homepage;